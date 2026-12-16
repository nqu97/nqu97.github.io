"use strict";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const { STR, ZONES, LIFE, VESSELS, ANIMALS_FOR_BARS, GUIDE, TITAN, RISKS } = window.I18N;
const MAX = 10935; // Challenger Deep, metres (approx.)
const RHO = 1025, G = 9.81, ATM = 101325;
const pressureAtm = d => 1 + RHO * G * d / ATM;
const kgPerCm2 = d => pressureAtm(d) * 1.0332;
const fmt = n => Math.round(n).toLocaleString("en-US").replace(/,/g, " ");

/* ---------- language ---------- */
// saved choice first, otherwise Swedish for Swedish browsers, otherwise English
let lang = (localStorage.getItem("kit-lang") || localStorage.getItem("ocean:lang")) || ((navigator.language || "").toLowerCase().startsWith("sv") ? "sv" : "en");
const t = (k, ...a) => { const v = STR[lang][k]; return typeof v === "function" ? v(...a) : v; };
const vName = v => v[lang][0], vNote = v => v[lang][1];

/* depth ↔ scroll: more room near the surface, where most things happen */
const EXP = 1.9;
const depthAt = p => MAX * Math.pow(Math.min(1, Math.max(0, p)), EXP);
const pAt = d => Math.pow(d / MAX, 1 / EXP);
const dive = $("#dive");

/* ---------- build everything that depends on the language ---------- */
function applyLanguage(){
  document.documentElement.lang = lang;
  document.title = t("title");
  $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $("#bars").setAttribute("aria-label", t("barsAria"));
  $("#titanBody").innerHTML = TITAN[lang];   // static, trusted text from i18n.js
  $("#risksBody").innerHTML = RISKS[lang];
  // vessel pickers
  const keepRide = $("#vessel").value, keepLab = $("#labVessel").value || "titan";
  $("#vessel").innerHTML = ""; $("#labVessel").innerHTML = "";
  const none = new Option(t("rideNone"), ""); $("#vessel").append(none);
  for (const v of VESSELS) { $("#vessel").append(new Option(`${v.icon} ${vName(v)}`, v.id)); $("#labVessel").append(new Option(`${v.icon} ${vName(v)}`, v.id)); }
  $("#vessel").value = keepRide; $("#labVessel").value = keepLab;
  buildMarkers(); buildBars();
  lastGuide = null; lastState = "";
  update(); updateLab();
}
$$("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("ocean:lang", lang); localStorage.setItem("kit-lang", lang); applyLanguage(); }));

/* ---------- markers on the dive track ---------- */
let ms = [];
function addMarker(depth, cls, title, text){
  const m = document.createElement("div");
  m.className = "marker " + cls;
  const f = pAt(depth) * 100;
  m.style.top = `calc(${f}% - ${f}vh)`; // same mapping as update(): the depth is read 46% down the screen
  const d = document.createElement("div"); d.className = "depth"; d.textContent = fmt(depth) + " m";
  const b = document.createElement("div"); b.className = "body";
  const bt = document.createElement("b"); bt.textContent = title;
  const bs = document.createElement("span"); bs.textContent = text;
  b.append(bt, bs); m.append(d, b); dive.append(m);
}
function buildMarkers(){
  dive.querySelectorAll(".marker").forEach(m => m.remove());
  for (const [d, x] of ZONES) addMarker(d + (d ? 0 : 2), "zone", x[lang][0], x[lang][1]);
  for (const [d, emoji, x] of LIFE) addMarker(d, "life", `${emoji} ${x[lang][0]}`, x[lang][1]);
  for (const v of VESSELS) if (v.id !== "sub") addMarker(v.rated, "vessel" + (v.id === "titan" ? " titan" : ""), `${v.icon} ${vName(v)}: ${fmt(v.rated)} m`, vNote(v));
  const sub = VESSELS[0]; addMarker(450, "vessel", `${sub.icon} ${vName(sub)}: ~300–600 m`, vNote(sub));
  ms = [...dive.querySelectorAll(".marker")];
  requestAnimationFrame(declutter);
}
function declutter(){
  let lastBottom = -Infinity;
  ms.forEach(m => m.style.transform = "");
  ms.sort((a, b) => a.offsetTop - b.offsetTop);
  for (const m of ms) {
    const want = m.offsetTop, y = Math.max(want, lastBottom + m.offsetHeight / 2 + 8);
    m.style.transform = `translateY(calc(-50% + ${y - want}px))`;
    lastBottom = y + m.offsetHeight / 2;
  }
}

/* ---------- colours, temperature, light ---------- */
const STOPS = [[0, [79, 179, 232]], [50, [30, 120, 190]], [200, [14, 62, 120]], [1000, [5, 22, 48]], [4000, [2, 8, 18]], [11000, [0, 0, 3]]];
function colorAt(d){
  for (let i = 1; i < STOPS.length; i++) if (d <= STOPS[i][0]) {
    const [d0, c0] = STOPS[i - 1], [d1, c1] = STOPS[i], k = (d - d0) / (d1 - d0);
    return c0.map((c, j) => Math.round(c + (c1[j] - c) * k));
  }
  return STOPS[STOPS.length - 1][1];
}
const tempAt = d => d < 50 ? 20 - d * .05 : d < 200 ? 17.5 - (d - 50) * .05 : d < 1000 ? 10 - (d - 200) * .007 : d < 4000 ? 4.4 - (d - 1000) * .0006 : 2.5 - (d - 4000) * .00012;
const lightAt = d => 100 * Math.exp(-d / 30);

/* ---------- depth guide panel ---------- */
let lastGuide = null;
function updateGuide(){
  const g = GUIDE.find(x => depth >= x.from && depth < x.to) || GUIDE[GUIDE.length - 1];
  if (g === lastGuide) return; lastGuide = g;
  const L = g[lang];
  $("#gTitle").textContent = `${fmt(g.from)}–${fmt(Math.min(g.to, MAX))} m · ${L.t}`;
  const fill = (ul, arr) => { ul.innerHTML = ""; for (const s of arr) { const li = document.createElement("li"); li.textContent = s; ul.append(li); } };
  fill($("#gWhat"), L.what); fill($("#gRisk"), L.risk);
  $("#gFact").textContent = L.fact;
  const body = $("#guideBody"); body.classList.remove("flash-in"); void body.offsetWidth; body.classList.add("flash-in");
}
$("#guideToggle").addEventListener("click", e => { const open = $("#guide").classList.toggle("closed"); e.currentTarget.setAttribute("aria-expanded", !open); });
if (matchMedia("(max-width: 760px)").matches) { $("#guide").classList.add("closed"); $("#guideToggle").setAttribute("aria-expanded", "false"); }

/* ---------- scroll → depth ---------- */
let depth = 0, rider = null;
function update(){
  const top = dive.offsetTop, h = dive.offsetHeight - innerHeight;
  const p = (scrollY + innerHeight * .46 - top) / h;
  depth = Math.max(0, Math.min(MAX, depthAt(p)));
  const [r, g, b] = colorAt(depth);
  document.body.style.backgroundColor = `rgb(${r},${g},${b})`;
  $("#depth").textContent = fmt(depth);
  const z = [...ZONES].reverse().find(z => depth >= z[0]);
  $("#zone").textContent = depth < 1 ? t("surface") : z[1][lang][0];
  const atm = pressureAtm(depth), kg = kgPerCm2(depth);
  $("#pressure").textContent = `${atm < 10 ? atm.toFixed(1) : fmt(atm)} atm`;
  $("#kg").textContent = `${kg < 10 ? kg.toFixed(1) : fmt(kg)} kg`;
  $("#temp").textContent = `~${tempAt(depth).toFixed(depth < 1000 ? 0 : 1)} °C`;
  const l = lightAt(depth);
  $("#light").textContent = l >= 1 ? `${Math.round(l)} %` : l > 1e-9 ? t("almostNone") : t("none");
  $("#hudMarker").style.left = (pAt(depth) * 100) + "%";
  const past = scrollY > dive.offsetTop + dive.offsetHeight - innerHeight * .9;
  $("#hud").classList.toggle("away", past); $("#guide").classList.toggle("away", past || scrollY < innerHeight * .4);
  if (past) $("#crash").hidden = true; // don't cover the sections below the dive
  updateGuide();
  updateRider();
  placeGuide();
}
// on wide screens the guide sits right under the depth panel
function placeGuide(){
  const g = $("#guide");
  if (matchMedia("(max-width: 760px)").matches) { g.style.top = ""; g.style.maxHeight = ""; return; }
  const top = $("#hud").getBoundingClientRect().bottom + 12;
  g.style.top = top + "px"; g.style.maxHeight = `calc(100vh - ${top + 16}px)`;
}

/* ---------- hull stress and crash ---------- */
const failDepth = v => v.lostAt || v.rated * 1.25;
const warnDepth = v => Math.min(v.rated, failDepth(v)) * 0.85;
let crashed = false;
function makeCracks(){
  const svg = $("#cracks"); svg.innerHTML = "";
  const r = (a, b) => a + Math.random() * (b - a);
  for (let c = 0; c < 7; c++) {
    let x = r(100, 900), y = r(100, 900), d = `M${x},${y}`;
    const dir = r(0, Math.PI * 2);
    for (let k = 0; k < 14; k++) { x += Math.cos(dir + r(-.7, .7)) * r(20, 60); y += Math.sin(dir + r(-.7, .7)) * r(20, 60); d += ` L${x.toFixed(0)},${y.toFixed(0)}`;
      if (Math.random() < .25) { const bx = x + r(-60, 60), by = y + r(-60, 60); d += ` M${bx.toFixed(0)},${by.toFixed(0)} L${x.toFixed(0)},${y.toFixed(0)}`; } }
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", d); p.style.strokeDasharray = 2000; p.dataset.len = 2000; svg.append(p);
  }
}
function setStress(level){
  const cracks = $("#cracks"), alarm = $("#alarm"), over = Math.max(0, level);
  cracks.style.opacity = over > 0 ? Math.min(1, .25 + over) : 0;
  for (const p of cracks.children) p.style.strokeDashoffset = p.dataset.len * (1 - Math.min(1, over * 1.1));
  alarm.style.opacity = over > 0 ? Math.min(1, .3 + over) : 0;
  alarm.classList.toggle("on", over > .3);
  document.body.classList.toggle("shake", over > .05);
  document.body.style.setProperty("--q", (1 + over * 5).toFixed(1) + "px");
}
function crash(){
  if (crashed) return; crashed = true;
  $("#sub").classList.add("gone");
  const f = $("#flash"); f.classList.remove("go"); void f.offsetWidth; f.classList.add("go");
  setStress(-1);
  const box = $("#crash"); box.hidden = false; box.innerHTML = "";
  const b = document.createElement("b"), s = document.createElement("span");
  b.textContent = rider.id === "titan" ? t("crashTitanH") : t("crashH");
  s.textContent = rider.id === "titan" ? t("crashTitanP") : t("crashP", vName(rider), fmt(rider.rated));
  const btn = document.createElement("button"); btn.textContent = t("backToSurface"); btn.addEventListener("click", () => { box.hidden = true; scrollTo({ top: 0, behavior: "smooth" }); });
  box.append(b, s, btn);
  setTimeout(() => { box.hidden = true; }, 9000);
}
function resetCrash(){ crashed = false; $("#sub").classList.remove("gone"); $("#crash").hidden = true; }
function updateRider(){
  const sub = $("#sub"), st = $("#vesselStatus");
  if (!rider) { sub.hidden = true; st.hidden = true; setStress(-1); return; }
  sub.hidden = false; st.hidden = false;
  $("#subIcon").textContent = rider.icon; $("#subName").textContent = vName(rider);
  sub.style.visibility = depth > 0 && scrollY < dive.offsetTop + dive.offsetHeight - innerHeight * .6 ? "visible" : "hidden";
  const fail = failDepth(rider), warn = warnDepth(rider);
  if (depth >= fail) {
    crash(); setStress(-1);
    st.className = "vessel-status lost";
    st.textContent = rider.id === "titan" ? t("titanLostHud") : t("failHud", fmt(rider.rated));
    return;
  }
  if (crashed && depth < fail * 0.97) resetCrash();
  const level = depth <= warn ? -1 : (depth - warn) / (fail - warn);
  setStress(level);
  sub.classList.toggle("danger", level > 0);
  const over = depth > rider.rated, pct = Math.round(Math.max(0, level) * 100);
  st.className = "vessel-status " + (level > 0 || over ? "over" : "ok");
  st.innerHTML = "";
  st.append(level > 0 ? (over ? t("deeperThan", vName(rider), fmt(rider.rated), pct) : t("creaking", pct)) : t("withinRated", vName(rider), fmt(rider.rated)));
  if (level > 0) { const bar = document.createElement("span"); bar.className = "stress"; const i = document.createElement("i"); i.style.width = pct + "%"; bar.append(i); st.append(bar); }
}
$("#vessel").addEventListener("change", e => { rider = VESSELS.find(v => v.id === e.target.value) || null; resetCrash(); makeCracks(); $("#sub").classList.remove("danger"); update(); });
addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
addEventListener("resize", () => { declutter(); update(); resizeCanvas(); });

/* ---------- particles ---------- */
const cv = $("#particles"), ctx = cv.getContext("2d");
let W, Hh, parts = [];
function resizeCanvas(){ W = cv.width = innerWidth; Hh = cv.height = innerHeight; parts = Array.from({ length: Math.min(160, W * Hh / 9000) }, () => ({ x: Math.random() * W, y: Math.random() * Hh, s: Math.random() * 2 + .5, v: Math.random() * .4 + .1, ph: Math.random() * 6 })); }
resizeCanvas();
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
function drawParticles(time){
  ctx.clearRect(0, 0, W, Hh);
  const deep = depth > 1000, mid = depth > 150;
  for (const p of parts) {
    if (!reduce) { p.y += deep || mid ? p.v * .4 : -p.v * 1.5; p.x += Math.sin(time / 1500 + p.ph) * .15; }
    if (p.y < -5) p.y = Hh + 5; if (p.y > Hh + 5) p.y = -5;
    if (deep) { const glow = Math.sin(time / 700 + p.ph * 3) > .96; ctx.fillStyle = glow ? "rgba(120,255,230,.9)" : "rgba(200,220,255,.18)"; ctx.beginPath(); ctx.arc(p.x, p.y, glow ? p.s * 1.8 : p.s * .7, 0, 7); ctx.fill(); }
    else if (mid) { ctx.fillStyle = "rgba(230,240,255,.35)"; ctx.fillRect(p.x, p.y, p.s, p.s); }
    else { ctx.strokeStyle = "rgba(255,255,255,.45)"; ctx.beginPath(); ctx.arc(p.x, p.y, p.s * 1.6, 0, 7); ctx.stroke(); }
  }
  requestAnimationFrame(drawParticles);
}
requestAnimationFrame(drawParticles);

/* ---------- swimming creatures ---------- */
const POOLS = [
  [0, 200, [["🐠", 3, 26, 40], ["🐟", 3, 26, 44], ["🐡", 1, 30, 40], ["🐬", 1, 54, 80], ["🐢", 1, 40, 56], ["🦈", 2, 70, 120], ["🐙", .5, 34, 44]]],
  [200, 1000, [["🐟", 3, 20, 34], ["🦑", 2, 34, 60], ["🦈", 1.5, 70, 110], ["🪼", 2, 26, 40]]],
  [1000, 4000, [["🪼", 3, 26, 44], ["🦑", 2, 40, 80], ["🐙", 1, 30, 46], ["🐋", .6, 110, 170], ["🐟", 2, 18, 28], ["🦈", .4, 80, 120]]],
  [4000, 6000, [["🦐", 3, 16, 26], ["🪼", 2, 22, 34], ["🐟", 1, 18, 26]]],
  [6000, 11000, [["🦐", 3, 12, 20], ["🐟", .6, 16, 24]]]
];
const creatureBox = $("#creatures");
const zoneIndex = d => POOLS.findIndex(p => d >= p[0] && d < p[1]);
let lastSpawn = 0;
function pickCreature(d){
  const pool = POOLS.find(p => d >= p[0] && d < p[1])?.[2] || POOLS[4][2];
  const list = pool.filter(([e]) => !(e === "🐋" && d > 2200));
  let r = Math.random() * list.reduce((a, c) => a + c[1], 0);
  for (const c of list) { r -= c[1]; if (r <= 0) return c; }
  return list[0];
}
function spawnCreature(){
  const [emoji, , min, max] = pickCreature(depth);
  const el = document.createElement("div"), i = document.createElement("i");
  const size = min + Math.random() * (max - min), right = Math.random() < .5;
  const y = Math.random() * innerHeight * .85 + innerHeight * .05, drift = (Math.random() - .5) * 120;
  el.className = "creature" + (right ? " flip" : ""); el.dataset.zone = zoneIndex(depth);
  el.style.fontSize = size + "px";
  el.style.setProperty("--x0", (right ? -size * 2 : innerWidth + size) + "px"); el.style.setProperty("--x1", (right ? innerWidth + size : -size * 2) + "px");
  el.style.setProperty("--y0", y + "px"); el.style.setProperty("--y1", (y + drift) + "px");
  el.style.setProperty("--wig", (1 + Math.random() * 1.5) + "s");
  const speed = emoji === "🦈" ? 9 : emoji === "🐬" ? 7 : emoji === "🪼" ? 26 : emoji === "🐋" ? 22 : 14;
  el.style.animation = `swim ${speed * (0.7 + Math.random() * .6)}s linear forwards`;
  const deep = Math.min(1, depth / 1500);
  el.style.filter = depth > 1000 ? `brightness(${.55 - deep * .1}) drop-shadow(0 0 6px rgba(110,255,230,.7))` : `brightness(${1 - deep * .5})`;
  i.textContent = emoji; el.append(i);
  el.addEventListener("animationend", e => { if (e.target === el) el.remove(); });
  creatureBox.append(el);
}
function creatureLoop(time){
  const on = $("#fishOpt").checked && !reduce;
  const inDive = depth > 2 && scrollY < dive.offsetTop + dive.offsetHeight - innerHeight * .4 && on;
  const density = depth < 200 ? 650 : depth < 1000 ? 900 : depth < 4000 ? 1400 : 2200;
  if (inDive && time - lastSpawn > density && creatureBox.childElementCount < 14) { lastSpawn = time; spawnCreature(); }
  if (!on && creatureBox.childElementCount) creatureBox.innerHTML = "";
  const zi = String(zoneIndex(depth));
  for (const c of creatureBox.children) if (c.dataset.zone !== zi && !c.dataset.leaving) { c.dataset.leaving = 1; c.style.transition = "opacity .8s"; c.style.opacity = 0; setTimeout(() => c.remove(), 800); }
  requestAnimationFrame(creatureLoop);
}
requestAnimationFrame(creatureLoop);

/* ---------- pressure lab ---------- */
const labHull = $("#hull"), shards = $("#shards"), arrows = $("#arrows");
for (let i = 0; i < 12; i++) { const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.dataset.a = i / 12 * Math.PI * 2; arrows.append(p); }
for (let i = 0; i < 14; i++) { const s = document.createElementNS("http://www.w3.org/2000/svg", "path"); s.setAttribute("d", "M0,-5 L4,3 L-3,4 Z"); s.dataset.a = Math.random() * Math.PI * 2; shards.append(s); }
function setArrows(strength){
  for (const p of arrows.children) {
    const a = +p.dataset.a, r1 = 96, r0 = 96 - 10 - strength * 26, c = Math.cos(a), s = Math.sin(a);
    const x1 = 100 + c * r1, y1 = 100 + s * r1, x0 = 100 + c * r0, y0 = 100 + s * r0, hx = -c * 5, hy = -s * 5, px = -s * 4, py = c * 4;
    p.setAttribute("d", `M${x1},${y1} L${x0},${y0} M${x0 - hx + px},${y0 - hy + py} L${x0},${y0} L${x0 - hx - px},${y0 - hy - py}`);
    p.style.opacity = .35 + strength * .65;
  }
}
let implodeAnim = null;
function implode(){
  cancelAnimationFrame(implodeAnim);
  const t0 = performance.now();
  (function frame(now){
    const k = Math.min(1, (now - t0) / 260);
    labHull.setAttribute("r", 46 * (1 - k * .92)); $("#window").setAttribute("r", 14 * (1 - k));
    shards.setAttribute("opacity", k > .5 ? Math.max(0, 1 - (k - .5) * 2.2) : 0);
    for (const s of shards.children) { const a = +s.dataset.a, r = 20 + k * 60; s.setAttribute("transform", `translate(${100 + Math.cos(a) * r},${100 + Math.sin(a) * r}) rotate(${k * 400})`); }
    if (k < 1) implodeAnim = requestAnimationFrame(frame);
  })(t0);
}
function resetHull(){ cancelAnimationFrame(implodeAnim); labHull.setAttribute("r", 46); $("#window").setAttribute("r", 14); shards.setAttribute("opacity", 0); }
const LIKE_KG = [1, 80, 1500, 6000, 40000, 150000, 400000];
let lastState = "";
function updateLab(){
  const v = VESSELS.find(x => x.id === $("#labVessel").value) || VESSELS[1], d = +$("#labDepth").value;
  $("#labDepthOut").textContent = fmt(d) + " m";
  const atm = pressureAtm(d), gauge = RHO * G * d, tonnes = gauge * Math.PI * 0.25 ** 2 / G / 1000;
  $("#labP").textContent = `${fmt(atm)} atm · ${fmt(atm * 1.01325)} bar`;
  $("#labF").textContent = `${fmt(tonnes)} ${t("tonnes")}`;
  const kg = tonnes * 1000; let li = 0; LIKE_KG.forEach((w, i) => { if (kg >= w) li = i; });
  $("#labLike").textContent = kg < 1 ? t("almostNothing") : `${fmt(kg / LIKE_KG[li])} × ${t("like")[li]}`;
  $("#labRated").textContent = `${fmt(v.rated)} m${v.kind === "est" ? " " + t("estimate") : ""}`;
  setArrows(Math.min(1, Math.log10(atm) / Math.log10(1100)));
  let state, text;
  if (v.lostAt && d >= v.lostAt) { state = "lost"; text = t("labTitan"); }
  else if (d <= v.rated) { state = "ok"; text = t("labOk", vName(v)); }
  else if (d <= v.rated * 1.25) { state = "over"; text = t("labOver"); }
  else { state = "lost"; text = t("labLost"); }
  const el = $("#labStatus"); el.className = state; el.textContent = text;
  labHull.style.fill = state === "ok" ? "#d9e6f2" : state === "over" ? "#f3e2b0" : "#f0b4b4";
  if (state === "lost" && lastState !== "lost") implode(); else if (state !== "lost") resetHull();
  lastState = state;
}
$("#labVessel").addEventListener("change", () => { lastState = ""; updateLab(); });
$("#labDepth").addEventListener("input", updateLab);
$("#replay").addEventListener("click", () => { $("#labVessel").value = "titan"; $("#labDepth").value = 3800; lastState = ""; $("#lab").scrollIntoView({ behavior: "smooth" }); setTimeout(updateLab, 500); });

/* ---------- bar chart ---------- */
function buildBars(){
  const rows = [...VESSELS.map(v => [vName(v), v.rated, v.id === "titan" ? "titan" : "", v.kind === "est" ? "~" : ""]), ...ANIMALS_FOR_BARS.map(([d, n]) => [n[lang], d, "animal", ""])].sort((a, b) => a[1] - b[1]);
  const box = $("#bars"); box.innerHTML = "";
  for (const [name, d, cls, pre] of rows) {
    const r = document.createElement("div"); r.className = "bar " + cls; r.title = `${name}: ${pre}${fmt(d)} m`;
    const n = document.createElement("span"); n.textContent = name;
    const tr = document.createElement("span"); tr.className = "track"; const f = document.createElement("i"); f.className = "fill"; f.style.width = (d / MAX * 100) + "%"; tr.append(f);
    const val = document.createElement("span"); val.className = "val"; val.textContent = `${pre}${fmt(d)} m`;
    r.append(n, tr, val); box.append(r);
  }
}

/* ---------- start ---------- */
makeCracks();
applyLanguage();
window.__ocean = { get depth(){ return depth; }, pAt, dive, setLang: l => { lang = l; applyLanguage(); } };

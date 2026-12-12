"use strict";
const $ = s => document.querySelector(s);
const MAX = 10935; // Challenger Deep, metres (approx.)
const RHO = 1025, G = 9.81, ATM = 101325;
const pressureAtm = d => 1 + RHO * G * d / ATM;            // absolute pressure in atmospheres
const kgPerCm2 = d => pressureAtm(d) * 1.0332;             // 1 atm ≈ 1.033 kg-force per cm²
const fmt = n => Math.round(n).toLocaleString("en-US").replace(/,/g, " ");

/* depth ↔ scroll: more room near the surface, where most things happen */
const EXP = 1.9;
const depthAt = p => MAX * Math.pow(Math.min(1, Math.max(0, p)), EXP);
const pAt = d => Math.pow(d / MAX, 1 / EXP);

/* ---------- data ---------- */
const ZONES = [
  [0, "Sunlight zone", "Epipelagic · 0–200 m. Enough light for plants and algae, so most ocean life lives here."],
  [200, "Twilight zone", "Mesopelagic · 200–1 000 m. Faint blue light, no plants. Many animals make their own light."],
  [1000, "Midnight zone", "Bathypelagic · 1 000–4 000 m. Total darkness apart from bioluminescence. Around 4 °C."],
  [4000, "Abyssal zone", "Abyssopelagic · 4 000–6 000 m. Near freezing, vast muddy plains cover much of the planet."],
  [6000, "Hadal zone", "Hadalpelagic · 6 000–11 000 m. Deep ocean trenches; only a few hundred people-dives have ever reached it."]
];
const LIFE = [
  [5, "🐬", "Dolphins and coral reefs", "Most reefs grow in the top 30 m."],
  [40, "🤿", "Recreational scuba limit", "Around 40 m for trained sport divers."],
  [150, "🐟", "Tuna and sharks", "Hunting in the sunlit water."],
  [332, "🏅", "Scuba depth record", "332 m (2014), using many hours of decompression."],
  [500, "🦑", "Lanternfish and squid", "Lanternfish rise toward the surface at night to feed."],
  [800, "🐙", "Giant squid", "Usually found roughly 300–1 000 m down."],
  [1500, "🎣", "Anglerfish", "Uses a glowing lure to attract prey in the dark."],
  [2000, "🐋", "Sperm whales hunting", "They dive to around 2 000 m to catch squid."],
  [2992, "🐳", "Deepest mammal dive", "A Cuvier's beaked whale was recorded at 2 992 m."],
  [3800, "⚓", "Wreck of the Titanic", "Lies about 3 800 m down in the North Atlantic."],
  [4500, "🥒", "Sea cucumbers and tripod fish", "Common on the abyssal plains."],
  [8336, "🐠", "Deepest fish ever filmed", "A snailfish at 8 336 m (2022) in the Izu–Ogasawara Trench."],
  [8849, "🏔️", "If Mount Everest stood here", "It is 8 849 m tall: its peak would still be 2 km under water."],
  [10935, "🕳️", "Challenger Deep, Mariana Trench", "The deepest known point of the ocean, about 10 900–11 000 m."]
];
// rated depth = what the vessel was built/certified for (or the record it reached)
const VESSELS = [
  { id: "sub", icon: "🛥️", name: "Military submarine", rated: 450, note: "Real test depths are secret; a few hundred metres is a common public estimate.", kind: "est" },
  { id: "titan", icon: "🟡", name: "Titan (OceanGate)", rated: 4000, note: "Claimed design depth ~4 000 m. Imploded in 2023 on a dive to ~3 800 m.", kind: "titan", lostAt: 3800 },
  { id: "alvin", icon: "🔵", name: "Alvin (USA)", rated: 6500, note: "Research submersible, upgraded in 2022 to reach 6 500 m." },
  { id: "shinkai", icon: "⚪", name: "Shinkai 6500 (Japan)", rated: 6500, note: "Research submersible rated to 6 500 m." },
  { id: "jiaolong", icon: "🐉", name: "Jiaolong (China)", rated: 7062, note: "Reached 7 062 m in the Mariana Trench in 2012." },
  { id: "trieste", icon: "🎈", name: "Trieste (1960)", rated: 10916, note: "First crewed dive to the Challenger Deep, 1960." },
  { id: "dc", icon: "🟢", name: "Deepsea Challenger (2012)", rated: 10908, note: "Solo dive to the Challenger Deep, 2012." },
  { id: "lf", icon: "🔺", name: "Limiting Factor", rated: 10935, note: "Built and certified for repeated dives to full ocean depth (2019)." }
];
const ANIMALS_FOR_BARS = [["Scuba record", 332], ["Sperm whale", 2000], ["Cuvier's beaked whale", 2992], ["Snailfish (deepest fish)", 8336]];

/* ---------- build the dive track ---------- */
const dive = $("#dive");
function addMarker(depth, cls, html, emoji){
  const m = document.createElement("div");
  m.className = "marker " + cls;
  const f = pAt(depth) * 100;
  m.style.top = `calc(${f}% - ${f}vh)`; // same mapping as update(): the depth is read 46% down the screen
  const d = document.createElement("div"); d.className = "depth"; d.textContent = fmt(depth) + " m";
  const b = document.createElement("div"); b.className = "body"; b.innerHTML = html;
  if (emoji) b.dataset.emoji = emoji;
  m.append(d, b); dive.append(m);
}
for (const [d, name, text] of ZONES) addMarker(d + (d ? 0 : 2), "zone", `<b>${name}</b><span>${text}</span>`);
for (const [d, emoji, title, text] of LIFE) addMarker(d, "life", `<b data-emoji="${emoji}">${emoji} ${title}</b><span>${text}</span>`);
for (const v of VESSELS) if (v.id !== "sub") addMarker(v.rated, "vessel" + (v.id === "titan" ? " titan" : ""), `<b>${v.icon} ${v.name}: ${fmt(v.rated)} m</b><span>${v.note}</span>`);
addMarker(450, "vessel", `<b>🛥️ Military submarines: ~300–600 m</b><span>Exact depths are secret.</span>`);
// spread markers that would overlap
const ms = [...dive.querySelectorAll(".marker")];
function declutter(){
  let lastBottom = -Infinity;
  ms.sort((a, b) => a.offsetTop - b.offsetTop);
  for (const m of ms) {
    const want = m.offsetTop;
    const y = Math.max(want, lastBottom + m.offsetHeight / 2 + 8);
    m.style.transform = `translateY(calc(-50% + ${y - want}px))`;
    lastBottom = y + m.offsetHeight / 2;
  }
}

/* vessel pickers */
for (const sel of [$("#vessel"), $("#labVessel")]) for (const v of VESSELS) { const o = document.createElement("option"); o.value = v.id; o.textContent = `${v.icon} ${v.name}`; sel.append(o); }
$("#labVessel").value = "titan";

/* ---------- colours by depth ---------- */
const STOPS = [[0, [79, 179, 232]], [50, [30, 120, 190]], [200, [14, 62, 120]], [1000, [5, 22, 48]], [4000, [2, 8, 18]], [11000, [0, 0, 3]]];
function colorAt(d){
  for (let i = 1; i < STOPS.length; i++) if (d <= STOPS[i][0]) {
    const [d0, c0] = STOPS[i - 1], [d1, c1] = STOPS[i], t = (d - d0) / (d1 - d0);
    return c0.map((c, k) => Math.round(c + (c1[k] - c) * t));
  }
  return STOPS[STOPS.length - 1][1];
}
const tempAt = d => d < 50 ? 20 - d * .05 : d < 200 ? 17.5 - (d - 50) * .05 : d < 1000 ? 10 - (d - 200) * .007 : d < 4000 ? 4.4 - (d - 1000) * .0006 : 2.5 - (d - 4000) * .00012;
const lightAt = d => 100 * Math.exp(-d / 30); // rough: clear ocean water

/* ---------- scroll → depth ---------- */
let depth = 0, rider = null, imploded = false;
function update(){
  const top = dive.offsetTop, h = dive.offsetHeight - innerHeight;
  const p = (scrollY + innerHeight * .46 - top) / h;
  depth = Math.max(0, Math.min(MAX, depthAt(p)));
  const [r, g, b] = colorAt(depth);
  document.body.style.backgroundColor = `rgb(${r},${g},${b})`;
  $("#depth").textContent = fmt(depth);
  const z = [...ZONES].reverse().find(z => depth >= z[0]);
  $("#zone").textContent = depth < 1 ? "Surface" : z[1];
  const atm = pressureAtm(depth);
  $("#pressure").textContent = `${atm < 10 ? atm.toFixed(1) : fmt(atm)} atm`;
  $("#kg").textContent = `${kgPerCm2(depth) < 10 ? kgPerCm2(depth).toFixed(1) : fmt(kgPerCm2(depth))} kg`;
  $("#temp").textContent = `~${tempAt(depth).toFixed(depth < 1000 ? 0 : 1)} °C`;
  const l = lightAt(depth);
  $("#light").textContent = l >= 1 ? `${Math.round(l)} %` : l > 1e-9 ? "almost none" : "none";
  $("#hudMarker").style.left = (pAt(depth) * 100) + "%";
  $("#hud").classList.toggle("away", scrollY > dive.offsetTop + dive.offsetHeight - innerHeight * .9);
  updateRider();
}
function updateRider(){
  const sub = $("#sub"), st = $("#vesselStatus");
  if (!rider) { sub.hidden = true; st.hidden = true; return; }
  sub.hidden = false; st.hidden = false;
  $("#subIcon").textContent = rider.icon; $("#subName").textContent = rider.name;
  const inDive = depth > 0 && scrollY < dive.offsetTop + dive.offsetHeight - innerHeight * .6;
  sub.style.visibility = inDive ? "visible" : "hidden";
  const over = depth > rider.rated;
  const lost = rider.lostAt && depth >= rider.lostAt;
  if (lost) {
    if (!imploded) { imploded = true; sub.classList.add("gone"); }
    st.className = "vessel-status lost"; st.textContent = `Titan was lost near this depth on 18 June 2023. Its hull imploded in milliseconds.`;
  } else {
    if (imploded) { imploded = false; sub.classList.remove("gone"); }
    sub.classList.toggle("danger", over);
    st.className = "vessel-status " + (over ? "over" : "ok");
    st.textContent = over ? `⚠ Deeper than ${rider.name} was built for (${fmt(rider.rated)} m).` : `✓ Within ${rider.name}'s rated depth (${fmt(rider.rated)} m).`;
  }
}
$("#vessel").addEventListener("change", e => { rider = VESSELS.find(v => v.id === e.target.value) || null; imploded = false; $("#sub").classList.remove("gone", "danger"); update(); });
addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
addEventListener("resize", () => { declutter(); update(); resizeCanvas(); });

/* ---------- particles: bubbles near the surface, marine snow deeper, glowing specks in the dark ---------- */
const cv = $("#particles"), ctx = cv.getContext("2d");
let W, Hh, parts = [];
function resizeCanvas(){ W = cv.width = innerWidth; Hh = cv.height = innerHeight; parts = Array.from({ length: Math.min(160, W * Hh / 9000) }, () => ({ x: Math.random() * W, y: Math.random() * Hh, s: Math.random() * 2 + .5, v: Math.random() * .4 + .1, ph: Math.random() * 6 })); }
resizeCanvas();
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
function drawParticles(t){
  ctx.clearRect(0, 0, W, Hh);
  const deep = depth > 1000, mid = depth > 150;
  for (const p of parts) {
    if (!reduce) { p.y += deep || mid ? p.v * .4 : -p.v * 1.5; p.x += Math.sin(t / 1500 + p.ph) * .15; }
    if (p.y < -5) p.y = Hh + 5; if (p.y > Hh + 5) p.y = -5;
    if (deep) { const glow = Math.sin(t / 700 + p.ph * 3) > .96; ctx.fillStyle = glow ? "rgba(120,255,230,.9)" : "rgba(200,220,255,.18)"; ctx.beginPath(); ctx.arc(p.x, p.y, glow ? p.s * 1.8 : p.s * .7, 0, 7); ctx.fill(); }
    else if (mid) { ctx.fillStyle = "rgba(230,240,255,.35)"; ctx.fillRect(p.x, p.y, p.s, p.s); }
    else { ctx.strokeStyle = "rgba(255,255,255,.45)"; ctx.beginPath(); ctx.arc(p.x, p.y, p.s * 1.6, 0, 7); ctx.stroke(); }
  }
  requestAnimationFrame(drawParticles);
}
requestAnimationFrame(drawParticles);

/* ---------- pressure lab ---------- */
const labHull = $("#hull"), shards = $("#shards"), arrows = $("#arrows");
for (let i = 0; i < 12; i++) { // pressure arrows pointing inward
  const a = i / 12 * Math.PI * 2, p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.dataset.a = a; arrows.append(p);
}
for (let i = 0; i < 14; i++) { const s = document.createElementNS("http://www.w3.org/2000/svg", "path"); s.setAttribute("d", "M0,-5 L4,3 L-3,4 Z"); s.dataset.a = Math.random() * Math.PI * 2; shards.append(s); }
function setArrows(strength){
  for (const p of arrows.children) {
    const a = +p.dataset.a, r1 = 96, r0 = 96 - 10 - strength * 26, c = Math.cos(a), s = Math.sin(a);
    const x1 = 100 + c * r1, y1 = 100 + s * r1, x0 = 100 + c * r0, y0 = 100 + s * r0;
    const hx = -c * 5, hy = -s * 5, px = -s * 4, py = c * 4;
    p.setAttribute("d", `M${x1},${y1} L${x0},${y0} M${x0 - hx + px},${y0 - hy + py} L${x0},${y0} L${x0 - hx - px},${y0 - hy - py}`);
    p.style.opacity = .35 + strength * .65;
  }
}
let implodeAnim = null;
function implode(){
  cancelAnimationFrame(implodeAnim);
  const t0 = performance.now();
  (function frame(t){
    const k = Math.min(1, (t - t0) / 260);           // the collapse itself (slowed down a lot to be visible)
    labHull.setAttribute("r", 46 * (1 - k * .92));
    $("#window").setAttribute("r", 14 * (1 - k));
    shards.setAttribute("opacity", k > .5 ? Math.max(0, 1 - (k - .5) * 2.2) : 0);
    for (const s of shards.children) { const a = +s.dataset.a, r = 20 + k * 60; s.setAttribute("transform", `translate(${100 + Math.cos(a) * r},${100 + Math.sin(a) * r}) rotate(${k * 400})`); }
    if (k < 1) implodeAnim = requestAnimationFrame(frame);
  })(t0);
}
function resetHull(){ cancelAnimationFrame(implodeAnim); labHull.setAttribute("r", 46); $("#window").setAttribute("r", 14); shards.setAttribute("opacity", 0); }
const LIKE = [[1, "a bag of sugar"], [80, "an adult person"], [1500, "a car"], [6000, "an elephant"], [40000, "a loaded truck"], [150000, "a blue whale"], [400000, "a jumbo jet"]];
let lastState = "";
function updateLab(){
  const v = VESSELS.find(x => x.id === $("#labVessel").value), d = +$("#labDepth").value;
  $("#labDepthOut").textContent = fmt(d) + " m";
  const atm = pressureAtm(d), gauge = RHO * G * d; // water pressure above the inside air pressure
  const area = Math.PI * 0.25 ** 2, tonnes = gauge * area / G / 1000;
  $("#labP").textContent = `${fmt(atm)} atm · ${fmt(atm * 1.01325)} bar`;
  $("#labF").textContent = `${fmt(tonnes)} tonnes`;
  const kg = tonnes * 1000, like = [...LIKE].reverse().find(l => kg >= l[0]) || LIKE[0];
  $("#labLike").textContent = kg < 1 ? "almost nothing" : `${fmt(kg / like[0])} × ${like[1]}`;
  $("#labRated").textContent = `${fmt(v.rated)} m${v.kind === "est" ? " (estimate)" : ""}`;
  setArrows(Math.min(1, Math.log10(atm) / Math.log10(1100)));
  let state, text;
  if (v.lostAt && d >= v.lostAt) { state = "lost"; text = "Titan's hull failed at about this depth in 2023 (illustration below)."; }
  else if (d <= v.rated) { state = "ok"; text = `Within what ${v.name} was built for.`; }
  else if (d <= v.rated * 1.25) { state = "over"; text = "Beyond the rated depth: no longer safe, even if the hull might still hold for now."; }
  else { state = "lost"; text = "Far beyond the rated depth: the hull would be expected to fail (illustration)."; }
  const el = $("#labStatus"); el.className = state; el.textContent = text;
  labHull.style.fill = state === "ok" ? "#d9e6f2" : state === "over" ? "#f3e2b0" : "#f0b4b4";
  if (state === "lost" && lastState !== "lost") implode(); else if (state !== "lost") resetHull();
  lastState = state;
}
$("#labVessel").addEventListener("change", () => { lastState = ""; updateLab(); });
$("#labDepth").addEventListener("input", updateLab);
$("#replay").addEventListener("click", () => { $("#labVessel").value = "titan"; $("#labDepth").value = 3800; lastState = ""; $("#lab").scrollIntoView({ behavior: "smooth" }); setTimeout(updateLab, 500); });

/* ---------- bar chart ---------- */
const rows = [...VESSELS.map(v => [v.name, v.rated, v.id === "titan" ? "titan" : "", v.kind === "est" ? "~" : ""]), ...ANIMALS_FOR_BARS.map(([n, d]) => [n, d, "animal", ""])].sort((a, b) => a[1] - b[1]);
for (const [name, d, cls, pre] of rows) {
  const r = document.createElement("div"); r.className = "bar " + cls;
  r.innerHTML = `<span></span><span class="track"><i class="fill" style="width:${d / MAX * 100}%"></i></span><span class="val">${pre}${fmt(d)} m</span>`;
  r.firstChild.textContent = name; r.title = `${name}: ${pre}${fmt(d)} m`;
  $("#bars").append(r);
}

/* start */
requestAnimationFrame(() => { declutter(); update(); updateLab(); });
window.__ocean = { get depth(){ return depth; }, pAt, dive };

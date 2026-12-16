import * as THREE from "../_kit/vendor/three.module.min.js";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const { STR, BODIES } = window.I18N;
let lang = (localStorage.getItem("kit-lang") || localStorage.getItem("solar:lang")) || ((navigator.language || "").toLowerCase().startsWith("sv") ? "sv" : "en");
const t = (k, ...a) => { const v = STR[lang][k]; return typeof v === "function" ? v(...a) : v; };
const fmt = (n, d = 0) => n.toLocaleString(lang === "sv" ? "sv-SE" : "en-US", { maximumFractionDigits: d, minimumFractionDigits: d });

/* ---------- planet positions: JPL "approximate positions of the planets" (J2000 elements + rates per century, 1800–2050) ---------- */
// a (AU), e, I, L, long. perihelion ϖ, long. ascending node Ω — then rates per Julian century
const EL = {
  mercury: [[0.38709927, 0.20563593, 7.00497902, 252.25032350, 77.45779628, 48.33076593], [0.00000037, 0.00001906, -0.00594749, 149472.67411175, 0.16047689, -0.12534081]],
  venus:   [[0.72333566, 0.00677672, 3.39467605, 181.97909950, 131.60246718, 76.67984255], [0.00000390, -0.00004107, -0.00078890, 58517.81538729, 0.00268329, -0.27769418]],
  earth:   [[1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0], [0.00000562, -0.00004392, -0.01294668, 35999.37244981, 0.32327364, 0]],
  mars:    [[1.52371034, 0.09339410, 1.84969142, -4.55343205, -23.94362959, 49.55953891], [0.00001847, 0.00007882, -0.00813131, 19140.30268499, 0.44441088, -0.29257343]],
  jupiter: [[5.20288700, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909], [-0.00011607, -0.00013253, -0.00183714, 3034.74612775, 0.21252668, 0.20469106]],
  saturn:  [[9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448], [-0.00125060, -0.00050991, 0.00193609, 1222.49362201, -0.41897216, -0.28867794]],
  uranus:  [[19.18916464, 0.04725744, 0.77263783, 313.23810451, 170.95427630, 74.01692503], [-0.00196176, -0.00004397, -0.00242939, 428.48202785, 0.40805281, 0.04240589]],
  neptune: [[30.06992276, 0.00859048, 1.77004347, -55.12002969, 44.96476227, 131.78422574], [0.00026291, 0.00005105, 0.00035372, 218.45945325, -0.32241464, -0.00508664]]
};
const D2R = Math.PI / 180;
const jd = date => date.getTime() / 86400000 + 2440587.5;
function helio(name, date){ // heliocentric ecliptic coordinates in AU
  const T = (jd(date) - 2451545) / 36525, [e0, r] = EL[name];
  const [a, e, I, L, wb, O] = e0.map((v, i) => v + r[i] * T);
  const w = wb - O; let M = ((L - wb) % 360 + 540) % 360 - 180;
  const Mr = M * D2R; let E = Mr + e * Math.sin(Mr);
  for (let k = 0; k < 8; k++) E -= (E - e * Math.sin(E) - Mr) / (1 - e * Math.cos(E)); // Kepler's equation
  const xp = a * (Math.cos(E) - e), yp = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const cw = Math.cos(w * D2R), sw = Math.sin(w * D2R), cO = Math.cos(O * D2R), sO = Math.sin(O * D2R), cI = Math.cos(I * D2R), sI = Math.sin(I * D2R);
  return new THREE.Vector3(
    (cw * cO - sw * sO * cI) * xp + (-sw * cO - cw * sO * cI) * yp,
    (cw * sO + sw * cO * cI) * xp + (-sw * sO + cw * cO * cI) * yp,
    (sw * sI) * xp + (cw * sI) * yp);
}

/* ---------- scene ---------- */
const canvas = $("#scene");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, 1, .01, 20000);
scene.add(new THREE.AmbientLight(0x404a60, .5));
const sunLight = new THREE.PointLight(0xfff2dd, 3, 0, 0); scene.add(sunLight);

// distances: "compressed" (sqrt) so all planets fit, or true (linear)
let trueScale = false;
const SC = 30; // scene units per AU (true) / per sqrt(AU) (compressed)
const sceneR = au => trueScale ? au * SC : Math.sqrt(au) * SC * 1.6;
const toScene = v => { const r = v.length(), s = r ? sceneR(r) / r : 0; return new THREE.Vector3(v.x * s, v.z * s, -v.y * s); };
// sizes are exaggerated (otherwise planets would be invisible dots)
const visR = km => Math.max(.35, Math.cbrt(km / 1000) * .55);

/* procedural planet textures */
function tex(name){
  const c = document.createElement("canvas"); c.width = 256; c.height = 128; const g = c.getContext("2d");
  const pal = { mercury: ["#8d8681", "#6e6a66"], venus: ["#e3c98d", "#c9a96a"], earth: ["#2f6db3", "#3b8a4c"], mars: ["#c1502e", "#8e3b22"], jupiter: ["#d9b58a", "#a8714a", "#efe1c6"], saturn: ["#e6d29a", "#c7a865", "#f1e6c2"], uranus: ["#9fe1e8", "#8ad0da"], neptune: ["#4a6fe0", "#3550b8"], moon: ["#aaa", "#888"], sun: ["#ffcf57", "#ff9f1c"] }[name];
  g.fillStyle = pal[0]; g.fillRect(0, 0, 256, 128);
  let seed = name.length * 977; const r = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  if (["jupiter", "saturn", "uranus", "neptune"].includes(name)) {
    for (let y = 0; y < 128; y += 4 + Math.floor(r() * 8)) { g.fillStyle = pal[Math.floor(r() * pal.length)]; g.globalAlpha = .35 + r() * .5; g.fillRect(0, y, 256, 3 + r() * 8); }
    if (name === "jupiter") { g.globalAlpha = .85; g.fillStyle = "#b5523b"; g.beginPath(); g.ellipse(170, 78, 16, 8, 0, 0, 7); g.fill(); }
  } else if (name === "earth") {
    g.fillStyle = pal[1]; for (let i = 0; i < 14; i++) { g.globalAlpha = .9; g.beginPath(); g.ellipse(r() * 256, 20 + r() * 88, 10 + r() * 30, 6 + r() * 16, r() * 3, 0, 7); g.fill(); }
    g.fillStyle = "#fff"; g.globalAlpha = .9; g.fillRect(0, 0, 256, 7); g.fillRect(0, 121, 256, 7);
  } else {
    for (let i = 0; i < 160; i++) { g.fillStyle = pal[1]; g.globalAlpha = r() * .5; g.beginPath(); g.arc(r() * 256, r() * 128, 1 + r() * 7, 0, 7); g.fill(); }
  }
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx;
}
const bodies = {};
const sun = new THREE.Mesh(new THREE.SphereGeometry(3.2, 48, 32), new THREE.MeshBasicMaterial({ map: tex("sun") }));
scene.add(sun); bodies.sun = { mesh: sun, name: "sun" };
const glowTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d"), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,210,120,.9)"); gr.addColorStop(.35, "rgba(255,170,60,.35)"); gr.addColorStop(1, "rgba(255,150,40,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false })); glow.scale.setScalar(16); scene.add(glow);

const ORDER = ["mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune"];
const TILT = { mercury: .03, venus: 177.4, earth: 23.4, mars: 25.2, jupiter: 3.1, saturn: 26.7, uranus: 97.8, neptune: 28.3 };
for (const n of ORDER) {
  const B = BODIES[n], g = new THREE.Group();
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(visR(B.d), 40, 24), new THREE.MeshStandardMaterial({ map: tex(n), roughness: .9 }));
  g.add(mesh); g.rotation.z = TILT[n] * D2R; scene.add(g);
  if (n === "saturn") {
    const rg = new THREE.RingGeometry(visR(B.d) * 1.3, visR(B.d) * 2.3, 96);
    const pos = rg.attributes.position, uv = rg.attributes.uv;
    for (let i = 0; i < pos.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(pos, i); uv.setXY(i, (v.length() - visR(B.d) * 1.3) / (visR(B.d)), 0); }
    const rc = document.createElement("canvas"); rc.width = 128; rc.height = 1; const rgc = rc.getContext("2d");
    for (let x = 0; x < 128; x++) { rgc.fillStyle = `rgba(230,210,160,${(.25 + .6 * Math.abs(Math.sin(x * .3)) * (x > 70 && x < 78 ? .1 : 1)).toFixed(2)})`; rgc.fillRect(x, 0, 1, 1); }
    const ring = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(rc), transparent: true, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; g.add(ring);
  }
  bodies[n] = { mesh, group: g, name: n };
}
// the Moon (simplified circular orbit, 27.32 days)
const moon = new THREE.Mesh(new THREE.SphereGeometry(.28, 24, 16), new THREE.MeshStandardMaterial({ map: tex("moon") }));
scene.add(moon); bodies.moon = { mesh: moon, name: "moon" };

/* orbits */
const orbitLines = new THREE.Group(); scene.add(orbitLines);
function buildOrbits(date){
  orbitLines.clear();
  for (const n of ORDER) {
    const days = BODIES[n].year, pts = [];
    for (let i = 0; i <= 256; i++) pts.push(toScene(helio(n, new Date(date.getTime() + (i / 256) * days * 86400000))));
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: n === "earth" ? 0x5aa0ff : 0x3a4870, transparent: true, opacity: .8 }));
    line.userData.planet = n; orbitLines.add(line);
  }
}
/* asteroid belt (2.2–3.3 AU) */
const belt = (() => {
  const n = 2500, p = new Float32Array(n * 3); let s = 7;
  const r = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const base = []; for (let i = 0; i < n; i++) base.push([2.2 + r() * 1.1, r() * Math.PI * 2, (r() - .5) * .15]);
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p, 3));
  const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0x8c8676, size: .18 }));
  pts.userData.base = base; scene.add(pts); return pts;
})();
function placeBelt(daysSinceJ2000){
  const p = belt.geometry.attributes.position.array, base = belt.userData.base;
  for (let i = 0; i < base.length; i++) {
    const [a, ang, z] = base[i], th = ang + daysSinceJ2000 / (365.25 * Math.pow(a, 1.5)) * Math.PI * 2;
    const v = toScene(new THREE.Vector3(Math.cos(th) * a, Math.sin(th) * a, z)); p[i * 3] = v.x; p[i * 3 + 1] = v.y; p[i * 3 + 2] = v.z;
  }
  belt.geometry.attributes.position.needsUpdate = true;
}
/* stars */
{ const n = 3000, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const v = new THREE.Vector3().randomDirection().multiplyScalar(4000 + Math.random() * 3000); p.set([v.x, v.y, v.z], i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p, 3));
  scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false }))); }

/* ---------- time ---------- */
let simDate = new Date(), speed = 1, lastOrbitBuild = 0;
const AU_KM = 149597870.7, C_KM_S = 299792.458;
function setSpeed(v){ speed = v; $$("[data-speed]").forEach(b => b.classList.toggle("on", +b.dataset.speed === v)); $("#rate").textContent = t("rate", v); }
$$("[data-speed]").forEach(b => b.addEventListener("click", () => setSpeed(+b.dataset.speed)));
$("#today").addEventListener("click", () => { simDate = new Date(); buildOrbits(simDate); });
$("#dateInput").addEventListener("change", e => { const d = new Date(e.target.value + "T12:00:00Z"); if (!isNaN(d)) { simDate = d; buildOrbits(simDate); } });
const fmtDate = d => d.toLocaleDateString(lang === "sv" ? "sv-SE" : "en-GB", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

/* ---------- camera: orbit around a focus point ---------- */
let yaw = .6, pitch = .55, dist = 160, focus = "sun", focusPos = new THREE.Vector3(), targetDist = 160;
const ptrs = new Map(); let pinch = null, moved = false;
canvas.addEventListener("pointerdown", e => { canvas.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = false; $("#hint").style.opacity = 0; });
canvas.addEventListener("pointermove", e => {
  if (!ptrs.has(e.pointerId)) return; const pr = ptrs.get(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (ptrs.size === 2) { const [a, b] = [...ptrs.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch) targetDist = clampD(targetDist * pinch / d); pinch = d; moved = true; return; }
  const dx = e.clientX - pr.x, dy = e.clientY - pr.y; if (Math.abs(dx) + Math.abs(dy) > 2) moved = true;
  yaw -= dx * .006; pitch = Math.max(-1.45, Math.min(1.45, pitch + dy * .005));
});
const up = e => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = null; };
canvas.addEventListener("pointerup", e => { if (!moved) pick(e); up(e); }); canvas.addEventListener("pointercancel", up);
canvas.addEventListener("wheel", e => { e.preventDefault(); targetDist = clampD(targetDist * (1 + e.deltaY * .0012)); }, { passive: false });
canvas.addEventListener("dblclick", () => select("sun", true));
const clampD = d => Math.max(3, Math.min(trueScale ? 2600 : 600, d));
const ray = new THREE.Raycaster();
function pick(e){
  const v = new THREE.Vector2(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(v, camera);
  // generous hit test: nearest body whose screen position is within 28 px of the click
  let best = null, bestD = 28;
  for (const [n, b] of Object.entries(bodies)) { const p = b.mesh.getWorldPosition(new THREE.Vector3()).project(camera); if (p.z > 1) continue;
    const d = Math.hypot((p.x + 1) / 2 * innerWidth - e.clientX, (1 - p.y) / 2 * innerHeight - e.clientY); if (d < bestD) { bestD = d; best = n; } }
  if (best) select(best);
}

/* ---------- selection & info panel ---------- */
function select(name, zoomOut){
  focus = name;
  const r = name === "sun" ? 3.2 : bodies[name].mesh.geometry.parameters.radius;
  targetDist = zoomOut ? (trueScale ? 1400 : 160) : Math.max(4, r * 7);
  $$("#planetBtns button").forEach(b => b.classList.toggle("on", b.dataset.p === name));
  showPanel(name);
}
function showPanel(name){
  const B = BODIES[name]; if (!B) return;
  $("#panel").hidden = false;
  $("#pName").textContent = B[lang]; $("#pType").textContent = t("types")[B.type];
  const rows = [[t("diameter"), `${fmt(B.d)} km`]];
  if (B.a) rows.push([t("distance"), `${fmt(B.a, 2)} ${t("au")} · ${fmt(B.a * AU_KM / 1e6)} ${t("millionKm")}`]);
  if (B.year) rows.push([t("year"), B.year > 1000 ? `${fmt(B.year / 365.25, 1)} ${t("years")}` : `${fmt(B.year, 1)} ${t("days")}`]);
  if (B.rot) { const h = Math.abs(B.rot); rows.push([t("day"), (h > 48 ? `${fmt(h / 24, 1)} ${t("days")}` : `${Math.floor(h)} ${t("hours")} ${Math.round((h % 1) * 60)} ${t("min")}`) + (B.rot < 0 ? " " + t("retro") : "")]); }
  if (B.moons) rows.push([t("moons"), B.moons]);
  rows.push([t("temp"), B.temp[lang]], [t("gravity"), fmt(B.g, 2)]);
  $("#pFacts").innerHTML = ""; for (const [k, v] of rows) { const dt = document.createElement("dt"), dd = document.createElement("dd"); dt.textContent = k; dd.textContent = v; $("#pFacts").append(dt, dd); }
  $("#pFun").textContent = name === "sun" ? `${t("sunRole")} ${B.fun[lang]}` : B.fun[lang];
  updateLive();
}
function updateLive(){
  if ($("#panel").hidden || !EL[focus]) { $("#pLive").hidden = true; return; }
  const p = helio(focus, simDate), e = helio("earth", simDate), dSun = p.length(), dEarth = focus === "earth" ? 0 : p.distanceTo(e);
  const light = dEarth * AU_KM / C_KM_S, lm = Math.floor(light / 60), ls = Math.round(light % 60);
  $("#pLive").hidden = false;
  $("#pLive").innerHTML = `<div>${t("fromSun")}: <b>${fmt(dSun, 3)} ${t("au")}</b></div>` + (focus === "earth" ? "" : `<div>${t("fromEarth")}: <b>${fmt(dEarth * AU_KM / 1e6)} ${t("millionKm")}</b></div><div>${t("light")}: <b>${lm >= 60 ? `${Math.floor(lm / 60)} ${t("hours")} ${lm % 60} ${t("min")}` : `${lm} ${t("min")} ${ls} ${t("s")}`}</b></div>`);
}
$("#closePanel").addEventListener("click", () => { $("#panel").hidden = true; });

/* planet buttons & labels */
const labelEls = {};
for (const n of ["sun", ...ORDER, "moon"]) {
  const s = document.createElement("span"); s.addEventListener("click", () => select(n)); $("#labels").append(s); labelEls[n] = s;
  if (n !== "moon") { const b = document.createElement("button"); b.dataset.p = n; b.addEventListener("click", () => select(n)); $("#planetBtns").append(b); }
}
$("#tOrbits").addEventListener("change", e => orbitLines.visible = e.target.checked);
$("#tBelt").addEventListener("change", e => belt.visible = e.target.checked);
$("#tTrue").addEventListener("change", e => { trueScale = e.target.checked; buildOrbits(simDate); targetDist = focus === "sun" ? (trueScale ? 1400 : 160) : targetDist; });

/* ---------- language ---------- */
function applyLang(){
  document.documentElement.lang = lang; document.title = t("h1");
  $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  for (const [n, el] of Object.entries(labelEls)) el.textContent = BODIES[n][lang];
  $$("#planetBtns button").forEach(b => b.textContent = BODIES[b.dataset.p][lang]);
  setSpeed(speed); if (!$("#panel").hidden) showPanel(focus);
}
$$("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("solar:lang", lang); localStorage.setItem("kit-lang", lang); applyLang(); }));

/* ---------- loop ---------- */
function resize(){ renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); }
addEventListener("resize", resize); resize();
let last = performance.now(), liveTimer = 0;
function tick(now){
  const dt = Math.min(.1, (now - last) / 1000); last = now;
  simDate = new Date(simDate.getTime() + speed * dt * 86400000);
  if (simDate.getUTCFullYear() < 1800) simDate = new Date(Date.UTC(1800, 0, 1)); if (simDate.getUTCFullYear() > 2200) simDate = new Date(Date.UTC(2200, 0, 1)); // elements are only good for roughly 1800–2050
  const days = jd(simDate) - 2451545;
  for (const n of ORDER) { bodies[n].group.position.copy(toScene(helio(n, simDate))); bodies[n].mesh.rotation.y += dt * speed * (24 / BODIES[n].rot) * .2; }
  const ma = days / 27.32166 * Math.PI * 2, ep = bodies.earth.group.position;
  moon.position.set(ep.x + Math.cos(ma) * 2.2, ep.y + Math.sin(ma) * .2, ep.z - Math.sin(ma) * 2.2);
  sun.rotation.y += dt * .05;
  if (belt.visible) placeBelt(days);
  if (now - lastOrbitBuild > 4000 && Math.abs(speed) >= 30) { buildOrbits(simDate); lastOrbitBuild = now; } // orbits slowly precess
  $("#date").textContent = fmtDate(simDate);
  liveTimer += dt; if (liveTimer > .25) { liveTimer = 0; updateLive(); }
  // camera follows the selected body
  const target = focus === "sun" ? new THREE.Vector3() : bodies[focus].mesh.getWorldPosition(new THREE.Vector3());
  focusPos.lerp(target, focusPos.distanceTo(target) > 50 ? .2 : .35);
  dist += (targetDist - dist) * Math.min(1, dt * 4);
  camera.position.set(Math.cos(pitch) * Math.sin(yaw), Math.sin(pitch), Math.cos(pitch) * Math.cos(yaw)).multiplyScalar(dist).add(focusPos);
  camera.lookAt(focusPos);
  // labels
  const show = $("#tLabels").checked;
  for (const [n, el] of Object.entries(labelEls)) {
    const p = bodies[n].mesh.getWorldPosition(new THREE.Vector3()).project(camera);
    const vis = show && p.z < 1 && (n !== "moon" || focus === "earth" || focus === "moon" || dist < 40);
    el.style.display = vis ? "" : "none"; el.classList.toggle("sel", n === focus);
    if (vis) { el.style.left = ((p.x + 1) / 2 * innerWidth) + "px"; el.style.top = ((1 - p.y) / 2 * innerHeight) + "px"; }
  }
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
buildOrbits(simDate); applyLang(); requestAnimationFrame(tick);
window.__solar = { helio, select, get date(){ return simDate; }, set date(d){ simDate = d; buildOrbits(d); }, setSpeed };

import * as THREE from "../_kit/vendor/three.module.min.js";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const { STR, CONTENT, CRACK } = window.I18N;
const fmt = (n, d = 0) => n.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d }).replace(/,/g, " ");

/* ---------- language ---------- */
let lang = (localStorage.getItem("kit-lang") || localStorage.getItem("titan:lang")) || ((navigator.language || "").toLowerCase().startsWith("sv") ? "sv" : "en");
const t = (k, ...a) => { const v = STR[lang][k]; return typeof v === "function" ? v(...a) : v; };
function applyLang(){
  document.documentElement.lang = lang; document.title = t("title");
  $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $("#content").innerHTML = CONTENT[lang]; // static text shipped with the page
  $("#stats").innerHTML = [["statDepthV", "statDepth"], ["statPressV", "statPress"], ["statTimeV", "statTime"], ["statPeopleV", "statPeople"]].map(([v, l]) => `<div class="stat"><b>${t(v)}</b><span>${t(l)}</span></div>`).join("");
  for (const L of LABELS) L.el.textContent = t(L.key);
  $("#crackText").innerHTML = CRACK[lang]; // static text shipped with the page
  updateDepth(); updateLab(); updateCrackCalc(); if (!sim.running) renderLog();
}
$$("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("titan:lang", lang); localStorage.setItem("kit-lang", lang); applyLang(); }));

/* ---------- renderer ---------- */
const stage = $("#stage"), canvas = $("#scene");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.localClippingEnabled = true;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x041021, 18, 50);
const camera = new THREE.PerspectiveCamera(40, 1, 0.05, 100);
scene.add(new THREE.HemisphereLight(0xbfe3ff, 0x0b1a2e, 1.1));
const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(4, 6, 5); scene.add(key);
const rim = new THREE.DirectionalLight(0x66bbff, 1.2); rim.position.set(-6, 2, -4); scene.add(rim);

/* ---------- materials ---------- */
function weave(){
  const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d");
  g.fillStyle = "#1a1c20"; g.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 16) for (let x = 0; x < 128; x += 16) {
    const on = ((x + y) / 16) % 2 === 0, gr = g.createLinearGradient(x, y, on ? x + 16 : x, on ? y : y + 16);
    gr.addColorStop(0, "#2b2e35"); gr.addColorStop(.5, "#40444d"); gr.addColorStop(1, "#24272d");
    g.fillStyle = gr; g.fillRect(x + 1, y + 1, 14, 14);
  }
  const tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(10, 4); tex.colorSpace = THREE.SRGBColorSpace; return tex;
}
const cut = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0); // removes the half facing the camera in cut-away view
const mats = {
  carbon: new THREE.MeshStandardMaterial({ map: weave(), roughness: .45, metalness: .3 }),
  carbonIn: new THREE.MeshStandardMaterial({ color: 0x3a3f48, roughness: .8, side: THREE.BackSide }),
  titanium: new THREE.MeshStandardMaterial({ color: 0xb9c2cc, roughness: .3, metalness: .9 }),
  white: new THREE.MeshStandardMaterial({ color: 0xe9edf2, roughness: .6, metalness: .1 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x23272e, roughness: .7 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0x9fd8ff, roughness: .05, transmission: .6, transparent: true, opacity: .55, thickness: .2 }),
  floor: new THREE.MeshStandardMaterial({ color: 0x55606e, roughness: .9 }),
  sensor: new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x0a5a2a, roughness: .5 }),
  debris: new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: .6, metalness: .3 }),
  person: new THREE.MeshStandardMaterial({ color: 0x8aa4c8, roughness: .9 }),
  ruler: new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: .5 })
};
const clippable = [mats.carbon, mats.carbonIn, mats.titanium, mats.white, mats.dark, mats.floor, mats.sensor, mats.person, mats.glass];

/* ---------- the model (metres; the long axis is x, front is +x) ---------- */
const sub = new THREE.Group(); scene.add(sub);
const R = 0.85, Rin = 0.72, L = 2.5;           // outer radius, inner radius (~127 mm wall), length of the carbon cylinder
const hullOuterGeo = new THREE.CylinderGeometry(R, R, L, 72, 24, true).rotateZ(Math.PI / 2);
const hullInnerGeo = new THREE.CylinderGeometry(Rin, Rin, L, 72, 24, true).rotateZ(Math.PI / 2);
const hullOuter = new THREE.Mesh(hullOuterGeo, mats.carbon), hullInner = new THREE.Mesh(hullInnerGeo, mats.carbonIn);
const hull = new THREE.Group(); hull.add(hullOuter, hullInner); sub.add(hull);
const origOuter = hullOuterGeo.attributes.position.array.slice(), origInner = hullInnerGeo.attributes.position.array.slice();

function ring(x){ const m = new THREE.Mesh(new THREE.CylinderGeometry(R + .05, R + .05, .16, 72, 1, true).rotateZ(Math.PI / 2), mats.titanium); m.position.x = x; return m; }
const ringF = ring(L / 2), ringA = ring(-L / 2); sub.add(ringF, ringA);
function cap(front){
  const g = new THREE.Group();
  const dome = new THREE.Mesh(new THREE.SphereGeometry(R + .02, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2).rotateZ(front ? -Math.PI / 2 : Math.PI / 2), mats.titanium);
  g.add(dome);
  if (front) { const win = new THREE.Mesh(new THREE.CircleGeometry(.24, 40).rotateY(Math.PI / 2), mats.glass); win.position.x = R + .03; g.add(win); g.userData.win = win; }
  g.position.x = front ? L / 2 + .08 : -L / 2 - .08;
  return g;
}
const capF = cap(true), capA = cap(false); sub.add(capF, capA);

// outer frame: skids, a white tail cone with thrusters, a top rail and a front bumper
const frame = new THREE.Group(); sub.add(frame);
for (const z of [-.62, .62]) { const s = new THREE.Mesh(new THREE.BoxGeometry(5.6, .12, .16), mats.dark); s.position.set(-.3, -1.02, z); frame.add(s);
  for (const x of [-1.6, 0, 1.6]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(.1, .32, .1), mats.dark); leg.position.set(x, -.84, z); frame.add(leg); } }
const tail = new THREE.Mesh(new THREE.CylinderGeometry(.85, .45, 1.3, 40, 1, true).rotateZ(Math.PI / 2), mats.white); tail.position.x = -2.65; frame.add(tail);
const tailEnd = new THREE.Mesh(new THREE.CircleGeometry(.45, 32).rotateY(-Math.PI / 2), mats.white); tailEnd.position.x = -3.3; frame.add(tailEnd);
const thrusters = new THREE.Group(); frame.add(thrusters);
for (const [y, z] of [[.75, .75], [.75, -.75], [-.45, .85], [-.45, -.85]]) {
  const duct = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .34, 24, 1, true).rotateZ(Math.PI / 2), mats.dark); duct.position.set(-2.95, y, z);
  const hub = new THREE.Mesh(new THREE.SphereGeometry(.06, 12, 8), mats.titanium); hub.position.copy(duct.position);
  thrusters.add(duct, hub);
}
const rail = new THREE.Mesh(new THREE.BoxGeometry(4.6, .08, .5), mats.white); rail.position.set(-.4, .98, 0); frame.add(rail);
const bumper = new THREE.Mesh(new THREE.TorusGeometry(.55, .04, 8, 40).rotateY(Math.PI / 2), mats.dark); bumper.position.x = 2.45; frame.add(bumper);
const sensors = new THREE.Group(); sub.add(sensors);
for (const [x, z] of [[.4, .3], [-.5, -.35], [1, -.2]]) { const s = new THREE.Mesh(new THREE.BoxGeometry(.1, .04, .1), mats.sensor); s.position.set(x, Math.sqrt(R * R - z * z) + .02, z); sensors.add(s); }
// cabin floor (visible in cut-away and x-ray)
const floor = new THREE.Mesh(new THREE.BoxGeometry(L + .3, .04, 1.1), mats.floor); floor.position.y = -.45; sub.add(floor);
// five anonymous seated figures (simple shapes, no likeness), to show how little room there was
const people = new THREE.Group(); sub.add(people);
function seated(x, z, faceAngle){
  const g = new THREE.Group();
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(.14, .3, 4, 12), mats.person); torso.position.y = -.14;
  const head = new THREE.Mesh(new THREE.SphereGeometry(.1, 16, 12), mats.person); head.position.y = .16;
  const legs = new THREE.Mesh(new THREE.CapsuleGeometry(.07, .42, 4, 8).rotateZ(Math.PI / 2), mats.person); legs.position.set(.26, -.36, 0);
  g.add(torso, head, legs); g.position.set(x, 0, z); g.rotation.y = faceAngle; return g;
}
people.add(seated(-.95, 0, 0), seated(-.25, .36, -Math.PI / 2), seated(-.25, -.36, Math.PI / 2), seated(.45, .36, -Math.PI / 2), seated(.45, -.36, Math.PI / 2));
// a 1.8 m height ruler beside the vessel
const ruler = new THREE.Group(); scene.add(ruler);
const bar = new THREE.Mesh(new THREE.BoxGeometry(.05, 1.8, .05), mats.ruler); bar.position.y = -1.1 + .9; ruler.add(bar);
for (let i = 0; i <= 6; i++) { const tick = new THREE.Mesh(new THREE.BoxGeometry(.14, .015, .015), mats.ruler); tick.position.y = -1.1 + i * .3; ruler.add(tick); }
ruler.position.set(.3, 0, 1.55); ruler.visible = false;
sub.position.x = .3;

/* ---------- pressure arrows ---------- */
const arrows = new THREE.Group(); scene.add(arrows);
const arrowList = [];
for (let i = 0; i < 10; i++) for (const x of [-1, 0, 1]) {
  const a = i / 10 * Math.PI * 2, dir = new THREE.Vector3(0, -Math.cos(a), -Math.sin(a));
  const arr = new THREE.ArrowHelper(dir, new THREE.Vector3(x * .9 + .3, Math.cos(a) * 1.9, Math.sin(a) * 1.9), .8, 0x4cc3ff, .2, .12);
  arr.userData = { a, x }; arrows.add(arr); arrowList.push(arr);
}
for (const s of [-1, 1]) { const arr = new THREE.ArrowHelper(new THREE.Vector3(-s, 0, 0), new THREE.Vector3(s * 3.1 + .3, 0, 0), .8, 0x4cc3ff, .2, .12); arr.userData = { end: s }; arrows.add(arr); arrowList.push(arr); }

/* ---------- labels ---------- */
const LABELS = [
  { key: "lblHull", pos: [0, .95, .3] }, { key: "lblCapF", pos: [2.0, .55, 0] }, { key: "lblRing", pos: [-1.0, .97, -.2], obj: ringA },
  { key: "lblCapA", pos: [-1.6, .7, .2] }, { key: "lblThr", pos: [-2.95, 1.05, .75] }, { key: "lblSkid", pos: [1.2, -1.05, .62] },
  { key: "lblSensor", pos: [.7, .9, .3] }, { key: "lblPeople", pos: [-.25, .25, 0], inside: true, people: true }, { key: "lblCabin", pos: [.3, -.42, 0], inside: true },
  { key: "lblRuler", pos: [0, .85, 1.55], ruler: true }
];
for (const L of LABELS) { L.el = document.createElement("span"); $("#labels").append(L.el); L.v = new THREE.Vector3(...L.pos); }
function updateLabels(){
  const show = $("#showLabels").checked && !imploding && !done;
  const r = stage.getBoundingClientRect(), placed = [];
  for (const L of LABELS) {
    const visible = show && (!L.inside || view !== "normal") && (!L.people || people.visible) && (!L.ruler || ruler.visible);
    if (!visible) { L.el.style.opacity = 0; continue; }
    const w = (L.ruler ? L.v.clone().add(new THREE.Vector3(.3, 0, 0)) : L.v.clone().applyMatrix4(sub.matrixWorld)).project(camera);
    const x = (w.x + 1) / 2 * r.width, y = (1 - w.y) / 2 * r.height, wd = L.el.offsetWidth || 120;
    // hide a label if it would overlap one already placed (earlier labels win)
    const clash = placed.some(q => Math.abs(q.y - y) < 24 && Math.abs(q.x - x) < (q.w + wd) / 2 + 4);
    const on = w.z <= 1 && !clash;
    if (on) placed.push({ x, y, w: wd });
    L.el.style.opacity = on ? 1 : 0;
    L.el.style.left = x + "px"; L.el.style.top = y + "px";
  }
}

/* ---------- views ---------- */
let view = "normal";
function setView(v){
  view = v; $$("[data-view]").forEach(b => b.classList.toggle("on", b.dataset.view === v));
  for (const m of clippable) { m.clippingPlanes = v === "cutaway" ? [cut] : []; m.needsUpdate = true; }
  const xray = v === "xray";
  for (const m of [mats.carbon, mats.titanium, mats.white, mats.dark]) { m.transparent = xray; m.opacity = xray ? .22 : 1; m.depthWrite = !xray; m.needsUpdate = true; }
  mats.carbonIn.visible = !xray; floor.visible = v !== "normal"; syncPeople();
}
$$("[data-view]").forEach(b => b.addEventListener("click", () => setView(b.dataset.view)));
function syncPeople(){ people.visible = $("#showPeople").checked && view !== "normal" && !imploding && !done && !crack.active; }
$("#showPeople").addEventListener("change", () => { syncPeople(); if ($("#showPeople").checked && view === "normal") setView("cutaway"); });
$("#showScale").addEventListener("change", e => ruler.visible = e.target.checked);

/* ---------- orbit controls ---------- */
let yaw = .7, pitch = .28, dist = 9.5, lastUser = 0, userZoomed = false;
const pointers = new Map(); let pinch = null;
stage.addEventListener("pointerdown", e => { stage.setPointerCapture(e.pointerId); pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); $("#hint").style.opacity = 0; });
stage.addEventListener("pointermove", e => {
  if (!pointers.has(e.pointerId)) return;
  const prev = pointers.get(e.pointerId); pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 2) { const [a, b] = [...pointers.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch) { dist = Math.min(26, Math.max(4, dist * pinch / d)); userZoomed = true; } pinch = d; return; }
  yaw -= (e.clientX - prev.x) * .008; pitch = Math.max(-1.2, Math.min(1.3, pitch + (e.clientY - prev.y) * .006)); lastUser = performance.now();
});
const up = e => { pointers.delete(e.pointerId); if (pointers.size < 2) pinch = null; };
stage.addEventListener("pointerup", up); stage.addEventListener("pointercancel", up);
stage.addEventListener("wheel", e => { e.preventDefault(); dist = Math.min(26, Math.max(4, dist * (1 + e.deltaY * .001))); userZoomed = true; }, { passive: false });

/* ---------- depth and pressure ---------- */
const RHO = 1025, G = 9.81;
const AREA = 2 * Math.PI * R * L + 4 * Math.PI * R * R; // simple model: cylinder + two hemispheres ≈ 22 m²
let depthOverride = null;
function updateDepth(over){
  if (over !== undefined) depthOverride = over;
  const d = depthOverride ?? +$("#depth").value, gauge = RHO * G * d, atm = 1 + gauge / 101325;
  $("#depthOut").textContent = fmt(d) + " m";
  const perCm = atm * 1.0332, totalT = gauge * AREA / G / 1000;
  const total = totalT >= 1e6 ? `${fmt(totalT / 1e6, 1)} ${t("mtonnes")}` : `${fmt(totalT)} ${t("tonnes")}`;
  const st = d >= 3700 && d <= 3900 ? ["lost", t("stLost")] : d >= 3000 && d < 3700 ? ["risk", t("stRisk")] : ["ok", t("stOk")];
  $("#readout").innerHTML = `<dl><dt>${t("rdDepth")}</dt><dd>${fmt(d)} m</dd><dt>${t("rdPress")}</dt><dd>${fmt(atm, atm < 10 ? 1 : 0)} atm</dd><dt>${t("rdPerCm")}</dt><dd>${fmt(perCm, perCm < 10 ? 1 : 0)} kg</dd><dt>${t("rdTotal")}</dt><dd>${total}</dd></dl><div class="st ${st[0]}">${st[1]}</div>${phaseHtml}`;
  const calc = $("#physicsCalc");
  if (calc) calc.innerHTML = `<div class="calc"><div><b>${fmt(atm, 0)} atm</b><span>${t("rdPress")} @ ${fmt(d)} m</span></div><div><b>${fmt(perCm, 0)} kg</b><span>${t("rdPerCm")}</span></div><div><b>${total}</b><span>${t("rdTotal")}</span></div></div>`;
  // arrows: longer and redder with pressure
  const k = Math.min(1, Math.log10(atm) / Math.log10(400));
  const col = new THREE.Color().setHSL(.55 - .55 * k, .9, .55);
  for (const a of arrowList) { a.setLength(.3 + k * .55, .14 + k * .08, .08 + k * .05); a.setColor(col);
    if (a.userData.end) a.position.x = a.userData.end * (2.9 + k * .55) + .3;
    else { const rr = 1.2 + k * .55; a.position.y = Math.cos(a.userData.a) * rr; a.position.z = Math.sin(a.userData.a) * rr; } }
  arrows.visible = $("#showArrows").checked && !imploding && !done && !crack.active;
  // a faint warm tint on the hull near the depth where Titan was lost
  if (!imploding) mats.carbon.emissive.setRGB(k > .9 ? (k - .9) * .5 : 0, k > .9 ? (k - .9) * .1 : 0, 0);
}
let phaseHtml = "";
$("#depth").addEventListener("input", () => { if (!imploding && !sim.running) { depthOverride = null; updateDepth(); } });
$("#showArrows").addEventListener("change", e => arrows.visible = e.target.checked);

/* ---------- implosion (illustration) ---------- */
let imploding = false, done = false, tStart = 0, slow = 300;
const DURATION_MS = 40; // illustrative event time line in milliseconds
const debris = new THREE.Group(); scene.add(debris);
const bubbles = new THREE.Group(); scene.add(bubbles);
let pieces = [], bubbleCloud = null, crackSeed = 0;
function noise(a, b){ return Math.sin(a * 3.1 + crackSeed) * .5 + Math.sin(b * 2.3 + a * 1.7 + crackSeed * 2) * .5; }
function deformHull(p){ // p = 0..1 collapse
  for (const [geo, orig] of [[hullOuterGeo, origOuter], [hullInnerGeo, origInner]]) {
    const pos = geo.attributes.position.array;
    for (let i = 0; i < pos.length; i += 3) {
      const x = orig[i], y = orig[i + 1], z = orig[i + 2], ang = Math.atan2(z, y);
      // the failure starts on one side and spreads; ends near the rings collapse a little later
      const side = (Math.cos(ang - 1.1) + 1) / 2, endFactor = 1 - Math.pow(Math.abs(x) / (L / 2), 4) * .5;
      const local = Math.min(1, Math.max(0, p * 1.6 - (1 - side) * .6 + noise(ang, x) * .12)) * endFactor;
      const s = 1 - local * .88;
      pos[i] = x * (1 - local * .25); pos[i + 1] = y * s; pos[i + 2] = z * s;
    }
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals();
  }
}
function startImplosion(atDepth = 3800){
  if (imploding) return;
  resetModel();
  $("#depth").value = Math.min(4000, atDepth); updateDepth(atDepth);
  imploding = true; done = false; tStart = performance.now(); slow = +$("#slow").value; crackSeed = Math.random() * 10;
  $("#implodeBtn").disabled = true; $("#spin").checked = false; arrows.visible = false; people.visible = false;
}
function makeDebris(){
  pieces = [];
  for (let i = 0; i < 160; i++) {
    const m = new THREE.Mesh(new THREE.TetrahedronGeometry(.04 + Math.random() * .12), i % 4 === 0 ? mats.white : i % 5 === 0 ? mats.titanium : mats.debris);
    const ang = Math.random() * Math.PI * 2, x = (Math.random() - .5) * L;
    m.position.set(x + .3, Math.cos(ang) * .3, Math.sin(ang) * .3);
    const v = new THREE.Vector3(x * .8, Math.cos(ang), Math.sin(ang)).normalize().multiplyScalar(1.5 + Math.random() * 3);
    m.userData = { v, spin: new THREE.Vector3(Math.random(), Math.random(), Math.random()).multiplyScalar(6) };
    debris.add(m); pieces.push(m);
  }
  const n = 500, g = new THREE.BufferGeometry(), p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { p[i * 3] = (Math.random() - .5) * 2.4 + .3; p[i * 3 + 1] = (Math.random() - .5) * .8; p[i * 3 + 2] = (Math.random() - .5) * .8; }
  g.setAttribute("position", new THREE.BufferAttribute(p, 3));
  bubbleCloud = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xdff4ff, size: .06, transparent: true, opacity: .8, depthWrite: false }));
  bubbles.add(bubbleCloud);
}
let flashed = false, debrisMade = false, prevMs = 0;
function stepImplosion(now){
  const ms = (now - tStart) / slow * 1000 / 1000; // elapsed real ms of the event
  const e = Math.min(DURATION_MS, ms * 1); const dt = Math.max(0, e - prevMs); prevMs = e;
  // phases (ms): 0–4 failure starts, 4–10 collapse, 10–14 compression, 14–40 debris
  const collapse = Math.min(1, Math.max(0, (e - 2) / 8));
  deformHull(collapse);
  const shake = e < 10 ? Math.min(1, e / 4) * .03 : 0; sub.position.set(.3 + (Math.random() - .5) * shake, (Math.random() - .5) * shake, 0);
  // end caps and rings are pushed off as the cylinder collapses
  const pop = Math.max(0, (e - 8) / 32);
  capF.position.x = L / 2 + .08 + pop * 2.6; capF.rotation.z = -pop * 1.4; capF.position.y = -pop * .6;
  capA.position.x = -L / 2 - .08 - pop * 2.0; capA.rotation.z = pop * 1.1; capA.position.y = -pop * .8;
  ringF.position.x = L / 2 + pop * 1.4; ringA.position.x = -L / 2 - pop * 1.2;
  frame.position.y = -pop * .6; frame.rotation.x = pop * .25;
  // compressed air flashes and glows
  if (e >= 10 && !flashed) { flashed = true; const f = $("#flash"); f.classList.remove("go"); void f.offsetWidth; f.classList.add("go"); }
  mats.carbon.emissive.setRGB(e > 9 && e < 16 ? 1.2 * (1 - Math.abs(e - 12) / 4) : 0, e > 9 && e < 16 ? .35 * (1 - Math.abs(e - 12) / 4) : 0, 0);
  if (e >= 11 && !debrisMade) { debrisMade = true; makeDebris(); sensors.visible = false; floor.visible = false; }
  if (debrisMade) {
    const drag = Math.exp(-dt * .08);
    for (const m of pieces) { m.userData.v.multiplyScalar(drag); m.position.addScaledVector(m.userData.v, dt * .02); m.position.y -= dt * .004; m.rotation.x += m.userData.spin.x * dt * .01; m.rotation.y += m.userData.spin.y * dt * .01; }
    const p = bubbleCloud.geometry.attributes.position.array;
    for (let i = 0; i < p.length; i += 3) { p[i + 1] += dt * .02 * (1 + (i % 7) / 7); p[i] *= 1 + dt * .004; p[i + 2] *= 1 + dt * .004; }
    bubbleCloud.geometry.attributes.position.needsUpdate = true;
    bubbleCloud.material.opacity = Math.max(0, .8 - (e - 11) / 40);
    hull.scale.setScalar(Math.max(.25, 1 - (e - 11) / 30));
  }
  const phase = e < 4 ? 0 : e < 10 ? 1 : e < 14 ? 2 : 3;
  phaseHtml = `<div class="phase">${t("phases")[phase]}</div>`;
  $("#clock").textContent = t("rdT", e.toFixed(1));
  updateDepth();
  if (e >= DURATION_MS) { imploding = false; done = true; $("#implodeBtn").disabled = false; }
}
function resetModel(){
  imploding = false; done = false; flashed = false; debrisMade = false; prevMs = 0; phaseHtml = "";
  hullOuterGeo.attributes.position.array.set(origOuter); hullInnerGeo.attributes.position.array.set(origInner);
  for (const g of [hullOuterGeo, hullInnerGeo]) { g.attributes.position.needsUpdate = true; g.computeVertexNormals(); }
  hull.scale.setScalar(1); hull.visible = true; sensors.visible = true; floor.visible = view !== "normal";
  capF.position.set(L / 2 + .08, 0, 0); capF.rotation.set(0, 0, 0); capA.position.set(-L / 2 - .08, 0, 0); capA.rotation.set(0, 0, 0);
  ringF.position.x = L / 2; ringA.position.x = -L / 2; frame.position.set(0, 0, 0); frame.rotation.set(0, 0, 0); sub.position.set(.3, 0, 0);
  debris.clear(); bubbles.clear(); pieces = []; mats.carbon.emissive.setRGB(0, 0, 0);
  if (!crack.active) crackGroup.clear(); // runs only after the page has loaded, when crack exists
  $("#clock").textContent = ""; $("#implodeBtn").disabled = false; arrows.visible = $("#showArrows").checked; syncPeople();
}
$("#implodeBtn").addEventListener("click", () => startImplosion(3800));
$("#resetBtn").addEventListener("click", () => { resetModel(); updateDepth(); });

/* ---------- toy hull model ---------- */
const MATS = { // compressive strength (MPa), stiffness E (GPa)
  carbon: { s: 435, E: 70, fatigue: true },
  titanium: { s: 830, E: 114 },
  steel: { s: 550, E: 200 }
};
let shape = "cylinder";
const depthFromPa = p => p / (RHO * G);
function failPressure(o){ // Pa
  const m = MATS[o.mat], tt = o.t / 1000;
  const Rr = o.shape === "sphere" ? 1.05 : R;
  let yieldP, buckP;
  if (o.shape === "sphere") { yieldP = 2 * tt * m.s * 1e6 / Rr; buckP = 0.3 * 1.21 * m.E * 1e9 * (tt / Rr) ** 2; }
  else { const D = 2 * Rr, tD = tt / D; yieldP = tt * m.s * 1e6 / Rr; buckP = 0.5 * 2.42 * m.E * 1e9 / Math.pow(1 - .09, .75) * Math.pow(tD, 2.5) / (L / D - .45 * Math.sqrt(tD)); }
  let p = Math.min(yieldP, buckP);
  // invented weakening per dive for composites (metals barely change in this toy)
  const f = m.fatigue ? (1 - .45 * (1 - Math.exp(-o.dives / 35))) * (o.damage ? .85 : 1) : (1 - .0006 * o.dives) * (o.damage ? .95 : 1);
  return p * f;
}
const labOpts = () => ({ shape, mat: $("#labMat").value, t: +$("#labThick").value, dives: +$("#labDives").value, damage: $("#labDamage").checked });
function updateLab(){
  const o = labOpts(), pf = failPressure(o), dFail = depthFromPa(pf), target = +$("#simTarget").value;
  $("#labThickOut").textContent = o.t + " mm"; $("#labDivesOut").textContent = o.dives;
  $("#simTargetOut").textContent = fmt(target) + " m";
  $("#labFailOut").textContent = dFail > 12000 ? t("beyond") : `${fmt(Math.round(dFail / 10) * 10)} m`;
  const sf = pf / (RHO * G * target);
  $("#labSFOut").textContent = sf > 9.9 ? "> 9.9" : sf.toFixed(2);
  const v = $("#labVerdict"); v.className = "verdict " + (sf >= 1.5 ? "ok" : sf >= 1 ? "tight" : "fail");
  v.textContent = sf >= 1.5 ? t("vSafe") : sf >= 1 ? t("vTight") : t("vFail");
  drawChart(o, target);
}
function drawChart(o, target){
  const W = 520, H = 200, M = { l: 54, r: 14, t: 14, b: 34 }, maxD = 12000;
  const pts = []; for (let n = 0; n <= 120; n += 2) pts.push([n, Math.min(maxD, depthFromPa(failPressure({ ...o, dives: n })))]);
  const x = n => M.l + n / 120 * (W - M.l - M.r), y = d => M.t + d / maxD * (H - M.t - M.b); // depth grows downward, like the sea
  const grid = [0, 3000, 6000, 9000, 12000].map(d => `<line x1="${M.l}" x2="${W - M.r}" y1="${y(d)}" y2="${y(d)}" class="g"/><text x="${M.l - 6}" y="${y(d) + 4}" text-anchor="end">${fmt(d)}</text>`).join("");
  const xt = [0, 40, 80, 120].map(n => `<text x="${x(n)}" y="${H - 14}" text-anchor="middle">${n}</text>`).join("");
  const path = pts.map((p, i) => `${i ? "L" : "M"}${x(p[0]).toFixed(1)},${y(p[1]).toFixed(1)}`).join("");
  const cur = Math.min(maxD, depthFromPa(failPressure(o)));
  $("#labChart").setAttribute("aria-label", t("chartAria"));
  $("#labChart").innerHTML = `<svg viewBox="0 0 ${W} ${H}">${grid}${xt}
    <text x="${(W + M.l) / 2}" y="${H - 1}" text-anchor="middle" class="ax">${t("chartX")}</text>
    <text x="12" y="${H / 2}" transform="rotate(-90 12 ${H / 2})" text-anchor="middle" class="ax">${t("chartY")} (m)</text>
    <line x1="${M.l}" x2="${W - M.r}" y1="${y(target)}" y2="${y(target)}" class="tg"/><text x="${W - M.r}" y="${y(target) - 5}" text-anchor="end" class="tgl">${t("chartTarget")} ${fmt(target)} m</text>
    <path d="${path}" class="ln"/><circle cx="${x(o.dives)}" cy="${y(cur)}" r="5" class="dot"/></svg>`;
}
$$("[data-shape]").forEach(b => b.addEventListener("click", () => { shape = b.dataset.shape; $$("[data-shape]").forEach(x => x.classList.toggle("on", x === b)); updateLab(); }));
["#labMat", "#labThick", "#labDives", "#labDamage", "#simTarget"].forEach(sel => $(sel).addEventListener("input", updateLab));
$("#labTitan").addEventListener("click", () => { shape = "cylinder"; $$("[data-shape]").forEach(x => x.classList.toggle("on", x.dataset.shape === "cylinder")); $("#labMat").value = "carbon"; $("#labThick").value = 127; $("#labDives").value = 80; $("#labDamage").checked = true; $("#simTarget").value = 3800; updateLab(); });
$("#labTest").addEventListener("click", () => { $("#sim").scrollIntoView({ behavior: "smooth", block: "start" }); setTimeout(startSim, 600); });

/* ---------- sound: short creaks made with Web Audio ---------- */
let actx = null;
function creak(intensity){
  if (!$("#sound").checked) return;
  actx ||= new (window.AudioContext || window.webkitAudioContext)();
  const len = .12 + intensity * .25, buf = actx.createBuffer(1, actx.sampleRate * len, actx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) { const k = i / d.length; d[i] = (Math.random() * 2 - 1) * Math.pow(1 - k, 2) * (Math.sin(i / (30 + Math.random() * 40)) > 0 ? 1 : .3); }
  const src = actx.createBufferSource(), f = actx.createBiquadFilter(), g = actx.createGain();
  f.type = "bandpass"; f.frequency.value = 180 + Math.random() * 400; f.Q.value = 3; g.gain.value = .25 + intensity * .5;
  src.buffer = buf; src.connect(f).connect(g).connect(actx.destination); src.start();
}
function boom(){
  if (!$("#sound").checked || !actx) return;
  const len = 1.2, buf = actx.createBuffer(1, actx.sampleRate * len, actx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (actx.sampleRate * .25));
  const src = actx.createBufferSource(), f = actx.createBiquadFilter(), g = actx.createGain();
  f.type = "lowpass"; f.frequency.value = 220; g.gain.value = .9; src.buffer = buf; src.connect(f).connect(g).connect(actx.destination); src.start();
}

/* ---------- window crack: calculator ---------- */
const CABIN_M3 = 4.5, WINDOW_D = .48, CD = .6;
function crackNumbers(depth, holeMm){
  const p = RHO * G * depth, v = Math.sqrt(2 * p / RHO);                 // Bernoulli: jet speed from the pressure difference
  const A = Math.PI * (holeMm / 2000) ** 2, Q = CD * A * v;              // m³/s
  const force = p * Math.PI * (WINDOW_D / 2) ** 2 / G / 1000;            // tonnes-force on the whole window
  return { v, Q, fill: Q > 0 ? CABIN_M3 / Q : Infinity, force };
}
const dur = s => s < 1 ? "< 1 s" : s < 120 ? `${Math.round(s)} s` : s < 7200 ? `${Math.round(s / 60)} min` : `${(s / 3600).toFixed(1)} h`;
function updateCrackCalc(){
  const d = +$("#crDepth").value, h = +$("#crHole").value, n = crackNumbers(d, h);
  $("#crDepthOut").textContent = fmt(d) + " m"; $("#crHoleOut").textContent = (h < 10 ? h.toFixed(1) : fmt(h)) + " mm";
  $("#crJet").textContent = d === 0 ? "0" : `${fmt(n.v)} m/s · ${fmt(n.v * 3.6)} km/h`;
  $("#crFlow").textContent = d === 0 ? "0" : `${n.Q * 1000 < 10 ? (n.Q * 1000).toFixed(2) : fmt(n.Q * 1000)} L/s`;
  $("#crFill").textContent = d === 0 ? "–" : dur(n.fill);
  $("#crForce").textContent = `${fmt(n.force)} ${t("tonnes")}`;
  const v = $("#crVerdict");
  v.hidden = d < 50;
  v.textContent = n.fill < 30 ? t("crV3") : n.fill < 1800 ? t("crV2") : t("crV1");
}
["#crDepth", "#crHole"].forEach(sel => $(sel).addEventListener("input", updateCrackCalc));

/* ---------- window crack: 3D illustration ---------- */
const crack = { active: false, t0: 0, lines: null, jet: null, depth: 3800 };
const crackGroup = new THREE.Group(); capF.add(crackGroup); // moves with the front cap
function buildCrack(){
  crackGroup.clear();
  const pts = [], winX = R + .045;
  for (let b = 0; b < 9; b++) { // branching cracks from a point near the centre
    let y = (Math.random() - .5) * .06, z = (Math.random() - .5) * .06; const a0 = Math.random() * Math.PI * 2;
    for (let k = 0; k < 7; k++) { const a = a0 + (Math.random() - .5) * .9, l = .03 + Math.random() * .03; const ny = y + Math.cos(a) * l, nz = z + Math.sin(a) * l;
      if (Math.hypot(ny, nz) > .235) break; pts.push(winX, y, z, winX, ny, nz); y = ny; z = nz; }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3)); g.setDrawRange(0, 0);
  crack.lines = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .95 }));
  crackGroup.add(crack.lines);
  const n = 900, jp = new Float32Array(n * 3), jv = new Float32Array(n * 3);
  const jg = new THREE.BufferGeometry(); jg.setAttribute("position", new THREE.BufferAttribute(jp, 3));
  crack.jet = new THREE.Points(jg, new THREE.PointsMaterial({ color: 0xd8f3ff, size: .075, transparent: true, opacity: .95, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }));
  crack.jet.userData = { jv, n, born: 0 };
  crack.jet.frustumCulled = false; // particles start parked far away, so precomputed bounds would hide them
  for (let i = 0; i < n; i++) jp[i * 3] = 999; // parked far away until emitted
  crackGroup.add(crack.jet);
}
function startCrack(){
  if (imploding || crack.active) return;
  resetModel(); if (view === "normal") setView("cutaway");
  crack.depth = +$("#crDepth").value; $("#depth").value = Math.min(4000, crack.depth); updateDepth(crack.depth);
  buildCrack(); crack.active = true; crack.t0 = performance.now(); syncPeople(); arrows.visible = false; $("#spin").checked = false;
  $("#crackBtn").disabled = true; $("#implodeBtn").disabled = true;
}
function stepCrack(now){
  if (!crack.active) return;
  const s = (now - crack.t0) / 1000, total = crack.lines.geometry.attributes.position.count;
  crack.lines.geometry.setDrawRange(0, Math.floor(Math.min(1, s / 4) * total));
  // the jet: particles shoot in from the window centre, faster and wider as the crack grows
  const { jv, n } = crack.jet.userData, pos = crack.jet.geometry.attributes.position.array;
  const speed = Math.min(1, Math.sqrt(crack.depth / 3800)) * (1 + s * .6), spawn = Math.floor(Math.min(n, (s > .8 ? (s - .8) * 260 : 0)));
  for (let i = 0; i < spawn; i++) {
    if (pos[i * 3] > 900 || pos[i * 3] < -R * 2) { pos[i * 3] = R; pos[i * 3 + 1] = (Math.random() - .5) * .02; pos[i * 3 + 2] = (Math.random() - .5) * .02;
      const spread = .05 + s * .03; jv[i * 3] = -(2.5 + Math.random()) * speed; jv[i * 3 + 1] = (Math.random() - .5) * spread * 4; jv[i * 3 + 2] = (Math.random() - .5) * spread * 4; }
    pos[i * 3] += jv[i * 3] * .016; pos[i * 3 + 1] += jv[i * 3 + 1] * .016 - .002; pos[i * 3 + 2] += jv[i * 3 + 2] * .016;
  }
  crack.jet.geometry.attributes.position.needsUpdate = true;
  capF.position.x = L / 2 + .08 + (Math.random() - .5) * .006 * Math.min(1, s / 3);
  const phase = s < 1 ? 0 : s < 2.5 ? 1 : s < 5 ? 2 : 3;
  phaseHtml = `<div class="phase">${t("crPhases")[phase]}</div>`; updateDepth();
  $("#clock").textContent = "";
  if (s >= 5.2) {
    crack.active = false; $("#crackBtn").disabled = false;
    if (crack.depth >= 1300) { crackGroup.clear(); startImplosion(crack.depth); } // at Titan's depth the window would fail completely
    else { $("#implodeBtn").disabled = false; }
  }
}
$("#crackBtn").addEventListener("click", startCrack);
$("#crShow").addEventListener("click", () => { $(".viewer").scrollIntoView({ behavior: "smooth", block: "start" }); setTimeout(startCrack, 500); });

/* ---------- dive simulator ---------- */
const sim = { running: false, paused: false, depth: 0, time: 0, last: 0, log: [], nextMark: 500, warned: false, failDepth: Infinity };
const hms = s => `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const logMsg = msg => { sim.log.unshift({ time: sim.time, msg }); sim.log.length = Math.min(sim.log.length, 9); renderLog(); };
function renderLog(){ $("#simLog").innerHTML = ""; for (const l of sim.log) { const li = document.createElement("li"); li.textContent = `${hms(l.time)}  ${typeof l.msg === "function" ? l.msg() : l.msg}`; $("#simLog").append(li); } }
function startSim(){
  if (imploding) return;
  resetModel(); setView(view);
  const target = +$("#simTarget").value;
  Object.assign(sim, { running: true, paused: false, depth: 0, time: 0, last: performance.now(), log: [], nextMark: 500, warned: false, failDepth: depthFromPa(failPressure(labOpts())) });
  logMsg(() => t("logStart", fmt(target)));
  $("#simStart").disabled = true; $("#simPause").disabled = false; $("#simStop").disabled = false; $("#simPause").textContent = t("simPause");
  $("#spin").checked = false;
}
function stopSim(msgKey){
  sim.running = false; $("#simStart").disabled = false; $("#simPause").disabled = true; $("#simStop").disabled = true;
  if (msgKey) logMsg(() => t(msgKey));
}
$("#simStart").addEventListener("click", startSim);
$("#simPause").addEventListener("click", () => { sim.paused = !sim.paused; sim.last = performance.now(); $("#simPause").textContent = sim.paused ? t("simResume") : t("simPause"); });
$("#simStop").addEventListener("click", () => { stopSim("logStop"); depthOverride = null; updateDepth(); });
function stepSim(now){
  if (!sim.running || sim.paused) return;
  const real = Math.min(.1, (now - sim.last) / 1000); sim.last = now;
  const dt = real * +$("#simWarp").value, target = +$("#simTarget").value;
  const speed = sim.depth < target - 50 ? .5 : Math.max(.05, (target - sim.depth) / 100); // slow down near the bottom
  sim.time += dt; sim.depth = Math.min(target, sim.depth + speed * dt);
  const load = (RHO * G * sim.depth) / (RHO * G * sim.failDepth);
  $("#simTime").textContent = hms(sim.time); $("#simDepth").textContent = fmt(sim.depth) + " m";
  $("#simSpeedV").textContent = (sim.depth >= target ? 0 : speed).toFixed(2) + " m/s";
  $("#simLoad").textContent = Math.min(999, Math.round(load * 100)) + " %";
  const bar = $("#simLoadBar"); bar.style.width = Math.min(100, load * 100) + "%"; bar.style.background = load < .6 ? "var(--ok)" : load < .85 ? "var(--warn)" : "var(--bad)";
  $("#depth").value = Math.min(4000, sim.depth); updateDepth(sim.depth);
  while (sim.depth >= sim.nextMark) { const m = sim.nextMark; logMsg(() => t("logPass", fmt(m))); sim.nextMark += 500; }
  // creaks become more frequent as the load rises (toy behaviour)
  const rate = Math.max(0, load - .5) ** 2 * 4; // events per real second
  if (Math.random() < rate * real) { creak(Math.min(1, load)); if (load > .65) logMsg(() => t("logCreak")); sub.position.y = (Math.random() - .5) * .03; }
  if (load > .8 && !sim.warned) { sim.warned = true; logMsg(() => t("logWarn")); }
  if (sim.depth >= sim.failDepth) {
    const d = sim.failDepth; logMsg(() => t("logFail", fmt(d))); stopSim(); boom();
    startImplosion(d);
    return;
  }
  if (sim.depth >= target) { const tt = hms(sim.time), d = target; logMsg(() => t("logArrive", fmt(d), tt)); stopSim(); }
}

/* ---------- loop ---------- */
function resize(){
  const r = stage.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.updateProjectionMatrix();
  if (!userZoomed) dist = 9.5 / Math.min(1, Math.pow(camera.aspect / 1.6, .7)); // step back on tall, narrow screens so the whole vessel fits
}
addEventListener("resize", resize); resize();
const clock = new THREE.Clock();
function tick(now){
  const dt = clock.getDelta();
  if ($("#spin").checked && !imploding && performance.now() - lastUser > 2500) yaw += dt * .25;
  camera.position.set(Math.cos(pitch) * Math.sin(yaw), Math.sin(pitch), Math.cos(pitch) * Math.cos(yaw)).multiplyScalar(dist);
  camera.lookAt(0, 0, 0);
  if (view === "cutaway") cut.normal.copy(camera.position).setY(0).normalize().negate(), cut.constant = 0; // always cut the side facing you
  stepSim(now); stepCrack(now);
  if (imploding) stepImplosion(now);
  updateLabels();
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
setView("normal");
applyLang();
requestAnimationFrame(tick);
window.__titan = { startImplosion, resetModel, setView, crack, get imploding(){ return imploding; }, get done(){ return done; } };

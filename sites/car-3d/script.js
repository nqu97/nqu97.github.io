import * as THREE from "../_kit/vendor/three.module.min.js";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

const STR = {
  en: { back: "← All sites", title: "3D car model", paint: "Paint", custom: "Custom colour", finish: "Finish", gloss: "Gloss", metal: "Metallic", matte: "Matte", actions: "Try it",
    doors: "🚪 Doors", lights: "💡 Lights", drive: "▶ Drive", explode: "🧩 Explode", wire: "🕸 Wireframe", spin: "🔄 Turntable", night: "🌙 Night", reset: "↺ Reset view", steer: "Steering",
    hint: "Drag to orbit · scroll or pinch to zoom · click a part to learn what it is", nogl: "WebGL isn't available in this browser, so the 3D model can't be shown.",
    pick: "Click a part of the car to see what it does.",
    parts: { body: ["Body", "The painted outer shell. On most cars it's pressed steel or aluminium, welded into one stiff unit (a monocoque)."], glass: ["Glass", "Windscreens are laminated: two glass layers with plastic between, so they crack but stay in one piece."],
      roof: ["Roof", "Part of the safety cage. Together with the pillars it has to hold the car's weight in a rollover."], door: ["Door", "Doors hold side-impact beams: steel bars that spread the force of a side crash."],
      wheel: ["Wheel", "Rubber tyre on a metal rim. Only four patches of tyre, each about the size of a hand, touch the road."], brake: ["Brake disc", "Pads squeeze this disc to turn motion into heat. Hard braking can heat it to several hundred °C."],
      head: ["Headlight", "Modern headlights mostly use LEDs. They are aimed slightly down so they don't dazzle oncoming drivers."], tail: ["Tail light", "Red lights at the back; they get brighter when you brake."],
      grille: ["Grille", "Lets air through to the radiator that cools the engine (or, on many electric cars, the battery and motors)."], bumper: ["Bumper", "Built to soak up small knocks and to protect pedestrians as much as possible."],
      mirror: ["Mirror", "Side mirrors. Many are slightly curved so you see more, which makes cars look further away than they are."], seat: ["Seat", "Seats and head restraints are designed to reduce whiplash injuries in a rear-end crash."],
      steering: ["Steering wheel", "Turning it moves the front wheels through a rack and pinion. Try the steering slider."] } },
  sv: { back: "← Alla sidor", title: "3D-bilmodell", paint: "Lack", custom: "Egen färg", finish: "Yta", gloss: "Blank", metal: "Metallic", matte: "Matt", actions: "Testa",
    doors: "🚪 Dörrar", lights: "💡 Lampor", drive: "▶ Kör", explode: "🧩 Sprängvy", wire: "🕸 Trådmodell", spin: "🔄 Snurra", night: "🌙 Natt", reset: "↺ Återställ vy", steer: "Styrning",
    hint: "Dra för att snurra · scrolla eller nyp för att zooma · klicka på en del för att läsa om den", nogl: "WebGL finns inte i den här webbläsaren, så 3D-modellen kan inte visas.",
    pick: "Klicka på en del av bilen för att se vad den gör.",
    parts: { body: ["Kaross", "Det lackerade yttre skalet. På de flesta bilar är det pressat stål eller aluminium, svetsat till en stel enhet (självbärande kaross)."], glass: ["Glas", "Vindrutor är laminerade: två glaslager med plast emellan, så de spricker men håller ihop."],
      roof: ["Tak", "En del av säkerhetsburen. Tillsammans med stolparna ska det bära bilens vikt om den voltar."], door: ["Dörr", "Dörrarna har sidokrockskydd: stålbalkar som sprider kraften vid en sidokrock."],
      wheel: ["Hjul", "Gummidäck på en metallfälg. Bara fyra fläckar av däcken, var och en ungefär stor som en hand, rör vid vägen."], brake: ["Bromsskiva", "Beläggen kläms mot skivan och gör rörelse till värme. Vid hård inbromsning kan den bli flera hundra grader varm."],
      head: ["Strålkastare", "Moderna strålkastare använder oftast LED. De riktas lite nedåt så de inte bländar mötande förare."], tail: ["Baklykta", "Röda lampor bak; de lyser starkare när du bromsar."],
      grille: ["Grill", "Släpper in luft till kylaren som kyler motorn (eller, på många elbilar, batteriet och motorerna)."], bumper: ["Stötfångare", "Byggd för att ta upp små smällar och skydda fotgängare så mycket som möjligt."],
      mirror: ["Backspegel", "Sidospeglar. Många är lite välvda så man ser mer, vilket gör att bilar ser längre bort ut än de är."], seat: ["Säte", "Säten och nackskydd är byggda för att minska whiplashskador vid påkörning bakifrån."],
      steering: ["Ratt", "När du vrider den flyttas framhjulen via en kuggstång. Testa styrningsreglaget."] } }
};
let lang = (localStorage.getItem("kit-lang") || localStorage.getItem("car:lang")) || ((navigator.language || "").toLowerCase().startsWith("sv") ? "sv" : "en");
const t = k => STR[lang][k];
let picked = null;

/* ---------- renderer ---------- */
const canvas = $("#c");
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true }); } catch (e) { $("#fallback").hidden = false; }
const scene = new THREE.Scene(); scene.background = new THREE.Color(0xd9dee8); scene.fog = new THREE.Fog(0xd9dee8, 14, 30);
const camera = new THREE.PerspectiveCamera(40, 1, .1, 200);
if (renderer) { renderer.setPixelRatio(Math.min(2, devicePixelRatio)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping; }

// simple studio environment for reflections
function makeEnv(){
  const s = new THREE.Scene(); s.background = new THREE.Color(0x8a93a6);
  const mk = (w, h, x, y, z, c) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  mk(20, 6, 0, 10, 0, 0xffffff); mk(8, 8, 12, 4, 6, 0xffffff); mk(8, 8, -12, 4, -6, 0xdde6ff); mk(30, 30, 0, -10, 0, 0x30343c);
  const pm = new THREE.PMREMGenerator(renderer); const env = pm.fromScene(s, .04).texture; pm.dispose(); return env;
}
if (renderer) scene.environment = makeEnv();
const hemi = new THREE.HemisphereLight(0xffffff, 0x8899aa, 1.1); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(5, 9, 6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); sun.shadow.radius = 4; scene.add(sun);

/* ground */
const ground = new THREE.Mesh(new THREE.CircleGeometry(14, 64), new THREE.MeshStandardMaterial({ color: 0xc9cfdb, roughness: .9 }));
ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
const grid = new THREE.GridHelper(28, 28, 0x9aa3b5, 0xaeb6c6); grid.position.y = .002; grid.material.transparent = true; grid.material.opacity = .5; scene.add(grid);

/* ---------- materials ---------- */
const paint = new THREE.MeshPhysicalMaterial({ color: 0xd22b2b, metalness: .2, roughness: .25, clearcoat: 1, clearcoatRoughness: .05 });
const glassM = new THREE.MeshPhysicalMaterial({ color: 0x223344, metalness: 0, roughness: .05, transmission: 0, transparent: true, opacity: .55 });
const black = new THREE.MeshStandardMaterial({ color: 0x15171c, roughness: .6 });
const tyreM = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: .95 });
const chrome = new THREE.MeshStandardMaterial({ color: 0xcfd4dc, metalness: 1, roughness: .2 });
const discM = new THREE.MeshStandardMaterial({ color: 0x777b82, metalness: .8, roughness: .45 });
const seatM = new THREE.MeshStandardMaterial({ color: 0x2b2d33, roughness: .8 });
const headM = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4d6, emissiveIntensity: .1, roughness: .1 });
const tailM = new THREE.MeshStandardMaterial({ color: 0x9a0000, emissive: 0xff1010, emissiveIntensity: .15, roughness: .2 });
const ALL_MATS = [paint, glassM, black, tyreM, chrome, discM, seatM, headM, tailM];

/* ---------- car ---------- */
const car = new THREE.Group(); scene.add(car);
const parts = []; // {obj, base:Vector3, dir:Vector3}
function add(mesh, part, explodeDir, parent = car){
  mesh.castShadow = true; mesh.receiveShadow = true; mesh.userData.part = part; parent.add(mesh);
  if (explodeDir) parts.push({ obj: mesh, base: mesh.position.clone(), dir: new THREE.Vector3(...explodeDir) });
  return mesh;
}
const W = 1.6, BEV = .08, WX = 1.35, WR = .4;
// body side profile (x forward, y up) with wheel arches
const prof = new THREE.Shape();
prof.moveTo(-2.15, .32); prof.lineTo(-WX - .48, .32); prof.absarc(-WX, .32, .48, Math.PI, 0, true);
prof.lineTo(WX - .48, .32); prof.absarc(WX, .32, .48, Math.PI, 0, true);
prof.lineTo(2.1, .32); prof.quadraticCurveTo(2.25, .34, 2.25, .55); prof.lineTo(2.2, .78); prof.quadraticCurveTo(1.6, .9, .85, .95);
prof.lineTo(-1.75, .97); prof.quadraticCurveTo(-2.2, .95, -2.22, .75); prof.lineTo(-2.2, .45); prof.quadraticCurveTo(-2.2, .32, -2.15, .32);
const bodyGeo = new THREE.ExtrudeGeometry(prof, { depth: W, bevelEnabled: true, bevelThickness: BEV, bevelSize: .06, bevelSegments: 4, curveSegments: 24 });
bodyGeo.translate(0, 0, -W / 2);
add(new THREE.Mesh(bodyGeo, paint), "body", null);
// greenhouse (glass)
const gh = new THREE.Shape(); gh.moveTo(.85, .94); gh.lineTo(.05, 1.4); gh.lineTo(-1.05, 1.4); gh.lineTo(-1.72, .96); gh.closePath();
const ghGeo = new THREE.ExtrudeGeometry(gh, { depth: 1.42, bevelEnabled: true, bevelThickness: .04, bevelSize: .03, bevelSegments: 2 }); ghGeo.translate(0, 0, -.71);
add(new THREE.Mesh(ghGeo, glassM), "glass", [0, .9, 0]);
// roof panel + pillars
const roof = add(new THREE.Mesh(new THREE.BoxGeometry(1.14, .05, 1.5), paint), "roof", [0, 1.4, 0]); roof.position.set(-.5, 1.43, 0);
for (const z of [-.74, .74]) {
  const a = add(new THREE.Mesh(new THREE.BoxGeometry(.08, .92, .06), paint), "roof", [0, 1.2, z * 1.2]); a.position.set(.45, 1.17, z); a.rotation.z = 1.05;
  const b = add(new THREE.Mesh(new THREE.BoxGeometry(.08, .47, .06), paint), "roof", [0, 1.2, z * 1.2]); b.position.set(-.38, 1.18, z);
  const c = add(new THREE.Mesh(new THREE.BoxGeometry(.1, .8, .06), paint), "roof", [0, 1.2, z * 1.2]); c.position.set(-1.38, 1.18, z); c.rotation.z = -.99;
}
// doors (pivot at front edge)
const doors = [];
for (const s of [-1, 1]) {
  const pivot = new THREE.Group(); pivot.position.set(.8, 0, s * (W / 2 + BEV + .012)); car.add(pivot);
  const d = add(new THREE.Mesh(new THREE.BoxGeometry(1.05, .5, .03), paint), "door", null, pivot); d.position.set(-.525, .66, 0);
  const handle = add(new THREE.Mesh(new THREE.BoxGeometry(.16, .03, .03), chrome), "door", null, pivot); handle.position.set(-.85, .82, s * .025);
  const line = add(new THREE.Mesh(new THREE.BoxGeometry(1.06, .01, .032), black), "door", null, pivot); line.position.set(-.525, .41, 0);
  doors.push({ pivot, s }); parts.push({ obj: pivot, base: pivot.position.clone(), dir: new THREE.Vector3(0, 0, s * 1.1) });
}
// mirrors
for (const s of [-1, 1]) { const m = add(new THREE.Mesh(new THREE.BoxGeometry(.18, .12, .16), paint), "mirror", [0, .2, s * 1.2]); m.position.set(.72, 1, s * .96); }
// lights, grille, bumpers
for (const s of [-1, 1]) {
  const h = add(new THREE.Mesh(new THREE.BoxGeometry(.06, .1, .38), headM), "head", [1, 0, 0]); h.position.set(2.24, .7, s * .55); h.rotation.z = -.35;
  const tl = add(new THREE.Mesh(new THREE.BoxGeometry(.05, .1, .42), tailM), "tail", [-1, 0, 0]); tl.position.set(-2.25, .78, s * .55);
}
const grille = add(new THREE.Mesh(new THREE.BoxGeometry(.05, .16, .7), black), "grille", [1.2, 0, 0]); grille.position.set(2.27, .52, 0);
const fb = add(new THREE.Mesh(new THREE.BoxGeometry(.12, .12, 1.7), black), "bumper", [1.6, -.2, 0]); fb.position.set(2.25, .33, 0);
const rb = add(new THREE.Mesh(new THREE.BoxGeometry(.12, .12, 1.7), black), "bumper", [-1.6, -.2, 0]); rb.position.set(-2.25, .36, 0);
// interior
for (const z of [-.38, .38]) for (const x of [-.15, -.95]) {
  const seat = new THREE.Group(); seat.position.set(x, .55, z);
  const base = add(new THREE.Mesh(new THREE.BoxGeometry(.5, .14, .48), seatM), "seat", null, seat); base.position.y = 0;
  const back = add(new THREE.Mesh(new THREE.BoxGeometry(.12, .6, .46), seatM), "seat", null, seat); back.position.set(-.26, .3, 0); back.rotation.z = .15;
  car.add(seat); parts.push({ obj: seat, base: seat.position.clone(), dir: new THREE.Vector3(0, 1.6, 0) });
}
const steer = add(new THREE.Mesh(new THREE.TorusGeometry(.17, .025, 10, 28), black), "steering", [0, 1.8, 0]); steer.position.set(.3, .95, -.38); steer.rotation.y = Math.PI / 2; steer.rotation.x = 0; steer.rotation.z = .0;
steer.rotation.order = "YXZ";
// wheels
const wheels = [];
function makeWheel(){
  const g = new THREE.Group(), spinner = new THREE.Group(); g.add(spinner);
  const tyre = new THREE.Mesh(new THREE.CylinderGeometry(WR, WR, .26, 40), tyreM); tyre.rotation.x = Math.PI / 2; tyre.userData.part = "wheel";
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(.27, .27, .27, 32), chrome); rim.rotation.x = Math.PI / 2; rim.userData.part = "wheel";
  spinner.add(tyre, rim);
  for (let i = 0; i < 5; i++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(.06, .5, .02), black); sp.position.z = .14; sp.rotation.z = i / 5 * Math.PI * 2; sp.userData.part = "wheel"; spinner.add(sp); }
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .03, 28), discM); disc.rotation.x = Math.PI / 2; disc.position.z = -.16; disc.userData.part = "brake"; g.add(disc);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { g, spinner };
}
for (const [x, s] of [[WX, 1], [WX, -1], [-WX, 1], [-WX, -1]]) {
  const w = makeWheel(); w.g.position.set(x, WR, s * .8); if (s < 0) w.g.rotation.y = Math.PI; car.add(w.g);
  wheels.push({ ...w, front: x > 0, s }); parts.push({ obj: w.g, base: w.g.position.clone(), dir: new THREE.Vector3(x > 0 ? .5 : -.5, 0, s * 1.4) });
}
// explode offsets start from where each part was finally placed
parts.forEach(p => p.base = p.obj.position.clone());
// headlight beams
const beams = [];
for (const s of [-1, 1]) { const sl = new THREE.SpotLight(0xfff1d0, 0, 18, .5, .5, 1.2); sl.position.set(2.3, .7, s * .55); sl.target.position.set(8, 0, s * .8); car.add(sl, sl.target); beams.push(sl); }

/* ---------- state & UI ---------- */
const state = { doors: 0, doorsOn: false, lights: false, drive: false, explode: 0, explodeOn: false, spin: true, night: false, steer: 0 };
const COLORS = ["#d22b2b", "#1f4fd8", "#f2f2f2", "#111317", "#f0b400", "#1d8a5a", "#ff6a00", "#8a8f98"];
COLORS.forEach(c => { const b = document.createElement("button"); b.style.background = c; b.setAttribute("aria-label", c); b.addEventListener("click", () => setColor(c)); $("#swatches").append(b); });
function setColor(c){ paint.color.set(c); $("#color").value = c; $$("#swatches button").forEach(b => b.setAttribute("aria-pressed", b.getAttribute("aria-label") === c)); localStorage.setItem("car:color", c); }
$("#color").addEventListener("input", e => setColor(e.target.value));
const FIN = { gloss: [.15, .25, 1], metal: [.85, .3, 1], matte: [.1, .75, 0] };
function setFinish(f){ const [m, r, cc] = FIN[f]; Object.assign(paint, { metalness: m, roughness: r, clearcoat: cc }); $$("#finish button").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === f)); }
$$("#finish button").forEach(b => b.addEventListener("click", () => setFinish(b.dataset.f)));
const toggle = (id, key, fn) => $(id).addEventListener("click", () => { state[key] = !state[key]; $(id).setAttribute("aria-pressed", state[key]); fn && fn(); });
toggle("#doors", "doorsOn"); toggle("#explode", "explodeOn"); toggle("#spin", "spin");
toggle("#lights", "lights", () => { headM.emissiveIntensity = state.lights ? 3 : .1; tailM.emissiveIntensity = state.lights ? 2 : .15; beams.forEach(b => b.intensity = state.lights ? 40 : 0); });
toggle("#drive", "drive", () => $("#drive").textContent = t("drive").replace("▶", state.drive ? "⏸" : "▶"));
toggle("#wire", "wire", () => ALL_MATS.forEach(m => m.wireframe = state.wire));
toggle("#night", "night", () => { document.body.classList.toggle("night", state.night); hemi.intensity = state.night ? .12 : 1.1; sun.intensity = state.night ? .15 : 2.2; scene.environmentIntensity = state.night ? .15 : 1; ground.material.color.set(state.night ? 0x1a1d26 : 0xc9cfdb); const bg = state.night ? 0x070910 : 0xd9dee8; scene.background.set(bg); scene.fog.color.set(bg); if (state.night && !state.lights) $("#lights").click(); });
$("#steer").addEventListener("input", e => state.steer = +e.target.value * Math.PI / 180);

/* ---------- orbit ---------- */
const orbit = { th: .9, ph: 1.15, r: 8.5, target: new THREE.Vector3(0, .7, 0) };
const ORBIT0 = { ...orbit };
$("#reset").addEventListener("click", () => Object.assign(orbit, { th: ORBIT0.th, ph: ORBIT0.ph, r: ORBIT0.r }));
const ptrs = new Map(); let moved = 0, pinch0 = 0;
canvas.addEventListener("pointerdown", e => { canvas.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
canvas.addEventListener("pointermove", e => {
  if (!ptrs.has(e.pointerId)) return; const [px, py] = ptrs.get(e.pointerId); ptrs.set(e.pointerId, [e.clientX, e.clientY]);
  if (ptrs.size === 2) { const [a, b] = [...ptrs.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); orbit.r = Math.min(20, Math.max(4, orbit.r * pinch0 / d)); pinch0 = d; moved += 10; return; }
  const dx = e.clientX - px, dy = e.clientY - py; moved += Math.abs(dx) + Math.abs(dy);
  orbit.th -= dx * .008; orbit.ph = Math.min(1.5, Math.max(.2, orbit.ph - dy * .008));
});
const up = e => { if (ptrs.size === 1 && moved < 5) pick(e); ptrs.delete(e.pointerId); };
canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", e => ptrs.delete(e.pointerId));
canvas.addEventListener("wheel", e => { e.preventDefault(); orbit.r = Math.min(20, Math.max(4, orbit.r * (1 + Math.sign(e.deltaY) * .08))); }, { passive: false });

/* ---------- picking ---------- */
const ray = new THREE.Raycaster(), hl = new THREE.BoxHelper(undefined, 0x2f6bff); hl.visible = false; scene.add(hl);
function pick(e){
  const r = canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), camera);
  const hit = ray.intersectObject(car, true).find(h => h.object.userData.part);
  picked = hit ? hit.object : null; hl.visible = !!picked; if (picked) hl.setFromObject(picked); showInfo();
}
function showInfo(){ if (!picked) { $("#info").textContent = t("pick"); return; } const [n, d] = t("parts")[picked.userData.part]; $("#info").innerHTML = ""; const b = document.createElement("b"); b.textContent = n + ": "; $("#info").append(b, d); }

/* ---------- loop ---------- */
const clock = new THREE.Clock(); let roll = 0;
function resize(){ const w = innerWidth, h = innerHeight; if (renderer) renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); const m = w < 700; ORBIT0.r = m ? 17 : 8.5; orbit.target.y = m ? -1.2 : .7; }
addEventListener("resize", resize); resize(); orbit.r = ORBIT0.r;
function loop(){
  const dt = Math.min(.05, clock.getDelta());
  state.doors += ((state.doorsOn ? 1 : 0) - state.doors) * Math.min(1, dt * 4);
  state.explode += ((state.explodeOn ? 1 : 0) - state.explode) * Math.min(1, dt * 3);
  doors.forEach(d => d.pivot.rotation.y = -d.s * state.doors * 1.1 * -1);
  parts.forEach(p => p.obj.position.copy(p.base).addScaledVector(p.dir, state.explode));
  const speed = state.drive ? 6 : 0; roll += speed * dt / WR;
  wheels.forEach(w => { w.spinner.rotation.z = -roll * (w.s < 0 ? -1 : 1); if (w.front) w.g.rotation.y = (w.s < 0 ? Math.PI : 0) + state.steer; });
  steer.rotation.x = -state.steer * 3;
  grid.position.x = -((roll * WR) % 1);
  if (state.drive) car.position.y = Math.sin(performance.now() / 90) * .004;
  if (state.spin && ptrs.size === 0) orbit.th += dt * .2;
  camera.position.set(orbit.target.x + orbit.r * Math.sin(orbit.ph) * Math.cos(orbit.th), orbit.target.y + orbit.r * Math.cos(orbit.ph), orbit.target.z + orbit.r * Math.sin(orbit.ph) * Math.sin(orbit.th));
  camera.lookAt(orbit.target);
  if (picked && hl.visible) hl.setFromObject(picked);
  renderer.render(scene, camera); requestAnimationFrame(loop);
}
if (renderer) loop();

function applyLang(){
  document.documentElement.lang = lang; document.title = t("title");
  $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  if (state.drive) $("#drive").textContent = t("drive").replace("▶", "⏸");
  showInfo();
}
$$("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("car:lang", lang); localStorage.setItem("kit-lang", lang); applyLang(); }));
setColor(localStorage.getItem("car:color") || "#d22b2b"); setFinish("gloss"); applyLang();
window.__car = { state, orbit, pick: (x, y) => pick({ clientX: x, clientY: y }) };

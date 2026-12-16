import * as THREE from "../_kit/vendor/three.module.min.js";

const $ = s => document.querySelector(s);
const isTouch = matchMedia("(pointer: coarse)").matches;

/* ---------- renderer, scene, camera ---------- */
const canvas = $("#scene");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isTouch, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio, isTouch ? 1.5 : 2));
renderer.setSize(innerWidth, innerHeight);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x05060d);
scene.fog = new THREE.FogExp2(0x070a18, 0.018);
const camera = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.1, 400);

scene.add(new THREE.HemisphereLight(0x5fd8ff, 0x1a0630, 0.7));
const sun = new THREE.DirectionalLight(0xbbe9ff, 0.6); sun.position.set(30, 60, 20); scene.add(sun);

/* deterministic random so the world is the same every visit */
let seed = 1337;
const rand = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
const rr = (a, b) => a + rand() * (b - a);

/* ---------- ground: glowing grid ---------- */
const WORLD = 120; // half-size
const ground = new THREE.Mesh(new THREE.PlaneGeometry(WORLD * 2, WORLD * 2), new THREE.MeshStandardMaterial({ color: 0x060914, roughness: 0.9 }));
ground.rotation.x = -Math.PI / 2; scene.add(ground);
const grid = new THREE.GridHelper(WORLD * 2, 120, 0x22d3ee, 0x0e3a52);
grid.position.y = 0.01; grid.material.transparent = true; grid.material.opacity = 0.55; scene.add(grid);

/* boundary wall glow */
const wallMat = new THREE.MeshBasicMaterial({ color: 0xd946ef, transparent: true, opacity: 0.15, side: THREE.DoubleSide });
for (let i = 0; i < 4; i++) {
  const w = new THREE.Mesh(new THREE.PlaneGeometry(WORLD * 2, 12), wallMat);
  w.position.y = 6; w.rotation.y = i * Math.PI / 2;
  w.position.x = Math.sin(i * Math.PI / 2) * WORLD; w.position.z = Math.cos(i * Math.PI / 2) * WORLD;
  scene.add(w);
}

/* ---------- buildings (instanced) with neon edges ---------- */
const colliders = []; // {minX,maxX,minZ,maxZ,top}
const palette = [0x22d3ee, 0xe879f9, 0x818cf8, 0x34d399, 0xfbbf24];
const boxGeo = new THREE.BoxGeometry(1, 1, 1);
const edgeGeo = new THREE.EdgesGeometry(boxGeo);
const buildingMat = new THREE.MeshStandardMaterial({ color: 0x0b1226, roughness: 0.4, metalness: 0.6, emissive: 0x050a1a });
const N_BUILD = 140;
const buildings = new THREE.InstancedMesh(boxGeo, buildingMat, N_BUILD);
const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v3 = new THREE.Vector3();
const edgeMats = palette.map(c => new THREE.LineBasicMaterial({ color: c }));
let placed = 0, tries = 0;
while (placed < N_BUILD && tries++ < 5000) {
  const w = rr(3, 9), d = rr(3, 9), h = rand() < 0.15 ? rr(18, 40) : rr(2, 14);
  const x = rr(-WORLD + 8, WORLD - 8), z = rr(-WORLD + 8, WORLD - 8);
  if (Math.hypot(x, z) < 14) continue; // keep spawn clear
  const box = { minX: x - w / 2 - 1.5, maxX: x + w / 2 + 1.5, minZ: z - d / 2 - 1.5, maxZ: z + d / 2 + 1.5 };
  if (colliders.some(c => box.minX < c.maxX && box.maxX > c.minX && box.minZ < c.maxZ && box.maxZ > c.minZ)) continue;
  colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, top: h });
  m4.compose(v3.set(x, h / 2, z), q, new THREE.Vector3(w, h, d));
  buildings.setMatrixAt(placed, m4);
  const edges = new THREE.LineSegments(edgeGeo, edgeMats[placed % palette.length]);
  edges.applyMatrix4(m4); scene.add(edges);
  placed++;
}
buildings.count = placed; scene.add(buildings);

/* glowing pylons/light beams */
const beamGeo = new THREE.CylinderGeometry(0.15, 0.15, 60, 6, 1, true);
for (let i = 0; i < 16; i++) {
  const beam = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: palette[i % palette.length], transparent: true, opacity: 0.35 }));
  const a = (i / 16) * Math.PI * 2, r = rr(40, WORLD - 10);
  beam.position.set(Math.cos(a) * r, 30, Math.sin(a) * r); scene.add(beam);
}

/* stars / particles */
const starGeo = new THREE.BufferGeometry(), starPos = new Float32Array(1500 * 3);
for (let i = 0; i < 1500; i++) { starPos[i * 3] = rr(-200, 200); starPos[i * 3 + 1] = rr(30, 160); starPos[i * 3 + 2] = rr(-200, 200); }
starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0x9ee7ff, size: 0.6, sizeAttenuation: true, fog: false }));
scene.add(stars);

/* central monument: rotating torus knot */
const monument = new THREE.Mesh(new THREE.TorusKnotGeometry(3, 0.8, 160, 16), new THREE.MeshStandardMaterial({ color: 0x111827, emissive: 0x7c3aed, emissiveIntensity: 0.3, metalness: 0.8, roughness: 0.2, wireframe: false }));
monument.position.set(0, 7, -2); scene.add(monument);
const ring = new THREE.Mesh(new THREE.RingGeometry(8, 8.4, 64), new THREE.MeshBasicMaterial({ color: 0x22d3ee, side: THREE.DoubleSide }));
ring.rotation.x = -Math.PI / 2; ring.position.set(0, 0.03, -2); scene.add(ring);

/* ---------- collectible data cubes ---------- */
const cubes = [];
const cubeGeo = new THREE.OctahedronGeometry(0.7);
const insideBuilding = (x, z, pad = 1.5) => colliders.some(c => x > c.minX - pad && x < c.maxX + pad && z > c.minZ - pad && z < c.maxZ + pad);
for (let i = 0; i < 30; i++) {
  let x, z, t = 0;
  do { x = rr(-WORLD + 6, WORLD - 6); z = rr(-WORLD + 6, WORLD - 6); } while ((insideBuilding(x, z) || Math.hypot(x, z) < 8) && t++ < 200);
  const color = palette[i % palette.length];
  const cube = new THREE.Mesh(cubeGeo, new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 1.2 }));
  cube.position.set(x, 1.6, z); cube.userData.phase = rand() * Math.PI * 2;
  const glow = new THREE.PointLight(color, 4, 8, 2); cube.add(glow);
  scene.add(cube); cubes.push(cube);
}
$("#total").textContent = cubes.length;

/* ---------- player ---------- */
const player = { pos: new THREE.Vector3(0, 0, 10), vel: new THREE.Vector3(), yaw: 0, pitch: 0, onGround: true };
const EYE = 1.7, RADIUS = 0.4, GRAVITY = 24, JUMP = 9;
const keys = {};
let running = false, score = 0;

function collide(p){
  // keep inside world
  p.x = Math.max(-WORLD + 1, Math.min(WORLD - 1, p.x));
  p.z = Math.max(-WORLD + 1, Math.min(WORLD - 1, p.z));
  // push out of buildings (circle vs AABB), unless standing on top
  for (const c of colliders) {
    if (p.y >= c.top - 0.05) continue;
    const cx = Math.max(c.minX, Math.min(p.x, c.maxX)), cz = Math.max(c.minZ, Math.min(p.z, c.maxZ));
    const dx = p.x - cx, dz = p.z - cz, d2 = dx * dx + dz * dz;
    if (d2 < RADIUS * RADIUS) {
      if (d2 === 0) { // centre inside: push out along the shortest axis
        const opts = [[c.minX - RADIUS - p.x, 0], [c.maxX + RADIUS - p.x, 0], [0, c.minZ - RADIUS - p.z], [0, c.maxZ + RADIUS - p.z]];
        const [ox, oz] = opts.sort((a, b) => Math.abs(a[0] + a[1]) - Math.abs(b[0] + b[1]))[0];
        p.x += ox; p.z += oz;
      } else { const d = Math.sqrt(d2), push = RADIUS - d; p.x += dx / d * push; p.z += dz / d * push; }
    }
  }
}
function groundHeight(x, z, y){
  let h = 0;
  for (const c of colliders) if (x > c.minX - RADIUS * 0.5 && x < c.maxX + RADIUS * 0.5 && z > c.minZ - RADIUS * 0.5 && z < c.maxZ + RADIUS * 0.5 && y >= c.top - 0.3) h = Math.max(h, c.top);
  return h;
}

/* ---------- input ---------- */
addEventListener("keydown", e => {
  keys[e.code] = true;
  if (e.code === "Space") e.preventDefault();
  if (e.code === "KeyM" && running) $("#minimap").hidden = !$("#minimap").hidden;
});
addEventListener("keyup", e => { keys[e.code] = false; });
addEventListener("blur", () => { for (const k in keys) keys[k] = false; });

const look = (dx, dy, s) => {
  player.yaw -= dx * s; player.pitch -= dy * s;
  player.pitch = Math.max(-1.45, Math.min(1.45, player.pitch));
};
document.addEventListener("mousemove", e => { if (document.pointerLockElement === canvas) look(e.movementX, e.movementY, 0.0022); });

function start(){
  running = true;
  $("#overlay").hidden = true; $("#hud").hidden = false; $("#crosshair").hidden = false; $("#minimap").hidden = false;
  if (isTouch) { $("#touch").hidden = false; $("#crosshair").hidden = true; }
  else canvas.requestPointerLock?.();
}
function pause(){
  running = false;
  $("#overlay").hidden = false; $("#touch").hidden = true;
  $("#start").textContent = L("Resume"); $("#start").dataset.resumed = 1;
  for (const k in keys) keys[k] = false;
}
$("#start").addEventListener("click", start);
document.addEventListener("pointerlockchange", () => { if (!isTouch && document.pointerLockElement !== canvas && running) pause(); });
$("#pauseBtn").addEventListener("click", pause);

/* touch: joystick on the left, drag to look on the right */
const stick = { id: null, x: 0, y: 0, cx: 0, cy: 0 };
let lookTouch = null;
$("#stick").addEventListener("touchstart", e => {
  const t = e.changedTouches[0], r = $("#stick").getBoundingClientRect();
  stick.id = t.identifier; stick.cx = r.left + r.width / 2; stick.cy = r.top + r.height / 2; e.preventDefault();
}, { passive: false });
addEventListener("touchmove", e => {
  for (const t of e.changedTouches) {
    if (t.identifier === stick.id) {
      let dx = t.clientX - stick.cx, dy = t.clientY - stick.cy; const d = Math.hypot(dx, dy), max = 50;
      if (d > max) { dx = dx / d * max; dy = dy / d * max; }
      stick.x = dx / max; stick.y = dy / max;
      $("#knob").style.transform = `translate(${dx}px,${dy}px)`;
    } else if (lookTouch && t.identifier === lookTouch.id) {
      look(t.clientX - lookTouch.x, t.clientY - lookTouch.y, 0.005); lookTouch.x = t.clientX; lookTouch.y = t.clientY;
    }
  }
}, { passive: true });
canvas.addEventListener("touchstart", e => { const t = e.changedTouches[0]; if (!lookTouch && t.clientX > innerWidth * 0.35) lookTouch = { id: t.identifier, x: t.clientX, y: t.clientY }; }, { passive: true });
addEventListener("touchend", e => {
  for (const t of e.changedTouches) {
    if (t.identifier === stick.id) { stick.id = null; stick.x = stick.y = 0; $("#knob").style.transform = ""; }
    if (lookTouch && t.identifier === lookTouch.id) lookTouch = null;
  }
});
$("#jumpBtn").addEventListener("touchstart", e => { e.preventDefault(); keys.Space = true; setTimeout(() => keys.Space = false, 120); }, { passive: false });

/* ---------- HUD ---------- */
let toastTimer;
function toast(msg){ const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 1600); }
const mm = $("#minimap").getContext("2d");
function drawMinimap(){
  const S = 160, scale = S / 2 / 60; // shows ~60 units around the player
  mm.clearRect(0, 0, S, S);
  mm.save(); mm.beginPath(); mm.arc(S / 2, S / 2, S / 2 - 1, 0, Math.PI * 2); mm.clip();
  mm.translate(S / 2, S / 2); mm.rotate(player.yaw); 
  mm.fillStyle = "#1e3a5f";
  for (const c of colliders) mm.fillRect((c.minX - player.pos.x) * scale, (c.minZ - player.pos.z) * scale, (c.maxX - c.minX) * scale, (c.maxZ - c.minZ) * scale);
  for (const cube of cubes) if (cube.visible) { mm.fillStyle = "#" + cube.material.color.getHexString(); mm.beginPath(); mm.arc((cube.position.x - player.pos.x) * scale, (cube.position.z - player.pos.z) * scale, 3, 0, 7); mm.fill(); }
  mm.restore();
  mm.fillStyle = "#fff"; mm.beginPath(); mm.moveTo(S / 2, S / 2 - 7); mm.lineTo(S / 2 - 5, S / 2 + 5); mm.lineTo(S / 2 + 5, S / 2 + 5); mm.fill();
}

/* ---------- loop ---------- */
const clock = new THREE.Clock();
let frames = 0, fpsT = 0;
const fwd = new THREE.Vector3(), right = new THREE.Vector3();
function tick(){
  const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;

  if (running) {
    let ix = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + stick.x;
    let iz = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) - stick.y;
    const len = Math.hypot(ix, iz); if (len > 1) { ix /= len; iz /= len; }
    const speed = keys.ShiftLeft || keys.ShiftRight || Math.hypot(stick.x, stick.y) > 0.95 ? 13 : 7;
    fwd.set(-Math.sin(player.yaw), 0, -Math.cos(player.yaw)); right.set(-fwd.z, 0, fwd.x);
    const target = fwd.multiplyScalar(iz * speed).add(right.multiplyScalar(ix * speed));
    const accel = player.onGround ? 12 : 3;
    player.vel.x += (target.x - player.vel.x) * Math.min(1, accel * dt);
    player.vel.z += (target.z - player.vel.z) * Math.min(1, accel * dt);
    if (keys.Space && player.onGround) { player.vel.y = JUMP; player.onGround = false; }
    player.vel.y -= GRAVITY * dt;
    // vertical first (land on the ground or a roof), then horizontal with collisions
    const prevY = player.pos.y;
    player.pos.y += player.vel.y * dt;
    const gh = groundHeight(player.pos.x, player.pos.z, prevY);
    if (player.pos.y <= gh) { player.pos.y = gh; player.vel.y = 0; player.onGround = true; } else player.onGround = false;
    player.pos.x += player.vel.x * dt; player.pos.z += player.vel.z * dt;
    collide(player.pos);

    for (const cube of cubes) {
      if (cube.visible && cube.position.distanceTo(v3.set(player.pos.x, player.pos.y + 1, player.pos.z)) < 1.6) {
        cube.visible = false; score++;
        $("#score").textContent = score;
        toast(score === cubes.length ? L("🎉 All data collected!") : L("+1 data cube ({n} left)", { n: cubes.length - score }));
      }
    }
    $("#zone").textContent = `${L("Sector")} ${String.fromCharCode(65 + Math.floor((player.pos.x + WORLD) / 60))}${Math.floor((player.pos.z + WORLD) / 60) + 1}`;
    if (!$("#minimap").hidden) drawMinimap();
  }

  // head bob
  const moving = Math.hypot(player.vel.x, player.vel.z);
  const bob = player.onGround ? Math.sin(t * 10) * Math.min(moving / 7, 1) * 0.06 : 0;
  camera.position.set(player.pos.x, player.pos.y + EYE + bob, player.pos.z);
  camera.rotation.set(player.pitch, player.yaw, 0, "YXZ");

  monument.rotation.y = t * 0.4; monument.rotation.x = Math.sin(t * 0.3) * 0.3;
  for (const cube of cubes) if (cube.visible) { cube.rotation.y = t * 1.5 + cube.userData.phase; cube.position.y = 1.6 + Math.sin(t * 2 + cube.userData.phase) * 0.3; }
  stars.rotation.y = t * 0.005;

  renderer.render(scene, camera);
  frames++; fpsT += dt;
  if (fpsT >= 0.5) { $("#fps").textContent = Math.round(frames / fpsT) + " fps"; frames = 0; fpsT = 0; }
  requestAnimationFrame(tick);
}
addEventListener("resize", () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });

$("#start").textContent = L("Enter");
KIT.i18n(window.I18N, () => {
  const s = $("#start"); if (s) s.textContent = L(s.dataset.resumed ? "Resume" : "Enter");
  const m = $("#loadMsg"); if (m) m.textContent = isTouch ? L("Touch controls enabled.") : L("Click Enter to capture the mouse.");
});
window.__world = { player, cubes, colliders, get score(){ return score; } }; // handy for debugging in the console
tick();

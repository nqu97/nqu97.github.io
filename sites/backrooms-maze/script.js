import * as THREE from "../_kit/vendor/three.module.min.js";

const $ = s => document.querySelector(s);
const isTouch = matchMedia("(pointer: coarse)").matches;
const CELL = 4, WALL_H = 3, EYE = 1.6, RADIUS = 0.3;

/* ---------- renderer ---------- */
const canvas = $("#scene");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isTouch });
renderer.setPixelRatio(Math.min(devicePixelRatio, isTouch ? 1.25 : 1.75));
renderer.setSize(innerWidth, innerHeight);
const scene = new THREE.Scene();
const FOG = 0xb8a75a;
scene.background = new THREE.Color(FOG);
scene.fog = new THREE.Fog(FOG, 2, 22);
const camera = new THREE.PerspectiveCamera(72, innerWidth / innerHeight, 0.05, 60);
scene.add(camera);

/* ---------- procedural textures (canvas) ---------- */
function canvasTex(size, draw, repeat){
  const c = document.createElement("canvas"); c.width = c.height = size;
  draw(c.getContext("2d"), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
const noise = (g, s, n, a) => { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? "60,50,10" : "255,250,210"},${Math.random() * a})`; g.fillRect(Math.random() * s, Math.random() * s, 2, 2); } };
const wallpaper = canvasTex(256, (g, s) => {
  g.fillStyle = "#cdbb64"; g.fillRect(0, 0, s, s);
  for (let x = 0; x < s; x += 32) { g.fillStyle = "rgba(150,130,40,.35)"; g.fillRect(x, 0, 3, s); g.fillStyle = "rgba(255,245,180,.18)"; g.fillRect(x + 14, 0, 2, s); }
  g.strokeStyle = "rgba(140,120,40,.35)"; g.lineWidth = 1.5;
  for (let y = 16; y < s; y += 32) for (let x = 16; x < s; x += 32) { g.beginPath(); g.moveTo(x - 5, y); g.lineTo(x, y - 7); g.lineTo(x + 5, y); g.lineTo(x, y + 7); g.closePath(); g.stroke(); }
  noise(g, s, 2500, .18);
  const grad = g.createLinearGradient(0, s * .8, 0, s); grad.addColorStop(0, "rgba(90,70,10,0)"); grad.addColorStop(1, "rgba(90,70,10,.35)"); g.fillStyle = grad; g.fillRect(0, 0, s, s); // grime near the floor
}, [1, 1]);
const carpet = canvasTex(256, (g, s) => {
  g.fillStyle = "#8f8045"; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? "70,60,25" : "175,160,95"},${Math.random() * .5})`; g.fillRect(Math.random() * s, Math.random() * s, 1.5, 1.5); }
  for (let i = 0; i < 5; i++) { g.fillStyle = "rgba(70,60,20,.18)"; g.beginPath(); g.ellipse(Math.random() * s, Math.random() * s, 20 + Math.random() * 40, 12 + Math.random() * 25, Math.random() * 3, 0, 7); g.fill(); } // damp stains
}, [1, 1]);
const ceiling = canvasTex(256, (g, s) => {
  g.fillStyle = "#d9cf9c"; g.fillRect(0, 0, s, s);
  g.strokeStyle = "rgba(110,100,60,.6)"; g.lineWidth = 3;
  for (let i = 0; i <= s; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, s); g.moveTo(0, i); g.lineTo(s, i); g.stroke(); }
  noise(g, s, 3000, .25);
}, [1, 1]);

/* ---------- maze generation (recursive backtracker) ---------- */
let rngSeed = 1;
const rand = () => (rngSeed = (rngSeed * 1664525 + 1013904223) >>> 0) / 4294967296;
function makeMaze(n){
  // grid of (2n+1)^2 tiles: 1 = wall, 0 = floor
  const S = 2 * n + 1, g = Array.from({ length: S }, () => new Uint8Array(S).fill(1));
  const stack = [[0, 0]], seen = new Set(["0,0"]); g[1][1] = 0;
  while (stack.length) {
    const [cx, cy] = stack[stack.length - 1];
    const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [cx + dx, cy + dy, dx, dy]).filter(([x, y]) => x >= 0 && y >= 0 && x < n && y < n && !seen.has(x + "," + y));
    if (!nb.length) { stack.pop(); continue; }
    const [nx, ny, dx, dy] = nb[Math.floor(rand() * nb.length)];
    g[2 * cy + 1 + dy][2 * cx + 1 + dx] = 0; g[2 * ny + 1][2 * nx + 1] = 0;
    seen.add(nx + "," + ny); stack.push([nx, ny]);
  }
  // knock out extra walls to create loops and open "rooms" (feels more like the Backrooms)
  for (let i = 0; i < n * n * 0.35; i++) {
    const x = 1 + Math.floor(rand() * (S - 2)), y = 1 + Math.floor(rand() * (S - 2));
    if (g[y][x] === 1 && ((g[y][x - 1] === 0 && g[y][x + 1] === 0) || (g[y - 1][x] === 0 && g[y + 1][x] === 0))) g[y][x] = 0;
  }
  return g;
}
// farthest reachable tile from start (BFS) = exit
function farthest(g, sx, sy){
  const S = g.length, dist = Array.from({ length: S }, () => new Int32Array(S).fill(-1)), q = [[sx, sy]];
  dist[sy][sx] = 0; let best = [sx, sy];
  while (q.length) {
    const [x, y] = q.shift();
    if (dist[y][x] > dist[best[1]][best[0]]) best = [x, y];
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (g[ny]?.[nx] === 0 && dist[ny][nx] < 0) { dist[ny][nx] = dist[y][x] + 1; q.push([nx, ny]); } }
  }
  return best;
}

/* ---------- build level ---------- */
const TILE = CELL / 2; // each grid tile is 2 units
let grid, exitTile, levelGroup, lights = [], visited, exitDoor, level = 1;
const flashlight = new THREE.SpotLight(0xfff4d6, 0, 14, 0.45, 0.6, 2);
flashlight.position.set(0.2, -0.2, 0); camera.add(flashlight); camera.add(flashlight.target); flashlight.target.position.set(0, 0, -1);
scene.add(new THREE.HemisphereLight(0xfff3c0, 0x6b5a20, 0.75));

function buildLevel(n){
  if (levelGroup) { scene.remove(levelGroup); levelGroup.traverse(o => { o.geometry?.dispose(); }); }
  levelGroup = new THREE.Group(); scene.add(levelGroup); lights = [];
  rngSeed = (Date.now() ^ (n * 7919)) >>> 0;
  grid = makeMaze(n);
  const S = grid.length, size = S * TILE;
  visited = Array.from({ length: S }, () => new Uint8Array(S));

  const floorTex = carpet.clone(); floorTex.needsUpdate = true; floorTex.repeat.set(S / 1.5, S / 1.5);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshLambertMaterial({ map: floorTex }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(size / 2, 0, size / 2); levelGroup.add(floor);
  const ceilTex = ceiling.clone(); ceilTex.needsUpdate = true; ceilTex.repeat.set(S / 2, S / 2);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshLambertMaterial({ map: ceilTex }));
  ceil.rotation.x = Math.PI / 2; ceil.position.set(size / 2, WALL_H, size / 2); levelGroup.add(ceil);

  // walls as one instanced mesh
  const wallTex = wallpaper.clone(); wallTex.needsUpdate = true; wallTex.repeat.set(1, 1.2);
  const wallMat = new THREE.MeshLambertMaterial({ map: wallTex });
  let count = 0; for (const row of grid) for (const v of row) count += v;
  const walls = new THREE.InstancedMesh(new THREE.BoxGeometry(TILE, WALL_H, TILE), wallMat, count);
  const m = new THREE.Matrix4(); let i = 0;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (grid[y][x]) { m.setPosition(x * TILE + TILE / 2, WALL_H / 2, y * TILE + TILE / 2); walls.setMatrixAt(i++, m); }
  levelGroup.add(walls);

  // fluorescent ceiling panels; a few real point lights near the player are moved around each frame
  const panelGeo = new THREE.PlaneGeometry(1.2, 0.5), panelMat = new THREE.MeshBasicMaterial({ color: 0xfffbe6 });
  const panels = [];
  for (let y = 1; y < S; y += 2) for (let x = 1; x < S; x += 2) if (!grid[y][x] && (x + y) % 4 === 2) {
    const p = new THREE.Mesh(panelGeo, panelMat.clone()); p.rotation.x = Math.PI / 2;
    p.position.set(x * TILE + TILE / 2, WALL_H - 0.01, y * TILE + TILE / 2);
    p.userData.flicker = rand() < 0.15; levelGroup.add(p); panels.push(p);
  }
  levelGroup.userData.panels = panels;
  for (let k = 0; k < 6; k++) { const l = new THREE.PointLight(0xfff2c4, 6, 9, 1.6); levelGroup.add(l); lights.push(l); }

  // exit door at the farthest tile
  const [ex, ey] = farthest(grid, 1, 1); exitTile = [ex, ey];
  exitDoor = new THREE.Group();
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.2, 0.12), new THREE.MeshLambertMaterial({ color: 0x5b4a2e, emissive: 0x1a1206 }));
  door.position.y = 1.1; exitDoor.add(door);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.22), new THREE.MeshBasicMaterial({ map: canvasTex(128, (g, s) => { g.fillStyle = "#0d6b2a"; g.fillRect(0, 0, s, s); g.fillStyle = "#d9ffe0"; g.font = "bold 44px monospace"; g.textAlign = "center"; g.fillText("EXIT", s / 2, s / 2 + 15); }, [1, 1]) }));
  sign.position.set(0, 2.45, 0.07); sign.scale.y = 1; exitDoor.add(sign);
  const glow = new THREE.PointLight(0x7dffa0, 5, 6, 1.5); glow.position.set(0, 2.2, 0.6); exitDoor.add(glow);
  // stand the door against a neighbouring wall, facing into the corridor
  const dirs = [[0, -1, 0], [0, 1, Math.PI], [-1, 0, Math.PI / 2], [1, 0, -Math.PI / 2]];
  const [dx, dy, rot] = dirs.find(([dx, dy]) => grid[ey + dy]?.[ex + dx] === 1) || dirs[0];
  exitDoor.position.set(ex * TILE + TILE / 2 + dx * (TILE / 2 - 0.07), 0, ey * TILE + TILE / 2 + dy * (TILE / 2 - 0.07));
  exitDoor.rotation.y = rot; levelGroup.add(exitDoor);

  player.pos.set(TILE * 1.5, 0, TILE * 1.5);
  player.yaw = grid[1][2] === 0 ? -Math.PI / 2 : Math.PI; player.pitch = 0;
  startTime = performance.now(); won = false;
  $("#level").textContent = L("Level {n}", { n: level });
}

/* ---------- player & input ---------- */
const player = { pos: new THREE.Vector3(), yaw: 0, pitch: 0, vx: 0, vz: 0 };
const keys = {};
let running = false, won = false, startTime = 0, pausedAt = 0, light = false, needsBuild = true;
const solid = (x, z) => { const tx = Math.floor(x / TILE), ty = Math.floor(z / TILE); return grid[ty]?.[tx] !== 0; };
function moveWithCollision(dx, dz){
  // axis-separated movement against the tile grid, checking the body radius
  const tryMove = (nx, nz) => !solid(nx - RADIUS, nz - RADIUS) && !solid(nx + RADIUS, nz - RADIUS) && !solid(nx - RADIUS, nz + RADIUS) && !solid(nx + RADIUS, nz + RADIUS);
  if (tryMove(player.pos.x + dx, player.pos.z)) player.pos.x += dx;
  if (tryMove(player.pos.x, player.pos.z + dz)) player.pos.z += dz;
}
addEventListener("keydown", e => {
  keys[e.code] = true;
  if (e.code === "KeyF" && running) toggleLight();
  if (e.code === "KeyM" && running) $("#map").hidden = false, drawMap();
});
addEventListener("keyup", e => { keys[e.code] = false; if (e.code === "KeyM") $("#map").hidden = true; });
addEventListener("blur", () => { for (const k in keys) keys[k] = false; });
const look = (dx, dy, s) => { player.yaw -= dx * s; player.pitch = Math.max(-1.3, Math.min(1.3, player.pitch - dy * s)); };
document.addEventListener("mousemove", e => { if (document.pointerLockElement === canvas) look(e.movementX, e.movementY, 0.0022); });
function toggleLight(){ light = !light; flashlight.intensity = light ? 4 : 0; say(light ? L("Flashlight on") : L("Flashlight off"), 900); }

function start(){
  if (won) buildLevel(+$("#size").value);                  // next level (level was already increased)
  else if (needsBuild) { level = 1; buildLevel(+$("#size").value); }
  else startTime += performance.now() - pausedAt;         // resume: don't count paused time
  needsBuild = false;
  $("#overlay h1").textContent = L("The Backrooms");
  running = true; $("#overlay").hidden = true; $("#hud").hidden = false;
  $("#compass").classList.toggle("off", !$("#compassOpt").checked);
  if (isTouch) $("#touch").hidden = false; else canvas.requestPointerLock?.();
  if ($("#sound").checked) audio.start(); else audio.stop();
}
function pause(title = L("Paused")){
  running = false; pausedAt = performance.now();
  $("#overlay").hidden = false; $("#touch").hidden = true; $("#map").hidden = true;
  $("#start").textContent = won ? L("Next level") : L("Resume");
  $("#overlay h1").textContent = title;
  if (!won) $("#intro").textContent = L("The lights keep buzzing.");
  for (const k in keys) keys[k] = false; audio.stop();
}
$("#start").addEventListener("click", start);
document.addEventListener("pointerlockchange", () => { if (!isTouch && document.pointerLockElement !== canvas && running) pause(); });
$("#pauseBtn").addEventListener("click", () => pause());
$("#lightBtn").addEventListener("click", toggleLight);
$("#mapBtn").addEventListener("touchstart", e => { e.preventDefault(); $("#map").hidden = false; drawMap(); }, { passive: false });
$("#mapBtn").addEventListener("touchend", () => { $("#map").hidden = true; });

/* touch controls */
const stick = { id: null, x: 0, y: 0, cx: 0, cy: 0 }; let lookTouch = null;
$("#stick").addEventListener("touchstart", e => { const t = e.changedTouches[0], r = $("#stick").getBoundingClientRect(); stick.id = t.identifier; stick.cx = r.left + r.width / 2; stick.cy = r.top + r.height / 2; e.preventDefault(); }, { passive: false });
addEventListener("touchmove", e => {
  for (const t of e.changedTouches) {
    if (t.identifier === stick.id) { let dx = t.clientX - stick.cx, dy = t.clientY - stick.cy; const d = Math.hypot(dx, dy); if (d > 50) { dx = dx / d * 50; dy = dy / d * 50; } stick.x = dx / 50; stick.y = dy / 50; $("#knob").style.transform = `translate(${dx}px,${dy}px)`; }
    else if (lookTouch && t.identifier === lookTouch.id) { look(t.clientX - lookTouch.x, t.clientY - lookTouch.y, 0.005); lookTouch.x = t.clientX; lookTouch.y = t.clientY; }
  }
}, { passive: true });
canvas.addEventListener("touchstart", e => { const t = e.changedTouches[0]; if (!lookTouch && t.clientX > innerWidth * 0.35) lookTouch = { id: t.identifier, x: t.clientX, y: t.clientY }; }, { passive: true });
addEventListener("touchend", e => { for (const t of e.changedTouches) { if (t.identifier === stick.id) { stick.id = null; stick.x = stick.y = 0; $("#knob").style.transform = ""; } if (lookTouch && t.identifier === lookTouch.id) lookTouch = null; } });

/* ---------- sound: fluorescent hum + footsteps (Web Audio, no files) ---------- */
const audio = (() => {
  let ctx, master, humOn = false;
  return {
    start(){
      ctx ||= new (window.AudioContext || window.webkitAudioContext)();
      ctx.resume();
      if (humOn) return; humOn = true;
      master = ctx.createGain(); master.gain.value = 0.05; master.connect(ctx.destination);
      for (const [f, v] of [[60, 1], [120, .6], [180, .25], [240, .15]]) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sawtooth"; o.frequency.value = f; g.gain.value = v * 0.25; o.connect(g).connect(master); o.start(); }
    },
    stop(){ if (master) { master.disconnect(); master = null; } humOn = false; },
    step(){
      if (!ctx || !humOn) return;
      const len = 0.09, buf = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
      const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      f.type = "lowpass"; f.frequency.value = 500; g.gain.value = 0.35; src.buffer = buf; src.connect(f).connect(g).connect(ctx.destination); src.start();
    }
  };
})();

/* ---------- HUD ---------- */
let msgTimer;
function say(text, ms = 2500){ const m = $("#msg"); m.textContent = text; m.classList.add("show"); clearTimeout(msgTimer); msgTimer = setTimeout(() => m.classList.remove("show"), ms); }
const fmtTime = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
function drawMap(){
  const c = $("#map"), g = c.getContext("2d"), S = grid.length, px = c.width / S;
  g.fillStyle = "#efe3a6"; g.fillRect(0, 0, c.width, c.height);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    if (!visited[y][x]) continue;
    g.fillStyle = grid[y][x] ? "#6b5a14" : "#d2c27a"; g.fillRect(x * px, y * px, px + .5, px + .5);
  }
  const tx = player.pos.x / TILE, ty = player.pos.z / TILE;
  g.save(); g.translate(tx * px, ty * px); g.rotate(-player.yaw);
  g.fillStyle = "#b3261e"; g.beginPath(); g.moveTo(0, -px * 1.2); g.lineTo(-px * .7, px * .7); g.lineTo(px * .7, px * .7); g.fill(); g.restore();
  g.fillStyle = "rgba(239,227,166,.85)"; g.fillRect(0, c.height - 24, c.width, 24);
  g.fillStyle = "#3a3008"; g.font = "bold 14px monospace"; g.textAlign = "center"; g.fillText(L("Only what you've seen"), c.width / 2, c.height - 8); g.textAlign = "left";
}
const bestKey = n => "backrooms:best:" + n;
function showBest(){ const b = localStorage.getItem(bestKey($("#size").value)); $("#best").textContent = b ? L("Best time on this size: {t}", { t: fmtTime(+b) }) : ""; }
$("#size").addEventListener("change", () => { showBest(); needsBuild = true; won = false; $("#start").textContent = L("Enter"); });
showBest();

/* ---------- loop ---------- */
const clock = new THREE.Clock();
let stepDist = 0;
function tick(){
  const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
  if (running && grid) {
    let ix = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + stick.x;
    let iz = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) - stick.y;
    const len = Math.hypot(ix, iz); if (len > 1) { ix /= len; iz /= len; }
    const speed = (keys.ShiftLeft || keys.ShiftRight || Math.hypot(stick.x, stick.y) > .95) ? 5.5 : 3.2;
    const sin = Math.sin(player.yaw), cos = Math.cos(player.yaw);
    const tx = (-sin * iz + cos * ix) * speed, tz = (-cos * iz - sin * ix) * speed;
    player.vx += (tx - player.vx) * Math.min(1, 10 * dt); player.vz += (tz - player.vz) * Math.min(1, 10 * dt);
    const before = player.pos.clone();
    moveWithCollision(player.vx * dt, player.vz * dt);
    stepDist += before.distanceTo(player.pos);
    if (stepDist > (speed > 4 ? 1.5 : 1.1)) { stepDist = 0; audio.step(); }

    // remember what has been seen (3x3 tiles around the player) for the sketch map
    const gx = Math.floor(player.pos.x / TILE), gy = Math.floor(player.pos.z / TILE);
    for (let y = gy - 1; y <= gy + 1; y++) for (let x = gx - 1; x <= gx + 1; x++) if (visited[y]?.[x] !== undefined) visited[y][x] = 1;
    if (!$("#map").hidden) drawMap();

    const elapsed = (performance.now() - startTime) / 1000;
    $("#timer").textContent = fmtTime(elapsed);
    const ex = exitTile[0] * TILE + TILE / 2, ez = exitTile[1] * TILE + TILE / 2;
    const ang = Math.atan2(ex - player.pos.x, -(ez - player.pos.z)) + player.yaw;
    $("#compass").style.transform = `rotate(${ang}rad)`;
    if (!won && Math.hypot(ex - player.pos.x, ez - player.pos.z) < 1.1) {
      won = true;
      const prev = +localStorage.getItem(bestKey(grid.length >> 1)) || Infinity;
      if (elapsed < prev) localStorage.setItem(bestKey(grid.length >> 1), Math.floor(elapsed));
      document.exitPointerLock?.();
      pause(L("Escaped in {t}", { t: fmtTime(elapsed) }));
      $("#intro").innerHTML = elapsed < prev ? L("New best time! 🎉<br>But the door just leads to another level…") : L("The door just leads to another level…");
      level++; showBest();
      return requestAnimationFrame(tick);
    }
  }

  // move the few real lights to the panels nearest the player, and flicker some
  if (levelGroup) {
    const panels = levelGroup.userData.panels, p = player.pos;
    const near = panels.map(x => [x, (x.position.x - p.x) ** 2 + (x.position.z - p.z) ** 2]).sort((a, b) => a[1] - b[1]).slice(0, lights.length);
    near.forEach(([panel], i) => {
      const on = !panel.userData.flicker || Math.sin(t * 23 + i * 7) + Math.sin(t * 3.1 + i) > -0.9;
      lights[i].position.set(panel.position.x, WALL_H - 0.3, panel.position.z); lights[i].intensity = on ? 6 : 0.4;
      panel.material.color.setHex(on ? 0xfffbe6 : 0x8a8466);
    });
  }

  const moving = Math.hypot(player.vx, player.vz);
  camera.position.set(player.pos.x, EYE + Math.sin(t * 9) * Math.min(moving / 3.2, 1) * 0.04, player.pos.z);
  camera.rotation.set(player.pitch, player.yaw, 0, "YXZ");
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
addEventListener("resize", () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });

// show a static view behind the menu
level = 1; buildLevel(+$("#size").value);
{ let first = true; KIT.i18n(window.I18N, () => { if (!first) location.reload(); first = false; }); }
$("#level").textContent = L("Level {n}", { n: level });
window.__maze = { player, get grid(){ return grid; }, get exit(){ return exitTile; }, get won(){ return won; }, TILE };
tick();

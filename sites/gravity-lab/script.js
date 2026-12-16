"use strict";
const $ = s => document.querySelector(s), t = KIT.t;
const T = {
 sv:{title:"Gravitationslabbet",back:"← Alla sidor",h:"Gravitationslabbet",hint:"Dra i rymden för att skjuta iväg en planet – längre drag ger högre fart.",preset:"Scenario",type:"Du skapar",speed:"Tidsfart",clear:"Töm",reset:"Starta om",trails:"Banspår",vec:"Visa hastighetspilar",pause:"⏸ Paus",play:"▶ Kör",
  p_solar:"Sol + planeter",p_binary:"Dubbelstjärna",p_eight:"Åttan (tre kroppar)",p_chaos:"Kaos",p_empty:"Tomt",ty_planet:"Planet",ty_moon:"Måne (liten)",ty_star:"Stjärna (tung)",ty_bh:"Svart hål",
  bodies:"Kroppar",merged:"Kollisioner",time:"Tid",lost:"Försvunna",
  help:"<b>Så funkar det</b><ul><li>Alla kroppar drar i varandra (Newtons gravitationslag).</li><li>Rätt fart vinkelrätt mot solen ger en cirkelbana – för lite och planeten faller in, för mycket och den flyger iväg.</li><li>Kroppar som krockar slås ihop.</li></ul>"},
 en:{title:"Gravity Lab",back:"← All sites",h:"Gravity Lab",hint:"Drag in space to launch a planet – a longer drag gives more speed.",preset:"Scenario",type:"You create",speed:"Time speed",clear:"Clear",reset:"Restart",trails:"Trails",vec:"Show velocity arrows",pause:"⏸ Pause",play:"▶ Run",
  p_solar:"Sun + planets",p_binary:"Binary star",p_eight:"Figure eight (three bodies)",p_chaos:"Chaos",p_empty:"Empty",ty_planet:"Planet",ty_moon:"Moon (small)",ty_star:"Star (heavy)",ty_bh:"Black hole",
  bodies:"Bodies",merged:"Collisions",time:"Time",lost:"Lost",
  help:"<b>How it works</b><ul><li>Every body pulls on every other (Newton's law of gravity).</li><li>The right speed at right angles to the sun gives a circular orbit – too little and the planet falls in, too much and it flies away.</li><li>Bodies that collide merge.</li></ul>"}};
const TYPES = { planet: [4, 6, null], moon: [0.4, 3, "#cfd3dc"], star: [900, 14, "#ffd36e"], bh: [4000, 9, "#000"] };
const COLS = ["#5ab0ff", "#46e0a0", "#ff7a85", "#b06bff", "#ffb35a", "#7cf2ff", "#ff9ad5"];
let B = [], paused = false, merged = 0, lost = 0, simT = 0, launch = null, view = { s: 1 };
const cv = $("#cv"), c = cv.getContext("2d"); let W = 0, H = 0;
function size(){ const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); view.s = Math.min(W, H) / 700; }
function body(x, y, vx, vy, type, col){ const [m, r, cl] = TYPES[type]; B.push({ x, y, vx, vy, m, r, type, col: col || cl || COLS[B.length % COLS.length], tr: [] }); }
function preset(k){ B = []; merged = 0; lost = 0; simT = 0;
  if (k === "solar") { body(0, 0, 0, 0, "star"); [[90, 4], [140, 6], [200, 5], [270, 8], [340, 4]].forEach(([r, m], i) => { const v = Math.sqrt(900 / r); body(r, 0, 0, v * (i % 2 ? 1 : 1), "planet"); B[B.length - 1].m = m; B[B.length - 1].r = 3 + m * .6; }); const e = B[3]; body(e.x + 16, 0, 0, e.vy + Math.sqrt(e.m / 16), "moon"); }
  if (k === "binary") { const v = Math.sqrt(900 / (4 * 70)); body(-70, 0, 0, -v, "star", "#ffd36e"); body(70, 0, 0, v, "star", "#ff9a5a"); [260, 320].forEach(r => body(r, 0, 0, Math.sqrt(1800 / r), "planet")); }
  if (k === "eight") { const s = 120, vs = Math.sqrt(300 / s); [[-0.97000436, 0.24308753, 0.4662036850, 0.4323657300], [0.97000436, -0.24308753, 0.4662036850, 0.4323657300], [0, 0, -0.93240737, -0.86473146]].forEach(([x, y, vx, vy], i) => { B.push({ x: x * s, y: y * s, vx: vx * vs, vy: vy * vs, m: 300, r: 8, type: "star", col: ["#5ab0ff", "#ff7a85", "#ffd36e"][i], tr: [] }); }); }
  if (k === "chaos") { for (let i = 0; i < 4; i++) { const a = Math.random() * 6.28, r = 60 + Math.random() * 140; B.push({ x: Math.cos(a) * r, y: Math.sin(a) * r, vx: (Math.random() - .5) * 1.4, vy: (Math.random() - .5) * 1.4, m: 250 + Math.random() * 300, r: 8, type: "star", col: COLS[i], tr: [] }); } for (let i = 0; i < 8; i++) body((Math.random() - .5) * 500, (Math.random() - .5) * 400, (Math.random() - .5), (Math.random() - .5), "planet"); }
}
function step(dt){
  simT += dt; const n = B.length, ax = new Float64Array(n), ay = new Float64Array(n);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const a = B[i], b = B[j], dx = b.x - a.x, dy = b.y - a.y, r2 = dx * dx + dy * dy + 9, inv = 1 / (r2 * Math.sqrt(r2)); ax[i] += dx * b.m * inv; ay[i] += dy * b.m * inv; ax[j] -= dx * a.m * inv; ay[j] -= dy * a.m * inv; }
  B.forEach((b, i) => { b.vx += ax[i] * dt; b.vy += ay[i] * dt; b.x += b.vx * dt; b.y += b.vy * dt; });
  for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) { const a = B[i], b = B[j]; if (Math.hypot(a.x - b.x, a.y - b.y) < (a.r + b.r) * .7) { const M = a.m + b.m, big = a.m >= b.m ? a : b; a.vx = (a.vx * a.m + b.vx * b.m) / M; a.vy = (a.vy * a.m + b.vy * b.m) / M; a.x = (a.x * a.m + b.x * b.m) / M; a.y = (a.y * a.m + b.y * b.m) / M; a.r = Math.min(30, Math.cbrt(a.r ** 3 + b.r ** 3)); a.col = big.col; a.type = big.type; a.m = M; B.splice(j, 1); j--; merged++; } }
  const far = 4000; const before = B.length; B = B.filter(b => Math.abs(b.x) < far && Math.abs(b.y) < far); lost += before - B.length;
}
function toScreen(x, y){ return [W / 2 + x * view.s, H / 2 + y * view.s]; }
function toWorld(px, py){ return [(px - W / 2) / view.s, (py - H / 2) / view.s]; }
const stars = Array.from({ length: 160 }, () => [Math.random(), Math.random(), Math.random()]);
let frameN = 0;
function draw(){
  if (!paused) { const sub = 8, dt = .12 * +$("#sp").value; for (let i = 0; i < sub; i++) step(dt / sub * 2); if (++frameN % 2 === 0) B.forEach(b => { b.tr.push([b.x, b.y]); if (b.tr.length > 220) b.tr.shift(); }); }
  c.fillStyle = "#03060d"; c.fillRect(0, 0, W, H); stars.forEach(([a, b, s]) => { c.fillStyle = `rgba(255,255,255,${s * .5})`; c.fillRect(a * W, b * H, 1, 1); });
  if ($("#trails").checked) B.forEach(b => { if (b.tr.length < 2) return; c.strokeStyle = (b.col === "#000" ? "#b06bff" : b.col) + "66"; c.lineWidth = 1.2; c.beginPath(); b.tr.forEach((p, i) => { const [x, y] = toScreen(p[0], p[1]); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); });
  B.forEach(b => { const [x, y] = toScreen(b.x, b.y), r = Math.max(2, b.r * view.s);
    if (b.type === "star") { const g = c.createRadialGradient(x, y, 0, x, y, r * 3); g.addColorStop(0, b.col); g.addColorStop(1, "#0000"); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 3, 0, 7); c.fill(); }
    if (b.type === "bh") { c.strokeStyle = "#ffb35a"; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r * 1.6, 0, 7); c.stroke(); }
    c.fillStyle = b.col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    if ($("#vec").checked) { c.strokeStyle = "#ffffffaa"; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y); c.lineTo(x + b.vx * 18 * view.s, y + b.vy * 18 * view.s); c.stroke(); } });
  if (launch) { c.strokeStyle = "#46e0a0"; c.setLineDash([5, 4]); c.lineWidth = 2; c.beginPath(); c.moveTo(launch.x0, launch.y0); c.lineTo(launch.x1, launch.y1); c.stroke(); c.setLineDash([]); const r = Math.max(3, TYPES[$("#type").value][1] * view.s); c.fillStyle = "#46e0a0"; c.beginPath(); c.arc(launch.x0, launch.y0, r, 0, 7); c.fill(); }
  if (frameN % 10 === 0) stats();
  requestAnimationFrame(draw);
}
function stats(){ $("#stats").innerHTML = [[t("bodies"), B.length], [t("merged"), merged], [t("lost"), lost], [t("time"), Math.round(simT)]].map(([k, v]) => `<div>${k}<b>${v}</b></div>`).join(""); }
const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
cv.addEventListener("pointerdown", e => { const [x, y] = pos(e); launch = { x0: x, y0: y, x1: x, y1: y }; cv.setPointerCapture(e.pointerId); });
cv.addEventListener("pointermove", e => { if (!launch) return; const [x, y] = pos(e); launch.x1 = x; launch.y1 = y; });
cv.addEventListener("pointerup", () => { if (!launch) return; const [wx, wy] = toWorld(launch.x0, launch.y0); const vx = (launch.x0 - launch.x1) / view.s * .02, vy = (launch.y0 - launch.y1) / view.s * .02; body(wx, wy, vx, vy, $("#type").value); launch = null; });
const syncPause = () => $("#pause").textContent = paused ? t("play") : t("pause");
$("#pause").onclick = () => { paused = !paused; syncPause(); };
$("#clear").onclick = () => { B = []; merged = 0; lost = 0; };
$("#reset").onclick = () => preset($("#preset").value);
$("#preset").onchange = e => preset(e.target.value);
$("#sp").oninput = e => $("#spO").textContent = (+e.target.value).toFixed(1) + "×";
addEventListener("resize", size);
size(); preset("solar");
KIT.i18n(T, () => { const v = $("#preset").value || "solar", ty = $("#type").value || "planet"; $("#preset").innerHTML = ["solar","binary","eight","chaos","empty"].map(k => `<option value="${k}">${t("p_" + k)}</option>`).join(""); $("#preset").value = v; $("#type").innerHTML = ["planet","moon","star","bh"].map(k => `<option value="${k}">${t("ty_" + k)}</option>`).join(""); $("#type").value = ty; syncPause(); stats(); });
$("#spO").textContent = "1.0×";
requestAnimationFrame(draw);

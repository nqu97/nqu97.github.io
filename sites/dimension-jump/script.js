"use strict";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const MAX = 7;
const STR = {
  en: { back: "← All sites", vertices: "Vertices", edges: "Edges", faces: "Squares", planes: "Rotation planes", jumpTo: "Jump to dimension", down: "◀ Down", up: "Up ▶", random: "🎲 Random jump", pause: "⏸ Pause", play: "▶ Play", speed: "Speed", trails: "Trails",
    keys: "0–7 jump · ← → down/up · R random · Space pause · drag to rotate",
    dims: [
      ["Zero dimensions: a point", "A point has no length, width or height. There is nowhere to move. Jump up and it gets stretched into a line."],
      ["One dimension: a line", "Only forward and back. A line segment has 2 end points. Drag it sideways into a new direction and you get a square."],
      ["Two dimensions: a square", "Length and width. A flat being here could never see over a wall, because 'over' is a direction it doesn't have."],
      ["Three dimensions: a cube", "Our space. A cube is a square dragged at right angles to itself: 8 corners, 12 edges, 6 square faces."],
      ["Four dimensions: a tesseract", "A cube dragged into a fourth direction at right angles to all three. We only see its 3D shadow, which seems to turn inside out as it rotates."],
      ["Five dimensions: a penteract", "Each jump doubles the corners. In 5D there are 10 separate planes to rotate in, so the shadow tangles in ways 3D objects can't."],
      ["Six dimensions: a hexeract", "64 corners and 192 edges. Every corner touches exactly 6 edges, one for each direction."],
      ["Seven dimensions: a hepteract", "128 corners and 448 edges, squashed onto your flat screen. The math keeps going forever; drawing it is what gets hard."]
    ] },
  sv: { back: "← Alla sidor", vertices: "Hörn", edges: "Kanter", faces: "Kvadrater", planes: "Rotationsplan", jumpTo: "Hoppa till dimension", down: "◀ Ner", up: "Upp ▶", random: "🎲 Slumphopp", pause: "⏸ Pausa", play: "▶ Spela", speed: "Fart", trails: "Spår",
    keys: "0–7 hoppa · ← → ner/upp · R slump · Mellanslag paus · dra för att rotera",
    dims: [
      ["Noll dimensioner: en punkt", "En punkt har ingen längd, bredd eller höjd. Det finns ingenstans att röra sig. Hoppa upp så dras den ut till en linje."],
      ["En dimension: en linje", "Bara framåt och bakåt. En sträcka har 2 ändpunkter. Dra den åt sidan i en ny riktning så blir det en kvadrat."],
      ["Två dimensioner: en kvadrat", "Längd och bredd. En platt varelse här kan aldrig se över en vägg, för 'över' är en riktning den inte har."],
      ["Tre dimensioner: en kub", "Vårt rum. En kub är en kvadrat som dragits vinkelrätt mot sig själv: 8 hörn, 12 kanter, 6 kvadratiska sidor."],
      ["Fyra dimensioner: en tesserakt", "En kub dragen i en fjärde riktning, vinkelrät mot alla tre. Vi ser bara dess 3D-skugga, som verkar vända sig ut och in när den roterar."],
      ["Fem dimensioner: en penterakt", "Varje hopp dubblar hörnen. I 5D finns 10 olika plan att rotera i, så skuggan trasslar sig på sätt som 3D-föremål inte kan."],
      ["Sex dimensioner: en hexerakt", "64 hörn och 192 kanter. Varje hörn har exakt 6 kanter, en för varje riktning."],
      ["Sju dimensioner: en hepterakt", "128 hörn och 448 kanter, hoptryckta på din platta skärm. Matematiken fortsätter i all oändlighet; det svåra är att rita den."]
    ] }
};
let lang = (localStorage.getItem("kit-lang") || localStorage.getItem("dim:lang")) || ((navigator.language || "").toLowerCase().startsWith("sv") ? "sv" : "en");
const t = k => STR[lang][k];

/* geometry: unit hypercube in MAX dims; vertices are bit patterns */
const VERTS = [], EDGES = [];
for (let v = 0; v < 1 << MAX; v++) VERTS.push(v);
for (let v = 0; v < 1 << MAX; v++) for (let d = 0; d < MAX; d++) if (!(v & (1 << d))) EDGES.push([v, v | (1 << d), d]);
const binom = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - i + 1) / i; return Math.round(r); };
const HUES = [200, 330, 50, 140, 270, 20, 90];

let dim = 3, ext = Array.from({ length: MAX }, (_, d) => d < dim ? 1 : 0); // how far each axis is "extruded" (0..1), animated
let angles = {}, speed = 1, paused = false, drag = null, userRot = [0, 0];
const cv = $("#c"), g = cv.getContext("2d");
function resize(){ const r = devicePixelRatio || 1; cv.width = innerWidth * r; cv.height = innerHeight * r; g.setTransform(r, 0, 0, r, 0, 0); }
addEventListener("resize", resize); resize();

function project(v){
  const p = []; for (let d = 0; d < MAX; d++) p.push(((v >> d) & 1 ? .5 : -.5) * ext[d]);
  // rotate in every plane (i,j) whose axes both exist
  for (let i = 0; i < MAX; i++) for (let j = i + 1; j < MAX; j++) {
    const a = angles[i + "," + j] || 0; if (!a) continue;
    const c = Math.cos(a), s = Math.sin(a), x = p[i], y = p[j]; p[i] = x * c - y * s; p[j] = x * s + y * c;
  }
  // perspective from the top dimension down to 3, then 3 -> 2
  let x = p[0], y = p[1], z = p[2], scale = 1;
  for (let d = MAX - 1; d >= 3; d--) { const k = 1 / (2.2 - p[d] * ext[d]); scale *= ext[d] ? k * 1.8 : 1; }
  // user drag rotation in x-z / y-z
  const cy = Math.cos(userRot[0]), sy = Math.sin(userRot[0]); [x, z] = [x * cy - z * sy, x * sy + z * cy];
  const cx = Math.cos(userRot[1]), sx = Math.sin(userRot[1]); [y, z] = [y * cx - z * sx, y * sx + z * cx];
  const k3 = 1 / (3 - z); scale *= k3 * 3;
  return [x * scale, y * scale, z];
}
let last = performance.now(), jumpT = 0;
function frame(now){
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  for (let d = 0; d < MAX; d++) { const tgt = d < dim ? 1 : 0; ext[d] += (tgt - ext[d]) * Math.min(1, dt * 4); if (Math.abs(tgt - ext[d]) < .001) ext[d] = tgt; }
  if (!paused) for (let i = 0; i < MAX; i++) for (let j = i + 1; j < MAX; j++) {
    if (j >= dim || (i < 3 && j < 3 && dim > 3 && (i + j) % 2)) continue; // keep some 3D planes still in higher dims, so the extra-dimensional turning stands out
    const key = i + "," + j; angles[key] = (angles[key] || 0) + dt * speed * (.25 + .12 * ((i * 7 + j * 3) % 5)) * (j >= 3 ? 1.2 : .8);
  }
  jumpT = Math.max(0, jumpT - dt);
  const W = innerWidth, H = innerHeight, cx = W / 2 + (W > 900 ? 120 : 0), cy = H / 2 - (W < 640 ? 90 : 30), R = Math.min(W, H) * (W < 640 ? .28 : .3);
  g.fillStyle = $("#trails").checked ? "rgba(4,4,12,.22)" : "#04040c"; g.fillRect(0, 0, W, H);
  // warp tunnel while jumping
  if (jumpT > 0) { g.save(); g.translate(cx, cy); for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, r1 = (1 - jumpT) * Math.max(W, H) * (.2 + (i * 37 % 10) / 20); g.strokeStyle = `hsla(${HUES[dim % 7]},90%,70%,${jumpT})`; g.beginPath(); g.moveTo(Math.cos(a) * r1 * .5, Math.sin(a) * r1 * .5); g.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); g.stroke(); } g.restore(); }
  const n = 1 << Math.max(dim, ...ext.map((e, d) => e > 0 ? d + 1 : 0)), P = [];
  for (let v = 0; v < n; v++) P[v] = project(v);
  g.globalCompositeOperation = "lighter"; g.lineCap = "round";
  for (const [a, b, d] of EDGES) {
    if (b >= n || ext[d] === 0) continue;
    const pa = P[a], pb = P[b], depth = (pa[2] + pb[2]) / 2;
    g.strokeStyle = `hsla(${HUES[d]},90%,${60 + depth * 20}%,${.35 + ext[d] * .5})`; g.lineWidth = Math.max(.6, 2.4 - dim * .22 + depth);
    g.beginPath(); g.moveTo(cx + pa[0] * R, cy + pa[1] * R); g.lineTo(cx + pb[0] * R, cy + pb[1] * R); g.stroke();
  }
  const vr = Math.max(1.5, 5 - dim * .5);
  for (let v = 0; v < n; v++) { const p = P[v]; g.fillStyle = "rgba(255,255,255,.85)"; g.beginPath(); g.arc(cx + p[0] * R, cy + p[1] * R, dim === 0 ? 8 : vr, 0, 7); g.fill(); }
  g.globalCompositeOperation = "source-over";
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

function info(){
  const [name, text] = t("dims")[dim];
  $("#dimNum").textContent = dim; $("#dimName").textContent = name; $("#dimText").textContent = text;
  $("#sV").textContent = 2 ** dim; $("#sE").textContent = dim * 2 ** Math.max(0, dim - 1);
  $("#sF").textContent = dim < 2 ? 0 : binom(dim, 2) * 2 ** (dim - 2); $("#sP").textContent = binom(dim, 2);
  $$("#dims button").forEach((b, i) => b.setAttribute("aria-pressed", i === dim));
}
function jump(d){
  d = Math.max(0, Math.min(MAX, d)); if (d === dim) return;
  dim = d; jumpT = 1; const f = $("#flash"); f.classList.remove("go"); void f.offsetWidth; f.classList.add("go"); info();
}
for (let d = 0; d <= MAX; d++) { const b = document.createElement("button"); b.textContent = d + "D"; b.addEventListener("click", () => jump(d)); $("#dims").append(b); }
$("#up").addEventListener("click", () => jump(dim + 1)); $("#down").addEventListener("click", () => jump(dim - 1));
$("#random").addEventListener("click", () => { let d; do d = Math.floor(Math.random() * (MAX + 1)); while (d === dim); jump(d); });
function togglePause(){ paused = !paused; $("#pause").setAttribute("aria-pressed", paused); $("#pause").textContent = paused ? t("play") : t("pause"); }
$("#pause").addEventListener("click", togglePause);
$("#speed").addEventListener("input", e => speed = +e.target.value);
addEventListener("keydown", e => {
  if (e.target.matches("input")) return;
  if (/^[0-7]$/.test(e.key)) jump(+e.key);
  else if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); jump(dim + 1); }
  else if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); jump(dim - 1); }
  else if (e.key.toLowerCase() === "r") $("#random").click();
  else if (e.key === " ") { e.preventDefault(); togglePause(); }
});
cv.addEventListener("pointerdown", e => { drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); });
cv.addEventListener("pointermove", e => { if (!drag) return; userRot[0] += (e.clientX - drag[0]) * .01; userRot[1] += (e.clientY - drag[1]) * .01; drag = [e.clientX, e.clientY]; });
cv.addEventListener("pointerup", () => drag = null);

function applyLang(){
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $("#pause").textContent = paused ? t("play") : t("pause"); info();
}
$$("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("dim:lang", lang); localStorage.setItem("kit-lang", lang); applyLang(); }));
applyLang();
window.__dim = { jump, get dim(){ return dim; } };

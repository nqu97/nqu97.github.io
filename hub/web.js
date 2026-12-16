"use strict";
/* Home page: every project in the repo drawn as a spider web.
   Sources, merged: sites/sites.json (written by scripts/new-site.sh) and, when reachable,
   the GitHub API listing of the repo, so a folder pushed without a json entry still shows up. */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const NS = "http://www.w3.org/2000/svg";
const REPO = "nqu97/nqu97.github.io";
const SKIP_TOP = new Set(["sites", "hub", "scripts", "node_modules", "vendor", "assets"]);

const T = {
  en: { subtitle: "Every project in this repo, as a growing web", search: "Search projects", searchPh: "Search…", list: "☰ List", web: "🕸️ Web", light: "☀️ Light", dark: "🌙 Dark",
    filter: "Filter by group", all: "All", webAria: "Spider web of projects", zoom: "Zoom", reset: "Reset view", close: "Close",
    hint: "Hover or tap a node to see what it is · drag to move · scroll or pinch to zoom", open: "Open →", allProjects: "All projects",
    tests: "🧪 Test page", grid: "📁 Grid of sites", source: "Source on GitHub", center: "nqu97", hubTests: "Tests", hubSites: "All sites",
    stats: (n, t) => `${n} projects · ${t} tags`, created: "Created", status: "Status", rel: n => `Linked to ${n} projects with shared tags`, newest: "newest", noDesc: "New folder: no description yet.",
    loadedGh: n => n ? `${n} folder(s) found on GitHub that aren't in sites.json yet` : "", offline: "Showing sites.json (GitHub listing not reachable)",
    groups: { "3d": "3D & simulation", space: "Space", security: "Security & network", science: "Science", games: "Games & music", design: "Design & UI", docs: "Docs & print", tools: "Tools", apps: "Apps", new: "New", hub: "Hub" } },
  sv: { subtitle: "Alla projekt i repot, som ett växande nät", search: "Sök projekt", searchPh: "Sök…", list: "☰ Lista", web: "🕸️ Nät", light: "☀️ Ljust", dark: "🌙 Mörkt",
    filter: "Filtrera på grupp", all: "Alla", webAria: "Spindelnät av projekt", zoom: "Zoom", reset: "Återställ vy", close: "Stäng",
    hint: "Hovra eller tryck på en nod för att se vad den är · dra för att flytta · scrolla eller nyp för att zooma", open: "Öppna →", allProjects: "Alla projekt",
    tests: "🧪 Testsida", grid: "📁 Rutnät med sidor", source: "Källkod på GitHub", center: "nqu97", hubTests: "Tester", hubSites: "Alla sidor",
    stats: (n, t) => `${n} projekt · ${t} taggar`, created: "Skapad", status: "Status", rel: n => `Kopplad till ${n} projekt med gemensamma taggar`, newest: "nyast", noDesc: "Ny mapp: ingen beskrivning än.",
    loadedGh: n => n ? `${n} mapp(ar) hittade på GitHub som inte finns i sites.json än` : "", offline: "Visar sites.json (GitHub-listan gick inte att nå)",
    groups: { "3d": "3D & simulering", space: "Rymd", security: "Säkerhet & nätverk", science: "Vetenskap", games: "Spel & musik", design: "Design & UI", docs: "Dokument & tryck", tools: "Verktyg", apps: "Appar", new: "Nytt", hub: "Nav" } }
};
let lang = localStorage.getItem("kit-lang") || localStorage.getItem("hub:lang") || ((navigator.language || "").toLowerCase().startsWith("sv") ? "sv" : "en");
const t = k => T[lang][k];

const GROUP_COLORS = { science: "#a3e635", games: "#c084fc", "3d": "#38d6c4", space: "#8b9cff", security: "#ff5d6c", design: "#f472b6", docs: "#facc15", tools: "#ff8a3d", apps: "#4ade80", new: "#e5e7eb", hub: "#94a3b8" };
const GROUP_RULES = [["space", ["space"]], ["security", ["security", "crypto", "network", "dns", "privacy"]], ["games", ["game", "music", "audio"]], ["science", ["science", "sim", "algorithms", "electronics"]], ["3d", ["threejs", "3d", "webgl", "canvas", "animation"]], ["design", ["design", "ui", "mockup", "color", "typography", "email"]], ["docs", ["report", "cv", "print", "slides", "writing", "markdown"]], ["tools", ["tool", "storage", "api", "math", "productivity", "finance"]]];
const GENERIC = new Set(["html", "css", "js"]);
const groupOf = p => { if (p.isNew) return "new"; const tags = (p.tags || []).map(x => x.toLowerCase()); for (const [g, keys] of GROUP_RULES) if (tags.some(x => keys.includes(x))) return g; return "apps"; };

let projects = [], hubs = [], ghExtra = 0, ghOk = false;
const state = { group: "all", q: "", sel: null, view: "web" };

/* ---------- data ---------- */
async function load(){
  let list = [];
  try { list = await (await fetch("sites/sites.json", { cache: "no-cache" })).json(); } catch (e) {}
  list = list.filter(s => s && s.slug).map(s => ({ ...s, href: `sites/${s.slug}/` }));
  const known = new Set(list.map(s => s.slug));
  hubs = [{ slug: "tests", title: t("hubTests"), href: "tests/", hub: true, key: "hubTests" }, { slug: "sites", title: t("hubSites"), href: "sites/", hub: true, key: "hubSites" }];
  try {
    const ctl = new AbortController(); setTimeout(() => ctl.abort(), 5000);
    const [top, sub] = await Promise.all([`https://api.github.com/repos/${REPO}/contents/`, `https://api.github.com/repos/${REPO}/contents/sites`].map(u => fetch(u, { signal: ctl.signal }).then(r => r.ok ? r.json() : Promise.reject(r.status))));
    ghOk = true;
    sub.filter(f => f.type === "dir" && !f.name.startsWith("_") && !known.has(f.name)).forEach(f => { list.push({ slug: f.name, title: f.name.replace(/-/g, " "), description: "", tags: [], created: "", href: `sites/${f.name}/`, isNew: true }); ghExtra++; });
    top.filter(f => f.type === "dir" && !f.name.startsWith(".") && !f.name.startsWith("_") && !SKIP_TOP.has(f.name) && !hubs.some(h => h.slug === f.name))
       .forEach(f => hubs.push({ slug: f.name, title: f.name, href: `${f.name}/`, hub: true }));
  } catch (e) { ghOk = false; }
  // oldest first so new projects land at the end of the circle
  projects = list.map((p, i) => ({ ...p, i, group: groupOf(p) })).sort((a, b) => (a.created || "9999").localeCompare(b.created || "9999") || a.i - b.i);
  const newest = [...projects].filter(p => p.created).sort((a, b) => b.created.localeCompare(a.created) || b.i - a.i)[0];
  if (newest) newest.newest = true;
}

/* ---------- geometry ---------- */
const W = 1000, H = 1000, C = { x: W / 2, y: H / 2 };
let R = 380;
const el = (n, a = {}, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.append(e); return e; };
const GROUP_ORDER = ["security", "space", "science", "3d", "games", "tools", "apps", "design", "docs", "new"];
let sectors = [];
/* Projects are grouped into sectors (one per group, small gap between). Each node then picks the
   ring whose label box overlaps the fewest already placed labels, so labels stop piling up. */
function layout(){
  const gi = g => { const i = GROUP_ORDER.indexOf(g); return i < 0 ? 99 : i; };
  projects.sort((a, b) => gi(a.group) - gi(b.group) || (a.created || "9999").localeCompare(b.created || "9999") || a.i - b.i);
  const n = projects.length || 1, groups = [...new Set(projects.map(p => p.group))], slots = n + groups.length;
  R = Math.min(420, 270 + n * 2.4);
  const r0 = svg.getBoundingClientRect(), pad = r0.width < 640 ? 30 : 70, side = Math.min(r0.width || 1000, r0.height || 1000), RINGS = [1, .84, .68, .54, 1.13];
  const ov = (a, b) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
  {
    const s0 = side / ((R * 1.25 + pad) * 2), fs = Math.min(30, 11.5 / s0), cw = fs * .56, boxes = [];
    const box = (p, rf) => { const x = C.x + Math.cos(p.a) * R * rf, y = C.y + Math.sin(p.a) * R * rf, out = 18, lx = x + Math.cos(p.a) * out, ly = y + Math.sin(p.a) * out, w = short(p.title).length * cw + 6, h = fs * (p.newest ? 2.4 : 1.3), ca = Math.cos(p.a);
      const x0 = Math.abs(ca) < .25 ? lx - w / 2 : ca > 0 ? lx : lx - w; return { x, y, b:[Math.min(x0, x - 10), ly - fs, Math.max(x0 + w, x + 10), ly - fs + h] }; };
    let slot = 0, prev = null; sectors = [];
    projects.forEach(p => {
      if (prev !== null && p.group !== prev) slot++;
      if (p.group !== prev) sectors.push({ g:p.group, from:slot });
      prev = p.group; p.a = -Math.PI / 2 + (slot + .5) / slots * Math.PI * 2; sectors[sectors.length - 1].to = slot; slot++;
      let best = null; for (const rf of RINGS) { const c = box(p, rf), o = boxes.reduce((acc, bb) => acc + ov(c.b, bb), 0); if (!best || o < best.o - .5) best = { ...c, rf, o }; if (o === 0) break; }
      p.r = R * best.rf; p.x = best.x; p.y = best.y; boxes.push(best.b);
      const [bx0, by0, bx1, by1] = best.b, ext = Math.max(...[[bx0, by0], [bx1, by0], [bx0, by1], [bx1, by1]].map(([x, y]) => Math.hypot(x - C.x, y - C.y))); sectors[sectors.length - 1].ext = Math.max(sectors[sectors.length - 1].ext || 0, ext);
    });
  }
  sectors.forEach(sc => { sc.a0 = -Math.PI / 2 + sc.from / slots * Math.PI * 2; sc.a1 = -Math.PI / 2 + (sc.to + 1) / slots * Math.PI * 2; });
  hubs.forEach((h, i) => { h.a = Math.PI / 2 + (i - (hubs.length - 1) / 2) * .9; h.x = C.x + Math.cos(h.a) * R * .3; h.y = C.y + Math.sin(h.a) * R * .3; });
}
function draw(){
  const threads = $("#threads"), nodes = $("#nodes"); threads.innerHTML = ""; nodes.innerHTML = ""; $("#links").innerHTML = "";
  const n = projects.length, outer = R * 1.12;
  // spokes
  projects.forEach(p => el("line", { class: "spoke", x1: C.x, y1: C.y, x2: C.x + Math.cos(p.a) * outer, y2: C.y + Math.sin(p.a) * outer }, threads));
  // coloured arcs + names for each group sector
  sectors.forEach(sc => { const rr = R * .43, a0 = sc.a0 + .02, a1 = sc.a1 - .02, big = a1 - a0 > Math.PI ? 1 : 0, p0 = [C.x + Math.cos(a0) * rr, C.y + Math.sin(a0) * rr], p1 = [C.x + Math.cos(a1) * rr, C.y + Math.sin(a1) * rr];
    const arc = el("path", { class: "sector", d: `M${p0[0].toFixed(1)},${p0[1].toFixed(1)} A${rr},${rr} 0 ${big} 1 ${p1[0].toFixed(1)},${p1[1].toFixed(1)}`, stroke: GROUP_COLORS[sc.g] }, threads); el("title", {}, arc).textContent = t("groups")[sc.g] || sc.g; });
  // spiral-ish rings that sag a little between spokes, like real silk
  for (let k = 1; k <= 9; k++) {
    const rr = outer * k / 9; let d = "";
    for (let i = 0; i <= n; i++) {
      const a = -Math.PI / 2 + (i % n) / n * Math.PI * 2, x = C.x + Math.cos(a) * rr, y = C.y + Math.sin(a) * rr;
      if (!i) { d += `M${x.toFixed(1)},${y.toFixed(1)}`; continue; }
      const am = a - Math.PI / n, sag = rr * (1 - .06), mx = C.x + Math.cos(am) * sag, my = C.y + Math.sin(am) * sag;
      d += ` Q${mx.toFixed(1)},${my.toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)}`;
    }
    el("path", { class: "thread", d, opacity: (.35 + k / 18).toFixed(2) }, threads);
  }
  // center + hubs
  const cg = el("g", { class: "node center" }, nodes);
  el("circle", { class: "dot", cx: C.x, cy: C.y, r: 36, fill: "var(--glow)" }, cg);
  el("text", { x: C.x, y: C.y + 5, "text-anchor": "middle", fill: "#06201c", style: "fill:#06201c;stroke:none" }, cg).textContent = t("center");
  hubs.forEach(h => {
    el("line", { class: "spoke", x1: C.x, y1: C.y, x2: h.x, y2: h.y, "stroke-dasharray": "4 4" }, threads);
    const a = makeNode(h, nodes, 11, GROUP_COLORS.hub, "hub-node");
    el("text", { x: h.x, y: h.y + 26, "text-anchor": "middle" }, a).textContent = h.key ? t(h.key) : h.title;
  });
  // projects
  projects.forEach(p => {
    const a = makeNode(p, nodes, p.newest ? 10 : 8, GROUP_COLORS[p.group], (p.isNew ? "newbie " : "") + (p.newest ? "newbie" : ""));
    const out = 18, lx = p.x + Math.cos(p.a) * out, ly = p.y + Math.sin(p.a) * out, anchor = Math.abs(Math.cos(p.a)) < .25 ? "middle" : Math.cos(p.a) > 0 ? "start" : "end";
    const tx = el("text", { x: lx, y: ly + 4, "text-anchor": anchor }, a); tx.textContent = short(p.title);
    if (p.newest) el("text", { class: "sub", x: lx, y: ly + 17, "text-anchor": anchor }, a).textContent = `★ ${t("newest")}`;
  });
  drawSpider();
  applyFilter();
}
const short = s => s.length > 26 ? s.slice(0, 24) + "…" : s;
function makeNode(p, parent, r, color, extra){
  const a = el("a", { class: `node ${extra || ""}`.trim(), href: p.href, "data-slug": p.slug, "aria-label": `${p.title}${p.description ? ": " + p.description : ""}` }, parent);
  el("circle", { class: "halo", cx: p.x, cy: p.y, r: r + 7, stroke: color }, a);
  el("circle", { class: "dot", cx: p.x, cy: p.y, r, fill: color }, a);
  // hover preview only for real mouse pointers; on touch the tap selects instead
  const canHover = () => lastPointer === "mouse" && matchMedia("(hover: hover)").matches;
  a.addEventListener("mouseenter", () => { if (!state.sel && canHover()) { preview(p); showCard(p); } });
  a.addEventListener("mouseleave", () => { if (!state.sel && canHover()) { unpreview(); $("#card").hidden = true; } });
  a.addEventListener("focus", () => select(p));
  a.addEventListener("click", e => {
    if (dragged) { e.preventDefault(); return; }
    // first tap shows the card, second opens (focus from the same tap also selects, so ignore a just-made selection)
    if (lastPointer === "touch" && (state.sel !== p || performance.now() - selAt < 600)) { e.preventDefault(); select(p); }
  });
  p.el = a; return a;
}
function related(p){
  const tags = (p.tags || []).filter(x => !GENERIC.has(x));
  return projects.filter(q => q !== p && (q.tags || []).some(x => tags.includes(x)));
}
function preview(p){
  const lg = $("#links"); lg.innerHTML = "";
  if (p.hub) return;
  related(p).forEach(q => {   // silk threads curving through the middle of the web
    const mx = (p.x + q.x) / 2 * .6 + C.x * .4, my = (p.y + q.y) / 2 * .6 + C.y * .4;
    el("path", { class: "link on", d: `M${p.x},${p.y} Q${mx},${my} ${q.x},${q.y}`, stroke: GROUP_COLORS[p.group] }, lg);
  });
}
function unpreview(){ $("#links").innerHTML = ""; }
let selAt = 0;
function select(p){
  if (state.sel !== p) selAt = performance.now();
  state.sel = p; $$(".node").forEach(n => n.classList.toggle("sel", n.dataset.slug === p.slug)); preview(p); showCard(p);
}
function showCard(p){
  $("#card").hidden = false;
  $("#cGroup").textContent = p.hub ? t("groups").hub : t("groups")[p.group]; $("#cGroup").style.color = p.hub ? GROUP_COLORS.hub : GROUP_COLORS[p.group];
  $("#cTitle").textContent = p.key ? t(p.key) : p.title;
  $("#cDesc").textContent = p.description || (p.isNew ? t("noDesc") : "");
  $("#cTags").innerHTML = ""; (p.tags || []).forEach(x => { const s = document.createElement("span"); s.textContent = x; $("#cTags").append(s); });
  $("#cMeta").textContent = p.created ? `${t("created")}: ${p.created}${p.status ? " · " + t("status") + ": " + p.status : ""}` : "";
  const rel = p.hub ? 0 : related(p).length; $("#cRel").textContent = rel ? t("rel")(rel) : "";
  $("#cOpen").href = p.href;
  const th = $("#cThumb"); if (p.slug && !p.hub) { th.hidden = false; th.onerror = () => { th.hidden = true; }; th.src = "hub/thumbs/" + p.slug + ".webp"; } else th.hidden = true;
}
function deselect(){ state.sel = null; $("#card").hidden = true; $$(".node.sel").forEach(n => n.classList.remove("sel")); unpreview(); }
$("#close").addEventListener("click", deselect);

/* a small spider hanging on the newest project */
function drawSpider(){
  const g = $("#spider"); g.innerHTML = ""; const p = projects.find(x => x.newest); if (!p) return;
  const sx = p.x - 34 * Math.cos(p.a - .35), sy = p.y - 34 * Math.sin(p.a - .35);   // hang inward, away from the label
  el("line", { x1: p.x, y1: p.y, x2: sx, y2: sy, stroke: "var(--mut)", "stroke-width": 1 }, g);
  const b = el("g", { transform: `translate(${sx},${sy})` }, g);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) el("path", { d: `M0,0 Q${s * 8},${-6 + i * 4} ${s * 12},${-2 + i * 5}`, stroke: "var(--fg)", "stroke-width": 1.4, fill: "none" }, b);
  el("ellipse", { rx: 5, ry: 6.5, fill: "var(--fg)" }, b); el("circle", { cy: -7, r: 3.5, fill: "var(--fg)" }, b);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) el("animateTransform", { attributeName: "transform", type: "translate", values: `${sx},${sy - 40};${sx},${sy};${sx},${sy - 4};${sx},${sy}`, dur: "2.4s", fill: "freeze" }, b);
}

/* ---------- filter, search, chips ---------- */
/* full-text search: sites/search-index.json is loaded the first time someone types */
let TEXT = null, textLoading = false;
function loadText(){ if (TEXT || textLoading) return; textLoading = true; fetch("sites/search-index.json").then(r => r.json()).then(j => { TEXT = Object.fromEntries(j.map(x => [x.slug, x.text])); applyFilter(); }).catch(() => {}); }
function applyFilter(){
  const q = state.q.toLowerCase().trim(); if (q) loadText();
  const res = [];
  projects.forEach(p => {
    const meta = [p.title, p.description, ...(p.tags || [])].join(" ").toLowerCase(), body = TEXT && q.length >= 2 ? (TEXT[p.slug] || "") : "", bi = body ? body.toLowerCase().indexOf(q) : -1;
    const hit = (state.group === "all" || p.group === state.group) && (!q || meta.includes(q) || bi >= 0);
    p.hit = hit; p.el && p.el.classList.toggle("dim", !hit);
    if (q && hit) res.push({ p, score:(p.title.toLowerCase().includes(q) ? 3 : 0) + (meta.includes(q) ? 2 : 0) + (bi >= 0 ? 1 : 0), snip:bi >= 0 ? body.slice(Math.max(0, bi - 50), bi + q.length + 70) : (p.description || ""), bi:bi >= 0 ? Math.min(50, bi) : -1 });
  });
  renderResults(q, res.sort((a, b) => b.score - a.score).slice(0, 8));
  renderList();
}
function renderResults(q, res){
  let box = $("#results"); if (!box) { box = document.createElement("ul"); box.id = "results"; box.className = "results"; $(".search").append(box); }
  box.hidden = !q || !res.length; box.innerHTML = "";
  res.forEach(({ p, snip, bi }) => { const li = document.createElement("li"), a = document.createElement("a"); a.href = p.href; const b = document.createElement("b"), sm = document.createElement("small"); b.textContent = p.title;
    if (bi >= 0) { sm.append("…" + snip.slice(0, bi)); const m = document.createElement("mark"); m.textContent = snip.slice(bi, bi + q.length); sm.append(m, snip.slice(bi + q.length) + "…"); } else sm.textContent = snip;
    a.append(b, sm); li.append(a); box.append(li); });
}
document.addEventListener("click", e => { const r = $("#results"); if (r && !e.target.closest(".search")) r.hidden = true; });
$("#q").addEventListener("focus", () => { loadText(); if (state.q) applyFilter(); });
$("#q").addEventListener("keydown", e => { if (e.key === "Escape") { const r = $("#results"); if (r) r.hidden = true; } if (e.key === "Enter") { const a = document.querySelector("#results:not([hidden]) a"); if (a) location.href = a.href; } });
function renderChips(){
  const box = $("#chips"); box.innerHTML = "";
  const counts = {}; projects.forEach(p => counts[p.group] = (counts[p.group] || 0) + 1);
  const mk = (g, label, color) => { const b = document.createElement("button"); b.innerHTML = color ? `<i style="background:${color}"></i>` : ""; b.append(label); b.setAttribute("aria-pressed", state.group === g);
    b.addEventListener("click", () => { state.group = g; renderChips(); applyFilter(); }); box.append(b); };
  mk("all", `${t("all")} (${projects.length})`);
  Object.keys(GROUP_COLORS).filter(g => counts[g]).forEach(g => mk(g, `${t("groups")[g]} (${counts[g]})`, GROUP_COLORS[g]));
}
function renderList(){
  const ol = $("#listItems"); ol.innerHTML = "";
  [...hubs, ...[...projects].reverse()].filter(p => p.hub || p.hit).forEach(p => {
    const li = document.createElement("li"), a = document.createElement("a"); a.href = p.href;
    a.innerHTML = `<b><i style="background:${p.hub ? GROUP_COLORS.hub : GROUP_COLORS[p.group]}"></i><span></span></b><small></small>`;
    a.querySelector("span").textContent = p.key ? t(p.key) : p.title; a.querySelector("small").textContent = p.description || (p.isNew ? t("noDesc") : "");
    li.append(a); ol.append(li);
  });
}
$("#q").addEventListener("input", e => { state.q = e.target.value; applyFilter(); });
$("#view").addEventListener("click", () => { state.view = state.view === "web" ? "list" : "web"; const list = state.view === "list";
  $("#list").hidden = !list; $("#stage").hidden = list; $("#view").setAttribute("aria-pressed", list); $("#view").textContent = list ? t("web") : t("list"); if (list) deselect(); });

/* ---------- zoom & pan ---------- */
const svg = $("#web"), world = $("#world");
const view = { s: 1, x: 0, y: 0 };
function fit(){
  const r = svg.getBoundingClientRect(), pad = r.width < 640 ? 30 : 70, need = (R * 1.25 + pad) * 2;
  view.s = Math.min(r.width, r.height) / need; view.x = r.width / 2 - C.x * view.s; view.y = r.height / 2 - C.y * view.s; apply();
}
const apply = () => {
  world.setAttribute("transform", `translate(${view.x.toFixed(1)},${view.y.toFixed(1)}) scale(${view.s.toFixed(4)})`);
  // keep labels readable: grow them as you zoom out, and hide them when they'd only be clutter
  svg.style.setProperty("--fs", `${Math.min(30, 11.5 / view.s).toFixed(1)}px`);
  svg.classList.toggle("tiny", view.s < .36);
};
function zoomAt(f, cx, cy){ const s = Math.min(4, Math.max(.3, view.s * f)); f = s / view.s; view.x = cx - (cx - view.x) * f; view.y = cy - (cy - view.y) * f; view.s = s; apply(); }
const ptrs = new Map(); let dragged = false, lastPointer = "mouse", pinch = 0, downAt = null;
svg.addEventListener("pointerdown", e => { lastPointer = e.pointerType; ptrs.set(e.pointerId, [e.clientX, e.clientY]); dragged = false; downAt = [e.clientX, e.clientY];
  if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
svg.addEventListener("pointermove", e => {
  if (!ptrs.has(e.pointerId)) return; const [px, py] = ptrs.get(e.pointerId); ptrs.set(e.pointerId, [e.clientX, e.clientY]);
  if (ptrs.size === 2) { const [a, b] = [...ptrs.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), r = svg.getBoundingClientRect(); zoomAt(d / pinch, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top); pinch = d; dragged = true; return; }
  if (Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 6) { dragged = true; svg.classList.add("dragging"); if (!svg.hasPointerCapture(e.pointerId)) svg.setPointerCapture(e.pointerId); }
  if (dragged) { view.x += e.clientX - px; view.y += e.clientY - py; apply(); }
});
const up = e => { ptrs.delete(e.pointerId); svg.classList.remove("dragging"); if (!dragged && e.target === svg && e.type === "pointerup") deselect(); setTimeout(() => dragged = false, 0); };
svg.addEventListener("pointerup", up); svg.addEventListener("pointercancel", up);
svg.addEventListener("wheel", e => { e.preventDefault(); const r = svg.getBoundingClientRect(); zoomAt(e.deltaY < 0 ? 1.12 : 1 / 1.12, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
svg.addEventListener("dblclick", fit);
const centerZoom = f => { const r = svg.getBoundingClientRect(); zoomAt(f, r.width / 2, r.height / 2); };
$("#zin").addEventListener("click", () => centerZoom(1.25)); $("#zout").addEventListener("click", () => centerZoom(.8)); $("#zreset").addEventListener("click", fit);
addEventListener("keydown", e => { if (e.key === "Escape") deselect(); });
new ResizeObserver(fit).observe($("#stage"));

/* ---------- theme & language ---------- */
function setTheme(th){ document.documentElement.dataset.theme = th; localStorage.setItem("hub:theme", th); localStorage.setItem("kit-theme", th); $("#theme").textContent = th === "dark" ? t("light") : t("dark"); }
$("#theme").addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
function applyLang(){
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach(e => e.textContent = t(e.dataset.i18n));
  $$("[data-i18n-ph]").forEach(e => e.placeholder = t(e.dataset.i18nPh));
  $$("[data-i18n-aria]").forEach(e => e.setAttribute("aria-label", t(e.dataset.i18nAria)));
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $("#view").textContent = state.view === "list" ? t("web") : t("list");
  setTheme(document.documentElement.dataset.theme);
  const tags = new Set(projects.flatMap(p => p.tags || [])); $("#stats").textContent = t("stats")(projects.length, tags.size);
  $("#status").textContent = ghOk ? t("loadedGh")(ghExtra) : (projects.length ? t("offline") : "");
  renderChips(); draw();
  if (state.sel) { const p = [...projects, ...hubs].find(x => x.slug === state.sel.slug); p ? select(p) : deselect(); }
}
$$("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("hub:lang", lang); localStorage.setItem("kit-lang", lang); applyLang(); }));

load().then(() => { layout(); applyLang(); fit(); });
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("/sw.js").catch(() => {});

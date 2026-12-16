const $ = s => document.querySelector(s);
const GEO = "https://geocoding-api.open-meteo.com/v1/search";
const API = "https://api.open-meteo.com/v1/forecast";
const SAVED_KEY = "weather:saved", LAST_KEY = "weather:last", UNIT_KEY = "weather:unit";

/* WMO weather codes → icon + text */
const WMO = {
  0: ["☀️", L("Clear sky")], 1: ["🌤️", L("Mainly clear")], 2: ["⛅", L("Partly cloudy")], 3: ["☁️", L("Overcast")],
  45: ["🌫️", L("Fog")], 48: ["🌫️", L("Rime fog")],
  51: ["🌦️", L("Light drizzle")], 53: ["🌦️", L("Drizzle")], 55: ["🌧️", L("Heavy drizzle")], 56: ["🌧️", L("Freezing drizzle")], 57: ["🌧️", L("Freezing drizzle")],
  61: ["🌦️", L("Light rain")], 63: ["🌧️", L("Rain")], 65: ["🌧️", L("Heavy rain")], 66: ["🌧️", L("Freezing rain")], 67: ["🌧️", L("Freezing rain")],
  71: ["🌨️", L("Light snow")], 73: ["🌨️", L("Snow")], 75: ["❄️", L("Heavy snow")], 77: ["🌨️", L("Snow grains")],
  80: ["🌦️", L("Rain showers")], 81: ["🌧️", L("Rain showers")], 82: ["⛈️", L("Violent showers")], 85: ["🌨️", L("Snow showers")], 86: ["❄️", L("Snow showers")],
  95: ["⛈️", L("Thunderstorm")], 96: ["⛈️", L("Thunderstorm, hail")], 99: ["⛈️", L("Thunderstorm, hail")]
};
const wmo = c => WMO[c] || ["❔", L("Unknown")];

let unit = localStorage.getItem(UNIT_KEY) || "c";
let saved = JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
let current = null;   // { name, country, admin1, latitude, longitude }
let data = null;      // last forecast response
let reqId = 0;

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const placeLabel = p => [p.name, p.admin1 && p.admin1 !== p.name ? p.admin1 : null, p.country].filter(Boolean).join(", ");
const status = (msg, err = false) => { const s = $("#status"); s.textContent = msg; s.classList.toggle("err", err); };
const tUnit = () => unit === "c" ? "°C" : "°F";
const fmtT = v => v == null ? "–" : Math.round(v) + "°";
// Open-Meteo returns local times without offset ("2026-12-12T14:00"); format them as-is
const hourOf = iso => iso.slice(11, 16);
const dayName = (iso, i) => i === 0 ? L("Today") : new Date(iso + "T12:00").toLocaleDateString(KIT.lang === "sv" ? "sv-SE" : "en-GB", { weekday: "short", day: "numeric" });

/* ---------- search with autocomplete ---------- */
let searchTimer, results = [], active = -1;
$("#q").addEventListener("input", e => {
  clearTimeout(searchTimer);
  const q = e.target.value.trim();
  if (q.length < 2) return closeResults();
  searchTimer = setTimeout(() => search(q), 250);
});
async function search(q){
  try {
    const r = await fetch(`${GEO}?name=${encodeURIComponent(q)}&count=6&language=${KIT.lang}&format=json`);
    const j = await r.json();
    results = j.results || []; active = -1; renderResults();
  } catch { results = []; renderResults(L("Search failed. Check your connection.")); }
}
function renderResults(errMsg){
  const ul = $("#results"); ul.innerHTML = "";
  if (errMsg || !results.length) {
    const li = document.createElement("li"); li.textContent = errMsg || L("No places found"); li.className = "muted"; ul.append(li);
  }
  results.forEach((p, i) => {
    const li = document.createElement("li");
    li.id = "opt" + i; li.setAttribute("role", "option"); li.setAttribute("aria-selected", i === active);
    li.innerHTML = `${esc(p.name)}<small>${esc([p.admin1, p.country].filter(Boolean).join(", "))}</small>`;
    li.addEventListener("mousedown", e => { e.preventDefault(); choose(p); });
    ul.append(li);
  });
  ul.hidden = false; $("#q").setAttribute("aria-expanded", "true");
}
function closeResults(){ $("#results").hidden = true; $("#q").setAttribute("aria-expanded", "false"); }
$("#q").addEventListener("keydown", e => {
  if ($("#results").hidden || !results.length) return;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault(); active = (active + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length;
    renderResults(); $("#q").setAttribute("aria-activedescendant", "opt" + active);
  } else if (e.key === "Enter") { e.preventDefault(); choose(results[Math.max(active, 0)]); }
  else if (e.key === "Escape") closeResults();
});
$("#q").addEventListener("blur", () => setTimeout(closeResults, 100));
function choose(p){
  closeResults(); $("#q").value = ""; $("#q").blur();
  load({ name: p.name, admin1: p.admin1, country: p.country, latitude: p.latitude, longitude: p.longitude });
}

/* ---------- geolocation ---------- */
$("#locate").addEventListener("click", () => {
  if (!navigator.geolocation) return status(L("Location is not available in this browser."), true);
  status(L("Finding your location…"));
  navigator.geolocation.getCurrentPosition(
    pos => load({ name: L("My location"), latitude: +pos.coords.latitude.toFixed(3), longitude: +pos.coords.longitude.toFixed(3) }),
    err => status(L("Could not get your location: ") + err.message, true),
    { timeout: 10000 }
  );
});

/* ---------- units ---------- */
document.querySelectorAll("[data-unit]").forEach(b => {
  b.classList.toggle("on", b.dataset.unit === unit);
  b.addEventListener("click", () => {
    unit = b.dataset.unit; localStorage.setItem(UNIT_KEY, unit);
    document.querySelectorAll("[data-unit]").forEach(x => x.classList.toggle("on", x === b));
    if (current) load(current);
  });
});

/* ---------- saved places ---------- */
const sameSpot = (a, b) => a && b && Math.abs(a.latitude - b.latitude) < 0.01 && Math.abs(a.longitude - b.longitude) < 0.01;
function renderSaved(){
  const box = $("#saved"); box.innerHTML = "";
  for (const p of saved) {
    const chip = document.createElement("span"); chip.className = "chip" + (sameSpot(p, current) ? " on" : "");
    chip.style.border = "1px solid var(--line)"; chip.style.background = "var(--surface)";
    const go = document.createElement("button"); go.textContent = p.name; go.style.cssText = "border:0;background:none;padding:0";
    go.addEventListener("click", () => load(p));
    const x = document.createElement("button"); x.className = "x"; x.textContent = "✕"; x.setAttribute("aria-label", `Remove ${p.name}`);
    x.addEventListener("click", () => { saved = saved.filter(s => s !== p); localStorage.setItem(SAVED_KEY, JSON.stringify(saved)); renderSaved(); updateStar(); });
    chip.append(go, x); box.append(chip);
  }
}
function updateStar(){
  const on = saved.some(s => sameSpot(s, current));
  const b = $("#star"); b.setAttribute("aria-pressed", on); b.textContent = on ? L("★ Saved") : L("☆ Save place");
}
$("#star").addEventListener("click", () => {
  if (!current) return;
  if (saved.some(s => sameSpot(s, current))) saved = saved.filter(s => !sameSpot(s, current));
  else saved.push(current);
  localStorage.setItem(SAVED_KEY, JSON.stringify(saved)); renderSaved(); updateStar();
});

/* ---------- fetch forecast ---------- */
async function load(place){
  const id = ++reqId;
  current = place; localStorage.setItem(LAST_KEY, JSON.stringify(place));
  status(L("Loading weather for {p}…", { p: placeLabel(place) }));
  const params = new URLSearchParams({
    latitude: place.latitude, longitude: place.longitude, timezone: "auto", forecast_days: 7,
    current: "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m,precipitation,is_day,pressure_msl",
    hourly: "temperature_2m,precipitation,precipitation_probability,weather_code",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,sunrise,sunset,uv_index_max,wind_speed_10m_max",
    temperature_unit: unit === "c" ? "celsius" : "fahrenheit", wind_speed_unit: unit === "c" ? "ms" : "mph", precipitation_unit: "mm"
  });
  try {
    const r = await fetch(`${API}?${params}`);
    const j = await r.json();
    if (id !== reqId) return; // a newer request won
    if (!r.ok || j.error) throw new Error(j.reason || `HTTP ${r.status}`);
    data = j; render(); status("");
  } catch (e) {
    if (id !== reqId) return;
    status(L("Could not load the weather ({e}). Try again in a moment.", { e: e.message }), true);
  }
}

/* ---------- render ---------- */
function render(){
  const c = data.current, d = data.daily, cu = data.current_units;
  const [icon, desc] = wmo(c.weather_code);
  $("#dash").hidden = false;
  $("#place").textContent = placeLabel(current);
  $("#updated").textContent = L("Updated {t} local time", { t: hourOf(c.time) });
  $("#nowIcon").textContent = c.is_day === 0 && c.weather_code <= 1 ? "🌙" : icon;
  $("#nowTemp").textContent = Math.round(c.temperature_2m) + tUnit();
  $("#nowDesc").textContent = desc;
  $("#nowRange").textContent = L("H {h}  ·  L {l}", { h: fmtT(d.temperature_2m_max[0]), l: fmtT(d.temperature_2m_min[0]) });
  const dir = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"][Math.round(c.wind_direction_10m / 45) % 8];
  const facts = [
    [L("Feels like"), Math.round(c.apparent_temperature) + tUnit()],
    [L("Humidity"), c.relative_humidity_2m + "%"],
    [L("Wind"), `${Math.round(c.wind_speed_10m)} ${cu.wind_speed_10m.replace("m/s", "m/s")} ${dir}`],
    [L("Precipitation"), c.precipitation + " mm"],
    [L("Pressure"), Math.round(c.pressure_msl) + " hPa"],
    [L("UV index (max)"), d.uv_index_max[0] ?? "–"],
    [L("Sunrise"), hourOf(d.sunrise[0])],
    [L("Sunset"), hourOf(d.sunset[0])]
  ];
  $("#facts").innerHTML = facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");

  // next 24 hours starting at the current hour
  const h = data.hourly, start = Math.max(0, h.time.findIndex(t => t >= c.time.slice(0, 13)));
  const idx = [...Array(24).keys()].map(i => start + i).filter(i => i < h.time.length);
  const hours = idx.map(i => ({ time: h.time[i], temp: h.temperature_2m[i], rain: h.precipitation[i], prob: h.precipitation_probability[i], code: h.weather_code[i] }));
  lineChart($("#tempChart"), hours);
  barChart($("#rainChart"), hours);
  $("#tempTable").innerHTML = table([L("Time"), L("Temp ({u})", { u: tUnit() }), L("Conditions")], hours.map(x => [hourOf(x.time), Math.round(x.temp), wmo(x.code)[1]]));
  $("#rainTable").innerHTML = table([L("Time"), L("Precipitation (mm)"), L("Chance (%)")], hours.map(x => [hourOf(x.time), x.rain.toFixed(1), x.prob ?? "–"]));

  // 7-day list with min–max range bars on a shared scale
  const lo = Math.min(...d.temperature_2m_min), hi = Math.max(...d.temperature_2m_max), span = Math.max(hi - lo, 1);
  $("#days").innerHTML = d.time.map((t, i) => {
    const [ic, ds] = wmo(d.weather_code[i]);
    const l = ((d.temperature_2m_min[i] - lo) / span) * 100, w = Math.max(((d.temperature_2m_max[i] - d.temperature_2m_min[i]) / span) * 100, 2);
    return `<li class="day"><span>${esc(dayName(t, i))}</span><span class="ico" title="${esc(ds)}" aria-label="${esc(ds)}">${ic}</span>
      <span class="rain">💧 ${d.precipitation_sum[i].toFixed(1)} mm · ${d.precipitation_probability_max[i] ?? "–"}%</span>
      <span class="lo">${fmtT(d.temperature_2m_min[i])}</span>
      <span class="range" role="img" aria-label="${L("Low {l}, high {h}", { l: fmtT(d.temperature_2m_min[i]), h: fmtT(d.temperature_2m_max[i]) })}"><i style="left:${l}%;width:${w}%"></i></span>
      <span>${fmtT(d.temperature_2m_max[i])}</span></li>`;
  }).join("");

  renderSaved(); updateStar();
  document.title = `${Math.round(c.temperature_2m)}${tUnit()} ${current.name} · Weather dashboard`;
}
function table(head, rows){
  return `<table><thead><tr>${head.map((h, i) => `<th class="${i ? "num" : ""}">${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((v, i) => `<td class="${i ? "num" : ""}">${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}
document.querySelectorAll("[data-table]").forEach(b => b.addEventListener("click", () => {
  const t = document.getElementById(b.dataset.table), show = t.hidden;
  t.hidden = !show; b.textContent = show ? L("Hide table") : L("Show table"); b.setAttribute("aria-expanded", show);
}));

/* ---------- charts (plain SVG) ---------- */
const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs = {}, parent) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); parent?.append(n); return n; };
let W = 900, H = 220;
const M = { t: 22, r: 16, b: 26, l: 40 };
const sizeTo = container => { W = Math.max(280, container.clientWidth || 900); H = W < 500 ? 180 : 220; };
const labelEvery = () => W < 500 ? 6 : 3;
function niceTicks(min, max, n = 4){
  const step0 = (max - min) / n || 1, mag = 10 ** Math.floor(Math.log10(step0)), step = [1, 2, 2.5, 5, 10].map(s => s * mag).find(s => s >= step0);
  const ticks = []; let v = Math.floor(min / step) * step;
  do { ticks.push(+v.toFixed(6)); v += step; } while (ticks[ticks.length - 1] < max - 1e-9); // last tick always covers max
  return ticks;
}
function frame(container, ticks, yOf, xLabels, label){
  container.innerHTML = "";
  const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": label }, container);
  const g = el("g", { class: "grid" }, svg), ax = el("g", { class: "axis" }, svg);
  for (const t of ticks) {
    el("line", { x1: M.l, x2: W - M.r, y1: yOf(t), y2: yOf(t) }, g);
    el("text", { x: M.l - 8, y: yOf(t) + 4, "text-anchor": "end" }, ax).textContent = t;
  }
  xLabels.forEach(([x, txt]) => { el("text", { x, y: H - 6, "text-anchor": "middle" }, ax).textContent = txt; });
  return svg;
}
function hover(svg, n, xOf, onMove){
  const cross = el("line", { class: "cross", y1: M.t, y2: H - M.b, visibility: "hidden" }, svg);
  const hit = el("rect", { class: "hit", x: M.l, y: 0, width: W - M.l - M.r, height: H }, svg);
  const tip = $("#tip");
  const move = e => {
    const r = svg.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width) * W;
    const i = Math.max(0, Math.min(n - 1, Math.round(((x - M.l) / (W - M.l - M.r)) * (n - 1))));
    cross.setAttribute("x1", xOf(i)); cross.setAttribute("x2", xOf(i)); cross.setAttribute("visibility", "visible");
    tip.innerHTML = onMove(i); tip.hidden = false;
    const tw = tip.offsetWidth; tip.style.left = Math.min(e.clientX + 14, innerWidth - tw - 8) + "px"; tip.style.top = (e.clientY - 46) + "px";
  };
  const leave = () => { cross.setAttribute("visibility", "hidden"); tip.hidden = true; };
  hit.addEventListener("pointermove", move); hit.addEventListener("pointerdown", move); hit.addEventListener("pointerleave", leave);
}
function lineChart(container, hours){
  sizeTo(container);
  const vals = hours.map(h => h.temp), mn = Math.min(...vals), mx = Math.max(...vals);
  const ticks = niceTicks(mn - 1, mx + 1), y0 = ticks[0], y1 = ticks[ticks.length - 1];
  const xOf = i => M.l + (i / (hours.length - 1)) * (W - M.l - M.r);
  const yOf = v => M.t + (1 - (v - y0) / (y1 - y0 || 1)) * (H - M.t - M.b);
  const svg = frame(container, ticks, yOf, hours.map((h, i) => [xOf(i), hourOf(h.time)]).filter((_, i) => i % labelEvery() === 0), L("Temperature over the next 24 hours, from {a} to {b}", { a: Math.round(mn), b: Math.round(mx) + " " + tUnit() }));
  el("path", { d: hours.map((h, i) => `${i ? "L" : "M"}${xOf(i).toFixed(1)},${yOf(h.temp).toFixed(1)}`).join(""), fill: "none", stroke: "var(--temp)", "stroke-width": 2, "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);
  // label only the extremes
  const iMax = vals.indexOf(mx), iMin = vals.indexOf(mn);
  for (const [i, dy] of [[iMax, -10], [iMin, 18]]) {
    el("circle", { cx: xOf(i), cy: yOf(vals[i]), r: 4, fill: "var(--temp)", stroke: "var(--surface)", "stroke-width": 2 }, svg);
    el("text", { class: "label", x: xOf(i), y: yOf(vals[i]) + dy, "text-anchor": i === 0 ? "start" : i === hours.length - 1 ? "end" : "middle" }, svg).textContent = fmtT(vals[i]);
  }
  const dot = el("circle", { r: 5, fill: "var(--temp)", stroke: "var(--surface)", "stroke-width": 2, visibility: "hidden", "pointer-events": "none" }, svg);
  hover(svg, hours.length, xOf, i => {
    dot.setAttribute("cx", xOf(i)); dot.setAttribute("cy", yOf(vals[i])); dot.setAttribute("visibility", "visible");
    return `<b>${esc(hourOf(hours[i].time))}</b>${Math.round(vals[i])}${tUnit()} · ${esc(wmo(hours[i].code)[1])}`;
  });
  svg.addEventListener("pointerleave", () => dot.setAttribute("visibility", "hidden"));
}
function barChart(container, hours){
  sizeTo(container);
  const vals = hours.map(h => h.rain), mx = Math.max(...vals, 1);
  const ticks = niceTicks(0, mx, 3), top = ticks[ticks.length - 1];
  const band = (W - M.l - M.r) / hours.length, gap = 2;
  const xOf = i => M.l + band * i + band / 2;
  const yOf = v => M.t + (1 - v / top) * (H - M.t - M.b);
  const total = vals.reduce((a, b) => a + b, 0);
  const svg = frame(container, ticks, yOf, hours.map((h, i) => [xOf(i), hourOf(h.time)]).filter((_, i) => i % labelEvery() === 0), L("Precipitation over the next 24 hours, {t} mm in total", { t: total.toFixed(1) }));
  const bw = Math.max(band - gap, 1), base = yOf(0);
  hours.forEach((h, i) => {
    if (h.rain <= 0) return;
    const y = yOf(h.rain), hgt = base - y, r = Math.min(4, bw / 2, hgt);
    // rounded top, square bottom anchored to the baseline
    el("path", { d: `M${xOf(i) - bw / 2},${base}V${y + r}Q${xOf(i) - bw / 2},${y} ${xOf(i) - bw / 2 + r},${y}H${xOf(i) + bw / 2 - r}Q${xOf(i) + bw / 2},${y} ${xOf(i) + bw / 2},${y + r}V${base}Z`, fill: "var(--rain)" }, svg);
  });
  el("line", { class: "baseline", x1: M.l, x2: W - M.r, y1: base, y2: base }, svg);
  if (total === 0) el("text", { class: "label", x: W / 2, y: H / 2, "text-anchor": "middle" }, svg).textContent = L("No precipitation expected");
  else { const iMax = vals.indexOf(Math.max(...vals)); el("text", { class: "label", x: xOf(iMax), y: yOf(vals[iMax]) - 6, "text-anchor": "middle" }, svg).textContent = vals[iMax].toFixed(1) + " mm"; }
  hover(svg, hours.length, xOf, i => `<b>${esc(hourOf(hours[i].time))}</b>${hours[i].rain.toFixed(1)} mm · ${hours[i].prob ?? "–"}${KIT.lang === "sv" ? " risk" : " chance"}`);
}

/* redraw charts at their real width so text stays readable */
let resizeTimer, lastW = 0;
addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { const w = $("#tempChart").clientWidth; if (data && w !== lastW) { lastW = w; render(); } }, 150); });

/* ---------- start ---------- */
renderSaved();
const last = JSON.parse(localStorage.getItem(LAST_KEY) || "null");
{ let first = true; KIT.i18n(window.I18N, () => { if (!first) location.reload(); first = false; }); }
document.querySelectorAll("[data-table]").forEach(b => b.textContent = L("Show table"));
load(last || { name: "Stockholm", admin1: "Stockholm", country: "Sweden", latitude: 59.329, longitude: 18.069 });

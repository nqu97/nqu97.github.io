"use strict";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
let lang = "sv"; try { lang = (localStorage.getItem("kit-lang") || localStorage.getItem("wd-lang")) || "sv"; } catch (e) {}
const loc = () => lang === "sv" ? "sv-SE" : "en-GB";
const T = {
 sv:{back:"← Alla sidor",title:"Världsdashboard",todayBtn:"Idag",countH:"Nedräkningar",worldH:"Världsklockor",newsH:"Nyheter från världen",refresh:"↻ Uppdatera",newsNote:"Rubriker hämtas direkt från källorna (via Wikipedia och rss2json) och öppnas hos respektive nyhetssajt.",otdH:"Hände på denna dag",week:"Vecka",day:"Dag",of:"av",quarter:"Kvartal",dayBar:"Dagen",weekBar:"Veckan",monthBar:"Månaden",yearBar:"Året",wk:"v.",weekend:"Till helgen",weekendNow:"Det är helg! 🎉",newyear:"Till nyår",xmas:"Till julafton",hour:"Till nästa hel timme",days:"d",updated:"Uppdaterad",loading:"Hämtar nyheter …",fail:"Kunde inte hämta nyheter just nu. Försök igen om en stund.",wiki:"Wikipedia: I nyheterna",ahead:"före",behind:"efter",same:"samma tid som du",h:"h",tomorrow:"imorgon",yesterday:"igår",otdFail:"Kunde inte hämta.",enNote:"(på engelska)"},
 en:{back:"← All sites",title:"World Dashboard",todayBtn:"Today",countH:"Countdowns",worldH:"World clocks",newsH:"News from around the world",refresh:"↻ Refresh",newsNote:"Headlines are fetched directly from the sources (via Wikipedia and rss2json) and open on each news site.",otdH:"On this day",week:"Week",day:"Day",of:"of",quarter:"Quarter",dayBar:"Day",weekBar:"Week",monthBar:"Month",yearBar:"Year",wk:"wk",weekend:"Until the weekend",weekendNow:"It's the weekend! 🎉",newyear:"Until New Year",xmas:"Until Christmas Eve",hour:"Until the next full hour",days:"d",updated:"Updated",loading:"Loading news …",fail:"Couldn't load news right now. Try again in a moment.",wiki:"Wikipedia: In the news",ahead:"ahead",behind:"behind",same:"same time as you",h:"h",tomorrow:"tomorrow",yesterday:"yesterday",otdFail:"Couldn't load.",enNote:""}};
const t = k => T[lang][k];

/* ---------- time helpers ---------- */
function isoWeek(d){ const x = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())), n = x.getUTCDay() || 7; x.setUTCDate(x.getUTCDate() + 4 - n); const y0 = new Date(Date.UTC(x.getUTCFullYear(), 0, 1)); return Math.ceil(((x - y0) / 864e5 + 1) / 7); }
const dayOfYear = d => Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(d.getFullYear(), 0, 1)) / 864e5) + 1;
const daysInYear = y => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 366 : 365;
const pad = n => String(n).padStart(2, "0");
function span(ms){ ms = Math.max(0, ms); const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60; return (d ? d + " " + t("days") + " " : "") + `${pad(h)}:${pad(m)}:${pad(s)}`; }

/* ---------- clock + chips + bars ---------- */
function tick(){
  const n = new Date();
  $("#clock").innerHTML = `${pad(n.getHours())}:${pad(n.getMinutes())}<small>:${pad(n.getSeconds())}</small>`;
  $("#date").textContent = n.toLocaleDateString(loc(), { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const doy = dayOfYear(n), diy = daysInYear(n.getFullYear());
  $("#chips").innerHTML = [[t("week"), isoWeek(n)], [t("day"), `${doy} ${t("of")} ${diy}`], [t("quarter"), "Q" + (Math.floor(n.getMonth() / 3) + 1)], ["", Intl.DateTimeFormat().resolvedOptions().timeZone]].map(([k, v]) => `<span class="chip">${k ? k + " " : ""}<b>${v}</b></span>`).join("");
  const sod = new Date(n.getFullYear(), n.getMonth(), n.getDate()), dow = (n.getDay() + 6) % 7, som = new Date(n.getFullYear(), n.getMonth(), 1), eom = new Date(n.getFullYear(), n.getMonth() + 1, 1), soy = new Date(n.getFullYear(), 0, 1), eoy = new Date(n.getFullYear() + 1, 0, 1);
  const P = [[t("dayBar"), (n - sod) / 864e5], [t("weekBar"), (dow * 864e5 + (n - sod)) / (7 * 864e5)], [t("monthBar"), (n - som) / (eom - som)], [t("yearBar"), (n - soy) / (eoy - soy)]];
  $("#bars").innerHTML = P.map(([k, p]) => `<div class="bar"><span>${k}</span><i><b style="width:${(p * 100).toFixed(2)}%"></b></i><span>${(p * 100).toFixed(1)}%</span></div>`).join("");
  counts(n); zones(n);
  if (n.getDate() !== lastDay) { lastDay = n.getDate(); renderCal(); }
}
let lastDay = -1;

function counts(n){
  const dow = n.getDay(), sat = new Date(n.getFullYear(), n.getMonth(), n.getDate() + ((6 - dow + 7) % 7)), isWe = dow === 6 || dow === 0;
  let xmas = new Date(n.getFullYear(), 11, 24); if (n >= new Date(n.getFullYear(), 11, 25)) xmas = new Date(n.getFullYear() + 1, 11, 24);
  const hr = new Date(n); hr.setMinutes(60, 0, 0);
  const rows = [[t("weekend"), isWe ? t("weekendNow") : span(sat - n)], [t("hour"), span(hr - n)], [t("xmas"), n >= new Date(n.getFullYear(), 11, 24) && n < new Date(n.getFullYear(), 11, 25) ? "🎄" : span(xmas - n)], [t("newyear"), span(new Date(n.getFullYear() + 1, 0, 1) - n)]];
  $("#counts").innerHTML = rows.map(([k, v]) => `<li><span>${k}</span><b>${v}</b></li>`).join("");
}

/* ---------- world clocks ---------- */
const ZONES = [["Stockholm", "Europe/Stockholm", "🇸🇪"], ["London", "Europe/London", "🇬🇧"], ["New York", "America/New_York", "🇺🇸"], ["Los Angeles", "America/Los_Angeles", "🇺🇸"], ["São Paulo", "America/Sao_Paulo", "🇧🇷"], ["Lagos", "Africa/Lagos", "🇳🇬"], ["Dubai", "Asia/Dubai", "🇦🇪"], ["Mumbai", "Asia/Kolkata", "🇮🇳"], ["Beijing", "Asia/Shanghai", "🇨🇳"], ["Tokyo", "Asia/Tokyo", "🇯🇵"], ["Sydney", "Australia/Sydney", "🇦🇺"], ["Auckland", "Pacific/Auckland", "🇳🇿"], ["Reykjavík", "Atlantic/Reykjavik", "🇮🇸"], ["Helsinki", "Europe/Helsinki", "🇫🇮"], ["Berlin", "Europe/Berlin", "🇩🇪"], ["Paris", "Europe/Paris", "🇫🇷"], ["Madrid", "Europe/Madrid", "🇪🇸"], ["Istanbul", "Europe/Istanbul", "🇹🇷"], ["Moskva", "Europe/Moscow", "🇷🇺"], ["Kairo", "Africa/Cairo", "🇪🇬"], ["Nairobi", "Africa/Nairobi", "🇰🇪"], ["Johannesburg", "Africa/Johannesburg", "🇿🇦"], ["Karachi", "Asia/Karachi", "🇵🇰"], ["Bangkok", "Asia/Bangkok", "🇹🇭"], ["Singapore", "Asia/Singapore", "🇸🇬"], ["Hongkong", "Asia/Hong_Kong", "🇭🇰"], ["Seoul", "Asia/Seoul", "🇰🇷"], ["Honolulu", "Pacific/Honolulu", "🇺🇸"], ["Anchorage", "America/Anchorage", "🇺🇸"], ["Chicago", "America/Chicago", "🇺🇸"], ["Toronto", "America/Toronto", "🇨🇦"], ["Mexico City", "America/Mexico_City", "🇲🇽"], ["Bogotá", "America/Bogota", "🇨🇴"], ["Buenos Aires", "America/Argentina/Buenos_Aires", "🇦🇷"]];
let allZones = false;
function zoneParts(d, tz){ const o = {}; new Intl.DateTimeFormat("en-GB", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(d).forEach(p => o[p.type] = p.value); return o; }
function zones(n){
  const here = new Date(n.getFullYear(), n.getMonth(), n.getDate(), n.getHours(), n.getMinutes());
  $("#zones").innerHTML = ZONES.slice(0, allZones ? ZONES.length : 12).map(([name, tz, flag]) => {
    const p = zoneParts(n, tz), there = new Date(+p.year, p.month - 1, +p.day, +p.hour, +p.minute), diff = Math.round((there - here) / 36e5 * 2) / 2, hh = +p.hour, night = hh < 6 || hh >= 20;
    const dayDiff = Math.round((new Date(+p.year, p.month - 1, +p.day) - new Date(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5);
    const rel = diff === 0 ? t("same") : `${Math.abs(diff)} ${t("h")} ${diff > 0 ? t("ahead") : t("behind")}` + (dayDiff > 0 ? ` · ${t("tomorrow")}` : dayDiff < 0 ? ` · ${t("yesterday")}` : "");
    return `<div class="zone${night ? " night" : ""}"><span class="ic">${night ? "🌙" : "☀️"}</span><div class="n">${flag} ${name}</div><div class="t">${p.hour}:${p.minute}</div><div class="d">${rel}</div></div>`;
  }).join("");
}

/* ---------- calendar ---------- */
let calY = new Date().getFullYear(), calM = new Date().getMonth();
function renderCal(){
  const first = new Date(calY, calM, 1), today = new Date();
  $("#calTitle").textContent = first.toLocaleDateString(loc(), { month: "long", year: "numeric" });
  const wd = [...Array(7)].map((_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(loc(), { weekday: "short" }).replace(".", ""));
  $("#calHead").innerHTML = `<tr><th>${t("wk")}</th>${wd.map(d => `<th>${d}</th>`).join("")}</tr>`;
  const start = new Date(calY, calM, 1 - ((first.getDay() + 6) % 7)); let html = "";
  for (let w = 0; w < 6; w++) { const ws = new Date(start.getFullYear(), start.getMonth(), start.getDate() + w * 7); if (w > 3 && ws.getMonth() !== calM) break;
    html += `<tr><td class="wk">${isoWeek(ws)}</td>`; for (let i = 0; i < 7; i++) { const d = new Date(ws.getFullYear(), ws.getMonth(), ws.getDate() + i), cls = [d.getMonth() !== calM ? "out" : "", i > 4 ? "we" : "", d.toDateString() === today.toDateString() ? "now" : ""].filter(Boolean).join(" "); html += `<td class="${cls}">${d.getDate()}</td>`; } html += "</tr>"; }
  $("#calBody").innerHTML = html;
}
$("#prevM").onclick = () => { calM--; if (calM < 0) { calM = 11; calY--; } renderCal(); };
$("#nextM").onclick = () => { calM++; if (calM > 11) { calM = 0; calY++; } renderCal(); };
$("#today").onclick = () => { calY = new Date().getFullYear(); calM = new Date().getMonth(); renderCal(); };

/* ---------- news ---------- */
const FEEDS = [["wiki", null], ["BBC World", "https://feeds.bbci.co.uk/news/world/rss.xml"], ["Al Jazeera", "https://www.aljazeera.com/xml/rss/all.xml"], ["DW", "https://rss.dw.com/rdf/rss-en-world"], ["SVT Nyheter", "https://www.svt.se/nyheter/rss.xml"]];
let feed = "wiki", wikiData = null;
const text = html => new DOMParser().parseFromString(String(html || ""), "text/html").body.textContent.trim();
const safeUrl = u => { try { const x = new URL(u); return x.protocol === "https:" || x.protocol === "http:" ? x.href : null; } catch (e) { return null; } };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function cacheGet(k){ try { const v = JSON.parse(localStorage.getItem(k)); if (v && Date.now() - v.at < 10 * 60e3) return v; } catch (e) {} return null; }
function cacheSet(k, data){ const v = { at: Date.now(), data }; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} return v; }
async function getWiki(force){
  const n = new Date(), k = `wd-wiki-${n.getUTCFullYear()}${pad(n.getUTCMonth() + 1)}${pad(n.getUTCDate())}`, c = !force && cacheGet(k); if (c) return c;
  const r = await fetch(`https://en.wikipedia.org/api/rest_v1/feed/featured/${n.getUTCFullYear()}/${pad(n.getUTCMonth() + 1)}/${pad(n.getUTCDate())}`); if (!r.ok) throw new Error(r.status);
  const j = await r.json();
  const news = (j.news || []).map(x => { const l = (x.links || [])[0]; return { title: text(x.story), url: l && l.content_urls ? safeUrl(l.content_urls.desktop.page) : null, meta: "Wikipedia" }; });
  const otd = (j.onthisday || []).slice(0, 12).map(x => ({ year: x.year, text: x.text, url: x.pages && x.pages[0] && x.pages[0].content_urls ? safeUrl(x.pages[0].content_urls.desktop.page) : null }));
  return cacheSet(k, { news, otd });
}
async function getRss(url, force){
  const k = "wd-rss-" + url, c = !force && cacheGet(k); if (c) return c;
  const r = await fetch("https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(url)); if (!r.ok) throw new Error(r.status);
  const j = await r.json(); if (j.status !== "ok") throw new Error(j.message || "error");
  return cacheSet(k, { news: (j.items || []).slice(0, 12).map(x => ({ title: text(x.title), url: safeUrl(x.link), date: x.pubDate })) });
}
function renderTabs(){ $("#tabs").innerHTML = FEEDS.map(([id]) => `<button type="button" role="tab" data-f="${esc(id)}" aria-selected="${id === feed}">${id === "wiki" ? t("wiki") : esc(id)}</button>`).join(""); }
$("#tabs").onclick = e => { const b = e.target.closest("button"); if (b) { feed = b.dataset.f; renderTabs(); loadNews(); } };
async function loadNews(force){
  $("#items").innerHTML = `<li class="msg">${t("loading")}</li>`;
  try {
    const v = feed === "wiki" ? await getWiki(force) : await getRss(FEEDS.find(f => f[0] === feed)[1], force);
    if (feed === "wiki") wikiData = v.data;
    const list = v.data.news.filter(x => x.title);
    $("#items").innerHTML = list.length ? list.map(x => `<li>${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title)}</a>` : esc(x.title)}<small>${x.date ? esc(new Date(x.date.replace(" ", "T") + (/Z|[+-]\d\d:?\d\d$/.test(x.date) ? "" : "Z")).toLocaleString(loc(), { dateStyle: "medium", timeStyle: "short" })) : esc(x.meta || "")}${feed === "wiki" && lang === "sv" ? " " + t("enNote") : ""}</small></li>`).join("") : `<li class="msg">–</li>`;
    $("#updated").textContent = `${t("updated")} ${new Date(v.at).toLocaleTimeString(loc(), { hour: "2-digit", minute: "2-digit" })}`;
  } catch (e) { $("#items").innerHTML = `<li class="msg">${t("fail")}</li>`; }
  if (!wikiData) { try { wikiData = (await getWiki()).data; } catch (e) {} }
  renderOtd();
}
function renderOtd(){ $("#otd").innerHTML = wikiData && wikiData.otd.length ? wikiData.otd.map(x => `<li><b>${esc(x.year)}</b>${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.text)}</a>` : esc(x.text)}</li>`).join("") : `<li class="muted">${t("otdFail")}</li>`; }
$("#refresh").onclick = () => loadNews(true);

/* ---------- i18n ---------- */
function applyLang(){
  document.documentElement.lang = lang; document.title = t("title");
  $$("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
  $$(".langs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === lang));
  renderTabs(); renderCal(); tick(); loadNews(); wxLang(); fxLang();
}
$$(".langs button").forEach(b => b.onclick = () => { lang = b.dataset.l; try { localStorage.setItem("wd-lang", lang); localStorage.setItem("kit-lang", lang); } catch (e) {} applyLang(); });


/* ---------- weather (Open-Meteo) ---------- */
Object.assign(T.sv, { weatherH: "Väder", myPos: "📍 Min plats", weatherNote: "Väderdata: Open-Meteo. \"Min plats\" frågar webbläsaren om din position och skickar bara koordinaterna till Open-Meteo.", feels: "Känns som", wind: "Vind", hum: "Luftfuktighet", sun: "Sol upp / ned", wFail: "Kunde inte hämta väder just nu.", geoFail: "Positionen kunde inte hämtas.", myLoc: "Min plats", fxH: "Växelkurser", fxNote: "Kurser: Europeiska centralbanken via Frankfurter, uppdateras vardagar. Datum: ", fxFail: "Kunde inte hämta växelkurser just nu.", d30: "30 dagar", showAll: "Visa alla", showLess: "Visa färre", searchCity: "Sök valfri stad …", noHits: "Inga träffar." });
Object.assign(T.en, { weatherH: "Weather", myPos: "📍 My location", weatherNote: "Weather data: Open-Meteo. \"My location\" asks your browser for your position and only sends the coordinates to Open-Meteo.", feels: "Feels like", wind: "Wind", hum: "Humidity", sun: "Sunrise / sunset", wFail: "Couldn't load the weather right now.", geoFail: "Couldn't get your position.", myLoc: "My location", fxH: "Exchange rates", fxNote: "Rates: European Central Bank via Frankfurter, updated on weekdays. Date: ", fxFail: "Couldn't load exchange rates right now.", d30: "30 days", showAll: "Show all", showLess: "Show fewer", searchCity: "Search any city …", noHits: "No matches." });
const WMO = { 0: ["☀️", "Klart", "Clear"], 1: ["🌤️", "Mestadels klart", "Mainly clear"], 2: ["⛅", "Halvklart", "Partly cloudy"], 3: ["☁️", "Mulet", "Overcast"], 45: ["🌫️", "Dimma", "Fog"], 48: ["🌫️", "Rimfrostdimma", "Rime fog"], 51: ["🌦️", "Lätt duggregn", "Light drizzle"], 53: ["🌦️", "Duggregn", "Drizzle"], 55: ["🌧️", "Tätt duggregn", "Dense drizzle"], 56: ["🌧️", "Underkylt duggregn", "Freezing drizzle"], 57: ["🌧️", "Underkylt duggregn", "Freezing drizzle"], 61: ["🌦️", "Lätt regn", "Light rain"], 63: ["🌧️", "Regn", "Rain"], 65: ["🌧️", "Kraftigt regn", "Heavy rain"], 66: ["🌧️", "Underkylt regn", "Freezing rain"], 67: ["🌧️", "Underkylt regn", "Freezing rain"], 71: ["🌨️", "Lätt snöfall", "Light snow"], 73: ["🌨️", "Snöfall", "Snow"], 75: ["❄️", "Kraftigt snöfall", "Heavy snow"], 77: ["🌨️", "Snökorn", "Snow grains"], 80: ["🌦️", "Regnskurar", "Rain showers"], 81: ["🌧️", "Regnskurar", "Rain showers"], 82: ["⛈️", "Kraftiga skurar", "Violent showers"], 85: ["🌨️", "Snöbyar", "Snow showers"], 86: ["❄️", "Kraftiga snöbyar", "Heavy snow showers"], 95: ["⛈️", "Åska", "Thunderstorm"], 96: ["⛈️", "Åska med hagel", "Thunderstorm with hail"], 99: ["⛈️", "Åska med hagel", "Thunderstorm with hail"] };
const wmo = c => { const w = WMO[c] || ["🌡️", "–", "–"]; return [w[0], lang === "sv" ? w[1] : w[2]]; };
const CITIES = [["Stockholm", 59.33, 18.07], ["Göteborg", 57.71, 11.97], ["Malmö", 55.6, 13.0], ["Uppsala", 59.86, 17.64], ["Västerås", 59.61, 16.54], ["Örebro", 59.27, 15.21], ["Linköping", 58.41, 15.62], ["Norrköping", 58.59, 16.19], ["Jönköping", 57.78, 14.16], ["Växjö", 56.88, 14.81], ["Kalmar", 56.66, 16.36], ["Visby", 57.64, 18.29], ["Karlstad", 59.38, 13.5], ["Gävle", 60.67, 17.14], ["Sundsvall", 62.39, 17.31], ["Östersund", 63.18, 14.64], ["Umeå", 63.83, 20.26], ["Luleå", 65.58, 22.15], ["Kiruna", 67.86, 20.23], ["Oslo", 59.91, 10.75], ["Köpenhamn", 55.68, 12.57], ["Helsingfors", 60.17, 24.94], ["Reykjavík", 64.15, -21.94], ["London", 51.51, -0.13], ["Paris", 48.86, 2.35], ["Berlin", 52.52, 13.4], ["Amsterdam", 52.37, 4.9], ["Madrid", 40.42, -3.7], ["Rom", 41.9, 12.5], ["Wien", 48.21, 16.37], ["Warszawa", 52.23, 21.01], ["Aten", 37.98, 23.73], ["Istanbul", 41.01, 28.98], ["Moskva", 55.76, 37.62], ["Kairo", 30.04, 31.24], ["Nairobi", -1.29, 36.82], ["Lagos", 6.52, 3.38], ["Kapstaden", -33.92, 18.42], ["Dubai", 25.2, 55.27], ["Mumbai", 19.08, 72.88], ["Bangkok", 13.76, 100.5], ["Singapore", 1.35, 103.82], ["Hongkong", 22.32, 114.17], ["Beijing", 39.9, 116.4], ["Seoul", 37.57, 126.98], ["Tokyo", 35.68, 139.69], ["Sydney", -33.87, 151.21], ["Auckland", -36.85, 174.76], ["Honolulu", 21.31, -157.86], ["Los Angeles", 34.05, -118.24], ["Chicago", 41.88, -87.63], ["Toronto", 43.65, -79.38], ["New York", 40.71, -74.01], ["Mexico City", 19.43, -99.13], ["Bogotá", 4.71, -74.07], ["Lima", -12.05, -77.04], ["São Paulo", -23.55, -46.63], ["Buenos Aires", -34.6, -58.38]];
let wPlace = null; try { wPlace = JSON.parse(localStorage.getItem("wd-place")); } catch (e) {}
if (!wPlace || typeof wPlace.lat !== "number") wPlace = { name: "Stockholm", lat: 59.33, lon: 18.07 };
let wData = null;
function fillCities(){ const sel = $("#wCity"), mine = wPlace.name === "__me", known = CITIES.some(c => c[0] === wPlace.name), custom = !mine && !known;
  sel.innerHTML = (mine ? `<option value="__me">📍 ${t("myLoc")}</option>` : "") + (custom ? `<option value="__custom">🔎 ${esc(wPlace.name)}</option>` : "") + CITIES.map(c => `<option value="${esc(c[0])}">${esc(c[0])}</option>`).join("");
  sel.value = mine ? "__me" : custom ? "__custom" : wPlace.name; }
async function loadWeather(){
  $("#wNow").innerHTML = `<span class="muted">${t("loading").replace(/nyheter|news/, "…")}</span>`;
  const k = `wd-wx-${wPlace.lat.toFixed(2)},${wPlace.lon.toFixed(2)}`;
  try {
    let v = cacheGet(k);
    if (!v) { const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${wPlace.lat}&longitude=${wPlace.lon}&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,relative_humidity_2m,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset&timezone=auto&forecast_days=7&wind_speed_unit=ms`); if (!r.ok) throw new Error(r.status); v = cacheSet(k, await r.json()); }
    wData = v.data; renderWeather();
  } catch (e) { wData = null; $("#wNow").innerHTML = `<span class="muted">${t("wFail")}</span>`; $("#wDays").innerHTML = ""; }
}
function renderWeather(){
  if (!wData) return; const c = wData.current, d = wData.daily, [ic, txt] = wmo(c.weather_code), night = c.is_day === 0 && c.weather_code <= 1;
  const hm = s => (s || "").slice(11, 16);
  $("#wNow").innerHTML = `<span class="ico">${night ? "🌙" : ic}</span><span class="temp">${Math.round(c.temperature_2m)}°</span><div class="meta"><b>${esc(wPlace.name === "__me" ? t("myLoc") : wPlace.name)} · ${esc(txt)}</b><span>${t("feels")} ${Math.round(c.apparent_temperature)}° · ${t("wind")} ${Math.round(c.wind_speed_10m)} m/s · ${t("hum")} ${Math.round(c.relative_humidity_2m)} %</span><span>${t("sun")}: ${hm(d.sunrise[0])} / ${hm(d.sunset[0])}</span></div>`;
  $("#wDays").innerHTML = d.time.map((day, i) => { const [di] = wmo(d.weather_code[i]), wd = new Date(day + "T12:00:00").toLocaleDateString(loc(), { weekday: "short" }).replace(".", ""); return `<div class="w-day" title="${esc(wmo(d.weather_code[i])[1])}"><div>${esc(wd)}</div><div class="i">${di}</div><div class="hi">${Math.round(d.temperature_2m_max[i])}°</div><div class="lo">${Math.round(d.temperature_2m_min[i])}°</div><div class="pp">💧${d.precipitation_probability_max[i] ?? 0}%</div></div>`; }).join("");
}
function savePlace(){ try { localStorage.setItem("wd-place", JSON.stringify(wPlace)); } catch (e) {} }
$("#wCity").onchange = e => { const c = CITIES.find(x => x[0] === e.target.value); if (!c) return; wPlace = { name: c[0], lat: c[1], lon: c[2] }; savePlace(); fillCities(); loadWeather(); };
$("#wGeo").onclick = () => { if (!navigator.geolocation) { $("#wNow").innerHTML = `<span class="muted">${t("geoFail")}</span>`; return; }
  navigator.geolocation.getCurrentPosition(p => { wPlace = { name: "__me", lat: Math.round(p.coords.latitude * 100) / 100, lon: Math.round(p.coords.longitude * 100) / 100 }; savePlace(); fillCities(); loadWeather(); }, () => { $("#wNow").innerHTML = `<span class="muted">${t("geoFail")}</span>`; }, { timeout: 10000, maximumAge: 600000 }); };
function wxLang(){ fillCities(); if (wData) renderWeather(); else loadWeather(); }
setInterval(() => loadWeather(), 15 * 60e3);

/* ---------- exchange rates (Frankfurter / ECB) ---------- */
const CUR = ["SEK", "EUR", "USD", "GBP", "NOK", "DKK", "ISK", "CHF", "PLN", "CZK", "HUF", "RON", "TRY", "JPY", "CNY", "HKD", "KRW", "INR", "IDR", "MYR", "PHP", "SGD", "THB", "AUD", "NZD", "CAD", "MXN", "BRL", "ILS", "ZAR"];
let allFx = false;
let fx = null, fxFrom = "EUR", fxTo = "SEK", fxSeries = null;
try { fxFrom = localStorage.getItem("wd-fx-from") || "EUR"; fxTo = localStorage.getItem("wd-fx-to") || "SEK"; } catch (e) {}
const curName = c => { try { return new Intl.DisplayNames([loc()], { type: "currency" }).of(c); } catch (e) { return c; } };
const fmt = (n, d = 4) => n.toLocaleString(loc(), { maximumFractionDigits: n >= 100 ? 2 : d });
function fillFx(){ const o = CUR.map(c => `<option value="${c}">${c} – ${esc(curName(c))}</option>`).join(""); $("#fxFrom").innerHTML = o; $("#fxTo").innerHTML = o; $("#fxFrom").value = fxFrom; $("#fxTo").value = fxTo; }
async function loadFx(){
  try {
    let v = cacheGet("wd-fx-" + fxFrom);
    if (!v) { const r = await fetch(`https://api.frankfurter.dev/v1/latest?base=${fxFrom}&symbols=${CUR.filter(c => c !== fxFrom).join(",")}`); if (!r.ok) throw new Error(r.status); v = cacheSet("wd-fx-" + fxFrom, await r.json()); }
    fx = v.data; fx.rates[fxFrom] = 1; renderFx(); loadSeries();
  } catch (e) { fx = null; $("#fxRes").textContent = ""; $("#fxTab").innerHTML = ""; $("#fxNote").textContent = t("fxFail"); }
}
async function loadSeries(){
  const key = `wd-fxs-${fxFrom}-${fxTo}`; fxSeries = null;
  if (fxFrom !== fxTo) try {
    let v = cacheGet(key);
    if (!v) { const s = new Date(Date.now() - 31 * 864e5).toISOString().slice(0, 10), r = await fetch(`https://api.frankfurter.dev/v1/${s}..?base=${fxFrom}&symbols=${fxTo}`); if (!r.ok) throw new Error(r.status); v = cacheSet(key, await r.json()); }
    fxSeries = Object.entries(v.data.rates).map(([d, o]) => [d, o[fxTo]]).filter(x => typeof x[1] === "number");
  } catch (e) {}
  drawFx(); renderFx();
}
function renderFx(){
  if (!fx) return; const amt = Math.max(0, parseFloat($("#fxAmt").value) || 0), r = fx.rates[fxTo];
  $("#fxRes").textContent = r ? `${fmt(amt, 2)} ${fxFrom} = ${fmt(amt * r)} ${fxTo}` : "–";
  const prev = fxSeries && fxSeries.length > 1 ? fxSeries[fxSeries.length - 2][1] : null;
  $("#fxTab").innerHTML = CUR.filter(c => c !== fxFrom).slice(0, allFx ? 99 : 8).map(c => `<tr><td>1 ${fxFrom} → ${c}</td><td>${fmt(fx.rates[c])}${c === fxTo && prev ? ` <span class="${fx.rates[c] >= prev ? "up" : "dn"}">${fx.rates[c] >= prev ? "▲" : "▼"}</span>` : ""}</td></tr>`).join("");
  $("#fxMore").textContent = allFx ? t("showLess") : t("showAll") + ` (${CUR.length - 1})`;
  $("#fxNote").textContent = t("fxNote") + new Date(fx.date + "T12:00:00").toLocaleDateString(loc(), { dateStyle: "medium" });
}
function drawFx(){
  const cv = $("#fxChart"), w = cv.clientWidth || 300, h = 90, dpr = Math.min(2, devicePixelRatio || 1); cv.width = w * dpr; cv.height = h * dpr; const x = cv.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h);
  if (!fxSeries || fxSeries.length < 2) return;
  const v = fxSeries.map(s => s[1]), mn = Math.min(...v), mx = Math.max(...v), pad = (mx - mn) * .15 || mx * .01, lo = mn - pad, hi = mx + pad, X = i => 4 + i / (v.length - 1) * (w - 8), Y = y => h - 14 - (y - lo) / (hi - lo) * (h - 22);
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#5ab0ff55"); g.addColorStop(1, "#5ab0ff00");
  x.beginPath(); v.forEach((y, i) => i ? x.lineTo(X(i), Y(y)) : x.moveTo(X(i), Y(y))); x.lineTo(X(v.length - 1), h - 14); x.lineTo(X(0), h - 14); x.fillStyle = g; x.fill();
  x.beginPath(); v.forEach((y, i) => i ? x.lineTo(X(i), Y(y)) : x.moveTo(X(i), Y(y))); x.strokeStyle = "#5ab0ff"; x.lineWidth = 2; x.stroke();
  x.fillStyle = "#8c99b3"; x.font = "11px system-ui"; x.fillText(`${t("d30")} · ${fxFrom}/${fxTo} · min ${fmt(mn)} · max ${fmt(mx)}`, 4, h - 2);
}
$("#fxAmt").oninput = renderFx;
$("#fxFrom").onchange = e => { fxFrom = e.target.value; try { localStorage.setItem("wd-fx-from", fxFrom); } catch (er) {} loadFx(); };
$("#fxTo").onchange = e => { fxTo = e.target.value; try { localStorage.setItem("wd-fx-to", fxTo); } catch (er) {} renderFx(); loadSeries(); };
$("#fxSwap").onclick = () => { [fxFrom, fxTo] = [fxTo, fxFrom]; try { localStorage.setItem("wd-fx-from", fxFrom); localStorage.setItem("wd-fx-to", fxTo); } catch (e) {} fillFx(); loadFx(); };
addEventListener("resize", drawFx);
$("#fxMore").onclick = () => { allFx = !allFx; renderFx(); };
$("#zMore").onclick = () => { allZones = !allZones; $("#zMore").textContent = allZones ? t("showLess") : t("showAll") + ` (${ZONES.length})`; tick(); };
/* city search (Open-Meteo geocoding) */
let sTimer = null;
$("#wSearch").oninput = e => { clearTimeout(sTimer); const q = e.target.value.trim(); if (q.length < 2) { $("#wHits").innerHTML = ""; return; } sTimer = setTimeout(() => searchCity(q), 350); };
async function searchCity(q){
  try { const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=6&language=${lang}&format=json`); const j = await r.json();
    const res = (j.results || []).filter(x => typeof x.latitude === "number");
    $("#wHits").innerHTML = res.length ? res.map((x, i) => `<li><button type="button" data-i="${i}">${esc(x.name)}<small>${esc([x.admin1, x.country].filter(Boolean).join(", "))}</small></button></li>`).join("") : `<li class="muted">${t("noHits")}</li>`;
    $("#wHits").onclick = ev => { const b = ev.target.closest("button"); if (!b) return; const x = res[+b.dataset.i]; wPlace = { name: x.name, lat: Math.round(x.latitude * 100) / 100, lon: Math.round(x.longitude * 100) / 100 }; savePlace(); $("#wHits").innerHTML = ""; $("#wSearch").value = ""; fillCities(); loadWeather(); };
  } catch (err) { $("#wHits").innerHTML = `<li class="muted">${t("wFail")}</li>`; }
}
function fxLang(){ $("#wSearch").placeholder = t("searchCity"); $("#zMore").textContent = allZones ? t("showLess") : t("showAll") + ` (${ZONES.length})`; fillFx(); if (fx) { renderFx(); drawFx(); } else loadFx(); }

/* ---------- crypto (CoinGecko) ---------- */
Object.assign(T.sv, { cryptoH: "Kryptovalutor", cName: "Namn", cPrice: "Pris", cCap: "Börsvärde", c7: "7 dagar", cryptoNote: "Data: CoinGecko, uppdateras varannan minut. Kryptovalutor är mycket volatila – detta är ingen finansiell rådgivning.", cFail: "Kunde inte hämta kryptokurser just nu.", stocksH: "Aktiekurser och index", stocksNote: "Kurswidget från TradingView (laddas från deras servrar). Kurser kan vara fördröjda beroende på börs.", gSe: "Sverige", gUs: "USA", gIdx: "Index", gFx: "Råvaror" });
Object.assign(T.en, { cryptoH: "Cryptocurrencies", cName: "Name", cPrice: "Price", cCap: "Market cap", c7: "7 days", cryptoNote: "Data: CoinGecko, updated every two minutes. Crypto is very volatile – this is not financial advice.", cFail: "Couldn't load crypto prices right now.", stocksH: "Stocks and indices", stocksNote: "Quote widget from TradingView (loaded from their servers). Prices may be delayed depending on the exchange.", gSe: "Sweden", gUs: "USA", gIdx: "Indices", gFx: "Commodities" });
let cCur = "SEK"; try { cCur = localStorage.getItem("wd-ccur") || "SEK"; } catch (e) {}
let cData = null;
const money = (n, cur, max) => n == null ? "–" : n.toLocaleString(loc(), { style: "currency", currency: cur, maximumFractionDigits: max != null ? max : n >= 100 ? 0 : n >= 1 ? 2 : 6 });
const compact = (n, cur) => n == null ? "–" : n.toLocaleString(loc(), { style: "currency", currency: cur, notation: "compact", maximumFractionDigits: 1 });
const pct = n => n == null ? "<td class=\"r\">–</td>" : `<td class="r ${n >= 0 ? "up" : "dn"}">${n >= 0 ? "▲" : "▼"} ${Math.abs(n).toLocaleString(loc(), { maximumFractionDigits: 1 })} %</td>`;
function spark(v){ if (!v || v.length < 2) return ""; const w = 110, h = 30, mn = Math.min(...v), mx = Math.max(...v), step = Math.max(1, Math.floor(v.length / 60)), pts = v.filter((_, i) => i % step === 0).map((y, i, a) => `${(i / (a.length - 1) * w).toFixed(1)},${(h - 2 - (y - mn) / ((mx - mn) || 1) * (h - 4)).toFixed(1)}`).join(" "); return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><polyline fill="none" stroke="${v[v.length - 1] >= v[0] ? "#46e0a0" : "#ff8a8a"}" stroke-width="1.6" points="${pts}"/></svg>`; }
async function loadCrypto(force){
  const k = "wd-cg-" + cCur;
  try {
    let v = !force && (() => { try { const x = JSON.parse(localStorage.getItem(k)); return x && Date.now() - x.at < 120e3 ? x : null; } catch (e) { return null; } })();
    if (!v) { const r = await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=${cCur.toLowerCase()}&order=market_cap_desc&per_page=15&page=1&sparkline=true&price_change_percentage=24h,7d`); if (!r.ok) throw new Error(r.status); v = cacheSet(k, await r.json()); }
    cData = v; renderCrypto();
  } catch (e) { if (!cData) $("#cBody").innerHTML = `<tr><td colspan="7" class="muted">${t("cFail")}</td></tr>`; }
}
function renderCrypto(){
  if (!cData) return; const cur = cCur;
  $("#cBody").innerHTML = cData.data.map(c => { const img = safeUrl(c.image); return `<tr><td>${c.market_cap_rank ?? ""}</td><td>${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : ""}${esc(c.name)}<span class="sym">${esc(c.symbol)}</span></td><td class="r">${money(c.current_price, cur)}</td>${pct(c.price_change_percentage_24h_in_currency)}${pct(c.price_change_percentage_7d_in_currency).replace('<td class="r', '<td class="r c7d')}<td class="r hide-s">${compact(c.market_cap, cur)}</td><td class="hide-s">${spark(c.sparkline_in_7d && c.sparkline_in_7d.price)}</td></tr>`; }).join("");
  $("#cUpdated").textContent = `${t("updated")} ${new Date(cData.at).toLocaleTimeString(loc(), { hour: "2-digit", minute: "2-digit" })}`;
}
$("#cCur").onchange = e => { cCur = e.target.value; try { localStorage.setItem("wd-ccur", cCur); } catch (er) {} loadCrypto(); };
setInterval(() => loadCrypto(true), 120e3);

/* ---------- stocks (TradingView embed) ---------- */
let tvLang = null;
function loadStocks(){
  if (tvLang === lang) return; tvLang = lang;
  const box = $("#tv"); box.innerHTML = '<div class="tradingview-widget-container"><div class="tradingview-widget-container__widget"></div></div>';
  const cfg = { width: "100%", height: innerWidth < 640 ? 420 : 460, colorTheme: "dark", isTransparent: true, showSymbolLogo: true, locale: lang === "sv" ? "sv_SE" : "en",
    symbolsGroups: [
      { name: t("gSe"), symbols: [["OMXSTO:OMXS30", "OMXS30"], ["OMXSTO:VOLV_B", "Volvo B"], ["OMXSTO:ERIC_B", "Ericsson B"], ["OMXSTO:HM_B", "H&M B"], ["OMXSTO:ATCO_A", "Atlas Copco A"], ["OMXSTO:INVE_B", "Investor B"], ["OMXSTO:SEB_A", "SEB A"], ["OMXSTO:EVO", "Evolution"]].map(([s, d]) => ({ name: s, displayName: d })) },
      { name: t("gUs"), symbols: [["NASDAQ:AAPL", "Apple"], ["NASDAQ:MSFT", "Microsoft"], ["NASDAQ:NVDA", "Nvidia"], ["NASDAQ:AMZN", "Amazon"], ["NASDAQ:GOOGL", "Alphabet"], ["NASDAQ:META", "Meta"], ["NASDAQ:TSLA", "Tesla"]].map(([s, d]) => ({ name: s, displayName: d })) },
      { name: t("gIdx"), symbols: [["FOREXCOM:SPXUSD", "S&P 500"], ["FOREXCOM:NSXUSD", "Nasdaq 100"], ["FOREXCOM:DJI", "Dow Jones"], ["XETR:DAX", "DAX"], ["FOREXCOM:UKXGBP", "FTSE 100"], ["INDEX:NKY", "Nikkei 225"]].map(([s, d]) => ({ name: s, displayName: d })) },
      { name: t("gFx"), symbols: [["TVC:GOLD", "Gold"], ["TVC:SILVER", "Silver"], ["TVC:UKOIL", "Brent"], ["TVC:USOIL", "WTI"]].map(([s, d]) => ({ name: s, displayName: d })) }] };
  const sc = document.createElement("script"); sc.src = "https://s3.tradingview.com/external-embedding/embed-widget-market-quotes.js"; sc.async = true; sc.textContent = JSON.stringify(cfg);
  box.firstChild.appendChild(sc);
}
const _applyLang2 = applyLang;
applyLang = function(){ _applyLang2(); $("#cCur").value = cCur; renderCrypto(); if (!cData) loadCrypto(); loadStocks(); };

applyLang(); setInterval(tick, 1000);

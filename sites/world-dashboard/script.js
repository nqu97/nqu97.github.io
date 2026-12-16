"use strict";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
let lang = "sv"; try { lang = localStorage.getItem("wd-lang") || "sv"; } catch (e) {}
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
const ZONES = [["Stockholm", "Europe/Stockholm", "🇸🇪"], ["London", "Europe/London", "🇬🇧"], ["New York", "America/New_York", "🇺🇸"], ["Los Angeles", "America/Los_Angeles", "🇺🇸"], ["São Paulo", "America/Sao_Paulo", "🇧🇷"], ["Lagos", "Africa/Lagos", "🇳🇬"], ["Dubai", "Asia/Dubai", "🇦🇪"], ["Mumbai", "Asia/Kolkata", "🇮🇳"], ["Beijing", "Asia/Shanghai", "🇨🇳"], ["Tokyo", "Asia/Tokyo", "🇯🇵"], ["Sydney", "Australia/Sydney", "🇦🇺"], ["Auckland", "Pacific/Auckland", "🇳🇿"]];
function zoneParts(d, tz){ const o = {}; new Intl.DateTimeFormat("en-GB", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(d).forEach(p => o[p.type] = p.value); return o; }
function zones(n){
  const here = new Date(n.getFullYear(), n.getMonth(), n.getDate(), n.getHours(), n.getMinutes());
  $("#zones").innerHTML = ZONES.map(([name, tz, flag]) => {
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
  renderTabs(); renderCal(); tick(); loadNews();
}
$$(".langs button").forEach(b => b.onclick = () => { lang = b.dataset.l; try { localStorage.setItem("wd-lang", lang); } catch (e) {} applyLang(); });
applyLang(); setInterval(tick, 1000);

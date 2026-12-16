"use strict";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const UI = {
  en: { back: "← All sites", style: "Style", nebula: "Nebula", retro: "Retro", minimal: "Minimal", newStars: "✨ New stars", edit: "✏️ Edit text", editing: "✅ Done", resetText: "↺ Reset text", print: "🖨 Print A4",
    hint: "Press “Edit text” to change any line on the flier. Your text is saved in this browser. Print gives a full A4 page (turn on background graphics if the colours are missing)." },
  sv: { back: "← Alla sidor", style: "Stil", nebula: "Nebulosa", retro: "Retro", minimal: "Minimal", newStars: "✨ Nya stjärnor", edit: "✏️ Redigera text", editing: "✅ Klar", resetText: "↺ Återställ text", print: "🖨 Skriv ut A4",
    hint: "Tryck ”Redigera text” för att ändra valfri rad på flyern. Texten sparas i den här webbläsaren. Utskrift ger en hel A4-sida (slå på bakgrundsgrafik om färgerna saknas)." }
};
const TEXT = {
  en: { kicker: "Open stargazing night", title: "Look up.", sub: "Telescopes, a guided tour of the night sky and hot chocolate under the stars.",
    f1h: "8 minutes 20 seconds", f1: "is how long sunlight takes to reach Earth.", f2h: "2.5 million light years", f2: "to the Andromeda Galaxy, the most distant thing most people can see with their own eyes.", f3h: "Every 90 minutes", f3: "the International Space Station circles the Earth. If it passes over, we'll point it out.",
    whenL: "When", when: "Fri 12 March, 20:00", whereL: "Where", where: "Hilltop Park", priceL: "Price", price: "Free",
    cta: "Bring warm clothes. Clear skies only: check the weather!", fine: "Example flier for a fictional event." },
  sv: { kicker: "Öppen stjärnkväll", title: "Titta upp.", sub: "Teleskop, en guidad tur över natthimlen och varm choklad under stjärnorna.",
    f1h: "8 minuter 20 sekunder", f1: "tar det för solljuset att nå jorden.", f2h: "2,5 miljoner ljusår", f2: "till Andromedagalaxen, det mest avlägsna de flesta kan se med blotta ögat.", f3h: "Var 90:e minut", f3: "varvar den internationella rymdstationen jorden. Om den passerar visar vi var den är.",
    whenL: "När", when: "Fre 12 mars, 20:00", whereL: "Var", where: "Kullparken", priceL: "Pris", price: "Gratis",
    cta: "Ta med varma kläder. Bara vid klar himmel: kolla vädret!", fine: "Exempelflyer för ett påhittat evenemang." }
};
let lang = (localStorage.getItem("kit-lang") || localStorage.getItem("fl:lang")) || ((navigator.language || "").toLowerCase().startsWith("sv") ? "sv" : "en");
let theme = localStorage.getItem("fl:theme") || "nebula", editing = false, seed = Math.random() * 1e9 | 0;
const saved = () => { try { return JSON.parse(localStorage.getItem("fl:text:" + lang)) || {}; } catch (e) { return {}; } };

/* starfield (redrawn on resize so it stays sharp, same seed) */
function rng(s){ return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
function drawSky(){
  const c = $("#sky"), r = c.getBoundingClientRect(), dpr = Math.min(3, devicePixelRatio || 1) * (matchMedia("print").matches ? 2 : 1);
  c.width = Math.max(1, Math.round(r.width * dpr)); c.height = Math.max(1, Math.round(r.height * dpr));
  const g = c.getContext("2d"), R = rng(seed), W = c.width, H = c.height, n = Math.round(W * H / (2200 * dpr * dpr));
  g.clearRect(0, 0, W, H);
  for (let i = 0; i < n; i++) { const x = R() * W, y = R() * H * (theme === "retro" ? .7 : 1), s = (Math.pow(R(), 5) * 2.2 + .35) * dpr;
    g.globalAlpha = .35 + R() * .65; g.fillStyle = R() < .15 ? "#ffe2b0" : R() < .3 ? "#bcd2ff" : "#fff"; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); }
  for (let i = 0; i < 6; i++) { const x = R() * W, y = R() * H * .6, s = (2 + R() * 3) * dpr; g.globalAlpha = .9; g.strokeStyle = "#fff"; g.fillStyle = "#fff"; g.lineWidth = .6 * dpr;
    g.beginPath(); g.moveTo(x - s * 4, y); g.lineTo(x + s * 4, y); g.moveTo(x, y - s * 4); g.lineTo(x, y + s * 4); g.stroke(); g.beginPath(); g.arc(x, y, s * .6, 0, 7); g.fill(); }
  // a shooting star
  const sx = W * (.1 + R() * .4), sy = H * (.05 + R() * .2), len = W * .18, grd = g.createLinearGradient(sx, sy, sx + len, sy + len * .35);
  grd.addColorStop(0, "rgba(255,255,255,0)"); grd.addColorStop(1, "rgba(255,255,255,.95)"); g.globalAlpha = 1; g.strokeStyle = grd; g.lineWidth = 1.6 * dpr; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + len, sy + len * .35); g.stroke();
  $("#skyImg").src = c.toDataURL("image/png");
}
function fill(){
  const s = saved();
  $$("[data-k]").forEach(el => { el.textContent = s[el.dataset.k] ?? TEXT[lang][el.dataset.k]; });
}
function setTheme(t){ theme = t; $("#flier").className = "flier " + t; localStorage.setItem("fl:theme", t); $$("#theme button").forEach(b => b.setAttribute("aria-pressed", b.dataset.t === t)); drawSky(); }
function setEdit(on){
  editing = on;
  $$("[data-k]").forEach(el => { if (on) el.contentEditable = "true"; else el.removeAttribute("contenteditable"); });
  $("#edit").setAttribute("aria-pressed", on); $("#edit").textContent = on ? UI[lang].editing : UI[lang].edit;
  if (on) $("[data-k=title]").focus();
}
$("#flier").addEventListener("input", e => { const k = e.target.closest("[data-k]"); if (!k) return; const s = saved(); s[k.dataset.k] = k.textContent; localStorage.setItem("fl:text:" + lang, JSON.stringify(s)); });
$("#flier").addEventListener("keydown", e => { if (e.key === "Enter" && e.target.closest("[data-k]")) { e.preventDefault(); e.target.blur(); } });
// paste as plain text only
$("#flier").addEventListener("paste", e => { if (!e.target.closest("[data-k]")) return; e.preventDefault(); document.execCommand("insertText", false, (e.clipboardData || window.clipboardData).getData("text/plain")); });
$("#edit").addEventListener("click", () => setEdit(!editing));
$("#resetText").addEventListener("click", () => { localStorage.removeItem("fl:text:" + lang); fill(); });
$$("#theme button").forEach(b => b.addEventListener("click", () => setTheme(b.dataset.t)));
$("#stars").addEventListener("click", () => { seed = Math.random() * 1e9 | 0; drawSky(); });
$("#print").addEventListener("click", () => { if (editing) setEdit(false); print(); });
addEventListener("beforeprint", drawSky); addEventListener("afterprint", drawSky);
new ResizeObserver(drawSky).observe($("#flier"));
function applyLang(){
  document.documentElement.lang = lang; document.title = TEXT[lang].title + " – " + (lang === "sv" ? "Rymdflyer" : "Space flier");
  $$("[data-i18n]").forEach(el => el.textContent = UI[lang][el.dataset.i18n]);
  $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", UI[lang][el.dataset.i18nAria]));
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  fill(); setEdit(editing);
}
$$("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("fl:lang", lang); localStorage.setItem("kit-lang", lang); applyLang(); }));
setTheme(["nebula", "retro", "minimal"].includes(theme) ? theme : "nebula"); applyLang();

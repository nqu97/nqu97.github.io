"use strict";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const UI = {
  en: { back: "← All sites", title: "Rainbow colour & type pairings", lead: "Pick a colour of the rainbow, choose a harmony and a font pair, and see them work together on real layouts, with contrast checked for you.",
    controls: "Controls", hue: "Base hue", bandsAria: "Rainbow colours", harmony: "Harmony", mood: "Mood", font: "Font pairing", bgMode: "Background", shuffle: "🎲 Surprise me", copy: "📋 Copy CSS", copied: "CSS variables copied.", copyFail: "Copy failed.",
    palette: "Palette", preview: "Previews", contrast: "Contrast check", contrastNote: "WCAG 2 contrast ratios. Normal text needs at least 4.5:1 (AA); large text and UI parts need 3:1.",
    saved: "Saved pairings", savedNote: "Stored only in this browser.", save: "★ Save this pairing", load: "Load", del: "Delete", none: "Nothing saved yet.",
    bands: ["Red", "Orange", "Yellow", "Green", "Blue", "Indigo", "Violet"],
    harmonies: { analog: "Analogous", comp: "Complementary", triad: "Triadic", split: "Split complementary", rainbow: "Full rainbow" },
    moods: { vivid: "Vivid", pastel: "Pastel", deep: "Deep", muted: "Muted" }, bgs: { light: "Light", dark: "Dark", tint: "Tinted" },
    roles: ["Primary", "Secondary", "Accent", "Background", "Text"],
    pairs: ["Pair", "Ratio", "Normal text", "Large text"], pass: "Pass", fail: "Fail",
    cardK: "Featured", cardH: "Colour is a language", cardP: "Good palettes guide the eye: one main colour, a supporting one, and an accent used sparingly.", cardB: "Read more",
    posterK: "Festival 2027", posterH: "Every colour at once", posterP: "Music · Art · Food",
    uiH: "Today", ui: ["Design review", "Team lunch", "Ship v2.0"], uiB: "Add task",
    rows: ["Text on background", "Primary on background", "Button text on primary", "Accent on background", "Tag text on secondary"] },
  sv: { back: "← Alla sidor", title: "Regnbågens färg- och typsnittspar", lead: "Välj en färg i regnbågen, en färgharmoni och ett typsnittspar, och se hur de fungerar tillsammans i riktiga layouter, med kontrasten kontrollerad åt dig.",
    controls: "Inställningar", hue: "Grundfärgton", bandsAria: "Regnbågens färger", harmony: "Harmoni", mood: "Stämning", font: "Typsnittspar", bgMode: "Bakgrund", shuffle: "🎲 Överraska mig", copy: "📋 Kopiera CSS", copied: "CSS-variabler kopierade.", copyFail: "Kopieringen misslyckades.",
    palette: "Palett", preview: "Förhandsvisningar", contrast: "Kontrollera kontrast", contrastNote: "WCAG 2-kontrastförhållanden. Vanlig text behöver minst 4,5:1 (AA); stor text och gränssnittsdelar behöver 3:1.",
    saved: "Sparade par", savedNote: "Sparas bara i den här webbläsaren.", save: "★ Spara det här paret", load: "Ladda", del: "Ta bort", none: "Inget sparat än.",
    bands: ["Röd", "Orange", "Gul", "Grön", "Blå", "Indigo", "Violett"],
    harmonies: { analog: "Analog", comp: "Komplementär", triad: "Triad", split: "Delad komplementär", rainbow: "Hela regnbågen" },
    moods: { vivid: "Klar", pastel: "Pastell", deep: "Djup", muted: "Dämpad" }, bgs: { light: "Ljus", dark: "Mörk", tint: "Tonad" },
    roles: ["Primär", "Sekundär", "Accent", "Bakgrund", "Text"],
    pairs: ["Par", "Förhållande", "Vanlig text", "Stor text"], pass: "Godkänd", fail: "Underkänd",
    cardK: "Utvalt", cardH: "Färg är ett språk", cardP: "Bra paletter leder blicken: en huvudfärg, en som stöttar och en accent som används sparsamt.", cardB: "Läs mer",
    posterK: "Festival 2027", posterH: "Alla färger på en gång", posterP: "Musik · Konst · Mat",
    uiH: "Idag", ui: ["Designgenomgång", "Teamlunch", "Släpp v2.0"], uiB: "Lägg till uppgift",
    rows: ["Text på bakgrund", "Primär på bakgrund", "Knapptext på primär", "Accent på bakgrund", "Etikettext på sekundär"] }
};
const FONTS = {
  classic: { n: { en: "Classic: Georgia + System", sv: "Klassisk: Georgia + System" }, h: 'Georgia, "Times New Roman", serif', b: 'system-ui, -apple-system, "Segoe UI", sans-serif', w: 700 },
  modern: { n: { en: "Modern: System heavy + System", sv: "Modern: System fet + System" }, h: 'system-ui, -apple-system, "Segoe UI", sans-serif', b: 'system-ui, -apple-system, "Segoe UI", sans-serif', w: 900 },
  editorial: { n: { en: "Editorial: Palatino + Verdana", sv: "Redaktionell: Palatino + Verdana" }, h: '"Palatino Linotype", Palatino, "Book Antiqua", serif', b: 'Verdana, Geneva, sans-serif', w: 700 },
  playful: { n: { en: "Playful: Trebuchet + Georgia", sv: "Lekfull: Trebuchet + Georgia" }, h: '"Trebuchet MS", "Segoe UI", sans-serif', b: 'Georgia, serif', w: 800 },
  tech: { n: { en: "Tech: Monospace + System", sv: "Teknisk: Monospace + System" }, h: 'ui-monospace, Menlo, Consolas, monospace', b: 'system-ui, -apple-system, "Segoe UI", sans-serif', w: 700 },
  humanist: { n: { en: "Humanist: Gill Sans + Georgia", sv: "Humanistisk: Gill Sans + Georgia" }, h: '"Gill Sans", "Gill Sans MT", Calibri, sans-serif', b: 'Georgia, serif', w: 600 }
};
const BANDS = [0, 30, 55, 130, 215, 250, 285];
const MOODS = { vivid: [88, 52], pastel: [75, 78], deep: [70, 32], muted: [30, 50] };
let lang = (localStorage.getItem("kit-lang") || localStorage.getItem("rp:lang")) || ((navigator.language || "").toLowerCase().startsWith("sv") ? "sv" : "en");
const t = k => UI[lang][k];
const st = { hue: 0, harmony: "rainbow", mood: "vivid", font: "classic", bg: "light" };

/* colour maths */
function hslHex(h, s, l){ h = ((h % 360) + 360) % 360; s /= 100; l /= 100; const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return "#" + [f(0), f(8), f(4)].map(x => Math.round(x * 255).toString(16).padStart(2, "0")).join(""); }
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
const lum = hex => { const [r, g, b] = rgb(hex).map(c => c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const onColor = bg => ratio(bg, "#ffffff") >= ratio(bg, "#111111") ? "#ffffff" : "#111111";

function palette(){
  const h = st.hue, [s, l] = MOODS[st.mood];
  const off = { analog: [30, -30], comp: [180, 200], triad: [120, 240], split: [150, 210], rainbow: [60, 120] }[st.harmony];
  const primary = hslHex(h, s, l), secondary = hslHex(h + off[0], s * .9, st.mood === "pastel" ? l : Math.min(85, l + 18)), accent = hslHex(h + off[1], Math.min(100, s + 5), l);
  const bg = st.bg === "light" ? hslHex(h, 20, 98) : st.bg === "dark" ? hslHex(h, 22, 9) : hslHex(h, 45, 93);
  const text = st.bg === "dark" ? hslHex(h, 15, 93) : hslHex(h, 25, 12);
  const rainbow = Array.from({ length: 6 }, (_, i) => hslHex(h + i * 60, s, l));
  return { primary, secondary, accent, bg, text, rainbow };
}

/* render */
function fillSelect(id, obj, key){ const sel = $(id), v = st[key]; sel.innerHTML = ""; Object.entries(obj).forEach(([k, n]) => { const o = document.createElement("option"); o.value = k; o.textContent = typeof n === "string" ? n : n.n ? n.n[lang] : n; sel.append(o); }); sel.value = v; }
function render(){
  const P = palette(), F = FONTS[st.font];
  $("#hue").value = st.hue; $("#hueOut").textContent = st.hue + "°";
  $$("#bands button").forEach((b, i) => b.setAttribute("aria-pressed", BANDS[i] === st.hue));
  // swatches
  $("#swatches").innerHTML = "";
  [P.primary, P.secondary, P.accent, P.bg, P.text].forEach((c, i) => { const b = document.createElement("button"); b.className = "sw"; b.style.background = c; b.style.color = onColor(c);
    if (i === 3) b.style.boxShadow = "inset 0 0 0 1px #0002"; b.innerHTML = `<span class="lab${Math.max(ratio(c, "#ffffff"), ratio(c, "#111111")) < 4.5 ? " chip" : ""}"><small>${t("roles")[i]}</small>${c}</span>`; b.title = c; b.setAttribute("aria-label", `${t("roles")[i]} ${c}`);
    b.addEventListener("click", async () => { try { await navigator.clipboard.writeText(c); $("#status").textContent = c; } catch (e) {} }); $("#swatches").append(b); });
  const btnTxt = onColor(P.primary), hd = `font-family:${F.h};font-weight:${F.w}`, bd = `font-family:${F.b}`;
  $("#pv1").setAttribute("style", `background:${P.bg};color:${P.text};${bd}`);
  $("#pv1").innerHTML = `<span class="tag" style="background:${P.secondary};color:${onColor(P.secondary)}">${t("cardK")}</span><h3 style="${hd};font-size:28px;color:${P.text}">${t("cardH")}</h3><p>${t("cardP")}</p><a class="btn" href="#" style="background:${P.primary};color:${btnTxt}">${t("cardB")} →</a> <a href="#" style="color:${ratio(P.accent, P.bg) >= 3 ? P.accent : P.text};font-weight:700;margin-left:10px">★</a>`;
  $("#pv2").setAttribute("style", `background:linear-gradient(135deg,${P.rainbow.join(",")});color:#fff;${bd}`);
  $("#pv2").innerHTML = `<span class="tag" style="background:#ffffffe6;color:#111">${t("posterK")}</span><p class="big" style="${hd};text-shadow:0 2px 12px #0007">${t("posterH")}</p><p style="font-weight:700;text-shadow:0 1px 6px #0008">${t("posterP")}</p>`;
  $("#pv3").setAttribute("style", `background:${P.bg};color:${P.text};${bd}`);
  $("#pv3").innerHTML = `<div class="bar"><h3 style="${hd};font-size:22px">${t("uiH")}</h3><span class="tag" style="background:${P.accent};color:${onColor(P.accent)}">3</span></div>` +
    t("ui").map((x, i) => `<div class="item" style="background:${[P.primary, P.secondary, P.accent][i]}22"><span class="dot" style="background:${[P.primary, P.secondary, P.accent][i]}"></span><span>${x}</span></div>`).join("") +
    `<a class="btn" href="#" style="background:${P.primary};color:${btnTxt}">+ ${t("uiB")}</a>`;
  // contrast table
  const pairs = [[P.text, P.bg], [P.primary, P.bg], [btnTxt, P.primary], [P.accent, P.bg], [onColor(P.secondary), P.secondary]];
  const fmt = r => (lang === "sv" ? r.toFixed(2).replace(".", ",") : r.toFixed(2)) + ":1";
  const mark = (r, need) => r >= need ? `<span class="ok">✓ ${t("pass")}</span>` : `<span class="bad">✗ ${t("fail")}</span>`;
  $("#ctable").innerHTML = `<thead><tr>${t("pairs").map(x => `<th>${x}</th>`).join("")}</tr></thead><tbody>` + pairs.map(([fg, bgc], i) => { const r = ratio(fg, bgc);
    return `<tr><td><span class="pill" style="background:${bgc};color:${fg}">Aa</span> ${t("rows")[i]}</td><td><b>${fmt(r)}</b></td><td>${mark(r, 4.5)}</td><td>${mark(r, 3)}</td></tr>`; }).join("") + "</tbody>";
  localStorage.setItem("rp:state", JSON.stringify(st));
}
function css(){ const P = palette(), F = FONTS[st.font];
  return `:root {\n  --color-primary: ${P.primary};\n  --color-secondary: ${P.secondary};\n  --color-accent: ${P.accent};\n  --color-bg: ${P.bg};\n  --color-text: ${P.text};\n  --color-on-primary: ${onColor(P.primary)};\n  --font-heading: ${F.h};\n  --font-body: ${F.b};\n  --font-heading-weight: ${F.w};\n}\n`; }

/* saved */
const getSaved = () => { try { return JSON.parse(localStorage.getItem("rp:saved")) || []; } catch (e) { return []; } };
function renderSaved(){
  const list = getSaved(), box = $("#savedList"); box.innerHTML = list.length ? "" : `<p class="note">${t("none")}</p>`;
  list.forEach((s, i) => { const prev = Object.assign({}, st); Object.assign(st, s); const P = palette(); Object.assign(st, prev);
    const d = document.createElement("div"); d.className = "saved";
    d.innerHTML = `<div class="strip">${[P.primary, P.secondary, P.accent, P.bg, P.text].map(c => `<i style="background:${c}"></i>`).join("")}</div><div class="meta"><span>${s.hue}° · ${UI[lang].harmonies[s.harmony]}</span><span><button data-a="l">${t("load")}</button> <button data-a="d" aria-label="${t("del")}">✕</button></span></div>`;
    d.querySelector("[data-a=l]").addEventListener("click", () => { Object.assign(st, s); syncSelects(); render(); });
    d.querySelector("[data-a=d]").addEventListener("click", () => { const l = getSaved(); l.splice(i, 1); localStorage.setItem("rp:saved", JSON.stringify(l)); renderSaved(); });
    box.append(d); });
}
function syncSelects(){ ["harmony", "mood", "font", "bg"].forEach(k => $("#" + k).value = st[k]); }

/* events */
$("#hue").addEventListener("input", e => { st.hue = +e.target.value; render(); });
["harmony", "mood", "font", "bg"].forEach(k => $("#" + k).addEventListener("change", e => { st[k] = e.target.value; render(); }));
$("#shuffle").addEventListener("click", () => { const pick = a => a[Math.floor(Math.random() * a.length)];
  st.hue = Math.floor(Math.random() * 360); st.harmony = pick(Object.keys(UI.en.harmonies)); st.mood = pick(Object.keys(MOODS)); st.font = pick(Object.keys(FONTS)); st.bg = pick(["light", "dark", "tint"]); syncSelects(); render(); });
$("#copy").addEventListener("click", async () => { try { await navigator.clipboard.writeText(css()); $("#status").textContent = t("copied"); } catch (e) { $("#status").textContent = t("copyFail"); } });
$("#save").addEventListener("click", () => { const l = getSaved(); l.unshift({ ...st }); localStorage.setItem("rp:saved", JSON.stringify(l.slice(0, 24))); renderSaved(); });

function applyLang(){
  document.documentElement.lang = lang; document.title = t("title");
  $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $("#bands").innerHTML = ""; BANDS.forEach((h, i) => { const b = document.createElement("button"); b.textContent = t("bands")[i]; const bc = hslHex(h, 85, 45); b.style.background = bc; b.style.color = onColor(bc); b.style.textShadow = onColor(bc) === "#111111" ? "none" : ""; b.addEventListener("click", () => { st.hue = h; render(); }); $("#bands").append(b); });
  fillSelect("#harmony", t("harmonies"), "harmony"); fillSelect("#mood", t("moods"), "mood"); fillSelect("#bg", t("bgs"), "bg");
  fillSelect("#font", Object.fromEntries(Object.entries(FONTS).map(([k, v]) => [k, v.n[lang]])), "font");
  $("#status").textContent = ""; render(); renderSaved();
}
$$("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("rp:lang", lang); localStorage.setItem("kit-lang", lang); applyLang(); }));
try { Object.assign(st, JSON.parse(localStorage.getItem("rp:state")) || {}); } catch (e) {}
if (!FONTS[st.font]) st.font = "classic";
applyLang();
window.__rp = { st, palette, ratio };
/* preview buttons are only for show (no inline handlers, so the page works with a strict CSP) */
document.addEventListener("click", e => { const a = e.target.closest && e.target.closest("a.btn[href='#']"); if (a) e.preventDefault(); });

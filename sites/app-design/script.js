"use strict";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

/* ---------- text ---------- */
const STR = {
  en: { back: "← All sites", h1: "Mobile ↔ web: one app, three screens", device: "Device", phone: "Phone", tablet: "Tablet", desktop: "Desktop", rotate: "⟳ Rotate", theme: "Theme", light: "☀️ Light", dark: "🌙 Dark", accent: "Accent",
    tToday: "Today", tStats: "Stats", tAdd: "Add", tProfile: "Profile", hello: "Keep it going!", todayHabits: "Today's habits", streakH: "Current streak", days: "days in a row", tipH: "Tip",
    week: "Last 7 days", best: "Habit totals", newHabit: "New habit", name: "Name", namePh: "e.g. Drink water", icon: "Icon", goal: "Goal", daily: "Every day", weekdays: "Weekdays", three: "3 times a week", create: "Create habit",
    you: "You", settings: "Settings", reminders: "Daily reminder", sounds: "Sounds", reset: "Reset demo data", notesH: "📐 Design notes", added: "Habit added", resetDone: "Demo data reset", since: d => `Tracking since ${d}`,
    tips: ["Small habits beat big plans: start with two minutes.", "Tick it off right after you do it; that's when it feels best.", "Missed a day? Never miss two in a row."],
    seed: [["💧", "Drink water"], ["🚶", "10-minute walk"], ["📖", "Read 10 pages"], ["🧘", "Breathe for 2 min"]],
    notes: [
      ["One codebase, three layouts", "The app uses <code>@container</code> queries, so it reacts to the width of its own box, not the browser. That's why the same HTML works inside the phone, tablet and desktop frames."],
      ["Phone (&lt; 600 px)", "Navigation sits at the bottom where thumbs reach it. Everything is one column; tap targets are at least 44 px."],
      ["Tablet (600–999 px)", "The tab bar turns into an icon rail on the left, and content splits into two columns."],
      ["Desktop (≥ 1000 px)", "A full sidebar with labels and a logo. More white space, bigger headings, and hover actions such as delete."],
      ["Theme with variables", "Colours are CSS variables. Dark mode and the accent picker only change a few variables; <code>color-mix()</code> derives the tints."],
      ["Real data, saved locally", "Habits and the history behind the stats are stored in localStorage, so the demo remembers what you tick."]
    ] },
  sv: { back: "← Alla sidor", h1: "Mobil ↔ webb: en app, tre skärmar", device: "Enhet", phone: "Mobil", tablet: "Surfplatta", desktop: "Dator", rotate: "⟳ Rotera", theme: "Tema", light: "☀️ Ljust", dark: "🌙 Mörkt", accent: "Accentfärg",
    tToday: "Idag", tStats: "Statistik", tAdd: "Lägg till", tProfile: "Profil", hello: "Fortsätt så!", todayHabits: "Dagens vanor", streakH: "Nuvarande svit", days: "dagar i rad", tipH: "Tips",
    week: "Senaste 7 dagarna", best: "Totalt per vana", newHabit: "Ny vana", name: "Namn", namePh: "t.ex. Drick vatten", icon: "Ikon", goal: "Mål", daily: "Varje dag", weekdays: "Vardagar", three: "3 gånger i veckan", create: "Skapa vana",
    you: "Du", settings: "Inställningar", reminders: "Daglig påminnelse", sounds: "Ljud", reset: "Återställ demodata", notesH: "📐 Designanteckningar", added: "Vanan har lagts till", resetDone: "Demodata återställd", since: d => `Loggar sedan ${d}`,
    tips: ["Små vanor slår stora planer: börja med två minuter.", "Bocka av direkt efter att du gjort det; då känns det bäst.", "Missat en dag? Missa aldrig två i rad."],
    seed: [["💧", "Drick vatten"], ["🚶", "10 minuters promenad"], ["📖", "Läs 10 sidor"], ["🧘", "Andas i 2 min"]],
    notes: [
      ["En kodbas, tre layouter", "Appen använder <code>@container</code>-frågor, så den reagerar på bredden på sin egen ruta, inte webbläsarens. Därför fungerar samma HTML i ramen för mobil, surfplatta och dator."],
      ["Mobil (&lt; 600 px)", "Navigeringen ligger längst ner där tummen når. Allt är i en kolumn; tryckytorna är minst 44 px."],
      ["Surfplatta (600–999 px)", "Flikraden blir en ikonlist till vänster, och innehållet delas i två kolumner."],
      ["Dator (≥ 1000 px)", "En hel sidomeny med text och logga. Mer luft, större rubriker och funktioner vid hovring, som att ta bort."],
      ["Tema med variabler", "Färgerna är CSS-variabler. Mörkt läge och accentfärgen ändrar bara några variabler; <code>color-mix()</code> räknar fram nyanserna."],
      ["Riktig data, sparad lokalt", "Vanorna och historiken bakom statistiken sparas i localStorage, så demon kommer ihåg vad du bockar av."]
    ] }
};
let lang = (localStorage.getItem("kit-lang") || localStorage.getItem("appdesign:lang")) || ((navigator.language || "").toLowerCase().startsWith("sv") ? "sv" : "en");
const t = (k, ...a) => { const v = STR[lang][k]; return typeof v === "function" ? v(...a) : v; };

/* ---------- device preview ---------- */
const SIZES = { phone: [390, 800], tablet: [820, 1100], desktop: [1280, 800] };
let device = "phone", landscape = false;
function layoutDevice(){
  let [w, h] = SIZES[device]; if (landscape && device !== "desktop") [w, h] = [h, w];
  const pad = device === "phone" ? 28 : device === "tablet" ? 36 : 0, chrome = device === "desktop" ? 38 : 0;
  const totalW = w + pad, totalH = h + pad + chrome;
  const d = $("#device"); d.className = "device " + device; d.style.width = totalW + "px"; d.style.height = totalH + "px";
  // scale the frame down to fit the page (the app inside keeps its real pixel width)
  const avail = Math.min(1260, $("#stage").clientWidth - 20), availH = Math.max(520, innerHeight - 150);
  const s = Math.min(1, avail / totalW, availH / totalH);
  d.style.transform = `scale(${s})`; $("#stage").style.height = (totalH * s + 40) + "px";
  $("#size").textContent = `${w} × ${h} px${s < 1 ? ` · ${Math.round(s * 100)} %` : ""}`;
  $("#rotate").disabled = device === "desktop";
}
$$("[data-device]").forEach(b => b.addEventListener("click", () => { device = b.dataset.device; landscape = false; $$("[data-device]").forEach(x => x.classList.toggle("on", x === b)); layoutDevice(); }));
$("#rotate").addEventListener("click", () => { landscape = !landscape; layoutDevice(); });
addEventListener("resize", layoutDevice);

/* ---------- theme ---------- */
const app = $("#app");
$$("[data-theme]").forEach(b => b.tagName === "BUTTON" && b.addEventListener("click", () => { app.dataset.theme = b.dataset.theme; $$("button[data-theme]").forEach(x => x.classList.toggle("on", x === b)); save(); }));
$("#accent").addEventListener("input", e => { app.style.setProperty("--accent", e.target.value); save(); });

/* ---------- app data ---------- */
const KEY = "appdesign:data";
const today = () => new Date().toISOString().slice(0, 10);
const dayKey = off => { const d = new Date(); d.setDate(d.getDate() - off); return d.toISOString().slice(0, 10); };
let data = load();
function load(){
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && Array.isArray(d.habits)) return d; } catch {}
  // seed: four habits and a believable past week
  const habits = STR[lang].seed.map(([icon, name], i) => ({ id: "h" + i, icon, name, goal: 7 }));
  const log = {};
  for (let off = 1; off <= 13; off++) log[dayKey(off)] = habits.filter((h, i) => (off * 7 + i * 3) % 5 !== 0).map(h => h.id);
  return { habits, log, created: dayKey(13), theme: "light", accent: "#6d5cff" };
}
function save(){ data.theme = app.dataset.theme; data.accent = $("#accent").value; try { localStorage.setItem(KEY, JSON.stringify(data)); } catch {} }
const doneToday = () => data.log[today()] || (data.log[today()] = []);

function render(){
  const done = doneToday();
  const ul = $("#habitList"); ul.innerHTML = "";
  for (const h of data.habits) {
    const li = document.createElement("li"), isDone = done.includes(h.id);
    li.className = "habit" + (isDone ? " done" : ""); li.tabIndex = 0; li.setAttribute("role", "checkbox"); li.setAttribute("aria-checked", isDone);
    const em = document.createElement("span"); em.className = "em"; em.textContent = h.icon;
    const nm = document.createElement("span"); nm.className = "nm"; nm.textContent = h.name;
    const ck = document.createElement("span"); ck.className = "ck"; ck.textContent = isDone ? "✓" : "";
    const del = document.createElement("button"); del.className = "del"; del.textContent = "✕"; del.setAttribute("aria-label", `Delete ${h.name}`);
    del.addEventListener("click", e => { e.stopPropagation(); data.habits = data.habits.filter(x => x !== h); save(); render(); });
    li.append(em, nm, ck, del);
    const toggle = () => { const i = done.indexOf(h.id); i < 0 ? done.push(h.id) : done.splice(i, 1); save(); render(); };
    li.addEventListener("click", toggle); li.addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggle(); } });
    ul.append(li);
  }
  const pct = data.habits.length ? done.filter(id => data.habits.some(h => h.id === id)).length / data.habits.length : 0;
  $("#ringFg").style.strokeDashoffset = 113.1 * (1 - pct); $("#ringTxt").textContent = Math.round(pct * 100) + "%";
  // streak: days in a row (ending today or yesterday) with at least one habit done
  let n = 0, off = (data.log[today()] || []).length ? 0 : 1; while ((data.log[dayKey(off)] || []).length) { n++; off++; }
  $("#streakN").textContent = n;
  $("#todayDate").textContent = new Date().toLocaleDateString(lang === "sv" ? "sv-SE" : "en-GB", { weekday: "long", day: "numeric", month: "long" });
  $("#tip").textContent = t("tips")[new Date().getDate() % 3];
  // stats: bars for the last 7 days (share of habits done)
  const bars = $("#bars"); bars.innerHTML = "";
  for (let o = 6; o >= 0; o--) {
    const k = dayKey(o), cnt = (data.log[k] || []).filter(id => data.habits.some(h => h.id === id)).length, share = data.habits.length ? cnt / data.habits.length : 0;
    const b = document.createElement("div"); b.className = "b" + (o === 0 ? " today" : ""); b.title = `${k}: ${cnt}/${data.habits.length}`;
    const i = document.createElement("i"); i.style.height = Math.max(2, share * 100) + "%";
    const l = document.createElement("span"); l.textContent = new Date(k + "T12:00").toLocaleDateString(lang === "sv" ? "sv-SE" : "en-GB", { weekday: "short" });
    b.append(i, l); bars.append(b);
  }
  bars.setAttribute("aria-label", t("week"));
  const best = $("#best"); best.innerHTML = "";
  for (const h of data.habits) { const total = Object.values(data.log).filter(a => a.includes(h.id)).length; const li = document.createElement("li"); li.textContent = `${h.icon} ${h.name}`; const b = document.createElement("b"); b.textContent = total; li.append(b); best.append(li); }
  $("#since").textContent = t("since", new Date(data.created + "T12:00").toLocaleDateString(lang === "sv" ? "sv-SE" : "en-GB", { day: "numeric", month: "long" }));
}

/* tabs */
$$("[data-tab]").forEach(b => b.addEventListener("click", () => {
  $$("[data-tab]").forEach(x => x.classList.toggle("on", x === b));
  $$(".view").forEach(v => v.hidden = v.dataset.view !== b.dataset.tab);
  $(".content").scrollTop = 0;
}));
/* add form */
const ICONS = ["💧", "🚶", "📖", "🧘", "🏃", "🥗", "😴", "✍️", "🎸", "🧹"];
let pickedIcon = ICONS[4];
for (const ic of ICONS) { const b = document.createElement("button"); b.type = "button"; b.textContent = ic; b.classList.toggle("on", ic === pickedIcon); b.addEventListener("click", () => { pickedIcon = ic; $$("#icons button").forEach(x => x.classList.toggle("on", x === b)); }); $("#icons").append(b); }
$("#addForm").addEventListener("submit", e => {
  e.preventDefault(); const name = $("#hName").value.trim(); if (!name) return;
  data.habits.push({ id: "h" + Date.now(), icon: pickedIcon, name, goal: +$("#hGoal").value });
  save(); $("#hName").value = ""; render(); toast(t("added")); $('[data-tab="today"]').click();
});
$("#resetData").addEventListener("click", () => { localStorage.removeItem(KEY); data = load(); save(); render(); toast(t("resetDone")); });
function toast(m){ const el = $("#toast"); el.textContent = m; el.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 1800); }

/* ---------- language ---------- */
function applyLang(){
  document.documentElement.lang = lang; document.title = t("h1");
  $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  $$("[data-i18n-ph]").forEach(el => el.placeholder = t(el.dataset.i18nPh));
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $("#notes").innerHTML = t("notes").map(([h, p]) => `<div class="note"><b>${h}</b><p>${p}</p></div>`).join(""); // static, trusted text
  render();
}
$$("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("appdesign:lang", lang); localStorage.setItem("kit-lang", lang); applyLang(); }));

/* start */
app.dataset.theme = data.theme || "light"; $$("button[data-theme]").forEach(x => x.classList.toggle("on", x.dataset.theme === app.dataset.theme));
$("#accent").value = data.accent || "#6d5cff"; app.style.setProperty("--accent", $("#accent").value);
applyLang(); layoutDevice(); save();

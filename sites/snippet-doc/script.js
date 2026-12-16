"use strict";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const BASICS = [
  { id: "app", ico: "📱", site: "app-design", en: ["Design a mobile app for", "Screens, flows and a style for an app", ["a plant-watering reminder", "splitting bills with friends", "a school timetable"]], sv: ["Designa en mobilapp för", "Skärmar, flöden och stil för en app", ["påminnelser om att vattna växter", "att dela notor med vänner", "ett skolschema"]] },
  { id: "deck", ico: "🖼️", site: "space-deck", en: ["Make a slide deck about", "A short presentation, slide by slide", ["random images of space", "how the internet works", "the history of video games"]], sv: ["Gör ett bildspel om", "En kort presentation, bild för bild", ["slumpade bilder i rymden", "hur internet fungerar", "tv-spelens historia"]] },
  { id: "doc", ico: "📝", site: null, colon: true, en: ["Write a document:", "Any text: guide, plan, letter", ["a beginner's guide to Git", "a packing list for a weekend trip", "rules for our Discord server"]], sv: ["Skriv ett dokument:", "Valfri text: guide, plan, brev", ["en nybörjarguide till Git", "en packlista för en helgresa", "regler för vår Discord-server"]] },
  { id: "wire", ico: "📐", site: null, en: ["Wireframe the screens for", "Simple grey boxes showing layout", ["a login and sign-up flow", "an online shop checkout", "a music player"]], sv: ["Gör wireframes av skärmarna för", "Enkla grå rutor som visar layouten", ["inloggning och registrering", "kassan i en webbshop", "en musikspelare"]] },
  { id: "anim", ico: "🎞️", site: "dimension-jump", colon: false, en: ["Animate", "Movement that explains or entertains", ["jumping between dimensions", "a bouncing logo", "the water cycle"]], sv: ["Animera", "Rörelse som förklarar eller underhåller", ["hopp mellan dimensioner", "en studsande logga", "vattnets kretslopp"]] },
  { id: "ui", ico: "🧩", site: "dimension-ui", en: ["Make UI mockups for", "Realistic-looking screens, clickable", ["dimensions", "a smart-home dashboard", "a recipe app"]], sv: ["Gör UI-mockups för", "Verklighetstrogna skärmar, klickbara", ["dimensioner", "en dashboard för smarta hem", "en receptapp"]] },
  { id: "cv", ico: "📄", site: "it-cv", en: ["Make a résumé for", "A CV that can be printed", ["an IT / data role (example)", "a junior web developer", "a summer job in a café"]], sv: ["Gör ett CV för", "Ett CV som går att skriva ut", ["en roll inom IT / data (exempel)", "en junior webbutvecklare", "ett sommarjobb på kafé"]] },
  { id: "3d", ico: "🚗", site: "car-3d", colon: true, en: ["Model a 3D object:", "A 3D model you can turn around", ["car", "rocket", "lighthouse"]], sv: ["Modellera ett 3D-objekt:", "En 3D-modell du kan vrida på", ["bil", "raket", "fyr"]] },
  { id: "report", ico: "🔎", site: "cyber-report", en: ["Put together a research report on", "Facts, sources and conclusions", ["cybersecurity", "electric cars", "sleep and screens"]], sv: ["Sammanställ en forskningsrapport om", "Fakta, källor och slutsatser", ["cybersäkerhet", "elbilar", "sömn och skärmar"]] },
  { id: "email", ico: "✉️", site: "html-email", en: ["Design an HTML email for", "An email that works in every inbox", ["a newsletter", "a welcome message", "an event invite"]], sv: ["Designa ett HTML-mejl för", "Ett mejl som fungerar i alla inkorgar", ["ett nyhetsbrev", "ett välkomstmejl", "en inbjudan"]] },
  { id: "color", ico: "🎨", site: "rainbow-pairings", en: ["Explore color and type pairings for", "Palettes and fonts that fit together", ["a rainbow", "a coffee shop", "a gaming clan"]], sv: ["Utforska färg- och typsnittspar för", "Paletter och typsnitt som passar ihop", ["en regnbåge", "ett kafé", "en gaming-klan"]] },
  { id: "diagram", ico: "🗺️", site: "crypto-diagram", en: ["Draw a diagram of", "Boxes and arrows that explain something", ["cryptocurrency", "how a website loads", "photosynthesis"]], sv: ["Rita ett diagram över", "Rutor och pilar som förklarar något", ["kryptovaluta", "hur en webbsida laddas", "fotosyntesen"]] },
  { id: "flier", ico: "📣", site: "space-flier", en: ["Make a flier for", "A one-page poster to print or share", ["space", "a bake sale", "a coding club"]], sv: ["Gör en flyer för", "En affisch på en sida att skriva ut eller dela", ["rymden", "en bakförsäljning", "en kodklubb"]] }
];
// All snippets in one flat list: the 13 basics (bilingual, with example pages) plus the advanced categories from prompts-data.js.
const SNIPS = [
  ...BASICS.map(s => ({ ...s, cat: "basics" })),
  ...CATS.flatMap(c => c.items.map((it, i) => ({ id: `${c.id}-${i}`, cat: c.id, ico: c.ico, fn: it.fn, full: !!it.full,
    en: [it.t, it.fn ? it.fn.en : c.en, []], sv: [it.t, it.fn ? it.fn.sv : c.sv, []] })))
];
const GROUPS = [{ id: "basics", ico: "⭐", en: "Basics (with examples)", sv: "Grunder (med exempel)" }, ...CATS.map(c => ({ id: c.id, ico: c.ico, en: c.en, sv: c.sv }))];
const SHORT = { basics: ["Basics", "Grunder"], software: ["Software", "Mjukvara"], ai: ["AI", "AI"], cad: ["3D & CAD", "3D & CAD"], ux: ["UI/UX", "UI/UX"], sec: ["Security", "Säkerhet"], research: ["Research", "Forskning"], viz: ["Visualization", "Visualisering"], docs: ["Documents", "Dokument"], biz: ["Business", "Affärer"], infra: ["Infrastructure", "Infrastruktur"], creative: ["Creative", "Kreativt"], universal: ["Universal", "Universellt"],
  computing: ["Computing", "Datorsystem"], ai2: ["Advanced AI", "Avancerad AI"], robotics: ["Robotics", "Robotik"], print3d: ["3D printing", "3D-utskrift"], embedded: ["Electronics", "Elektronik"], sec2: ["Digital intel", "Digital underrättelse"],
  science: ["Science", "Vetenskap"], space: ["Space", "Rymd"], worlds: ["Virtual worlds", "Virtuella världar"], math: ["Math", "Matematik"], knowledge: ["Knowledge", "Kunskap"], net: ["Networks", "Nätverk"],
  hci: ["HCI", "Interaktion"], autobiz: ["Autonomous biz", "Autonoma företag"], invent: ["Invention", "Uppfinningar"], meta: ["Meta-engineering", "Meta-engineering"], combine: ["Combine fields", "Kombinera"] };
const PIPE = { en: ["Idea", "Research", "Design", "Engineering", "Prototype", "Implementation", "Verification", "Optimization"], sv: ["Idé", "Research", "Design", "Konstruktion", "Prototyp", "Implementation", "Verifiering", "Optimering"] };
const MASTER = idea => `Transform the following idea into a comprehensive, functional, and technically feasible solution:

${idea || "[Describe your idea]"}

Research, conceptualize, design, architect, engineer, prototype, simulate, visualize, implement, test, validate, document, and optimize the solution wherever applicable.

Explore interdisciplinary opportunities, alternative architectures, emerging technologies, automation, artificial intelligence, software, hardware, digital systems, and physical manufacturing.

Identify limitations, dependencies, security risks, technical requirements, and unexplored possibilities.

Produce the appropriate artifacts, including diagrams, interfaces, documentation, source code, specifications, simulations, 3D models, and prototypes, according to the requirements and available tools.

Clearly distinguish between conceptual designs, implemented functionality, and independently verified results.`;

const UI = {
  en: { back: "← All sites", title: "Snippet document writer", lead: (n, c) => `Pick from ${n} snippets in ${c} areas, fill in what each one is for and add details. Add the master prompt and a process to turn it into one complete brief for an AI, then copy or download it.`, contextPh: "optional context: for what or whom?",
    library: "Snippets", search: "Search snippets", searchPh: n => `Search ${n} snippets…`, all: "All", favs: "★ Favourites", document: "Your document", random: "🎲 Random", master: "🧭 Master prompt", copy: "📋 Copy", download: "⬇ Download", clear: "🗑 Clear", docTitle: "Title", defTitle: "My ideas",
    empty: "Nothing here yet. Click a snippet on the left, or add the master prompt.", preview: "Preview", plain: "Plain text", format: "Format",
    topicPh: "what for? e.g.", topicPh2: "fill in…", notesPh: "Details, wishes, audience, style… (optional)", up: "Move up", down: "Move down", remove: "Remove", example: "example ↗", fav: "Favourite",
    ideaPh: "Describe your idea…", masterH: "Master prompt", pipeH: "Process", pipeP: "Steps to include in the document. Natural language is the interface between the idea and what gets built.", processLine: "Process", none: "No snippets match.",
    copied: "Copied to the clipboard.", copyFail: "Copy failed: use Download.", saved: "Downloaded.", cleared: "Cleared.", count: (b, w) => `${b} blocks · ${w} words`, blank: "…",
    theme: "Theme", light: "☀️ Light", dark: "🌙 Dark", keepEn: "Advanced prompts are kept in English, since they are meant to be sent to an AI." },
  sv: { back: "← Alla sidor", title: "Dokument av snippets", lead: (n, c) => `Välj bland ${n} snippets i ${c} områden, fyll i vad var och en gäller och lägg till detaljer. Lägg till masterprompten och en process för att göra allt till en komplett beskrivning för en AI, och kopiera eller ladda ner.`, contextPh: "valfritt sammanhang: för vad eller vem?",
    library: "Snippets", search: "Sök snippets", searchPh: n => `Sök bland ${n} snippets…`, all: "Alla", favs: "★ Favoriter", document: "Ditt dokument", random: "🎲 Slumpa", master: "🧭 Masterprompt", copy: "📋 Kopiera", download: "⬇ Ladda ner", clear: "🗑 Rensa", docTitle: "Rubrik", defTitle: "Mina idéer",
    empty: "Inget här än. Klicka på en snippet till vänster, eller lägg till masterprompten.", preview: "Förhandsvisning", plain: "Vanlig text", format: "Format",
    topicPh: "vad gäller det? t.ex.", topicPh2: "fyll i…", notesPh: "Detaljer, önskemål, målgrupp, stil… (valfritt)", up: "Flytta upp", down: "Flytta ner", remove: "Ta bort", example: "exempel ↗", fav: "Favorit",
    ideaPh: "Beskriv din idé…", masterH: "Masterprompt", pipeH: "Process", pipeP: "Steg som tas med i dokumentet. Naturligt språk är gränssnittet mellan idén och det som byggs.", processLine: "Process", none: "Inga snippets matchar.",
    copied: "Kopierat till urklipp.", copyFail: "Kopieringen misslyckades: använd Ladda ner.", saved: "Nedladdat.", cleared: "Rensat.", count: (b, w) => `${b} block · ${w} ord`, blank: "…",
    theme: "Tema", light: "☀️ Ljust", dark: "🌙 Mörkt", keepEn: "Avancerade prompter behålls på engelska, eftersom de är tänkta att skickas till en AI." }
};
let lang = (localStorage.getItem("kit-lang") || localStorage.getItem("sd:lang")) || ((navigator.language || "").toLowerCase().startsWith("sv") ? "sv" : "en");
const t = k => { const v = UI[lang][k]; return typeof v === "function" && /^(lead|searchPh)$/.test(k) ? v(SNIPS.length, GROUPS.length) : v; };
let state = { title: "", blocks: [], fmt: "md", cat: "all", pipe: [], favs: [] };
try { Object.assign(state, JSON.parse(localStorage.getItem("sd:state")) || {}); } catch (e) {}
state.blocks = (state.blocks || []).filter(b => b.id === "master" || SNIPS.some(s => s.id === b.id));
state.pipe = Array.isArray(state.pipe) ? state.pipe.filter(i => i >= 0 && i < 8) : [];
state.favs = Array.isArray(state.favs) ? state.favs : [];
const save = () => localStorage.setItem("sd:state", JSON.stringify(state));
const snip = id => SNIPS.find(s => s.id === id);
const line = b => { const sn = snip(b.id), s = sn[lang][0], topic = b.topic.trim();
  if (sn.full) return topic ? `${s.replace(/\.$/, "")} (${topic}).` : s;   // complete sentences: the field adds optional context
  return `${s} ${topic || t("blank")}`; };

/* ---------- theme ---------- */
function setTheme(th){ document.documentElement.dataset.theme = th; localStorage.setItem("sd:theme", th); $("#theme").textContent = th === "dark" ? t("light") : t("dark"); $("#theme").setAttribute("aria-label", `${t("theme")}: ${th === "dark" ? t("dark") : t("light")}`); }
const theme0 = localStorage.getItem("sd:theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
$("#theme").addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

/* ---------- library ---------- */
function renderCats(){
  const box = $("#cats"); box.innerHTML = "";
  const mk = (id, label) => { const b = document.createElement("button"); b.textContent = label; b.setAttribute("aria-pressed", state.cat === id); b.addEventListener("click", () => { state.cat = id; save(); renderCats(); renderLib(); }); box.append(b); };
  mk("all", t("all")); mk("favs", t("favs")); GROUPS.forEach(g => mk(g.id, `${g.ico} ${SHORT[g.id][lang === "sv" ? 1 : 0]}`));
}
function renderLib(){
  const q = $("#q").value.trim().toLowerCase(), box = $("#snips"); box.innerHTML = "";
  let shown = 0;
  GROUPS.forEach(g => {
    if (!["all", "favs", g.id].includes(state.cat)) return;
    const items = SNIPS.filter(s => s.cat === g.id && (state.cat !== "favs" || state.favs.includes(s.id)) && (!q || (s.en[0] + " " + s.sv[0] + " " + s.en[1] + " " + s.sv[1] + " " + g.en + " " + g.sv).toLowerCase().includes(q)));
    if (!items.length) return; shown += items.length;
    const det = document.createElement("details"); det.open = true;
    det.innerHTML = `<summary><span>${g.ico} </span><span class="gname"></span> <span class="n">${items.length}</span></summary><ul class="snips"></ul>`;
    det.querySelector(".gname").textContent = g[lang];
    const ul = det.querySelector("ul");
    items.forEach(s => {
      const li = document.createElement("li"), b = document.createElement("button"); b.className = "snip";
      b.innerHTML = `<i aria-hidden="true">${s.ico}</i><span><b></b><small></small></span>`;
      b.querySelector("b").textContent = s.full ? s[lang][0] : s[lang][0] + " …"; b.querySelector("small").textContent = s.fn ? s.fn[lang] : s[lang][1];
      b.addEventListener("click", () => add(s.id)); li.append(b);
      const st = document.createElement("button"); st.className = "star"; const on = state.favs.includes(s.id); st.textContent = on ? "★" : "☆"; st.setAttribute("aria-pressed", on); st.setAttribute("aria-label", `${t("fav")}: ${s[lang][0]}`);
      st.addEventListener("click", () => { const i = state.favs.indexOf(s.id); i < 0 ? state.favs.push(s.id) : state.favs.splice(i, 1); save(); renderLib(); }); li.append(st);
      if (s.site) { const a = document.createElement("a"); a.className = "ex"; a.href = `../${s.site}/`; a.textContent = t("example"); li.append(a); li.classList.add("hasEx"); }
      ul.append(li);
    });
    box.append(det);
  });
  if (!shown) { const p = document.createElement("p"); p.className = "none"; p.textContent = t("none"); box.append(p); }
}
function add(id, topic = "", notes = ""){ state.blocks.push({ id, topic, notes }); save(); renderDoc(true); }

/* ---------- document ---------- */
function renderPipe(){
  const box = $("#pipe"); box.innerHTML = "";
  PIPE[lang].forEach((name, i) => { const b = document.createElement("button"); b.textContent = name; b.setAttribute("aria-pressed", state.pipe.includes(i));
    b.addEventListener("click", () => { const k = state.pipe.indexOf(i); k < 0 ? state.pipe.push(i) : state.pipe.splice(k, 1); state.pipe.sort((a, b) => a - b); save(); renderPipe(); renderOut(); });
    box.append(b); if (i < 7) { const s = document.createElement("span"); s.textContent = "→"; s.setAttribute("aria-hidden", "true"); box.append(s); } });
}
function renderDoc(focusLast){
  const ol = $("#blocks"); ol.innerHTML = ""; $("#empty").hidden = state.blocks.length > 0;
  state.blocks.forEach((b, i) => {
    const li = document.createElement("li"); li.className = "block";
    const ctl = `<div class="ctl"><button data-a="up">↑</button><button data-a="down">↓</button><button data-a="del">✕</button></div>`;
    if (b.id === "master") {
      li.classList.add("master");
      li.innerHTML = `<div class="row"><span aria-hidden="true">🧭</span><span class="lead2"></span>${ctl}</div><textarea class="idea" rows="3"></textarea><details class="tpl"><summary>…</summary><pre></pre></details>`;
      li.querySelector(".lead2").textContent = t("masterH");
      const ta = li.querySelector(".idea"); ta.value = b.topic; ta.placeholder = t("ideaPh"); ta.setAttribute("aria-label", t("ideaPh"));
      li.querySelector(".tpl pre").textContent = MASTER(""); li.querySelector(".tpl summary").textContent = "Template";
      ta.addEventListener("input", () => { b.topic = ta.value; save(); renderOut(); });
    } else {
      const s = snip(b.id);
      li.innerHTML = `<div class="row"><span aria-hidden="true">${s.ico}</span><span class="lead2"></span><input class="topic">${ctl}</div><div class="chips"></div><textarea rows="2"></textarea>`;
      li.querySelector(".lead2").textContent = s[lang][0];
      const inp = li.querySelector(".topic"), ta = li.querySelector("textarea");
      inp.value = b.topic; inp.placeholder = s.full ? t("contextPh") : s[lang][2].length ? `${t("topicPh")} ${s[lang][2][0]}` : t("topicPh2"); inp.setAttribute("aria-label", s[lang][0]);
      ta.value = b.notes; ta.placeholder = t("notesPh"); ta.setAttribute("aria-label", t("notesPh"));
      inp.addEventListener("input", () => { b.topic = inp.value; save(); renderOut(); });
      ta.addEventListener("input", () => { b.notes = ta.value; save(); renderOut(); });
      s[lang][2].forEach(x => { const c = document.createElement("button"); c.textContent = x; c.addEventListener("click", () => { b.topic = x; inp.value = x; save(); renderOut(); }); li.querySelector(".chips").append(c); });
      if (!s[lang][2].length) li.querySelector(".chips").remove();
    }
    const [up, down, del] = li.querySelectorAll(".ctl button");
    up.setAttribute("aria-label", t("up")); down.setAttribute("aria-label", t("down")); del.setAttribute("aria-label", t("remove"));
    up.disabled = i === 0; down.disabled = i === state.blocks.length - 1;
    up.addEventListener("click", () => move(i, -1)); down.addEventListener("click", () => move(i, 1));
    del.addEventListener("click", () => { state.blocks.splice(i, 1); save(); renderDoc(); });
    ol.append(li);
  });
  if (focusLast && ol.lastElementChild) ol.lastElementChild.querySelector("input, textarea").focus();
  renderOut();
}
function move(i, d){ const j = i + d; [state.blocks[i], state.blocks[j]] = [state.blocks[j], state.blocks[i]]; save(); renderDoc(); }
function build(fmt = state.fmt){
  const title = state.title.trim() || t("defTitle"), md = fmt === "md";
  let out = md ? `# ${title}\n\n` : `${title}\n${"=".repeat(Math.min(60, title.length))}\n\n`;
  if (state.pipe.length) out += `${md ? "**" : ""}${t("processLine")}:${md ? "**" : ""} ${state.pipe.map(i => PIPE[lang][i]).join(" → ")}\n\n`;
  let n = 0;
  state.blocks.forEach(b => {
    n++;
    if (b.id === "master") { out += md ? `## ${n}. ${t("masterH")}\n\n${MASTER(b.topic.trim())}\n\n` : `${n}. ${t("masterH")}\n\n${MASTER(b.topic.trim())}\n\n`; return; }
    const notes = b.notes.trim();
    out += md ? `## ${n}. ${line(b)}\n\n${notes ? notes + "\n\n" : ""}` : `${n}. ${line(b)}${notes ? "\n   " + notes.replace(/\n/g, "\n   ") : ""}\n\n`;
  });
  return out.trimEnd() + "\n";
}
function renderOut(){
  const s = build(); $("#out").textContent = s;
  $("#count").textContent = t("count")(state.blocks.length, (s.match(/\S+/g) || []).length);
  $$(".seg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === state.fmt));
}
const say = k => { $("#status").textContent = t(k); clearTimeout(say.t); say.t = setTimeout(() => $("#status").textContent = "", 2500); };

/* ---------- events ---------- */
$("#q").addEventListener("input", renderLib);
$("#docTitle").addEventListener("input", e => { state.title = e.target.value; save(); renderOut(); });
$$(".seg button").forEach(b => b.addEventListener("click", () => { state.fmt = b.dataset.f; save(); renderOut(); }));
$("#random").addEventListener("click", () => {
  const pool = state.cat === "all" ? SNIPS : state.cat === "favs" ? SNIPS.filter(s => state.favs.includes(s.id)) : SNIPS.filter(s => s.cat === state.cat);
  const s = (pool.length ? pool : SNIPS)[Math.floor(Math.random() * (pool.length || SNIPS.length))], ex = s[lang][2];
  add(s.id, ex.length ? ex[Math.floor(Math.random() * ex.length)] : "");
});
$("#master").addEventListener("click", () => { state.blocks.unshift({ id: "master", topic: "", notes: "" }); save(); renderDoc(); $("#blocks .idea").focus(); });
$("#copy").addEventListener("click", async () => { try { await navigator.clipboard.writeText(build()); say("copied"); } catch (e) { say("copyFail"); } });
$("#download").addEventListener("click", () => {
  const md = state.fmt === "md", a = document.createElement("a");
  const name = (state.title.trim() || t("defTitle")).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "document";
  a.href = URL.createObjectURL(new Blob([build()], { type: md ? "text/markdown" : "text/plain" })); a.download = `${name}.${md ? "md" : "txt"}`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000); say("saved");
});
$("#clear").addEventListener("click", () => { state.blocks = []; save(); renderDoc(); say("cleared"); });

function applyLang(){
  document.documentElement.lang = lang; document.title = t("title");
  $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $$("[data-i18n-ph]").forEach(el => el.placeholder = t(el.dataset.i18nPh));
  $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $("#docTitle").placeholder = t("defTitle"); $("#docTitle").value = state.title;
  setTheme(document.documentElement.dataset.theme || theme0);
  renderCats(); renderLib(); renderPipe(); renderDoc();
}
$$("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("sd:lang", lang); localStorage.setItem("kit-lang", lang); applyLang(); }));
setTheme(theme0); applyLang();

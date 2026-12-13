"use strict";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
// The 13 snippets. "site" points to an example page in this repo built from the same kind of request.
const SNIPS = [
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
const UI = {
  en: { back: "← All sites", title: "Snippet document writer", lead: "Click a snippet to add it to your document, fill in what it's for and add details. The result is a ready-to-use document or set of prompts you can copy or download.",
    library: "Snippets", search: "Search snippets", searchPh: "Search…", document: "Your document", random: "🎲 Random", copy: "📋 Copy", download: "⬇ Download", clear: "🗑 Clear", docTitle: "Title", defTitle: "My ideas",
    empty: "Nothing here yet. Click a snippet on the left to start.", preview: "Preview", plain: "Plain text", format: "Format",
    topicPh: "what for? e.g.", notesPh: "Details, wishes, audience, style… (optional)", up: "Move up", down: "Move down", remove: "Remove", example: "example ↗",
    copied: "Copied to the clipboard.", copyFail: "Copy failed: use Download.", saved: "Downloaded.", cleared: "Cleared.", count: (b, w) => `${b} snippets · ${w} words`, blank: "…" },
  sv: { back: "← Alla sidor", title: "Dokument av snippets", lead: "Klicka på en snippet för att lägga till den i dokumentet, fyll i vad den gäller och lägg till detaljer. Resultatet är ett färdigt dokument eller en samling prompter som du kan kopiera eller ladda ner.",
    library: "Snippets", search: "Sök snippets", searchPh: "Sök…", document: "Ditt dokument", random: "🎲 Slumpa", copy: "📋 Kopiera", download: "⬇ Ladda ner", clear: "🗑 Rensa", docTitle: "Rubrik", defTitle: "Mina idéer",
    empty: "Inget här än. Klicka på en snippet till vänster för att börja.", preview: "Förhandsvisning", plain: "Vanlig text", format: "Format",
    topicPh: "vad gäller det? t.ex.", notesPh: "Detaljer, önskemål, målgrupp, stil… (valfritt)", up: "Flytta upp", down: "Flytta ner", remove: "Ta bort", example: "exempel ↗",
    copied: "Kopierat till urklipp.", copyFail: "Kopieringen misslyckades: använd Ladda ner.", saved: "Nedladdat.", cleared: "Rensat.", count: (b, w) => `${b} snippets · ${w} ord`, blank: "…" }
};
let lang = localStorage.getItem("sd:lang") || ((navigator.language || "").toLowerCase().startsWith("sv") ? "sv" : "en");
const t = k => UI[lang][k];
let state = { title: "", blocks: [], fmt: "md" };
try { Object.assign(state, JSON.parse(localStorage.getItem("sd:state")) || {}); } catch (e) {}
state.blocks = (state.blocks || []).filter(b => SNIPS.some(s => s.id === b.id));
const save = () => localStorage.setItem("sd:state", JSON.stringify(state));
const snip = id => SNIPS.find(s => s.id === id);
const line = b => { const s = snip(b.id)[lang][0], topic = b.topic.trim() || t("blank"); return `${s} ${topic}`; };

/* library */
function renderLib(){
  const q = $("#q").value.trim().toLowerCase(), ul = $("#snips"); ul.innerHTML = "";
  SNIPS.filter(s => !q || (s.en[0] + s.sv[0] + s.en[1] + s.sv[1]).toLowerCase().includes(q)).forEach(s => {
    const li = document.createElement("li"), b = document.createElement("button"); b.className = "snip";
    b.innerHTML = `<i aria-hidden="true">${s.ico}</i><span><b></b><small></small></span>`; b.querySelector("b").textContent = s[lang][0] + " …"; b.querySelector("small").textContent = s[lang][1];
    b.addEventListener("click", () => add(s.id));
    li.append(b);
    if (s.site) { const a = document.createElement("a"); a.className = "ex"; a.href = `../${s.site}/`; a.textContent = t("example"); a.title = s.site; li.append(a); }
    ul.append(li);
  });
}
function add(id, topic = "", notes = ""){ state.blocks.push({ id, topic, notes }); save(); renderDoc(true); }

/* document */
function renderDoc(focusLast){
  const ol = $("#blocks"); ol.innerHTML = ""; $("#empty").hidden = state.blocks.length > 0;
  state.blocks.forEach((b, i) => {
    const s = snip(b.id), li = document.createElement("li"); li.className = "block";
    li.innerHTML = `<div class="row"><span aria-hidden="true">${s.ico}</span><span class="lead2"></span><input class="topic"><div class="ctl"><button data-a="up">↑</button><button data-a="down">↓</button><button data-a="del">✕</button></div></div><div class="chips"></div><textarea rows="2"></textarea>`;
    li.querySelector(".lead2").textContent = s[lang][0];
    const inp = li.querySelector(".topic"), ta = li.querySelector("textarea");
    inp.value = b.topic; inp.placeholder = `${t("topicPh")} ${s[lang][2][0]}`; inp.setAttribute("aria-label", s[lang][0]);
    ta.value = b.notes; ta.placeholder = t("notesPh"); ta.setAttribute("aria-label", t("notesPh"));
    inp.addEventListener("input", () => { b.topic = inp.value; save(); renderOut(); });
    ta.addEventListener("input", () => { b.notes = ta.value; save(); renderOut(); });
    s[lang][2].forEach(x => { const c = document.createElement("button"); c.textContent = x; c.addEventListener("click", () => { b.topic = x; inp.value = x; save(); renderOut(); }); li.querySelector(".chips").append(c); });
    const [up, down, del] = li.querySelectorAll(".ctl button");
    up.setAttribute("aria-label", t("up")); down.setAttribute("aria-label", t("down")); del.setAttribute("aria-label", t("remove"));
    up.disabled = i === 0; down.disabled = i === state.blocks.length - 1;
    up.addEventListener("click", () => move(i, -1)); down.addEventListener("click", () => move(i, 1));
    del.addEventListener("click", () => { state.blocks.splice(i, 1); save(); renderDoc(); });
    ol.append(li);
  });
  if (focusLast && ol.lastElementChild) ol.lastElementChild.querySelector(".topic").focus();
  renderOut();
}
function move(i, d){ const j = i + d; [state.blocks[i], state.blocks[j]] = [state.blocks[j], state.blocks[i]]; save(); renderDoc(); }
function build(fmt = state.fmt){
  const title = state.title.trim() || t("defTitle");
  if (fmt === "md") return `# ${title}\n\n` + state.blocks.map((b, i) => `## ${i + 1}. ${line(b)}\n\n${b.notes.trim() ? b.notes.trim() + "\n\n" : ""}`).join("");
  return `${title}\n${"=".repeat(Math.min(60, title.length))}\n\n` + state.blocks.map((b, i) => `${i + 1}. ${line(b)}${b.notes.trim() ? "\n   " + b.notes.trim().replace(/\n/g, "\n   ") : ""}\n`).join("\n");
}
function renderOut(){
  const s = build(); $("#out").textContent = s;
  const words = (s.match(/\S+/g) || []).length; $("#count").textContent = t("count")(state.blocks.length, words);
  $$(".seg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === state.fmt));
}
const say = k => { $("#status").textContent = t(k); clearTimeout(say.t); say.t = setTimeout(() => $("#status").textContent = "", 2500); };

/* events */
$("#q").addEventListener("input", renderLib);
$("#docTitle").addEventListener("input", e => { state.title = e.target.value; save(); renderOut(); });
$$(".seg button").forEach(b => b.addEventListener("click", () => { state.fmt = b.dataset.f; save(); renderOut(); }));
$("#random").addEventListener("click", () => { const s = SNIPS[Math.floor(Math.random() * SNIPS.length)], ex = s[lang][2]; add(s.id, ex[Math.floor(Math.random() * ex.length)]); });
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
  renderLib(); renderDoc();
}
$$("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("sd:lang", lang); applyLang(); }));
applyLang();

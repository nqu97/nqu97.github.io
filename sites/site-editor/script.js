"use strict";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

/* ================================================================== text */
const UI = {
  en: { appTitle: "Site editor", back: "All sites", site: "Site", page: "Page", more: "More", newSite: "＋ New site from template", rename: "✏️ Rename site", duplicate: "⧉ Duplicate site", backup: "💾 Back up site (.json)", import: "📂 Import site (.json)", delete: "🗑 Delete site",
    undo: "Undo", redo: "Redo", device: "Preview size", desktop: "Desktop", tablet: "Tablet", mobile: "Mobile", zoom: "Zoom", fit: "Fit",
    code: "View code", codeL: "Code", preview: "Preview in new tab", previewL: "Preview", export: "ZIP", uiTheme: "Editor light/dark",
    tBlocks: "Blocks", tEdit: "Edit", tPages: "Pages", tTemplates: "Templates", tTheme: "Theme", tTools: "Tools",
    searchBlocks: "Search blocks…", dragHint: "Drag a block onto the page, or click it to add it after the selected block. Click text on the page to edit it.", structure: "Page structure",
    editEmpty: "Click a block or a piece of text on the page to edit it here.", bg: "Background", pad: "Spacing", align: "Text alignment", show: "Show on", anchor: "Anchor id (for #links)", videoUrl: "Video link (YouTube or Vimeo)", customHtml: "Your HTML",
    htmlNote: "Scripts and event attributes are removed for safety.",
    bgs: { "": "Default", none: "None", light: "Light grey", subtle: "Tinted", primary: "Main colour", dark: "Dark", gradient: "Gradient" },
    pads: { "": "Default", none: "None", s: "Small", m: "Medium", l: "Large" }, aligns: { "": "Default", start: "Left", center: "Centre", end: "Right" }, shows: { "": "All screens", desktop: "Desktop & tablet only", mobile: "Phones only" },
    up: "↑ Up", down: "↓ Down", dupBlock: "⧉ Duplicate", delBlock: "🗑 Delete", selected: "Selected element", format: "Text formatting", textType: "Text type", linkUrl: "Link address", newTab: "Open in a new tab",
    replaceImg: "🖼 Replace image", altText: "Image description (alt text)", imgShape: "Image shape", shapes: { "": "Default", "rounded-0": "Square", "rounded-4": "Rounded", "rounded-circle": "Circle", shadow: "Rounded + shadow" }, dupElement: "⧉ Duplicate element", delElement: "🗑 Remove element",
    pagesHint: "Each page becomes its own .html file in the ZIP. Link to them with page.html.", addPage: "＋ Add page", seo: "Page settings & SEO", pageName: "Page name", pageFile: "File name (without .html)", pageTitle: "Title in the browser tab / search results", pageDesc: "Description for search results", favicon: "Site icon (an emoji)", home: "Home", newPageName: "New page",
    tplHint: "Start a new site from a template. Your current sites are kept.", use: "Use →",
    siteName: "Site name", mainColor: "Main colour", font: "Body font", headFont: "Heading font", size: "Base text size (px)", radius: "Corner rounding (px)", btnStyle: "Button style", btns: { "": "Default", pill: "Pill", square: "Square" }, darkSite: "Dark site", smooth: "Smooth scrolling to #anchors", customCss: "Extra CSS",
    fonts: { system: "System sans", serif: "Serif (Georgia)", humanist: "Humanist (Trebuchet)", mono: "Monospace" },
    checkH: "Check the site", checkP: "Finds common problems: missing image descriptions, empty links, heading order, missing page descriptions.", runCheck: "Run check", noIssues: "✓ No problems found.",
    issues: { alt: "Image without a description", link: "Link goes nowhere (#)", h1none: "Page has no main heading (H1)", h1many: n => `${n} main headings (H1): use one per page`, skip: (a, b) => `Heading jumps from H${a} to H${b}`, desc: "Page has no description for search results", video: "Video block has no link", html: "Custom HTML block is empty", title: "Page has no title" },
    statsH: "Statistics", sPages: "Pages", sBlocks: "Blocks", sWords: "Words", sImgs: "Images", sLinks: "Links", sSize: "ZIP size (approx.)",
    shortcuts: "Keyboard shortcuts", keyList: [["Ctrl+Z / Ctrl+Shift+Z", "Undo / redo"], ["Delete", "Delete selected block"], ["Ctrl+D", "Duplicate selected block"], ["Alt+↑ / Alt+↓", "Move selected block"], ["Ctrl+S", "Save now"], ["Esc", "Stop editing / deselect"]],
    canvasAria: "Page being edited", cancel: "Cancel", codeTitle: "Code for this page", copyCode: "📋 Copy", copied: "Copied",
    renameTo: "New name:", newSiteQ: "Name of the new site:", confirmDel: n => `Delete the site “${n}”? This can't be undone.`, confirmDelPage: n => `Delete the page “${n}”?`, untitled: "My site",
    saved: "✓ Saved", zipped: n => `Downloaded ${n}`, quota: "Storage is full: remove large uploaded images.", added: n => `Added: ${n}`, imgBig: "Large image: it is stored inside the page and makes the ZIP bigger.",
    importBad: "That file is not a site backup.", imported: n => `Imported “${n}”`, linkQ: "Link address:",
    readme: n => `${n}\n\nMade with the Site editor (Bootstrap 5.3).\n\nOpen index.html in a browser. Everything works offline.\nFiles:\n  *.html                one file per page\n  assets/css/style.css  your theme (colours, fonts, rounding, extra CSS)\n  assets/css/bootstrap.min.css, assets/js/bootstrap.bundle.min.js  Bootstrap 5.3 (MIT licence)\n\nForms are only designs: connect them to a form service before using them.\n` },
  sv: { appTitle: "Sajtredigeraren", back: "Alla sidor", site: "Webbplats", page: "Sida", more: "Mer", newSite: "＋ Ny webbplats från mall", rename: "✏️ Byt namn på webbplatsen", duplicate: "⧉ Duplicera webbplatsen", backup: "💾 Säkerhetskopiera (.json)", import: "📂 Importera webbplats (.json)", delete: "🗑 Ta bort webbplatsen",
    undo: "Ångra", redo: "Gör om", device: "Förhandsstorlek", desktop: "Dator", tablet: "Surfplatta", mobile: "Mobil", zoom: "Zoom", fit: "Anpassa",
    code: "Visa kod", codeL: "Kod", preview: "Förhandsvisa i ny flik", previewL: "Förhandsvisa", export: "ZIP", uiTheme: "Editor ljus/mörk",
    tBlocks: "Block", tEdit: "Redigera", tPages: "Sidor", tTemplates: "Mallar", tTheme: "Tema", tTools: "Verktyg",
    searchBlocks: "Sök block…", dragHint: "Dra ett block till sidan, eller klicka för att lägga det efter det valda blocket. Klicka på text på sidan för att ändra den.", structure: "Sidans struktur",
    editEmpty: "Klicka på ett block eller en text på sidan för att redigera det här.", bg: "Bakgrund", pad: "Luft", align: "Textjustering", show: "Visa på", anchor: "Ankar-id (för #länkar)", videoUrl: "Videolänk (YouTube eller Vimeo)", customHtml: "Din HTML",
    htmlNote: "Skript och händelseattribut tas bort av säkerhetsskäl.",
    bgs: { "": "Standard", none: "Ingen", light: "Ljusgrå", subtle: "Tonad", primary: "Huvudfärg", dark: "Mörk", gradient: "Gradient" },
    pads: { "": "Standard", none: "Ingen", s: "Liten", m: "Mellan", l: "Stor" }, aligns: { "": "Standard", start: "Vänster", center: "Mitten", end: "Höger" }, shows: { "": "Alla skärmar", desktop: "Bara dator & surfplatta", mobile: "Bara mobil" },
    up: "↑ Upp", down: "↓ Ner", dupBlock: "⧉ Duplicera", delBlock: "🗑 Ta bort", selected: "Valt element", format: "Textformat", textType: "Texttyp", linkUrl: "Länkadress", newTab: "Öppna i ny flik",
    replaceImg: "🖼 Byt bild", altText: "Bildbeskrivning (alt-text)", imgShape: "Bildform", shapes: { "": "Standard", "rounded-0": "Fyrkantig", "rounded-4": "Rundad", "rounded-circle": "Cirkel", shadow: "Rundad + skugga" }, dupElement: "⧉ Duplicera element", delElement: "🗑 Ta bort element",
    pagesHint: "Varje sida blir en egen .html-fil i ZIP-filen. Länka till dem med sida.html.", addPage: "＋ Lägg till sida", seo: "Sidinställningar & SEO", pageName: "Sidans namn", pageFile: "Filnamn (utan .html)", pageTitle: "Titel i fliken / sökresultat", pageDesc: "Beskrivning för sökresultat", favicon: "Webbplatsikon (en emoji)", home: "Hem", newPageName: "Ny sida",
    tplHint: "Starta en ny webbplats från en mall. Dina webbplatser sparas.", use: "Använd →",
    siteName: "Webbplatsens namn", mainColor: "Huvudfärg", font: "Brödtext", headFont: "Rubriker", size: "Textstorlek (px)", radius: "Rundade hörn (px)", btnStyle: "Knappstil", btns: { "": "Standard", pill: "Piller", square: "Fyrkantig" }, darkSite: "Mörk webbplats", smooth: "Mjuk scroll till #ankare", customCss: "Extra CSS",
    fonts: { system: "System sans", serif: "Serif (Georgia)", humanist: "Humanistisk (Trebuchet)", mono: "Monospace" },
    checkH: "Kontrollera webbplatsen", checkP: "Hittar vanliga problem: bilder utan beskrivning, tomma länkar, rubrikordning, sidor utan beskrivning.", runCheck: "Kör kontroll", noIssues: "✓ Inga problem hittades.",
    issues: { alt: "Bild utan beskrivning", link: "Länken går ingenstans (#)", h1none: "Sidan saknar huvudrubrik (H1)", h1many: n => `${n} huvudrubriker (H1): använd en per sida`, skip: (a, b) => `Rubriken hoppar från H${a} till H${b}`, desc: "Sidan saknar beskrivning för sökresultat", video: "Videoblocket saknar länk", html: "HTML-blocket är tomt", title: "Sidan saknar titel" },
    statsH: "Statistik", sPages: "Sidor", sBlocks: "Block", sWords: "Ord", sImgs: "Bilder", sLinks: "Länkar", sSize: "ZIP-storlek (ca)",
    shortcuts: "Kortkommandon", keyList: [["Ctrl+Z / Ctrl+Shift+Z", "Ångra / gör om"], ["Delete", "Ta bort valt block"], ["Ctrl+D", "Duplicera valt block"], ["Alt+↑ / Alt+↓", "Flytta valt block"], ["Ctrl+S", "Spara nu"], ["Esc", "Sluta redigera / avmarkera"]],
    canvasAria: "Sidan som redigeras", cancel: "Avbryt", codeTitle: "Koden för den här sidan", copyCode: "📋 Kopiera", copied: "Kopierad",
    renameTo: "Nytt namn:", newSiteQ: "Namn på den nya webbplatsen:", confirmDel: n => `Ta bort webbplatsen ”${n}”? Det går inte att ångra.`, confirmDelPage: n => `Ta bort sidan ”${n}”?`, untitled: "Min webbplats",
    saved: "✓ Sparat", zipped: n => `Laddade ner ${n}`, quota: "Lagringen är full: ta bort stora uppladdade bilder.", added: n => `Tillagt: ${n}`, imgBig: "Stor bild: den sparas inuti sidan och gör ZIP-filen större.",
    importBad: "Filen är ingen säkerhetskopia av en webbplats.", imported: n => `Importerade ”${n}”`, linkQ: "Länkadress:",
    readme: n => `${n}\n\nGjord med Site editor (Bootstrap 5.3).\n\nÖppna index.html i en webbläsare. Allt fungerar offline.\nFiler:\n  *.html                en fil per sida\n  assets/css/style.css  ditt tema (färger, typsnitt, rundning, extra CSS)\n  assets/css/bootstrap.min.css, assets/js/bootstrap.bundle.min.js  Bootstrap 5.3 (MIT-licens)\n\nFormulär är bara designer: koppla dem till en formulärtjänst innan de används.\n` }
};

/* ---- v3 strings: typography, element style, SEO ---- */
Object.assign(UI.en, {
  styleH: "Style", sSize: "Size", sWeight: "Weight", sColor: "Colour", sCustomColor: "Own colour", sAlign: "Alignment", sTransform: "Letters", sLh: "Line height", sLs: "Letter spacing", sMt: "Space above", sMb: "Space below", sOpacity: "Opacity", sItalic: "Italic",
  sBtn: "Button style", sBtnSize: "Button size", sWidth: "Width", sLazy: "Load lazily (faster pages)", advanced: "Advanced", elId: "Id (for #links)", elClass: "CSS classes", elStyle: "Inline style", elTitle: "Tooltip (title)", resetStyle: "↺ Reset style",
  pageKeywords: "Keywords (comma separated)", pageRobots: "Search engines", ogImage: "Share image (Open Graph)", previewSeo: "Preview: search result & share card", siteSettings: "Site settings (all pages)", siteUrl: "Website address (for canonical & share links)", siteAuthor: "Author", siteLang: "Language of the site", themeColorMeta: "Colour the browser bar on phones (theme-color)",
  robots: { "index,follow": "Show in search results", "noindex,follow": "Hide this page from search", "noindex,nofollow": "Hide and don't follow links" },
  len: (t, d) => `Title ${t}/60 · description ${d}/160`, tooLong: "too long", tooShort: "short",
  groupDefault: "Default", tags: { h1: "H1 – main heading", h2: "H2 – section heading", h3: "H3", h4: "H4", h5: "H5", h6: "H6", p: "Paragraph", lead: "Lead paragraph (bigger)", blockquote: "Quote", small: "Small text", div: "Plain block (div)" }
});
Object.assign(UI.sv, {
  styleH: "Stil", sSize: "Storlek", sWeight: "Tjocklek", sColor: "Färg", sCustomColor: "Egen färg", sAlign: "Justering", sTransform: "Bokstäver", sLh: "Radavstånd", sLs: "Teckenavstånd", sMt: "Luft ovanför", sMb: "Luft under", sOpacity: "Genomskinlighet", sItalic: "Kursiv",
  sBtn: "Knappstil", sBtnSize: "Knappstorlek", sWidth: "Bredd", sLazy: "Ladda senare (snabbare sidor)", advanced: "Avancerat", elId: "Id (för #länkar)", elClass: "CSS-klasser", elStyle: "Inline-stil", elTitle: "Verktygstips (title)", resetStyle: "↺ Återställ stil",
  pageKeywords: "Nyckelord (kommaseparerade)", pageRobots: "Sökmotorer", ogImage: "Delningsbild (Open Graph)", previewSeo: "Förhandsvisning: sökresultat & delningskort", siteSettings: "Webbplatsinställningar (alla sidor)", siteUrl: "Webbadress (för canonical & delningslänkar)", siteAuthor: "Författare", siteLang: "Webbplatsens språk", themeColorMeta: "Färga webbläsarfältet på mobiler (theme-color)",
  robots: { "index,follow": "Visa i sökresultat", "noindex,follow": "Dölj sidan från sökning", "noindex,nofollow": "Dölj och följ inte länkar" },
  len: (t, d) => `Titel ${t}/60 · beskrivning ${d}/160`, tooLong: "för lång", tooShort: "kort",
  groupDefault: "Standard", tags: { h1: "H1 – huvudrubrik", h2: "H2 – avsnittsrubrik", h3: "H3", h4: "H4", h5: "H5", h6: "H6", p: "Stycke", lead: "Ingress (större stycke)", blockquote: "Citat", small: "Liten text", div: "Vanligt block (div)" }
});
Object.assign(UI.en.issues, { titleLong: n => `Title is ${n} characters (aim for under 60)`, descLong: n => `Description is ${n} characters (aim for under 160)`, descShort: n => `Description is only ${n} characters` });
Object.assign(UI.sv.issues, { titleLong: n => `Titeln har ${n} tecken (sikta på under 60)`, descLong: n => `Beskrivningen har ${n} tecken (sikta på under 160)`, descShort: n => `Beskrivningen har bara ${n} tecken` });
// Bootstrap utility groups for the element style panel: [value (classes), english label, swedish label]
const GROUPS = {
  size: [["", "", ""], ["display-1", "Display 1", "Display 1"], ["display-3", "Display 3", "Display 3"], ["display-5", "Display 5", "Display 5"], ["fs-1", "Size 1 (largest)", "Storlek 1 (störst)"], ["fs-2", "Size 2", "Storlek 2"], ["fs-3", "Size 3", "Storlek 3"], ["fs-4", "Size 4", "Storlek 4"], ["fs-5", "Size 5", "Storlek 5"], ["fs-6", "Size 6 (smallest)", "Storlek 6 (minst)"], ["small", "Small", "Liten"]],
  weight: [["", "", ""], ["fw-light", "Light", "Tunn"], ["fw-normal", "Normal", "Normal"], ["fw-medium", "Medium", "Medium"], ["fw-semibold", "Semibold", "Halvfet"], ["fw-bold", "Bold", "Fet"], ["fw-bolder", "Bolder", "Fetare"]],
  color: [["", "", ""], ["text-body", "Body text", "Brödtext"], ["text-body-secondary", "Muted", "Dämpad"], ["text-primary", "Main colour", "Huvudfärg"], ["text-success", "Green", "Grön"], ["text-danger", "Red", "Röd"], ["text-warning", "Yellow", "Gul"], ["text-info", "Blue", "Blå"], ["text-white", "White", "Vit"], ["text-black", "Black", "Svart"]],
  align: [["", "", ""], ["text-start", "Left", "Vänster"], ["text-center", "Centre", "Mitten"], ["text-end", "Right", "Höger"]],
  transform: [["", "", ""], ["text-uppercase", "UPPERCASE", "VERSALER"], ["text-lowercase", "lowercase", "gemener"], ["text-capitalize", "Capitalize", "Stor Bokstav"]],
  lh: [["", "", ""], ["lh-1", "Tight", "Tätt"], ["lh-sm", "Small", "Litet"], ["lh-base", "Normal", "Normalt"], ["lh-lg", "Large", "Stort"]],
  mt: [["", "", ""], ...[0, 1, 2, 3, 4, 5].map(n => [`mt-${n}`, String(n), String(n)])],
  mb: [["", "", ""], ...[0, 1, 2, 3, 4, 5].map(n => [`mb-${n}`, String(n), String(n)])],
  opacity: [["", "", ""], ["opacity-75", "75 %", "75 %"], ["opacity-50", "50 %", "50 %"], ["opacity-25", "25 %", "25 %"]],
  btn: [["", "", ""], ...["primary", "secondary", "success", "danger", "warning", "info", "light", "dark", "link"].flatMap(v => v === "link" ? [["btn-link", "Link", "Länk"]] : [[`btn-${v}`, v[0].toUpperCase() + v.slice(1), v], [`btn-outline-${v}`, `Outline ${v}`, `Kontur ${v}`]])],
  btnSize: [["", "", ""], ["btn-sm", "Small", "Liten"], ["btn-lg", "Large", "Stor"]],
  width: [["", "", ""], ["w-25", "25 %", "25 %"], ["w-50", "50 %", "50 %"], ["w-75", "75 %", "75 %"], ["w-100", "100 %", "100 %"]]
};
const GROUP_RE = { size: /^(fs-\d|display-\d|small)$/, weight: /^fw-/, color: /^text-(body|body-secondary|primary|success|danger|warning|info|white|black|secondary|muted)$/, align: /^text-(start|center|end)$/, transform: /^text-(uppercase|lowercase|capitalize)$/, lh: /^lh-/, mt: /^mt-\d$/, mb: /^mb-\d$/, opacity: /^opacity-\d+$/, btn: /^btn-(outline-)?(primary|secondary|success|danger|warning|info|light|dark|link)$/, btnSize: /^btn-(sm|lg)$/, width: /^w-(25|50|75|100)$/ };
const LS = [["", "normal"], ["-0.02em", "-0.02em"], ["0.05em", "0.05em"], ["0.1em", "0.1em"], ["0.2em", "0.2em"]];
const LANGS = { en: "English", sv: "Svenska", no: "Norsk", da: "Dansk", fi: "Suomi", de: "Deutsch", fr: "Français", es: "Español", it: "Italiano", nl: "Nederlands", pl: "Polski", pt: "Português", ar: "العربية", fa: "فارسی", tr: "Türkçe", zh: "中文", ja: "日本語" };
const cleanStyle = v => String(v || "").replace(/[<>]/g, "").replace(/expression\s*\(|javascript:|@import|behavior\s*:/gi, "").replace(/url\s*\(\s*['"]?\s*(javascript|data:text)/gi, "url(").slice(0, 500);

let lang = (localStorage.getItem("kit-lang") || localStorage.getItem("se:lang")) || ((navigator.language || "").toLowerCase().startsWith("sv") ? "sv" : "en");
const t = k => UI[lang][k];
const uid = () => Math.random().toString(36).slice(2, 9);
const blockName = type => BLOCKS[type] ? `${BLOCKS[type].ico} ${BLOCKS[type][lang]}` : type;
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const slugify = s => (s || "").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* ================================================================== safety: HTML that came from outside (imports, custom HTML) */
function sanitize(html){
  const doc = new DOMParser().parseFromString(`<body>${html}</body>`, "text/html");
  doc.querySelectorAll("script, object, embed, base, meta, link[rel=import]").forEach(e => e.remove());
  doc.querySelectorAll("*").forEach(el => [...el.attributes].forEach(a => {
    if (/^on/i.test(a.name) || (/^(href|src|action|formaction|xlink:href)$/i.test(a.name) && /^\s*(javascript|vbscript):/i.test(a.value))) el.removeAttribute(a.name);
    if (a.name === "src" && el.tagName === "IFRAME" && !/^(https:|about:blank)/i.test(a.value)) el.removeAttribute("src");
  }));
  return doc.body.innerHTML;
}

/* ================================================================== state, storage, migration */
let store = { current: null, sites: {}, pageOf: {} };
try { store = Object.assign(store, JSON.parse(localStorage.getItem("se:store")) || {}); } catch (e) {}
store.pageOf = store.pageOf || {};
function migrate(s){
  if (!s.pages) { s.pages = [{ id: uid(), name: t("home"), slug: "index", title: "", desc: "", blocks: s.blocks || [] }]; delete s.blocks; }
  s.theme = Object.assign({ color: "#0d6efd", font: "system", head: "same", size: 16, radius: 8, btn: "", dark: false, smooth: true, css: "" }, s.theme);
  s.fav = s.fav ?? "✨"; s.url = s.url || ""; s.author = s.author || ""; s.lang = s.lang || lang; s.themeMeta = s.themeMeta ?? true;
  s.pages.forEach(p => { p.keywords = p.keywords || ""; p.robots = p.robots || "index,follow"; p.og = p.og || ""; });
  s.pages.forEach(p => p.blocks.forEach(b => { b.opts = b.opts || {}; }));
  return s;
}
Object.values(store.sites).forEach(migrate);
const site = () => store.sites[store.current];
const page = () => { const s = site(); return s.pages.find(p => p.id === store.pageOf[s.id]) || s.pages[0]; };
function makeBlock(type){ const id = uid(); return { id, type, html: BLOCKS[type].html(TX[lang], id), opts: {} }; }
function newSite(tplId = "startup", name){
  const tpl = TEMPLATES.find(x => x.id === tplId) || TEMPLATES[0];
  const s = migrate({ id: uid(), name: name || (tplId === "blank" ? t("untitled") : tpl[lang]), theme: { ...tpl.theme }, created: Date.now(),
    pages: [{ id: uid(), name: t("home"), slug: "index", title: "", desc: "", blocks: tpl.blocks.map(makeBlock) }] });
  store.sites[s.id] = s; store.current = s.id; store.pageOf[s.id] = s.pages[0].id; return s;
}
let saveTimer;
function save(now){
  clearTimeout(saveTimer);
  const go = () => { try { localStorage.setItem("se:store", JSON.stringify(store)); $("#saved").textContent = t("saved"); clearTimeout(save.t); save.t = setTimeout(() => $("#saved").textContent = "", 1800); } catch (e) { status(t("quota")); } };
  now ? go() : (saveTimer = setTimeout(go, 400));
}
// undo / redo: snapshots of the current site
const hist = { undo: [], redo: [] };
function snapshot(){ hist.undo.push(JSON.stringify(site())); if (hist.undo.length > 80) hist.undo.shift(); hist.redo = []; updateUndo(); }
function restore(from, to){ if (!from.length) return; to.push(JSON.stringify(site())); const s = JSON.parse(from.pop()); store.sites[s.id] = s; if (!s.pages.some(p => p.id === store.pageOf[s.id])) store.pageOf[s.id] = s.pages[0].id; sel = { block: null, el: null }; save(); render(); updateUndo(); }
function updateUndo(){ $("#undo").disabled = !hist.undo.length; $("#redo").disabled = !hist.redo.length; }
const resetHist = () => { hist.undo = []; hist.redo = []; updateUndo(); };
$("#undo").addEventListener("click", () => restore(hist.undo, hist.redo));
$("#redo").addEventListener("click", () => restore(hist.redo, hist.undo));

/* ================================================================== theme → CSS */
const hexRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const shade = (h, f) => "#" + hexRgb(h).map(c => Math.max(0, Math.min(255, Math.round(c * f))).toString(16).padStart(2, "0")).join("");
function themeCss(th){
  const c = /^#[0-9a-f]{6}$/i.test(th.color) ? th.color : "#0d6efd", rgb = hexRgb(c).join(","), r = Math.max(0, Math.min(28, +th.radius || 0));
  const head = th.head && th.head !== "same" && FONTS[th.head] ? FONTS[th.head] : null, size = Math.max(14, Math.min(19, +th.size || 16));
  const btnR = th.btn === "pill" ? "50rem" : th.btn === "square" ? "0" : null;
  return `/* Theme generated by the Site editor */
:root, [data-bs-theme] {
  --bs-primary: ${c};
  --bs-primary-rgb: ${rgb};
  --bs-link-color: ${c};
  --bs-link-color-rgb: ${rgb};
  --bs-link-hover-color: ${shade(c, .8)};
  --bs-primary-bg-subtle: rgba(${rgb}, .12);
  --bs-primary-text-emphasis: ${shade(c, .6)};
  --bs-border-radius: ${r * .5}px;
  --bs-border-radius-lg: ${r * .75}px;
  --bs-border-radius-xl: ${r}px;
  --bs-border-radius-xxl: ${r * 1.4}px;
  --bs-body-font-family: ${FONTS[th.font] || FONTS.system};
  --bs-body-font-size: ${size / 16}rem;
}
[data-bs-theme=dark] { --bs-primary-text-emphasis: ${shade(c, 1.4)}; --bs-link-color: ${shade(c, 1.3)}; --bs-primary-bg-subtle: rgba(${rgb}, .2); }
${th.smooth ? "html { scroll-behavior: smooth; }\n" : ""}${head ? `h1, h2, h3, h4, h5, h6, .display-1, .display-2, .display-3, .display-4, .display-5, .display-6, .navbar-brand { font-family: ${head}; }\n` : ""}.btn-primary { --bs-btn-bg: ${c}; --bs-btn-border-color: ${c}; --bs-btn-hover-bg: ${shade(c, .88)}; --bs-btn-hover-border-color: ${shade(c, .85)}; --bs-btn-active-bg: ${shade(c, .8)}; --bs-btn-active-border-color: ${shade(c, .8)}; --bs-btn-disabled-bg: ${c}; --bs-btn-disabled-border-color: ${c}; }
.btn-outline-primary { --bs-btn-color: ${c}; --bs-btn-border-color: ${c}; --bs-btn-hover-bg: ${c}; --bs-btn-hover-border-color: ${c}; --bs-btn-active-bg: ${c}; --bs-btn-active-border-color: ${c}; }
${btnR ? `.btn { --bs-btn-border-radius: ${btnR}; --bs-btn-border-radius-lg: ${btnR}; --bs-btn-border-radius-sm: ${btnR}; }\n` : ""}.rounded-3 { border-radius: var(--bs-border-radius-lg) !important; }
.rounded-4 { border-radius: var(--bs-border-radius-xl) !important; }
.accordion { --bs-accordion-active-color: var(--bs-primary-text-emphasis); --bs-accordion-active-bg: var(--bs-primary-bg-subtle); }
.form-control:focus { border-color: ${c}; box-shadow: 0 0 0 .25rem rgba(${rgb}, .25); }
.se-grad { background: linear-gradient(135deg, ${c}, ${shade(c, .55)}); }
.se-py-xl { padding-top: 7rem !important; padding-bottom: 7rem !important; }
${(th.css || "").replace(/<\/?style/gi, "")}
`;
}

/* ================================================================== block options (applied to the block's root element) */
const BG_CLASSES = { none: "", light: "bg-body-tertiary", subtle: "bg-primary-subtle", primary: "bg-primary text-white", dark: "bg-dark text-white", gradient: "se-grad text-white" };
const PAD_CLASSES = { none: "py-0", s: "py-3", m: "py-5", l: "se-py-xl" };
function rootOf(html){ const tpl = document.createElement("template"); tpl.innerHTML = html; return [tpl, tpl.content.firstElementChild]; }
function applyOpts(b){
  const [tpl, root] = rootOf(b.html); if (!root) return;
  if (b.orig == null) b.orig = root.getAttribute("class") || "";
  const o = b.opts, cls = b.orig.split(/\s+/).filter(Boolean);
  let out = cls;
  if (o.bg) out = out.filter(c => !/^(bg-|text-white$|text-bg-|se-grad$)/.test(c)).concat((BG_CLASSES[o.bg] || "").split(" ").filter(Boolean));
  if (o.pad) out = out.filter(c => !/^(py-\d|se-py-xl$)/.test(c)).concat(PAD_CLASSES[o.pad]);
  if (o.align) out = out.filter(c => !/^text-(center|start|end)$/.test(c)).concat("text-" + o.align);
  if (o.show === "desktop") out.push("d-none", "d-md-block"); if (o.show === "mobile") out.push("d-md-none");
  root.setAttribute("class", [...new Set(out)].join(" "));
  if (o.bg === "dark") root.setAttribute("data-bs-theme", "dark"); else root.removeAttribute("data-bs-theme");
  if (o.id) root.id = o.id; else root.removeAttribute("id");
  if (o.id == null && b.origId) root.id = b.origId;
  b.html = tpl.innerHTML;
}
function embedUrl(u){
  try { const x = new URL(u), h = x.hostname.replace(/^www\./, "");
    if (h === "youtube.com" && x.searchParams.get("v")) return "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(x.searchParams.get("v"));
    if (h === "youtu.be") return "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(x.pathname.slice(1));
    if (h === "youtube.com" && x.pathname.startsWith("/embed/")) return x.href;
    if (h === "vimeo.com" && /^\/\d+/.test(x.pathname)) return "https://player.vimeo.com/video/" + x.pathname.match(/\d+/)[0];
    if (x.protocol === "https:") return x.href;
  } catch (e) {}
  return "about:blank";
}

/* ================================================================== export */
function cleanHtml(html){
  const tpl = document.createElement("template"); tpl.innerHTML = html;
  tpl.content.querySelectorAll("[data-edit],[data-img],[data-link],[contenteditable],[spellcheck],[data-video]").forEach(el => ["data-edit", "data-img", "data-link", "contenteditable", "spellcheck", "data-video"].forEach(a => el.removeAttribute(a)));
  tpl.content.querySelectorAll(".se-sel").forEach(el => el.classList.remove("se-sel"));
  tpl.content.querySelectorAll("[class='']").forEach(el => el.removeAttribute("class"));
  return tpl.innerHTML;
}
function pageUrl(s, p){ if (!/^https?:\/\//i.test(s.url || "")) return ""; const base = s.url.endsWith("/") ? s.url : s.url + "/"; return p.slug === "index" ? base : `${base}${p.slug}.html`; }
function headMeta(s, p, title){
  const m = [], url = pageUrl(s, p), add = (k, v, attr = "name") => v && m.push(`<meta ${attr}="${k}" content="${esc(v)}">`);
  add("description", p.desc); add("keywords", p.keywords); add("author", s.author);
  if (p.robots && p.robots !== "index,follow") add("robots", p.robots);
  if (s.themeMeta) add("theme-color", s.theme.color);
  if (url) m.push(`<link rel="canonical" href="${esc(url)}">`);
  add("og:type", "website", "property"); add("og:title", title, "property"); add("og:description", p.desc, "property"); add("og:site_name", s.name, "property"); add("og:url", url, "property");
  const og = /^https:\/\//i.test(p.og || "") ? p.og : ""; add("og:image", og, "property");
  add("twitter:card", og ? "summary_large_image" : "summary");
  return m.join("\n") + "\n";
}
const favHref = s => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">${s.fav || "✨"}</text></svg>`)}`;
function pageHtml(s, p, { forEditor = false, base = "assets/" } = {}){
  const body = forEditor ? p.blocks.map(b => `<div class="se-block" data-block="${b.id}">${b.html}</div>`).join("\n") : p.blocks.map(b => cleanHtml(b.html)).join("\n");
  const title = p.title || (p.slug === "index" ? s.name : `${p.name} – ${s.name}`);
  const css = forEditor ? `<style id="se-theme">${themeCss(s.theme)}</style>` : `<link rel="stylesheet" href="${base}css/style.css">`;
  return `<!doctype html>
<html lang="${esc(s.lang || lang)}" data-bs-theme="${s.theme.dark ? "dark" : "light"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${headMeta(s, p, title)}<link rel="icon" href="${favHref(s)}">
<link rel="stylesheet" href="${base}css/bootstrap.min.css">
${css}
</head>
<body>
${body}
<script src="${base}js/bootstrap.bundle.min.js"></script>
</body>
</html>
`;
}
const vendorUrl = new URL("vendor/", location.href).href;
function absPage(s, p, forEditor){
  return pageHtml(s, p, { forEditor, base: "§" }).replace('href="§css/bootstrap.min.css"', `href="${vendorUrl}bootstrap.min.css"`).replace('src="§js/bootstrap.bundle.min.js"', `src="${vendorUrl}bootstrap.bundle.min.js"`).replace('<link rel="stylesheet" href="§css/style.css">', `<style>${themeCss(s.theme)}</style>`);
}
let vendorCache = null;
async function exportZip(){
  const s = site(), name = slugify(s.name) || "site";
  if (!vendorCache) vendorCache = await Promise.all(["bootstrap.min.css", "bootstrap.bundle.min.js", "bootstrap-LICENSE.txt"].map(f => fetch("vendor/" + f).then(r => r.arrayBuffer()).then(b => new Uint8Array(b))));
  const blob = makeZip([
    ...s.pages.map(p => ({ name: `${name}/${p.slug}.html`, data: pageHtml(s, p) })),
    { name: `${name}/assets/css/style.css`, data: themeCss(s.theme) },
    { name: `${name}/assets/css/bootstrap.min.css`, data: vendorCache[0] },
    { name: `${name}/assets/js/bootstrap.bundle.min.js`, data: vendorCache[1] },
    { name: `${name}/assets/BOOTSTRAP-LICENSE.txt`, data: vendorCache[2] },
    { name: `${name}/README.txt`, data: t("readme")(s.name) }
  ]);
  download(blob, `${name}.zip`); status(t("zipped")(`${name}.zip`)); return blob;
}
function download(blob, filename){ const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
$("#export").addEventListener("click", exportZip);
$("#preview").addEventListener("click", () => { const w = open(URL.createObjectURL(new Blob([absPage(site(), page(), false)], { type: "text/html" })), "_blank"); if (w) w.opener = null; });
$("#code").addEventListener("click", () => { $("#codeOut").textContent = pageHtml(site(), page()); $("#codeDlg").showModal(); });
$("#copyCode").addEventListener("click", async () => { try { await navigator.clipboard.writeText($("#codeOut").textContent); $("#copyCode").textContent = t("copied"); setTimeout(() => $("#copyCode").textContent = t("copyCode"), 1500); } catch (e) {} });

/* ================================================================== canvas */
const frame = $("#frame");
let sel = { block: null, el: null };
const EDITOR_CSS = `
.se-block{position:relative;outline:2px solid transparent;outline-offset:-2px;transition:outline-color .12s}
.se-block:hover{outline-color:rgba(124,108,255,.55)}
.se-block.se-active{outline-color:#7c6cff}
.se-block > .d-none{display:block!important;opacity:.55}
.se-block > .d-md-none{display:block!important}
[data-edit]{cursor:text}
[data-edit]:hover{box-shadow:0 0 0 1px rgba(34,195,166,.7);border-radius:3px}
[contenteditable=true]{outline:2px solid #22c3a6!important;outline-offset:2px;border-radius:3px}
img[data-img]{cursor:pointer}
.se-sel{box-shadow:0 0 0 2px #22c3a6!important}
.se-flash{animation:seflash 1.2s}
@keyframes seflash{0%,60%{box-shadow:0 0 0 4px #ff5d6c}100%{box-shadow:none}}
#se-tools{position:absolute;z-index:9999;display:none;gap:2px;background:#161b24;border-radius:8px;padding:3px;box-shadow:0 6px 20px rgba(0,0,0,.35);font:13px system-ui,sans-serif}
#se-tools button{all:unset;color:#fff;cursor:pointer;padding:5px 8px;border-radius:6px;line-height:1.2}
#se-tools button:hover,#se-tools button:focus-visible{background:#7c6cff}
#se-tools span{color:#9aa6b8;padding:5px 6px;max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.se-empty{padding:4rem 1rem;text-align:center;color:#888;font:15px system-ui,sans-serif;border:2px dashed #8884;margin:1rem;border-radius:12px}`;
let bsCssText = null;
fetch(vendorUrl + "bootstrap.min.css").then(r => r.ok ? r.text() : null).then(x => { if (x && x.length > 1000) { bsCssText = x; if (typeof site === "function" && site()) render(); } }).catch(() => {});
function inlineBs(doc){ return bsCssText ? doc.replace(`<link rel="stylesheet" href="${vendorUrl}bootstrap.min.css">`, () => `<style id="se-bs">${bsCssText.replace(/<\/style/gi, "<\\/style")}</style>`) : doc; }
function render(){
  const s = site(); if (!s) return; const p = page();
  let doc = inlineBs(absPage(s, p, true)).replace("</head>", `<style>${EDITOR_CSS}</style></head>`);
  if (!p.blocks.length) doc = doc.replace("<body>", `<body><div class="se-empty">${esc(t("dragHint"))}</div>`);
  const y = frame.contentWindow ? frame.contentWindow.scrollY : 0;
  frame.onload = () => { wireFrame(); try { frame.contentWindow.scrollTo(0, y); } catch (e) {} };
  frame.srcdoc = doc;
  renderOutline(); renderSites(); renderPages(); fillTheme(); fillPageForm(); showEdit(); fitFrame();
}
const fd = () => frame.contentDocument;
const blockEl = id => fd() && fd().querySelector(`[data-block="${id}"]`);
const findBlock = id => page().blocks.find(x => x.id === id);
function storeBlockHtml(wrapper){
  const b = findBlock(wrapper.dataset.block); if (!b) return;
  const clone = wrapper.cloneNode(true); clone.querySelectorAll("[contenteditable]").forEach(e => { e.removeAttribute("contenteditable"); e.removeAttribute("spellcheck"); });
  clone.querySelectorAll(".se-sel,.se-flash").forEach(e => e.classList.remove("se-sel", "se-flash"));
  b.html = clone.innerHTML; save();
}
let tools = null, hoverId = null, lastRange = null;
function wireFrame(){
  const doc = fd(); if (!doc || !doc.body) return;
  tools = doc.createElement("div"); tools.id = "se-tools"; tools.setAttribute("role", "toolbar");
  tools.innerHTML = `<span></span><button data-a="up" title="${t("up")}">↑</button><button data-a="down" title="${t("down")}">↓</button><button data-a="settings" title="${t("tEdit")}">⚙</button><button data-a="dup" title="${t("dupBlock")}">⧉</button><button data-a="del" title="${t("delBlock")}">🗑</button>`;
  doc.body.append(tools);
  doc.addEventListener("mouseover", e => { const w = e.target.closest(".se-block"); if (w) placeTools(w); });
  tools.addEventListener("click", e => { const a = e.target.closest("button"); if (!a || !hoverId) return; e.preventDefault(); if (a.dataset.a === "settings") { selectBlock(hoverId, false); switchTab("edit"); } else blockAction(a.dataset.a, hoverId); });
  doc.addEventListener("click", e => {
    if (e.target.closest("#se-tools")) return;
    if (e.target.closest("a, button[type=submit], form, [data-bs-toggle]") && !e.target.closest(".carousel-control-prev,.carousel-control-next,.carousel-indicators,.accordion-button,.navbar-toggler")) e.preventDefault();
    const w = e.target.closest(".se-block"); if (!w) return;
    placeTools(w); selectBlock(w.dataset.block, false);
    const ed = e.target.closest("[data-edit]"), im = e.target.closest("img[data-img]");
    doc.querySelectorAll(".se-sel").forEach(x => x.classList.remove("se-sel"));
    if (im) { sel.el = im; im.classList.add("se-sel"); }
    else if (ed) {
      sel.el = ed; ed.classList.add("se-sel");
      if (ed.getAttribute("contenteditable") !== "true") { snapshot(); ed.setAttribute("contenteditable", "true"); ed.setAttribute("spellcheck", "true"); ed.focus(); }
    } else sel.el = null;
    showEdit();
  }, true);
  doc.addEventListener("submit", e => e.preventDefault(), true);
  doc.addEventListener("selectionchange", () => { const s = doc.getSelection(); if (s && s.rangeCount && s.anchorNode && s.anchorNode.parentElement && s.anchorNode.parentElement.closest("[contenteditable=true]")) lastRange = s.getRangeAt(0).cloneRange(); });
  doc.addEventListener("input", e => { const w = e.target.closest(".se-block"); if (w) storeBlockHtml(w); });
  doc.addEventListener("focusout", e => { const ed = e.target.closest && e.target.closest("[contenteditable=true]"); if (!ed) return; ed.removeAttribute("contenteditable"); ed.removeAttribute("spellcheck"); const w = ed.closest(".se-block"); if (w) storeBlockHtml(w); });
  doc.addEventListener("keydown", e => {
    const ed = e.target.closest && e.target.closest("[contenteditable=true]");
    if (ed && e.key === "Enter" && !e.shiftKey && !/^(P|DIV|BLOCKQUOTE|LI)$/.test(ed.tagName)) { e.preventDefault(); ed.blur(); }
    if (ed && e.key === "Escape") { ed.blur(); return; }
    if (!ed) shortcut(e);
  });
  doc.addEventListener("paste", e => { const ed = e.target.closest && e.target.closest("[contenteditable=true]"); if (!ed) return; e.preventDefault(); doc.execCommand("insertText", false, (e.clipboardData || window.clipboardData).getData("text/plain")); });
  if (sel.block && blockEl(sel.block)) blockEl(sel.block).classList.add("se-active");
}
function placeTools(w){
  if (!tools) return; const doc = fd(), r = w.getBoundingClientRect(), b = findBlock(w.dataset.block);
  tools.style.display = "flex";
  tools.style.top = (r.height < 140 ? r.bottom + doc.defaultView.scrollY + 4 : r.top + doc.defaultView.scrollY + 8) + "px";
  tools.querySelector("span").textContent = b ? BLOCKS[b.type][lang] : "";
  tools.style.left = Math.max(8, r.right + doc.defaultView.scrollX - tools.offsetWidth - 8) + "px";
  hoverId = w.dataset.block;
}

/* ---------- device size and zoom: the frame is drawn at the real width and scaled to fit ---------- */
let device = "desktop", scale = 1;
/* The stage must fit inside the canvas's padding box exactly. If it is even a few pixels too big,
   scrollbars appear, the canvas shrinks, the stage is refitted smaller, the scrollbars go away and
   the loop starts again: the page shakes on every frame where scrollbars take up space (Windows, Linux). */
function fitFrame(){
  const cv = $("#canvas"), wrap = $("#frameWrap"), inner = $("#stageInner"), cs = getComputedStyle(cv);
  const availW = Math.floor(cv.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight));
  const availH = Math.floor(cv.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom));
  if (availW <= 0 || availH <= 0) return;
  const devW = device === "mobile" ? 390 : device === "tablet" ? 768 : Math.max(1100, availW);
  const z = $("#zoom").value;
  scale = z === "fit" ? Math.min(1, availW / devW) : +z;
  const devH = Math.max(300, availH / scale);
  wrap.style.width = devW + "px"; wrap.style.height = devH + "px"; wrap.style.transform = `scale(${scale})`;
  inner.style.width = Math.min(Math.ceil(devW * scale), z === "fit" ? availW : Infinity) + "px";
  inner.style.height = Math.min(Math.ceil(devH * scale), availH >= 300 * scale ? availH : Infinity) + "px";
}
/* Refit at most once per frame and only when the canvas size really changed. */
let fitQueued = 0, lastCanvas = "";
new ResizeObserver(() => {
  if (fitQueued) return;
  fitQueued = requestAnimationFrame(() => {
    fitQueued = 0;
    const cv = $("#canvas"), key = cv.clientWidth + "x" + cv.clientHeight;
    if (key !== lastCanvas) { lastCanvas = key; fitFrame(); }
  });
}).observe($("#canvas"));
$$("[data-dev]").forEach(b => b.addEventListener("click", () => { device = b.dataset.dev; $$("[data-dev]").forEach(x => x.setAttribute("aria-pressed", x === b)); fitFrame(); }));
$("#zoom").addEventListener("change", fitFrame);

/* ================================================================== blocks: actions, insert, select */
function blockAction(a, id){
  const p = page(), i = p.blocks.findIndex(b => b.id === id); if (i < 0) return;
  snapshot();
  if (a === "up" && i > 0) [p.blocks[i - 1], p.blocks[i]] = [p.blocks[i], p.blocks[i - 1]];
  if (a === "down" && i < p.blocks.length - 1) [p.blocks[i + 1], p.blocks[i]] = [p.blocks[i], p.blocks[i + 1]];
  if (a === "dup") { const nid = uid(), src = p.blocks[i]; p.blocks.splice(i + 1, 0, { ...JSON.parse(JSON.stringify(src)), id: nid, html: src.html.split(id).join(nid), opts: { ...src.opts, id: "" } }); sel = { block: nid, el: null }; }
  if (a === "del") { p.blocks.splice(i, 1); if (sel.block === id) sel = { block: null, el: null }; }
  save(); render();
}
function insertBlock(type, index){
  const p = page(); snapshot();
  const b = makeBlock(type);
  if (index == null) { const i = p.blocks.findIndex(x => x.id === sel.block); index = i < 0 ? p.blocks.length : i + 1; }
  p.blocks.splice(index, 0, b); sel = { block: b.id, el: null };
  save(); render(); status(t("added")(BLOCKS[type][lang]));
  frame.addEventListener("load", () => { const el = blockEl(b.id); if (el) el.scrollIntoView({ block: "center" }); }, { once: true });
}
function selectBlock(id, scroll = true){
  if (sel.block !== id) sel.el = null;
  sel.block = id; renderOutline(); showEdit();
  const doc = fd(); if (!doc) return;
  doc.querySelectorAll(".se-active").forEach(x => x.classList.remove("se-active"));
  const el = blockEl(id); if (el) { el.classList.add("se-active"); placeTools(el); if (scroll) el.scrollIntoView({ block: "start", behavior: "smooth" }); }
}

/* ================================================================== edit pane: block options + selected element */
function fillSelect(selEl, obj){ const v = selEl.value; selEl.innerHTML = ""; Object.entries(obj).forEach(([k, n]) => { const o = document.createElement("option"); o.value = k; o.textContent = n; selEl.append(o); }); selEl.value = v; }
function showEdit(){
  const b = sel.block && findBlock(sel.block);
  $("#editEmpty").hidden = !!b; $("#blockBox").hidden = !b;
  if (b) {
    $("#blockTitle").textContent = blockName(b.type);
    fillSelect($("#oBg"), t("bgs")); fillSelect($("#oPad"), t("pads")); fillSelect($("#oAlign"), t("aligns")); fillSelect($("#oShow"), t("shows"));
    $("#oBg").value = b.opts.bg || ""; $("#oPad").value = b.opts.pad || ""; $("#oAlign").value = b.opts.align || ""; $("#oShow").value = b.opts.show || ""; $("#oId").value = b.opts.id || "";
    const st = BLOCKS[b.type].settings || [];
    $("#videoRow").hidden = !st.includes("video"); $("#oVideo").value = b.opts.video || "";
    $("#htmlRow").hidden = $("#htmlNote").hidden = !st.includes("html"); if (document.activeElement !== $("#oHtml")) $("#oHtml").value = b.opts.html || "";
    const i = page().blocks.indexOf(b); $("[data-act=up]").disabled = i === 0; $("[data-act=down]").disabled = i === page().blocks.length - 1;
  }
  const el = sel.el && sel.el.isConnected ? sel.el : null;
  $("#selbox").hidden = !el; if (!el) return;
  const tag = el.tagName, isA = tag === "A", isImg = tag === "IMG";
  $("#selType").textContent = `<${tag.toLowerCase()}>${el.className ? " ." + el.className.split(" ").filter(c => c && !c.startsWith("se-")).slice(0, 3).join(".") : ""}`;
  $("#rtBar").hidden = isImg;
  $("#tagRow").hidden = !/^(H[1-6]|P|BLOCKQUOTE|SMALL|DIV)$/.test(tag) || el.closest(".btn,a") === el;
  if (!$("#tagRow").hidden) { fillSelect($("#tagSel"), t("tags")); $("#tagSel").value = tag === "P" && el.classList.contains("lead") ? "lead" : tag.toLowerCase(); }
  fillStyle(el);
  $("#linkRow").hidden = $("#blankRow").hidden = !isA; if (isA) { $("#linkUrl").value = el.getAttribute("href") || ""; $("#linkBlank").checked = el.getAttribute("target") === "_blank"; }
  $("#imgRow").hidden = $("#altRow").hidden = $("#imgShapeRow").hidden = !isImg;
  if (isImg) { $("#altText").value = el.getAttribute("alt") || ""; fillSelect($("#imgShape"), t("shapes")); $("#imgShape").value = el.classList.contains("shadow") ? "shadow" : ["rounded-0", "rounded-4", "rounded-circle"].find(c => el.classList.contains(c)) || ""; }
  const pl = $("#pageLinks"); pl.innerHTML = ""; site().pages.forEach(p => { const o = document.createElement("option"); o.value = p.slug + ".html"; o.label = p.name; pl.append(o); });
  page().blocks.filter(x => x.opts.id).forEach(x => { const o = document.createElement("option"); o.value = "#" + x.opts.id; pl.append(o); });
}
function setOpt(k, v){ const b = findBlock(sel.block); if (!b) return; snapshot(); b.opts[k] = v; applyOpts(b); save(); render(); }
$("#oBg").addEventListener("change", e => setOpt("bg", e.target.value));
$("#oPad").addEventListener("change", e => setOpt("pad", e.target.value));
$("#oAlign").addEventListener("change", e => setOpt("align", e.target.value));
$("#oShow").addEventListener("change", e => setOpt("show", e.target.value));
$("#oId").addEventListener("change", e => setOpt("id", slugify(e.target.value)));
$("#oVideo").addEventListener("change", e => { const b = findBlock(sel.block); if (!b) return; snapshot(); b.opts.video = e.target.value.trim(); const [tpl] = rootOf(b.html); const ifr = tpl.content.querySelector("iframe[data-video]"); if (ifr) ifr.setAttribute("src", embedUrl(b.opts.video)); b.html = tpl.innerHTML; save(); render(); });
let htmlT; $("#oHtml").addEventListener("input", e => { clearTimeout(htmlT); htmlT = setTimeout(() => { const b = findBlock(sel.block); if (!b) return; snapshot(); b.opts.html = e.target.value; const clean = sanitize(b.opts.html); b.html = `<section class="py-5"><div class="container">${clean || `<p class="text-body-secondary mb-0">${esc(TX[lang].htmlP)}</p>`}</div></section>`; b.orig = null; applyOpts(b); save(); render(); }, 500); });
$$("[data-act]").forEach(b => b.addEventListener("click", () => sel.block && blockAction(b.dataset.act, sel.block)));

const commitEl = () => { const w = sel.el && sel.el.closest(".se-block"); if (w) storeBlockHtml(w); };
// rich text: keep the selection inside the frame by not taking focus on mousedown
$$("#rtBar button").forEach(b => { b.addEventListener("mousedown", e => e.preventDefault()); b.addEventListener("click", async () => {
  const el = sel.el; if (!el) return;
  const range = lastRange && el.contains(lastRange.commonAncestorContainer) ? lastRange.cloneRange() : null;
  let val = null; if (b.dataset.cmd === "createLink") { val = await ask(t("linkQ"), "https://"); if (!val || /^\s*(javascript|vbscript|data):/i.test(val)) return; }
  snapshot();
  if (el.getAttribute("contenteditable") !== "true") el.setAttribute("contenteditable", "true");
  // give focus back to the frame and restore the user's text selection before formatting
  frame.contentWindow.focus(); el.focus();
  const s = fd().getSelection(); s.removeAllRanges();
  if (range) s.addRange(range); else { const r = fd().createRange(); r.selectNodeContents(el); s.addRange(r); }
  fd().execCommand(b.dataset.cmd, false, val); commitEl();
}); });
$("#tagSel").addEventListener("change", e => {
  const el = sel.el; if (!el) return; snapshot();
  const v = e.target.value, n = fd().createElement(v === "lead" ? "p" : v); [...el.attributes].forEach(a => a.name !== "contenteditable" && n.setAttribute(a.name, a.value)); n.innerHTML = el.innerHTML;
  if (v === "lead") n.classList.add("lead"); else n.classList.remove("lead");
  if (v === "blockquote") n.classList.add("blockquote");
  el.replaceWith(n); sel.el = n; const w = n.closest(".se-block"); if (w) storeBlockHtml(w); showEdit();
});
$("#linkUrl").addEventListener("change", e => { if (!sel.el) return; const v = e.target.value.trim(); if (/^\s*(javascript|vbscript|data):/i.test(v)) return; snapshot(); sel.el.setAttribute("href", v || "#"); commitEl(); });
$("#linkBlank").addEventListener("change", e => { if (!sel.el) return; snapshot(); if (e.target.checked) { sel.el.setAttribute("target", "_blank"); sel.el.setAttribute("rel", "noopener"); } else { sel.el.removeAttribute("target"); sel.el.removeAttribute("rel"); } commitEl(); });
$("#altText").addEventListener("change", e => { if (!sel.el) return; snapshot(); sel.el.setAttribute("alt", e.target.value); commitEl(); });
$("#imgShape").addEventListener("change", e => { const el = sel.el; if (!el) return; snapshot(); el.classList.remove("rounded-0", "rounded-3", "rounded-4", "rounded-circle", "shadow"); const v = e.target.value; if (v === "shadow") el.classList.add("rounded-4", "shadow"); else if (v) el.classList.add(v); commitEl(); });
$("#imgBtn").addEventListener("click", () => $("#imgFile").click());
$("#imgFile").addEventListener("change", e => {
  const f = e.target.files[0]; if (!f || !sel.el || !f.type.startsWith("image/")) return;
  if (f.size > 600 * 1024) status(t("imgBig"));
  const r = new FileReader(); r.onload = () => { snapshot(); sel.el.src = r.result; sel.el.removeAttribute("width"); sel.el.removeAttribute("height"); commitEl(); save(true); }; r.readAsDataURL(f); e.target.value = "";
});
$("#elDup").addEventListener("click", () => { if (!sel.el) return; snapshot(); const c = sel.el.cloneNode(true); c.classList.remove("se-sel"); c.removeAttribute("contenteditable"); c.removeAttribute("id"); sel.el.after(c); commitEl(); });
$("#elDel").addEventListener("click", () => { if (!sel.el) return; snapshot(); const w = sel.el.closest(".se-block"); sel.el.remove(); sel.el = null; if (w) storeBlockHtml(w); showEdit(); });

/* ---------- element style panel ---------- */
const isText = el => !["IMG", "IFRAME", "INPUT", "TEXTAREA", "SELECT"].includes(el.tagName);
function fillStyle(el){
  const btn = el.classList.contains("btn"), img = el.tagName === "IMG", txt = isText(el);
  const show = { size: txt && !btn, weight: txt, color: txt && !btn, custom: txt && !btn, align: txt && !btn, transform: txt, lh: txt && !btn, ls: txt, mt: true, mb: true, opacity: true, italic: txt, btn, btnSize: btn, width: img || btn, lazy: img };
  $$("#styleBox [data-g]").forEach(l => l.hidden = !show[l.dataset.g]);
  $$("#styleBox select[data-group]").forEach(selEl => {
    const g = selEl.dataset.group, opts = GROUPS[g]; selEl.innerHTML = "";
    opts.forEach(([v, en, sv]) => { const o = document.createElement("option"); o.value = v; o.textContent = v ? (lang === "sv" ? sv : en) : t("groupDefault"); selEl.append(o); });
    selEl.value = [...el.classList].find(c => GROUP_RE[g].test(c)) || "";
    if (![...selEl.options].some(o => o.value === selEl.value)) selEl.value = "";
  });
  const ls = $("#elLs"); ls.innerHTML = ""; LS.forEach(([v, n]) => { const o = document.createElement("option"); o.value = v; o.textContent = v ? n : t("groupDefault"); ls.append(o); }); ls.value = el.style.letterSpacing || "";
  $("#elItalic").checked = el.classList.contains("fst-italic"); $("#elLazy").checked = el.getAttribute("loading") === "lazy";
  $("#elColor").value = /^#[0-9a-f]{6}$/i.test(toHex(el.style.color)) ? toHex(el.style.color) : "#000000";
  $("#elId").value = el.id || ""; $("#elTitle").value = el.getAttribute("title") || "";
  $("#elClass").value = [...el.classList].filter(c => !c.startsWith("se-")).join(" "); $("#elStyle").value = el.getAttribute("style") || "";
}
function toHex(c){ const m = String(c).match(/\d+/g); return m && m.length >= 3 ? "#" + m.slice(0, 3).map(x => (+x).toString(16).padStart(2, "0")).join("") : c; }
function styleEdit(fn){ const el = sel.el; if (!el) return; snapshot(); fn(el); commitEl(); fillStyle(el); }
$$("#styleBox select[data-group]").forEach(selEl => selEl.addEventListener("change", e => styleEdit(el => {
  const g = selEl.dataset.group; [...el.classList].filter(c => GROUP_RE[g].test(c)).forEach(c => el.classList.remove(c));
  if (g === "btn" && !e.target.value && !el.classList.contains("btn-link")) {} if (e.target.value) el.classList.add(e.target.value);
})));
$("#elLs").addEventListener("change", e => styleEdit(el => { el.style.letterSpacing = e.target.value; if (!el.getAttribute("style")) el.removeAttribute("style"); }));
$("#elItalic").addEventListener("change", e => styleEdit(el => el.classList.toggle("fst-italic", e.target.checked)));
$("#elLazy").addEventListener("change", e => styleEdit(el => e.target.checked ? el.setAttribute("loading", "lazy") : el.removeAttribute("loading")));
$("#elColor").addEventListener("change", e => styleEdit(el => { [...el.classList].filter(c => GROUP_RE.color.test(c)).forEach(c => el.classList.remove(c)); el.style.color = e.target.value; }));
$("#elColorClear").addEventListener("click", e => { e.preventDefault(); styleEdit(el => { el.style.color = ""; if (!el.getAttribute("style")) el.removeAttribute("style"); }); });
$("#elId").addEventListener("change", e => styleEdit(el => { const v = slugify(e.target.value); v ? el.id = v : el.removeAttribute("id"); }));
$("#elTitle").addEventListener("change", e => styleEdit(el => e.target.value.trim() ? el.setAttribute("title", e.target.value.trim()) : el.removeAttribute("title")));
$("#elClass").addEventListener("change", e => styleEdit(el => { const v = e.target.value.replace(/[^\w\s:-]/g, " ").split(/\s+/).filter(Boolean); const keep = [...el.classList].filter(c => c.startsWith("se-")); el.setAttribute("class", [...v, ...keep].join(" ")); if (!el.getAttribute("class")) el.removeAttribute("class"); }));
$("#elStyle").addEventListener("change", e => styleEdit(el => { const v = cleanStyle(e.target.value).trim(); v ? el.setAttribute("style", v) : el.removeAttribute("style"); }));
$("#elReset").addEventListener("click", () => styleEdit(el => { Object.values(GROUP_RE).forEach(re => [...el.classList].filter(c => re.test(c) && !/^btn-/.test(c)).forEach(c => el.classList.remove(c))); el.classList.remove("fst-italic"); el.removeAttribute("style"); }));

/* ================================================================== library + drag and drop */
function renderLib(){
  const q = $("#libQ").value.trim().toLowerCase(), lib = $("#lib"); lib.innerHTML = "";
  Object.entries(BLOCKS).filter(([type, b]) => !q || (b.en + " " + b.sv + " " + type).toLowerCase().includes(q)).forEach(([type, b]) => {
    const el = document.createElement("button"); el.className = "libitem"; el.draggable = true; el.dataset.type = type;
    el.innerHTML = `<span aria-hidden="true">${b.ico}</span><b></b>`; el.querySelector("b").textContent = b[lang];
    el.addEventListener("click", () => insertBlock(type));
    el.addEventListener("dragstart", e => { e.dataTransfer.setData("text/plain", "block:" + type); e.dataTransfer.effectAllowed = "copy"; $("#drop").hidden = false; });
    el.addEventListener("dragend", () => { $("#drop").hidden = true; $("#dropLine").style.display = "none"; });
    lib.append(el);
  });
}
$("#libQ").addEventListener("input", renderLib);
function dropIndex(clientY){
  const fr = frame.getBoundingClientRect(), y = (clientY - fr.top) / scale, wraps = [...fd().querySelectorAll(".se-block")];
  let i = 0; for (const w of wraps) { const r = w.getBoundingClientRect(); if (y > r.top + r.height / 2) i++; }
  const ref = wraps[i] ? wraps[i].getBoundingClientRect().top : wraps.length ? wraps[wraps.length - 1].getBoundingClientRect().bottom : 0;
  return { i, line: fr.top + Math.max(0, Math.min(fr.height - 4, ref * scale)) };
}
const drop = $("#drop");
drop.addEventListener("dragover", e => { e.preventDefault(); const { line } = dropIndex(e.clientY), cr = $("#canvas").getBoundingClientRect(), l = $("#dropLine"); l.style.display = "block"; l.style.top = (line - cr.top + $("#canvas").scrollTop - 2) + "px"; });
drop.addEventListener("drop", e => { e.preventDefault(); const d = e.dataTransfer.getData("text/plain"); drop.hidden = true; $("#dropLine").style.display = "none"; if (d.startsWith("block:")) insertBlock(d.slice(6), dropIndex(e.clientY).i); });
drop.addEventListener("dragleave", e => { if (e.target === drop && !drop.contains(e.relatedTarget)) $("#dropLine").style.display = "none"; });

function listRow(label, i, n, onSel, onAct, isSel, extra = ""){
  const li = document.createElement("li"); li.draggable = true; li.classList.toggle("sel", isSel);
  li.innerHTML = `<button class="nm"></button>${extra}<button class="b" data-a="up">↑</button><button class="b" data-a="down">↓</button><button class="b" data-a="del">✕</button>`;
  li.querySelector(".nm").textContent = label;
  const [up, down, del] = li.querySelectorAll(".b[data-a]"); up.setAttribute("aria-label", t("up")); down.setAttribute("aria-label", t("down")); del.setAttribute("aria-label", t("delBlock"));
  up.disabled = i === 0; down.disabled = i === n - 1;
  li.querySelector(".nm").addEventListener("click", onSel);
  li.querySelectorAll(".b[data-a]").forEach(x => x.addEventListener("click", () => onAct(x.dataset.a)));
  return li;
}
function renderOutline(){
  const ol = $("#outline"), p = page(); ol.innerHTML = "";
  p.blocks.forEach((b, i) => {
    const li = listRow(blockName(b.type) + (b.opts.id ? `  #${b.opts.id}` : ""), i, p.blocks.length, () => { selectBlock(b.id); }, a => blockAction(a, b.id), sel.block === b.id);
    li.addEventListener("dragstart", e => { e.dataTransfer.setData("text/plain", "move:" + b.id); e.dataTransfer.effectAllowed = "move"; });
    li.addEventListener("dragover", e => { e.preventDefault(); li.classList.add("over"); });
    li.addEventListener("dragleave", () => li.classList.remove("over"));
    li.addEventListener("drop", e => {
      e.preventDefault(); li.classList.remove("over"); const d = e.dataTransfer.getData("text/plain"), to = p.blocks.findIndex(x => x.id === b.id);
      if (d.startsWith("block:")) return insertBlock(d.slice(6), to);
      if (!d.startsWith("move:")) return; const from = p.blocks.findIndex(x => x.id === d.slice(5)); if (from < 0 || from === to) return;
      snapshot(); const [m] = p.blocks.splice(from, 1); p.blocks.splice(from < to ? to - 1 : to, 0, m); save(); render();
    });
    ol.append(li);
  });
}

/* ================================================================== pages */
function renderPages(){
  const s = site(), cur = page(), ps = $("#pageSel"); ps.innerHTML = "";
  s.pages.forEach(p => { const o = document.createElement("option"); o.value = p.id; o.textContent = `📄 ${p.name}`; ps.append(o); }); ps.value = cur.id;
  const ol = $("#pageList"); ol.innerHTML = "";
  s.pages.forEach((p, i) => {
    const li = listRow(`${p.name}  ·  ${p.slug}.html`, i, s.pages.length, () => goPage(p.id), a => pageAction(a, p.id), p.id === cur.id);
    li.querySelector("[data-a=del]").disabled = s.pages.length < 2; li.draggable = false;
    ol.append(li);
  });
}
function goPage(id){ store.pageOf[site().id] = id; sel = { block: null, el: null }; save(); render(); }
$("#pageSel").addEventListener("change", e => goPage(e.target.value));
async function pageAction(a, id){
  const s = site(), i = s.pages.findIndex(p => p.id === id);
  if (a === "del") { if (s.pages.length < 2 || !(await ask(t("confirmDelPage")(s.pages[i].name)))) return; snapshot(); s.pages.splice(i, 1); }
  else { snapshot(); const j = a === "up" ? i - 1 : i + 1; if (j < 0 || j >= s.pages.length) return; [s.pages[i], s.pages[j]] = [s.pages[j], s.pages[i]]; }
  fixSlugs(s); if (!s.pages.some(p => p.id === store.pageOf[s.id])) store.pageOf[s.id] = s.pages[0].id; save(); render();
}
function fixSlugs(s){ const used = new Set(); s.pages.forEach((p, i) => { let sl = i === 0 ? "index" : (slugify(p.slug) || slugify(p.name) || "page"); if (i > 0 && sl === "index") sl = "page"; let k = sl, n = 2; while (used.has(k)) k = `${sl}-${n++}`; used.add(k); p.slug = k; }); }
$("#addPage").addEventListener("click", () => {
  const s = site(); snapshot();
  const first = s.pages[0].blocks, nav = first.find(b => b.type === "navbar"), foot = first.find(b => b.type === "footer");
  const copy = b => { const nid = uid(); return { ...JSON.parse(JSON.stringify(b)), id: nid, html: b.html.split(b.id).join(nid) }; };
  const p = { id: uid(), name: t("newPageName"), slug: "page", title: "", desc: "", blocks: [nav ? copy(nav) : null, makeBlock("hero"), foot ? copy(foot) : null].filter(Boolean) };
  s.pages.push(p); fixSlugs(s); store.pageOf[s.id] = p.id; sel = { block: null, el: null }; save(); render();
});
function seoPreview(){
  const s = site(), p = page(), title = p.title || (p.slug === "index" ? s.name : `${p.name} – ${s.name}`), url = pageUrl(s, p) || `${slugify(s.name) || "site"}.example/${p.slug === "index" ? "" : p.slug + ".html"}`;
  $("#serpUrl").textContent = url.replace(/^https?:\/\//, ""); $("#serpTitle").textContent = title.length > 60 ? title.slice(0, 58) + "…" : title;
  $("#serpDesc").textContent = (p.desc || "").length > 160 ? p.desc.slice(0, 157) + "…" : (p.desc || "—");
  const tl = title.length, dl = (p.desc || "").length;
  $("#serpLen").textContent = t("len")(tl, dl) + (tl > 60 ? ` · ${t("tooLong")}` : "") + (dl > 160 ? ` · ${t("tooLong")}` : dl && dl < 50 ? ` · ${t("tooShort")}` : "");
  $("#serpLen").classList.toggle("warn", tl > 60 || dl > 160);
  $("#shHost").textContent = url.replace(/^https?:\/\//, "").split("/")[0]; $("#shTitle").textContent = title; $("#shDesc").textContent = p.desc || "";
  const og = /^https:\/\//i.test(p.og || "") ? p.og : ""; $("#shImg").style.backgroundImage = og ? `url("${og.replace(/["\\]/g, "")}")` : ""; $("#shImg").textContent = og ? "" : s.fav || "✨";
}
function fillPageForm(){ const p = page(), s = site();
  $("#pKeys").value = p.keywords; fillSelect($("#pRobots"), t("robots")); $("#pRobots").value = p.robots; $("#pOg").value = p.og;
  $("#sUrl").value = s.url; $("#sAuthor").value = s.author; fillSelect($("#sLang"), LANGS); $("#sLang").value = s.lang; $("#sThemeColor").checked = !!s.themeMeta;
  seoPreview();
  $("#pName").value = p.name; $("#pSlug").value = p.slug; $("#pSlug").disabled = s.pages[0] === p; $("#pTitle").value = p.title; $("#pTitle").placeholder = p.slug === "index" ? s.name : `${p.name} – ${s.name}`; $("#pDesc").value = p.desc; $("#descCount").textContent = `${p.desc.length}/160`; $("#sFav").value = s.fav; }
$("#pName").addEventListener("change", e => { snapshot(); page().name = e.target.value.trim() || t("newPageName"); save(); renderPages(); fillPageForm(); });
$("#pSlug").addEventListener("change", e => { snapshot(); page().slug = slugify(e.target.value) || "page"; fixSlugs(site()); save(); renderPages(); fillPageForm(); });
$("#pTitle").addEventListener("change", e => { snapshot(); page().title = e.target.value.trim(); save(); });
$("#pDesc").addEventListener("input", e => { page().desc = e.target.value; $("#descCount").textContent = `${e.target.value.length}/160`; save(); seoPreview(); });
$("#pTitle").addEventListener("input", e => { page().title = e.target.value; seoPreview(); });
$("#pKeys").addEventListener("change", e => { snapshot(); page().keywords = e.target.value.trim(); save(); });
$("#pRobots").addEventListener("change", e => { snapshot(); page().robots = e.target.value; save(); });
$("#pOg").addEventListener("change", e => { snapshot(); const v = e.target.value.trim(); page().og = /^https:\/\//i.test(v) ? v : ""; e.target.value = page().og; save(); seoPreview(); });
$("#sUrl").addEventListener("change", e => { snapshot(); const v = e.target.value.trim(); site().url = /^https?:\/\//i.test(v) ? v : ""; e.target.value = site().url; save(); seoPreview(); });
$("#sAuthor").addEventListener("change", e => { snapshot(); site().author = e.target.value.trim(); save(); });
$("#sLang").addEventListener("change", e => { snapshot(); site().lang = e.target.value; save(); });
$("#sThemeColor").addEventListener("change", e => { snapshot(); site().themeMeta = e.target.checked; save(); });
$("#sFav").addEventListener("change", e => { snapshot(); site().fav = [...e.target.value.trim()].slice(0, 2).join("") || "✨"; save(); });

/* ================================================================== templates gallery */
function renderTemplates(){
  const box = $("#tpls"); box.innerHTML = "";
  TEMPLATES.forEach(tp => {
    const b = document.createElement("button"); b.className = "tpl";
    b.innerHTML = `<div class="thumb"><iframe tabindex="-1" aria-hidden="true" loading="lazy"></iframe></div><div class="cap"><span></span><small></small></div>`;
    b.querySelector(".cap span").textContent = `${tp.ico} ${tp[lang]}`; b.querySelector(".cap small").textContent = t("use");
    const demo = migrate({ name: tp[lang], theme: { ...tp.theme }, pages: [{ id: "d", name: "", slug: "index", title: "", desc: "", blocks: tp.blocks.map(type => ({ id: "x" + type, type, html: BLOCKS[type].html(TX[lang], "x" + type) })) }] });
    b.querySelector("iframe").srcdoc = absPage(demo, demo.pages[0], false);
    b.addEventListener("click", () => { newSite(tp.id); resetHist(); save(true); sel = { block: null, el: null }; render(); switchTab("blocks"); });
    box.append(b);
  });
}

/* ================================================================== theme pane */
const SWATCHES = ["#0d6efd", "#6366f1", "#7c3aed", "#ec4899", "#dc2626", "#ea580c", "#ca8a04", "#16a34a", "#0d9488", "#0ea5e9", "#111827"];
function fillTheme(){
  const s = site(), th = s.theme;
  $("#tName").value = s.name; $("#tColor").value = th.color; $("#tRadius").value = th.radius; $("#oRadius").textContent = th.radius; $("#tSize").value = th.size; $("#oSize").textContent = th.size;
  $("#tDark").checked = !!th.dark; $("#tSmooth").checked = !!th.smooth; if (document.activeElement !== $("#tCss")) $("#tCss").value = th.css || "";
  fillSelect($("#tFont"), t("fonts")); $("#tFont").value = th.font;
  fillSelect($("#tHead"), { same: lang === "sv" ? "Samma som brödtext" : "Same as body", ...t("fonts") }); $("#tHead").value = th.head || "same";
  fillSelect($("#tBtn"), t("btns")); $("#tBtn").value = th.btn || "";
}
function setTheme(k, v, live){
  const s = site(); if (!live) snapshot(); s.theme[k] = v; save();
  if (k === "dark") return render();
  const st = fd() && fd().getElementById("se-theme"); if (st) st.textContent = themeCss(s.theme); else render();
}
SWATCHES.forEach(c => { const b = document.createElement("button"); b.style.background = c; b.setAttribute("aria-label", c); b.addEventListener("click", () => { $("#tColor").value = c; setTheme("color", c); }); $("#swatches").append(b); });
$("#tColor").addEventListener("input", e => setTheme("color", e.target.value, true));
$("#tColor").addEventListener("change", () => snapshot());
$("#tFont").addEventListener("change", e => setTheme("font", e.target.value));
$("#tHead").addEventListener("change", e => setTheme("head", e.target.value));
$("#tBtn").addEventListener("change", e => setTheme("btn", e.target.value));
$("#tSize").addEventListener("input", e => { $("#oSize").textContent = e.target.value; setTheme("size", +e.target.value, true); });
$("#tRadius").addEventListener("input", e => { $("#oRadius").textContent = e.target.value; setTheme("radius", +e.target.value, true); });
$("#tDark").addEventListener("change", e => setTheme("dark", e.target.checked));
$("#tSmooth").addEventListener("change", e => setTheme("smooth", e.target.checked));
let cssT; $("#tCss").addEventListener("input", e => { clearTimeout(cssT); cssT = setTimeout(() => setTheme("css", e.target.value, true), 300); });
$("#tName").addEventListener("change", e => { snapshot(); site().name = e.target.value.trim() || t("untitled"); save(); renderSites(); });

/* ================================================================== tools: check + stats + shortcuts */
function runCheck(){
  const s = site(), out = [];
  s.pages.forEach(p => {
    const doc = new DOMParser().parseFromString(`<body>${p.blocks.map(b => `<div data-b="${b.id}">${b.html}</div>`).join("")}</body>`, "text/html");
    const push = (msg, el, sev = "warn") => out.push({ msg, page: p, block: el && el.closest("[data-b]") ? el.closest("[data-b]").dataset.b : null, sev });
    if (!p.desc) push(t("issues").desc, null, "info");
    const ttl = p.title || (p.slug === "index" ? s.name : `${p.name} – ${s.name}`); if (ttl.length > 60) push(t("issues").titleLong(ttl.length), null, "info");
    if (p.desc && p.desc.length > 160) push(t("issues").descLong(p.desc.length), null, "info"); if (p.desc && p.desc.length < 50) push(t("issues").descShort(p.desc.length), null, "info");
    const h1 = doc.querySelectorAll("h1, .display-1, .display-2, .display-3, .display-4, .display-5, .display-6").length, realH1 = doc.querySelectorAll("h1").length;
    if (!realH1) push(t("issues").h1none, null); if (realH1 > 1) push(t("issues").h1many(realH1), doc.querySelectorAll("h1")[1]);
    let last = 0; doc.querySelectorAll("h1,h2,h3,h4,h5,h6").forEach(h => { const n = +h.tagName[1]; if (last && n > last + 1) push(t("issues").skip(last, n), h, "info"); last = n; });
    doc.querySelectorAll("img").forEach(im => { if (!(im.getAttribute("alt") || "").trim()) push(t("issues").alt, im, "bad"); });
    doc.querySelectorAll("a[href='#'], a:not([href])").forEach(a => { if (!a.closest(".carousel") && !a.matches(".navbar-brand")) push(t("issues").link, a, "info"); });
    p.blocks.forEach(b => { if (b.type === "video" && !b.opts.video) push(t("issues").video, doc.querySelector(`[data-b="${b.id}"]`)); if (b.type === "html" && !b.opts.html) push(t("issues").html, doc.querySelector(`[data-b="${b.id}"]`)); });
  });
  const ol = $("#issues"); ol.innerHTML = "";
  if (!out.length) { const li = document.createElement("li"); li.className = "ok"; li.textContent = t("noIssues"); ol.append(li); }
  const groups = {}; out.forEach(x => { const k = x.msg + x.page.id + x.block; groups[k] = groups[k] || { ...x, n: 0 }; groups[k].n++; });
  Object.values(groups).forEach(x => { const li = document.createElement("li"); li.className = x.sev; const b = document.createElement("button");
    b.textContent = `${x.sev === "bad" ? "⛔" : x.sev === "warn" ? "⚠️" : "ℹ️"} ${x.msg}${x.n > 1 ? ` ×${x.n}` : ""} · 📄 ${x.page.name}`;
    b.addEventListener("click", () => { if (page().id !== x.page.id) goPage(x.page.id); if (x.block) { const go = () => { selectBlock(x.block); const el = blockEl(x.block); if (el) { el.classList.add("se-flash"); setTimeout(() => el.classList.remove("se-flash"), 1300); } }; fd() && blockEl(x.block) ? go() : frame.addEventListener("load", () => setTimeout(go, 50), { once: true }); } else switchTab("pages"); });
    li.append(b); ol.append(li); });
  renderStats();
}
function renderStats(){
  const s = site(), html = s.pages.map(p => p.blocks.map(b => b.html).join("")).join(""), doc = new DOMParser().parseFromString(html, "text/html");
  const words = (doc.body.textContent.match(/\S+/g) || []).length, size = new Blob([html]).size + 232360 + 80669 + 4000;
  $("#stats").innerHTML = ""; [[t("sPages"), s.pages.length], [t("sBlocks"), s.pages.reduce((n, p) => n + p.blocks.length, 0)], [t("sWords"), words], [t("sImgs"), doc.images.length], [t("sLinks"), doc.links.length], [t("sSize"), `${Math.round(size / 1024)} kB`]]
    .forEach(([k, v]) => { const d = document.createElement("div"); d.innerHTML = "<dt></dt><dd></dd>"; d.firstChild.textContent = k; d.lastChild.textContent = v; $("#stats").append(d); });
  $("#keys").innerHTML = ""; t("keyList").forEach(([k, v]) => { const d = document.createElement("div"); d.innerHTML = "<dt><kbd></kbd></dt><dd></dd>"; d.querySelector("kbd").textContent = k; d.lastChild.textContent = v; $("#keys").append(d); });
}
$("#runCheck").addEventListener("click", runCheck);

/* ================================================================== sites: switch, rename, duplicate, delete, backup, import */
function renderSites(){
  const ss = $("#siteSel"); ss.innerHTML = "";
  Object.values(store.sites).sort((a, b) => a.created - b.created).forEach(s => { const o = document.createElement("option"); o.value = s.id; o.textContent = s.name; ss.append(o); });
  ss.value = store.current; $("#del").disabled = Object.keys(store.sites).length < 2;
}
$("#siteSel").addEventListener("change", e => { store.current = e.target.value; resetHist(); sel = { block: null, el: null }; save(true); render(); });
function ask(text, value){ return new Promise(res => { const d = $("#dlg"); $("#dlgText").textContent = text; const inp = $("#dlgInput"); inp.hidden = value == null; inp.value = value || ""; d.returnValue = ""; d.showModal(); if (value != null) inp.select(); d.addEventListener("close", () => res(d.returnValue === "ok" ? (value == null ? true : inp.value.trim()) : null), { once: true }); }); }
const menu = $("#moreMenu"), closeMenu = () => { menu.hidden = true; $("#moreBtn").setAttribute("aria-expanded", false); };
$("#moreBtn").addEventListener("click", e => { e.stopPropagation(); menu.hidden = !menu.hidden; $("#moreBtn").setAttribute("aria-expanded", !menu.hidden); });
document.addEventListener("click", e => { if (!e.target.closest(".proj")) closeMenu(); });
$("#newSite").addEventListener("click", () => { closeMenu(); switchTab("templates"); });
$("#rename").addEventListener("click", async () => { closeMenu(); const n = await ask(t("renameTo"), site().name); if (n) { snapshot(); site().name = n; save(true); renderSites(); fillTheme(); } });
$("#dup").addEventListener("click", () => { closeMenu(); const s = JSON.parse(JSON.stringify(site())); s.id = uid(); s.name += " (2)"; s.created = Date.now(); store.sites[s.id] = s; store.current = s.id; store.pageOf[s.id] = s.pages[0].id; resetHist(); save(true); render(); });
$("#del").addEventListener("click", async () => { closeMenu(); if (Object.keys(store.sites).length < 2) return; if (!(await ask(t("confirmDel")(site().name)))) return; delete store.sites[store.current]; store.current = Object.keys(store.sites)[0]; resetHist(); save(true); render(); });
$("#backup").addEventListener("click", () => { closeMenu(); const s = site(); download(new Blob([JSON.stringify({ format: "site-editor", version: 2, site: s }, null, 1)], { type: "application/json" }), `${slugify(s.name) || "site"}.site.json`); });
$("#importBtn").addEventListener("click", () => { closeMenu(); $("#importFile").click(); });
$("#importFile").addEventListener("change", async e => {
  const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  try {
    const data = JSON.parse(await f.text()), s = data && data.format === "site-editor" && data.site;
    if (!s || !Array.isArray(s.pages) || !s.pages.length) throw 0;
    const str = (v, n) => String(v || "").slice(0, n);
    const clean = migrate({ id: uid(), name: str(s.name, 60) || t("untitled"), theme: s.theme || {}, fav: s.fav, created: Date.now(),
      url: /^https?:\/\//i.test(s.url || "") ? str(s.url, 200) : "", author: str(s.author, 80), lang: LANGS[s.lang] ? s.lang : lang, themeMeta: s.themeMeta !== false,
      pages: s.pages.slice(0, 50).map(p => ({ id: uid(), name: str(p.name, 40) || "Page", slug: String(p.slug || "page"), title: str(p.title, 120), desc: str(p.desc, 300),
        keywords: str(p.keywords, 200), robots: ["index,follow", "noindex,follow", "noindex,nofollow"].includes(p.robots) ? p.robots : "index,follow", og: /^https:\/\//i.test(p.og || "") ? str(p.og, 300) : "",
        blocks: (p.blocks || []).filter(b => b && BLOCKS[b.type]).map(b => ({ id: uid(), type: b.type, html: sanitize(String(b.html || "")), opts: typeof b.opts === "object" && b.opts ? b.opts : {} })) })) });
    if (clean.theme.css) clean.theme.css = String(clean.theme.css);
    fixSlugs(clean); store.sites[clean.id] = clean; store.current = clean.id; store.pageOf[clean.id] = clean.pages[0].id; resetHist(); save(true); render(); status(t("imported")(clean.name));
  } catch (err) { status(t("importBad")); }
});

/* ================================================================== keyboard, tabs, misc */
function shortcut(e){
  if (e.target.closest && e.target.closest("input, textarea, select, [contenteditable=true]")) return;
  const k = e.key.toLowerCase(), mod = e.ctrlKey || e.metaKey;
  if (mod && k === "z") { e.preventDefault(); e.shiftKey ? restore(hist.redo, hist.undo) : restore(hist.undo, hist.redo); }
  else if (mod && k === "y") { e.preventDefault(); restore(hist.redo, hist.undo); }
  else if (mod && k === "s") { e.preventDefault(); save(true); }
  else if (mod && k === "d" && sel.block) { e.preventDefault(); blockAction("dup", sel.block); }
  else if (e.altKey && (k === "arrowup" || k === "arrowdown") && sel.block) { e.preventDefault(); blockAction(k === "arrowup" ? "up" : "down", sel.block); }
  else if ((k === "delete" || k === "backspace") && sel.block && !sel.el) { e.preventDefault(); blockAction("del", sel.block); }
  else if (k === "escape") { sel = { block: null, el: null }; fd() && fd().querySelectorAll(".se-active,.se-sel").forEach(x => x.classList.remove("se-active", "se-sel")); renderOutline(); showEdit(); }
}
addEventListener("keydown", shortcut);
function switchTab(name){
  $$(".tabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.tab === name)); $$(".pane").forEach(p => p.hidden = p.dataset.pane !== name);
  if (name === "templates") renderTemplates(); if (name === "tools") renderStats(); if (name === "edit") showEdit();
}
$$(".tabs button").forEach(b => b.addEventListener("click", () => switchTab(b.dataset.tab)));
let stT; function status(msg){ $("#status").textContent = msg; clearTimeout(stT); stT = setTimeout(() => $("#status").textContent = "", 3500); }
function setUi(th){ document.documentElement.dataset.theme = th; localStorage.setItem("se:ui", th); $("#ui").textContent = th === "dark" ? "☀️" : "🌙"; }
$("#ui").addEventListener("click", () => setUi(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
function applyLang(){
  document.documentElement.lang = lang; document.title = lang === "sv" ? "Webbplatsredigerare" : "Site editor";
  $$("[data-i18n]").forEach(e => e.textContent = t(e.dataset.i18n));
  $$("[data-i18n-aria]").forEach(e => e.setAttribute("aria-label", t(e.dataset.i18nAria)));
  $$("[data-i18n-ph]").forEach(e => e.placeholder = t(e.dataset.i18nPh));
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $("#zoom option[value=fit]").textContent = t("fit");
  setUi(document.documentElement.dataset.theme);
  renderLib(); if (!$("[data-pane=templates]").hidden) renderTemplates(); renderStats(); render();
}
$$("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("se:lang", lang); localStorage.setItem("kit-lang", lang); applyLang(); }));

if (!store.current || !site()) { store.sites = {}; newSite("startup"); save(true); }
updateUndo(); applyLang();
window.__se = { store, site, page, exportZip, insertBlock, pageHtml, cleanHtml, sanitize, runCheck };

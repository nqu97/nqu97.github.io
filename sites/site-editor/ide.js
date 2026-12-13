"use strict";
/* Site editor – integrated development environment (Code mode).
   Files, HTML/CSS/JS editors with highlighting and completion, sandboxed live preview with a console,
   formatter, project-wide search & replace, dependencies, versions with diff, website import and
   controlled code injection. Loaded after script.js and pro.js.

   Safety: the visual editor frame is same-origin and never runs project JavaScript. Project JS,
   libraries and injected code only run in the live preview, an iframe sandboxed WITHOUT
   allow-same-origin, so it cannot read this site's storage. Imported HTML is sanitised before it
   reaches the visual editor; its scripts are moved into project .js files. */
(() => {
/* ================================================================ strings */
Object.assign(UI.en, {
  mode: "Mode", mVisual: "Visual", mCode: "Code",
  iFiles: "Files", iSearch: "Search", iDeps: "Libraries", iInject: "Inject", iDiff: "Versions", iImport: "Import",
  fNew: "＋ New file", fRename: "✏️ Rename", fDelete: "🗑 Delete", filesNote: "Page .html files are generated from the visual editor: edit them here and press Apply. assets/css/style.css comes from the Theme tab.",
  newFileQ: "File path (e.g. js/menu.js, css/extra.css):", renameQ: "New path:", delFileQ: n => `Delete ${n}?`, badPath: "Use letters, numbers, - _ . / and one of .js .css .html .txt .md .json .svg", exists: "That file already exists.", readonly: "Read-only (generated)",
  find: "Find", replaceWith: "Replace with", findAll: "Find all", replaceAll: "Replace all", hits: (n, f) => `${n} match(es) in ${f} file(s)`, replaced: n => `Replaced ${n} match(es)`, badRegex: "Invalid regular expression",
  depsNote: "Libraries load from a CDN, so the exported site needs internet for them. Versions are what you type; press Check to see that the file exists.", depsAdd: "Add a library", depName: "Name", depUrl: "File URL (https, .js or .css)", depAddBtn: "＋ Add", depCheck: "Check", depOk: "✓ found", depFail: "✗ not reachable", depVersion: "version",
  injNote: "Your own code for <head> and the end of <body>. It is used only in the exported site and the sandboxed live preview, never in the visual editor. Allowed: meta, link, style, script, noscript (+ simple elements in body). Event attributes and javascript: links are removed.",
  injEnable: "Use injected code", injBody: "End of <body>", injRemoved: (t, n) => `Removed <${t}> (${n}×): not allowed here`, injAttr: n => `Removed ${n} unsafe attribute(s)`, injOk: "✓ Allowed",
  diffNote: "Save versions of the whole project and compare any file with the current code.", vSave: "💾 Save version", vCompare: "Compare with version", vFile: "File", vRestore: "↺ Restore this file", vDel: "Delete version", vName: "Version name:", vNone: "No versions yet",
  diffStat: (a, r) => `+${a} −${r} lines`, closeDiff: "✕ Close diff", same: "No differences",
  impNote: "Import an existing site: .html, .css and .js files, images, a folder or a .zip. HTML pages become editable pages; scripts move to project files (they run only in the preview and export).", impFiles: "📄 Files or .zip", impFolder: "📁 Folder", impPaste: "…or paste HTML", impPasteBtn: "Import pasted HTML",
  impDone: (p, f) => `Imported ${p} page(s) and ${f} file(s)`, impScripts: n => `${n} script(s) moved to project files`, impOn: n => `${n} event attribute(s) removed`, impLibs: n => `${n} external library link(s) added to Libraries`, impImgs: n => `${n} image(s) embedded`, impFail: n => `Could not read ${n}`,
  format2: "⇥ Format", apply: "✓ Apply", applied: "Applied to the visual editor", saved2: "Saved", dirty: "● unapplied changes",
  codeArea: "Code editor", livePreview: "Live preview", auto: "Auto", run: "▶ Run", console: "Console", clear2: "Clear", consoleInput: "Run JavaScript in the preview",
  leaveApply: "Unapplied HTML was applied to the visual editor."
});
Object.assign(UI.sv, {
  mode: "Läge", mVisual: "Visuellt", mCode: "Kod",
  iFiles: "Filer", iSearch: "Sök", iDeps: "Bibliotek", iInject: "Injicera", iDiff: "Versioner", iImport: "Importera",
  fNew: "＋ Ny fil", fRename: "✏️ Byt namn", fDelete: "🗑 Ta bort", filesNote: "Sidornas .html-filer skapas från den visuella editorn: ändra dem här och tryck Verkställ. assets/css/style.css kommer från fliken Tema.",
  newFileQ: "Filens sökväg (t.ex. js/meny.js, css/extra.css):", renameQ: "Ny sökväg:", delFileQ: n => `Ta bort ${n}?`, badPath: "Använd bokstäver, siffror, - _ . / och någon av .js .css .html .txt .md .json .svg", exists: "Filen finns redan.", readonly: "Skrivskyddad (genererad)",
  find: "Sök", replaceWith: "Ersätt med", findAll: "Sök alla", replaceAll: "Ersätt alla", hits: (n, f) => `${n} träff(ar) i ${f} fil(er)`, replaced: n => `Ersatte ${n} träff(ar)`, badRegex: "Ogiltigt reguljärt uttryck",
  depsNote: "Bibliotek laddas från ett CDN, så den exporterade webbplatsen behöver internet för dem. Versionen är den du skriver; tryck Kontrollera för att se att filen finns.", depsAdd: "Lägg till bibliotek", depName: "Namn", depUrl: "Filens URL (https, .js eller .css)", depAddBtn: "＋ Lägg till", depCheck: "Kontrollera", depOk: "✓ hittad", depFail: "✗ gick inte att nå", depVersion: "version",
  injNote: "Din egen kod för <head> och slutet av <body>. Den används bara i den exporterade webbplatsen och i den sandlådade förhandsvisningen, aldrig i den visuella editorn. Tillåtet: meta, link, style, script, noscript (+ enkla element i body). Händelseattribut och javascript:-länkar tas bort.",
  injEnable: "Använd injicerad kod", injBody: "Slutet av <body>", injRemoved: (t, n) => `Tog bort <${t}> (${n}×): inte tillåtet här`, injAttr: n => `Tog bort ${n} osäkra attribut`, injOk: "✓ Tillåtet",
  diffNote: "Spara versioner av hela projektet och jämför valfri fil med nuvarande kod.", vSave: "💾 Spara version", vCompare: "Jämför med version", vFile: "Fil", vRestore: "↺ Återställ filen", vDel: "Ta bort version", vName: "Versionens namn:", vNone: "Inga versioner än",
  diffStat: (a, r) => `+${a} −${r} rader`, closeDiff: "✕ Stäng jämförelse", same: "Inga skillnader",
  impNote: "Importera en befintlig webbplats: .html-, .css- och .js-filer, bilder, en mapp eller en .zip. HTML-sidor blir redigerbara sidor; skript flyttas till projektfiler (de körs bara i förhandsvisning och export).", impFiles: "📄 Filer eller .zip", impFolder: "📁 Mapp", impPaste: "…eller klistra in HTML", impPasteBtn: "Importera inklistrad HTML",
  impDone: (p, f) => `Importerade ${p} sid(or) och ${f} fil(er)`, impScripts: n => `${n} skript flyttades till projektfiler`, impOn: n => `${n} händelseattribut togs bort`, impLibs: n => `${n} externa bibliotekslänkar lades i Bibliotek`, impImgs: n => `${n} bild(er) inbäddade`, impFail: n => `Kunde inte läsa ${n}`,
  format2: "⇥ Formatera", apply: "✓ Verkställ", applied: "Verkställt i den visuella editorn", saved2: "Sparat", dirty: "● ej verkställda ändringar",
  codeArea: "Kodredigerare", livePreview: "Live-förhandsvisning", auto: "Auto", run: "▶ Kör", console: "Konsol", clear2: "Rensa", consoleInput: "Kör JavaScript i förhandsvisningen",
  leaveApply: "Ej verkställd HTML verkställdes i den visuella editorn."
});
UI.en.keyList.push(["Ctrl+S (code)", "Apply / save file"], ["Ctrl+Space", "Code suggestions"], ["Ctrl+/", "Comment line"], ["Shift+Alt+F", "Format file"]);
UI.sv.keyList.push(["Ctrl+S (kod)", "Verkställ / spara fil"], ["Ctrl+Mellanslag", "Kodförslag"], ["Ctrl+/", "Kommentera rad"], ["Skift+Alt+F", "Formatera fil"]);

/* ================================================================ project model */
BLOCKS.raw = { ico: "📄", en: "HTML section", sv: "HTML-sektion", html: () => "" };
function proj(){
  const s = site();
  if (!s.files) s.files = { "css/custom.css": "/* Your own CSS. It is loaded after Bootstrap and the theme. */\n", "js/main.js": "// Your own JavaScript. It runs in the live preview and the exported site.\ndocument.addEventListener('DOMContentLoaded', () => {\n  console.log('Hello from js/main.js');\n});\n" };
  s.deps = s.deps || []; s.inject = s.inject || { on: false, head: "", body: "" }; s.versions = s.versions || [];
  return s;
}
const EXT = /\.(js|css|html|txt|md|json|svg)$/i;
const okPath = p => /^[a-z0-9_\-./]+$/i.test(p) && EXT.test(p) && !p.includes("..") && !p.startsWith("/") && !/^assets\/(css\/(bootstrap\.min|style)\.css|js\/bootstrap\.bundle\.min\.js)$/.test(p);
const kindOf = p => (p.match(EXT) || [, "txt"])[1].toLowerCase();
const bufs = {};   // unapplied page HTML, by page id
function files(){
  const s = proj(), list = [];
  s.pages.forEach(p => list.push({ path: `${p.slug}.html`, kind: "html", page: p }));
  list.push({ path: "assets/css/style.css", kind: "css", readonly: true });
  Object.keys(s.files).sort().forEach(path => list.push({ path, kind: kindOf(path) }));
  return list;
}
const fileByPath = path => files().find(f => f.path === path);
function readFile(f){
  const s = proj();
  if (f.page) return bufs[f.page.id] != null ? bufs[f.page.id] : pageBody(f.page);
  if (f.readonly) return themeCss(s.theme);
  return s.files[f.path] ?? "";
}
function pageBody(p){ return formatHtml(p.blocks.map(b => cleanHtml(b.html)).join("\n")); }

/* imported / edited HTML → blocks. Unchanged sections keep their block (and its editing marks). */
const TEXT_TAGS = "h1,h2,h3,h4,h5,h6,p,li,a,button,label,small,blockquote,figcaption,td,th,dt,dd,span,strong,em";
function prepare(html){
  const tpl = document.createElement("template"); tpl.innerHTML = sanitize(html);
  tpl.content.querySelectorAll(TEXT_TAGS).forEach(el => { if (!el.querySelector("div,section,ul,ol,table,img,form,h1,h2,h3,h4,h5,h6,p") && el.textContent.trim() && !el.closest("[data-edit]")) el.setAttribute("data-edit", ""); });
  tpl.content.querySelectorAll("img").forEach(el => el.setAttribute("data-img", ""));
  tpl.content.querySelectorAll("a").forEach(el => el.setAttribute("data-link", ""));
  return tpl.innerHTML;
}
const norm = h => h.replace(/\s+/g, " ").replace(/> </g, "><").trim();
function applyHtml(p, html){
  const tpl = document.createElement("template"); tpl.innerHTML = html;
  const old = p.blocks.map(b => ({ b, key: norm(cleanHtml(b.html)) })), used = new Set(), out = [];
  [...tpl.content.childNodes].forEach(n => {
    if (n.nodeType === 3 && !n.textContent.trim()) return;
    const src = n.nodeType === 1 ? n.outerHTML : `<p>${esc(n.textContent.trim())}</p>`;
    if (n.nodeType === 8) return;
    const key = norm(cleanHtml(sanitize(src))), hit = old.find(o => !used.has(o.b) && o.key === key);
    if (hit) { used.add(hit.b); out.push(hit.b); } else out.push({ id: uid(), type: "raw", html: prepare(src), opts: {} });
  });
  p.blocks = out;
}

/* ================================================================ formatters */
const VOID = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i;
const BLOCK = /^(html|head|body|header|footer|main|section|article|aside|nav|div|form|fieldset|ul|ol|li|dl|dt|dd|table|thead|tbody|tfoot|tr|td|th|figure|figcaption|blockquote|h[1-6]|p|pre|address|details|summary|select|option|picture|video|audio|iframe|canvas|svg|button|label|textarea|script|style|noscript|template)$/i;
function formatHtml(html){
  const tpl = document.createElement("template"); tpl.innerHTML = html; const out = [];
  const open = el => "<" + el.tagName.toLowerCase() + [...el.attributes].map(a => a.value === "" ? ` ${a.name}` : ` ${a.name}="${a.value.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"`).join("") + ">";
  const walk = (node, d) => {
    const pad = "  ".repeat(d);
    if (node.nodeType === 3) { const t = node.textContent.replace(/\s+/g, " ").trim(); if (t) out.push(pad + t.replace(/&/g, "&amp;").replace(/</g, "&lt;")); return; }
    if (node.nodeType === 8) { out.push(`${pad}<!--${node.textContent}-->`); return; }
    if (node.nodeType !== 1) return;
    const tag = node.tagName.toLowerCase();
    if (VOID.test(tag)) { out.push(pad + open(node)); return; }
    const hasBlockKid = [...node.children].some(c => BLOCK.test(c.tagName));
    if (/^(pre|textarea|script|style)$/.test(tag) || !hasBlockKid) { out.push(pad + node.outerHTML.replace(/\n\s*/g, " ")); return; }
    out.push(pad + open(node)); node.childNodes.forEach(c => walk(c, d + 1)); out.push(`${pad}</${tag}>`);
  };
  tpl.content.childNodes.forEach(n => walk(n, 0));
  return out.join("\n") + "\n";
}
// split CSS into one declaration per line (strings and comments respected)
function formatCss(css){
  let out = "", d = 0, i = 0, line = "";
  const flush = () => { const tl = line.trim(); if (tl) out += "  ".repeat(d) + tl + "\n"; line = ""; };
  while (i < css.length) {
    const c = css[i];
    if (c === "/" && css[i + 1] === "*") { const e = css.indexOf("*/", i + 2); const end = e < 0 ? css.length : e + 2; line += css.slice(i, end); i = end; continue; }
    if (c === '"' || c === "'") { let j = i + 1; while (j < css.length && css[j] !== c) j += css[j] === "\\" ? 2 : 1; line += css.slice(i, j + 1); i = j + 1; continue; }
    if (c === "{") { line = line.trim() + " {"; flush(); d++; }
    else if (c === "}") { flush(); d = Math.max(0, d - 1); line = "}"; flush(); if (!d) out += "\n"; }
    else if (c === ";") { line += ";"; flush(); }
    else if (c === "\n") { if (line.trim().startsWith("/*")) flush(); else line += " "; }
    else line += c;
    i++;
  }
  flush(); return out.replace(/\n{3,}/g, "\n\n").trim() + "\n";
}
// re-indent JavaScript by bracket depth (never moves code between lines, so it cannot change meaning)
function formatJs(js){
  let d = 0, inStr = null, inBlock = false; const out = [];
  js.split("\n").forEach(raw => {
    const ln = raw.trim(); let lead = 0, k = 0;
    while (k < ln.length && /[}\])]/.test(ln[k]) && !inStr && !inBlock) { lead++; k++; }
    const cur = Math.max(0, d - lead); out.push(ln ? "  ".repeat(cur) + ln : "");
    for (let i = 0; i < ln.length; i++) {
      const c = ln[i], n = ln[i + 1];
      if (inBlock) { if (c === "*" && n === "/") { inBlock = false; i++; } continue; }
      if (inStr) { if (c === "\\") i++; else if (c === inStr) inStr = null; continue; }
      if (c === "/" && n === "/") break; if (c === "/" && n === "*") { inBlock = true; i++; continue; }
      if (c === '"' || c === "'" || c === "`") inStr = c; else if ("{[(".includes(c)) d++; else if ("}])".includes(c)) d = Math.max(0, d - 1);
    }
    if (inStr && inStr !== "`") inStr = null;
  });
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
}
const FORMAT = { html: formatHtml, css: formatCss, js: formatJs, json: s => { try { return JSON.stringify(JSON.parse(s), null, 2) + "\n"; } catch (e) { return s; } } };

/* ================================================================ syntax highlighting */
const H = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const span = (c, s) => `<span class="t-${c}">${H(s)}</span>`;
function hlHtml(src){
  return src.replace(/(<!--[\s\S]*?-->)|(<\/?)([a-zA-Z][\w-]*)((?:\s+[^\s=>"'/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>"']+))?)*)\s*(\/?>)|([^<]+)|(<)/g, (m, com, lt, tag, attrs, gt, text, lone) => {
    if (com) return span("com", com); if (text) return H(text); if (lone) return H(lone);
    const a = (attrs || "").replace(/([^\s=>"'/]+)(\s*=\s*)?("[^"]*"|'[^']*'|[^\s>"']+)?/g, (x, n, eq, v) => span("attr", n) + (eq ? H(eq) : "") + (v ? span("str", v) : ""));
    return span("punc", lt) + span("tag", tag) + a + span("punc", gt);
  });
}
function hlCss(src){
  return src.replace(/(\/\*[\s\S]*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|([^{}\s;][^{};]*)(?=\{)|([\w-]+)(\s*:)|(#[0-9a-fA-F]{3,8}\b|-?\d*\.?\d+(?:px|rem|em|%|vh|vw|s|ms|deg|fr)?\b)|([\s\S])/g,
    (m, com, str, selr, prop, colon, num, other) => com ? span("com", com) : str ? span("str", str) : selr ? span("tag", selr) : prop ? span("attr", prop) + H(colon) : num ? span("num", num) : H(other));
}
const JS_KW = "break case catch class const continue debugger default delete do else export extends finally for function if import in instanceof let new of return super switch this throw try typeof var void while with yield async await true false null undefined";
const JS_RE = new RegExp(`(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)|("(?:[^"\\\\\\n]|\\\\.)*"|'(?:[^'\\\\\\n]|\\\\.)*'|\`(?:[^\`\\\\]|\\\\.)*\`)|\\b(${JS_KW.split(" ").join("|")})\\b|\\b(\\d+\\.?\\d*)\\b|([A-Za-z_$][\\w$]*)(?=\\s*\\()|([\\s\\S])`, "g");
function hlJs(src){ return src.replace(JS_RE, (m, com, str, kw, num, fn, other) => com ? span("com", com) : str ? span("str", str) : kw ? span("kw", kw) : num ? span("num", num) : fn ? span("fn", fn) : H(other)); }
const HL = { html: hlHtml, svg: hlHtml, css: hlCss, js: hlJs, json: hlJs };

/* ================================================================ completion words */
const C_TAGS = "a abbr article aside audio b blockquote br button canvas caption code details dialog div dl em figcaption figure footer form h1 h2 h3 h4 h5 h6 header hr i iframe img input label li main mark nav ol option p picture pre section select small source span strong sub summary sup table tbody td textarea tfoot th thead time tr u ul video".split(" ");
const C_BS = [...new Set(["container", "container-fluid", "row", "col", "col-6", "col-md-4", "col-md-6", "col-lg-3", "col-lg-4", "col-lg-6", "btn", "btn-primary", "btn-outline-primary", "btn-secondary", "btn-light", "btn-dark", "btn-lg", "btn-sm", "card", "card-body", "card-title", "card-text", "card-img-top", "navbar", "nav", "nav-link", "badge", "alert", "alert-primary", "rounded", "rounded-4", "rounded-circle", "shadow", "shadow-sm", "border", "img-fluid", "w-100", "h-100", "text-center", "text-muted", "text-body-secondary", "lead", "display-4", "fw-bold", "bg-primary", "bg-body-tertiary", "text-white", "py-5", "my-4", "mb-0", "list-unstyled", "ratio", "ratio-16x9", "visually-hidden", "form-control", "form-label", ...Object.values(GROUPS).flat().map(x => x[0]).filter(Boolean).flatMap(x => x.split(" "))])];
const C_CSS = "align-items animation aspect-ratio background background-color background-image border border-radius bottom box-shadow color column-gap cursor display filter flex flex-direction flex-wrap font-family font-size font-weight gap grid-template-columns grid-template-rows height inset justify-content left letter-spacing line-height margin margin-bottom margin-top max-width min-height object-fit opacity outline overflow padding padding-block padding-inline position right text-align text-decoration text-transform top transform transition width z-index".split(" ");
const C_JS = "addEventListener appendChild classList console.log const document.querySelector document.querySelectorAll dataset fetch forEach function innerHTML textContent let localStorage requestAnimationFrame return setTimeout setInterval toggle window".split(" ");

/* ================================================================ editor */
let mode = "visual", active = null, openTabs = [];
const ta = $("#src"), hl = $("#hl"), gutter = $("#gutter"), ac = $("#ac");
function setMode(m){
  if (m === mode) return;
  if (m === "visual") { applyAllBufs(); }
  mode = m; document.body.classList.toggle("code-mode", m === "code"); $(".app").hidden = m === "code"; $("#ide").hidden = m !== "code";
  $$("[data-mode]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === m));
  if (m === "code") { proj(); renderTree(); if (!active || !fileByPath(active)) openFile(`${page().slug}.html`); else showFile(); fillPreviewPages(); refreshPreview(true); renderDeps(); fillInject(); fillVersions(); }
  else { render(); }
}
$$("[data-mode]").forEach(b => b.addEventListener("click", () => setMode(b.dataset.mode)));
function applyAllBufs(){ let n = 0; proj().pages.forEach(p => { if (bufs[p.id] != null) { if (!n) snapshot(); applyHtml(p, bufs[p.id]); delete bufs[p.id]; n++; } }); if (n) { save(); status(t("leaveApply")); } }
function openFile(path){ if (!fileByPath(path)) return; if (!openTabs.includes(path)) openTabs.push(path); active = path; $("#diffView").hidden = true; $("#codeArea").hidden = false; showFile(); renderTabs(); renderTree(); }
function renderTabs(){
  const box = $("#etabs"); box.innerHTML = ""; openTabs = openTabs.filter(p => fileByPath(p));
  openTabs.forEach(p => { const f = fileByPath(p), b = document.createElement("div"); b.className = "etab" + (p === active ? " on" : ""); b.setAttribute("role", "tab"); b.setAttribute("aria-selected", p === active);
    b.innerHTML = `<button class="en"></button><button class="ex" aria-label="close">×</button>`; b.querySelector(".en").textContent = (f.page && bufs[f.page.id] != null ? "● " : "") + p.split("/").pop();
    b.querySelector(".en").title = p; b.querySelector(".en").addEventListener("click", () => openFile(p));
    b.querySelector(".ex").addEventListener("click", () => { openTabs = openTabs.filter(x => x !== p); if (active === p) active = openTabs[openTabs.length - 1] || null; active ? openFile(active) : (renderTabs(), showFile()); });
    box.append(b); });
}
function showFile(){
  const f = active && fileByPath(active);
  $("#eFile").textContent = f ? f.path + (f.readonly ? `  ·  ${t("readonly")}` : "") : "";
  ta.value = f ? readFile(f) : ""; ta.readOnly = !f || !!f.readonly; $("#eApply").hidden = !(f && f.page); $("#eFormat").disabled = !f || f.readonly || !FORMAT[f.kind];
  paint(); updateDirty();
}
function paint(){
  const f = active && fileByPath(active), fn = f && HL[f.kind];
  hl.innerHTML = (fn ? fn(ta.value) : H(ta.value)) + "\n";
  const n = ta.value.split("\n").length; let g = ""; for (let i = 1; i <= n; i++) g += i + "\n"; gutter.textContent = g; syncScroll();
}
function syncScroll(){ hl.parentElement.scrollTop = ta.scrollTop; hl.parentElement.scrollLeft = ta.scrollLeft; gutter.scrollTop = ta.scrollTop; }
ta.addEventListener("scroll", syncScroll);
function updateDirty(){ const f = active && fileByPath(active); $("#eStatus").textContent = f && f.page && bufs[f.page.id] != null ? t("dirty") : ""; }
let fileT;
ta.addEventListener("input", () => {
  paint(); const f = fileByPath(active); if (!f || f.readonly) return;
  if (f.page) { bufs[f.page.id] = ta.value; updateDirty(); renderTabs(); }
  else { clearTimeout(fileT); fileT = setTimeout(() => { proj().files[f.path] = ta.value; save(); }, 250); }
  schedulePreview(); suggest();
});
function applyActive(){
  const f = fileByPath(active); if (!f) return;
  if (f.page) { if (bufs[f.page.id] == null) return; snapshot(); applyHtml(f.page, bufs[f.page.id]); delete bufs[f.page.id]; save(); status(t("applied")); showFile(); renderTabs(); }
  else if (!f.readonly) { proj().files[f.path] = ta.value; save(true); status(t("saved2")); }
}
$("#eApply").addEventListener("click", applyActive);
function formatActive(){ const f = fileByPath(active); if (!f || f.readonly || !FORMAT[f.kind]) return; const pos = ta.selectionStart; ta.value = FORMAT[f.kind](ta.value); ta.selectionStart = ta.selectionEnd = Math.min(pos, ta.value.length); ta.dispatchEvent(new Event("input")); }
$("#eFormat").addEventListener("click", formatActive);
// keys: indentation, comments, completion, save
ta.addEventListener("keydown", e => {
  if (!ac.hidden && ["ArrowDown", "ArrowUp", "Enter", "Tab", "Escape"].includes(e.key)) { e.preventDefault(); acKey(e.key); return; }
  const v = ta.value, s = ta.selectionStart, en = ta.selectionEnd, mod = e.ctrlKey || e.metaKey;
  if (mod && e.key.toLowerCase() === "s") { e.preventDefault(); e.stopPropagation(); applyActive(); return; }
  if (mod && e.key === " ") { e.preventDefault(); suggest(true); return; }
  if (e.shiftKey && e.altKey && e.key.toLowerCase() === "f") { e.preventDefault(); formatActive(); return; }
  if (ta.readOnly) return;
  if (e.key === "Tab") { e.preventDefault(); const ls = v.lastIndexOf("\n", s - 1) + 1;
    if (e.shiftKey) { const rm = v.slice(ls, ls + 2) === "  " ? 2 : v[ls] === " " ? 1 : 0; ta.setRangeText("", ls, ls + rm, "preserve"); }
    else if (s === en) ta.setRangeText("  ", s, en, "end");
    else { const block = v.slice(ls, en).replace(/^/gm, "  "); ta.setRangeText(block, ls, en, "select"); }
    ta.dispatchEvent(new Event("input")); }
  else if (e.key === "Enter") { e.preventDefault(); const ls = v.lastIndexOf("\n", s - 1) + 1, ind = v.slice(ls).match(/^\s*/)[0].replace(/\n.*/s, ""), extra = /[{[(>]\s*$/.test(v.slice(ls, s)) && !/<\/[^>]*>\s*$/.test(v.slice(ls, s)) ? "  " : ""; ta.setRangeText("\n" + ind + extra, s, en, "end"); ta.dispatchEvent(new Event("input")); }
  else if (mod && e.key === "/") { e.preventDefault(); const f = fileByPath(active), ls = v.lastIndexOf("\n", s - 1) + 1, le = v.indexOf("\n", s), end = le < 0 ? v.length : le, line = v.slice(ls, end);
    const [o, c] = f.kind === "js" ? ["// ", ""] : f.kind === "css" ? ["/* ", " */"] : ["<!-- ", " -->"];
    const un = line.trim().startsWith(o.trim()); ta.setRangeText(un ? line.replace(o.trim() + " ", "").replace(o.trim(), "").replace(c.trim() ? " " + c.trim() : "§§", "").replace(c.trim() || "§§", "") : line.replace(/^(\s*)/, `$1${o}`) + c, ls, end, "end"); ta.dispatchEvent(new Event("input")); }
  else if ("([{\"'`".includes(e.key) && s === en) { const pair = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'", "`": "`" }[e.key]; e.preventDefault(); ta.setRangeText(e.key + pair, s, en, "start"); ta.selectionStart = ta.selectionEnd = s + 1; ta.dispatchEvent(new Event("input")); }
  else if (")]}\"'`".includes(e.key) && v[s] === e.key && s === en) { e.preventDefault(); ta.selectionStart = ta.selectionEnd = s + 1; }
});
// suggestions popup positioned at the caret
let acItems = [], acI = 0;
function caretXY(){
  const m = document.createElement("div"), cs = getComputedStyle(ta);
  ["fontFamily", "fontSize", "lineHeight", "paddingTop", "paddingLeft", "tabSize", "letterSpacing"].forEach(k => m.style[k] = cs[k]);
  Object.assign(m.style, { position: "absolute", visibility: "hidden", whiteSpace: "pre", top: 0, left: 0 });
  m.textContent = ta.value.slice(0, ta.selectionStart); const mk = document.createElement("span"); mk.textContent = "."; m.append(mk); ta.parentElement.append(m);
  const r = { x: mk.offsetLeft - ta.scrollLeft, y: mk.offsetTop - ta.scrollTop + parseFloat(cs.lineHeight) }; m.remove(); return r;
}
function suggest(force){
  const f = fileByPath(active); if (!f || ta.readOnly) return hideAc();
  const before = ta.value.slice(0, ta.selectionStart), word = (before.match(/[\w.-]+$/) || [""])[0];
  if (!force && word.length < 2) return hideAc();
  let pool = [];
  if (f.kind === "html") { const inClass = /class="[^"]*$/.test(before.slice(before.lastIndexOf("<"))); const inTag = /<\/?[\w-]*$/.test(before); pool = inClass ? C_BS : inTag ? C_TAGS : []; }
  else if (f.kind === "css") pool = /[{;]\s*[\w-]*$/.test(before) || /^\s*[\w-]*$/.test(before.split("\n").pop()) ? C_CSS : [];
  else if (f.kind === "js") pool = [...C_JS, ...new Set((ta.value.match(/\b[A-Za-z_$][\w$]{3,}\b/g) || []))];
  const w = word.toLowerCase(); acItems = [...new Set(pool)].filter(x => x.toLowerCase().startsWith(w) && x !== word).slice(0, 8);
  if (!acItems.length) return hideAc();
  acI = 0; ac.innerHTML = ""; acItems.forEach((x, i) => { const li = document.createElement("li"); li.setAttribute("role", "option"); li.textContent = x; li.addEventListener("mousedown", e => { e.preventDefault(); acI = i; acKey("Enter"); }); ac.append(li); });
  const p = caretXY(); ac.style.left = Math.min(p.x + 44, ta.clientWidth - 120) + "px"; ac.style.top = p.y + 4 + "px"; ac.hidden = false; acMark();
}
function acMark(){ [...ac.children].forEach((li, i) => li.setAttribute("aria-selected", i === acI)); }
function hideAc(){ ac.hidden = true; acItems = []; }
function acKey(k){
  if (k === "Escape") return hideAc();
  if (k === "ArrowDown") { acI = (acI + 1) % acItems.length; return acMark(); } if (k === "ArrowUp") { acI = (acI - 1 + acItems.length) % acItems.length; return acMark(); }
  const word = (ta.value.slice(0, ta.selectionStart).match(/[\w.-]+$/) || [""])[0], pick = acItems[acI]; hideAc();
  ta.setRangeText(pick, ta.selectionStart - word.length, ta.selectionStart, "end"); ta.dispatchEvent(new Event("input")); hideAc();
}
ta.addEventListener("blur", () => setTimeout(hideAc, 150));
ta.addEventListener("click", hideAc);

/* ================================================================ file explorer */
function renderTree(){
  const box = $("#ftree"); if (!box) return; box.innerHTML = "";
  const tree = {}; files().forEach(f => { const parts = f.path.split("/"); let node = tree; parts.slice(0, -1).forEach(d => node = node[d + "/"] = node[d + "/"] || {}); node[parts.at(-1)] = f; });
  const ico = k => ({ html: "🌐", css: "🎨", js: "⚡", json: "🧾", md: "📝", svg: "🖼", txt: "📄" }[k] || "📄");
  const walk = (node, d, ul) => Object.keys(node).sort((a, b) => (b.endsWith("/") - a.endsWith("/")) || a.localeCompare(b)).forEach(k => {
    const li = document.createElement("li"), row = document.createElement("button"); row.className = "frow"; row.style.paddingLeft = 8 + d * 14 + "px";
    if (k.endsWith("/")) { row.textContent = `📂 ${k}`; row.classList.add("dir"); const sub = document.createElement("ul"); li.append(row, sub); walk(node[k], d + 1, sub); row.addEventListener("click", () => { sub.hidden = !sub.hidden; row.textContent = `${sub.hidden ? "📁" : "📂"} ${k}`; }); }
    else { const f = node[k]; row.textContent = `${ico(f.kind)} ${k}${f.readonly ? " 🔒" : ""}${f.page && bufs[f.page.id] != null ? " ●" : ""}`; row.classList.toggle("on", f.path === active); row.addEventListener("click", () => openFile(f.path)); li.append(row); }
    ul.append(li);
  });
  const ul = document.createElement("ul"); box.append(ul); walk(tree, 0, ul);
}
$("#fNew").addEventListener("click", async () => { const p = await ask(t("newFileQ"), "js/new.js"); if (!p) return; const path = p.replace(/^\/+/, ""); if (!okPath(path)) return status(t("badPath")); if (fileByPath(path)) return status(t("exists")); snapshot(); proj().files[path] = ""; save(); renderTree(); openFile(path); });
$("#fRename").addEventListener("click", async () => {
  const f = fileByPath(active); if (!f || f.readonly) return;
  if (f.page) { const n = await ask(t("renameQ"), f.page.slug); if (!n) return; snapshot(); f.page.slug = slugify(n.replace(/\.html$/, "")) || "page"; fixSlugs(proj()); save(); active = `${f.page.slug}.html`; openTabs = [active]; renderTree(); renderTabs(); showFile(); return; }
  const n = await ask(t("renameQ"), f.path); if (!n || n === f.path) return; if (!okPath(n)) return status(t("badPath")); if (fileByPath(n)) return status(t("exists"));
  snapshot(); const s = proj(); s.files[n] = s.files[f.path]; delete s.files[f.path]; openTabs = openTabs.map(x => x === f.path ? n : x); active = n; save(); renderTree(); renderTabs(); showFile();
});
$("#fDelete").addEventListener("click", async () => {
  const f = fileByPath(active); if (!f || f.readonly) return;
  if (f.page) { if (proj().pages.length < 2 || !(await ask(t("delFileQ")(f.path)))) return; snapshot(); proj().pages = proj().pages.filter(p => p !== f.page); fixSlugs(proj()); }
  else { if (!(await ask(t("delFileQ")(f.path)))) return; snapshot(); delete proj().files[f.path]; }
  save(); openTabs = openTabs.filter(x => x !== active); active = openTabs[0] || null; active ? openFile(active) : (renderTabs(), showFile()); renderTree(); schedulePreview();
});

/* ================================================================ live preview + console (sandboxed: no allow-same-origin) */
const pframe = $("#pframe");
const SHIM = `<script>(function(){var P=function(type,args){try{parent.postMessage({__se:1,type:type,args:[].map.call(args,function(a){try{return typeof a==="string"?a:(a instanceof Error?a.name+": "+a.message:JSON.stringify(a,null,1))}catch(e){return String(a)}})},"*")}catch(e){}};
["log","info","warn","error","debug"].forEach(function(k){var o=console[k];console[k]=function(){P(k==="debug"?"log":k,arguments);o.apply(console,arguments)}});
addEventListener("error",function(e){P("error",[e.message+(e.lineno?" (line "+e.lineno+")":"")])});addEventListener("unhandledrejection",function(e){P("error",["Unhandled promise rejection: "+(e.reason&&e.reason.message||e.reason)])});
addEventListener("message",function(e){if(e.source!==parent||!e.data||!e.data.__seEval)return;try{var r=(0,eval)(e.data.__seEval);P("result",[r===undefined?"undefined":r])}catch(err){P("error",[String(err)])}});
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(a&&!/^#/.test(a.getAttribute("href")))e.preventDefault()},true);})();<\/script>`;
function previewDoc(p){
  const s = proj(), body = bufs[p.id] != null ? bufs[p.id] : null;
  const pv = body != null ? { ...p, blocks: [{ id: "buf", type: "raw", html: body, opts: {} }] } : p;   // unapplied HTML is previewed as typed
  let h = pageHtml(s, pv, { base: "§", inline: true });
  const v = new URL("vendor/", location.href).href;
  return h.replace('href="§css/bootstrap.min.css"', `href="${v}bootstrap.min.css"`).replace(/src="§js\/bootstrap\.bundle\.min\.js"/g, `src="${v}bootstrap.bundle.min.js"`)
    .replace('<link rel="stylesheet" href="§css/style.css">', `<style>${themeCss(s.theme)}</style>`).replace("<head>", "<head>\n" + SHIM);
}
function fillPreviewPages(){ const ps = $("#pPage"), cur = ps.value; ps.innerHTML = ""; proj().pages.forEach(p => { const o = document.createElement("option"); o.value = p.id; o.textContent = `${p.slug}.html`; ps.append(o); }); ps.value = proj().pages.some(p => p.id === cur) ? cur : page().id; }
let prevT;
function schedulePreview(){ if (!$("#pAuto").checked) return; clearTimeout(prevT); prevT = setTimeout(() => refreshPreview(), 450); }
function refreshPreview(clear){ if (mode !== "code") return; const f = fileByPath(active); let p = proj().pages.find(x => x.id === $("#pPage").value) || page(); if (f && f.page) { p = f.page; $("#pPage").value = p.id; } if (clear) clog.innerHTML = ""; pframe.srcdoc = previewDoc(p); }
$("#pRun").addEventListener("click", () => refreshPreview(true)); $("#pPage").addEventListener("change", () => refreshPreview(true));
const clog = $("#clog");
addEventListener("message", e => {
  if (e.source !== pframe.contentWindow || !e.data || e.data.__se !== 1) return;
  const li = document.createElement("li"); li.className = "c-" + e.data.type; li.dataset.level = e.data.type === "result" || e.data.type === "info" ? "log" : e.data.type;
  li.textContent = (e.data.args || []).join(" ").slice(0, 4000); clog.append(li); while (clog.children.length > 300) clog.firstChild.remove(); clog.scrollTop = clog.scrollHeight; filterLog();
});
function filterLog(){ const lv = $("#cLevel").value; [...clog.children].forEach(li => li.hidden = lv !== "all" && li.dataset.level !== lv && !(lv === "log" && li.classList.contains("c-cmd"))); }
$("#cLevel").addEventListener("change", filterLog); $("#cClear").addEventListener("click", () => clog.innerHTML = "");
$("#cForm").addEventListener("submit", e => { e.preventDefault(); const code = $("#cInput").value.trim(); if (!code) return; const li = document.createElement("li"); li.className = "c-cmd"; li.dataset.level = "log"; li.textContent = "› " + code; clog.append(li); pframe.contentWindow.postMessage({ __seEval: code }, "*"); $("#cInput").value = ""; });

/* ================================================================ export: files, libraries, injection */
function depTags(s){ return s.deps.filter(d => d.on !== false && /^https:\/\//i.test(d.url)).map(d => d.type === "css" ? `<link rel="stylesheet" href="${esc(d.url)}">` : `<script src="${esc(d.url)}"${d.defer ? " defer" : ""}><\/script>`); }
const INJ_HEAD = /^(meta|link|style|script|noscript|title)$/i, INJ_BODY = /^(script|noscript|div|span|a|img|iframe|style|p|section|template)$/i;
function cleanInject(code, where){
  const doc = new DOMParser().parseFromString(`<!doctype html><html><head></head><body><template>${code}</template></body></html>`, "text/html"), root = doc.querySelector("template").content, warn = {}; let attrs = 0;
  root.querySelectorAll("*").forEach(el => {
    const tag = el.tagName.toLowerCase(), okTag = where === "head" ? INJ_HEAD.test(tag) : INJ_BODY.test(tag) || el.closest("noscript,template,div,section,p,span");
    if (!okTag && !el.closest(where === "head" ? "noscript" : "noscript")) { warn[tag] = (warn[tag] || 0) + 1; el.remove(); return; }
    [...el.attributes].forEach(a => { if (/^on/i.test(a.name) || (/^(href|src|action|srcdoc)$/i.test(a.name) && /^\s*(javascript|vbscript|data:text)/i.test(a.value)) || a.name === "srcdoc") { el.removeAttribute(a.name); attrs++; } });
    if ((tag === "script" || tag === "iframe") && el.hasAttribute("src") && !/^https:\/\//i.test(el.getAttribute("src"))) { el.removeAttribute("src"); attrs++; }
  });
  return { html: [...root.childNodes].map(n => n.nodeType === 1 ? n.outerHTML : n.textContent).join(""), warn, attrs };
}
const _pageHtml = pageHtml;
pageHtml = function(s, p, o = {}){
  let h = _pageHtml(s, p, o); if (o.forEditor || !s.files) return h;
  const base = o.base === "§" ? "" : "", custom = (s.files["css/custom.css"] || "").replace(/\/\*[\s\S]*?\*\//g, "").trim(), main = (s.files["js/main.js"] || "").replace(/^\s*\/\/.*$/gm, "").trim();
  const head = [...depTags(s)], tail = [];
  if (custom) head.push(o.inline ? `<style>${s.files["css/custom.css"].replace(/<\/style/gi, "<\\/style")}</style>` : `<link rel="stylesheet" href="${base}css/custom.css">`);
  if (s.inject && s.inject.on) { const hi = cleanInject(s.inject.head || "", "head").html, bi = cleanInject(s.inject.body || "", "body").html; if (hi) head.push(hi); if (bi) tail.push(bi); }
  if (main) tail.push(o.inline ? `<script>${s.files["js/main.js"].replace(/<\/script/gi, "<\\/script")}<\/script>` : `<script src="${base}js/main.js"><\/script>`);
  if (head.length) h = h.replace("</head>", head.join("\n") + "\n</head>");
  if (tail.length) h = h.replace(/<\/body>\s*<\/html>\s*$/, tail.join("\n") + "\n</body>\n</html>\n");
  return h;
};
// replace the ZIP export so project files are included
$("#export").addEventListener("click", async e => {
  e.stopImmediatePropagation(); e.preventDefault(); applyAllBufs();
  const s = proj(), name = slugify(s.name) || "site";
  if (!vendorCache) vendorCache = await Promise.all(["bootstrap.min.css", "bootstrap.bundle.min.js", "bootstrap-LICENSE.txt"].map(f => fetch("vendor/" + f).then(r => r.arrayBuffer()).then(b => new Uint8Array(b))));
  const list = [
    ...s.pages.map(p => ({ name: `${name}/${p.slug}.html`, data: pageHtml(s, p) })),
    { name: `${name}/assets/css/style.css`, data: themeCss(s.theme) },
    { name: `${name}/assets/css/bootstrap.min.css`, data: vendorCache[0] },
    { name: `${name}/assets/js/bootstrap.bundle.min.js`, data: vendorCache[1] },
    { name: `${name}/assets/BOOTSTRAP-LICENSE.txt`, data: vendorCache[2] },
    ...Object.entries(s.files).filter(([p]) => !s.pages.some(pg => `${pg.slug}.html` === p)).map(([p, d]) => ({ name: `${name}/${p}`, data: d })),
    { name: `${name}/README.txt`, data: t("readme")(s.name) + (s.deps.length ? `\nLibraries (from CDN):\n${s.deps.map(d => `  ${d.name} ${d.version || ""}  ${d.url}`).join("\n")}\n` : "") }
  ];
  const blob = makeZip(list); download(blob, `${name}.zip`); status(t("zipped")(`${name}.zip`)); window.__se.lastZip = blob;
}, true);

/* ================================================================ libraries */
const PRESETS = [
  { name: "Bootstrap Icons", pkg: "bootstrap-icons", version: "1.11.3", files: [["css", "font/bootstrap-icons.min.css"]] },
  { name: "Alpine.js", pkg: "alpinejs", version: "3.14.1", files: [["js", "dist/cdn.min.js", true]] },
  { name: "GSAP", pkg: "gsap", version: "3.12.5", files: [["js", "dist/gsap.min.js"]] },
  { name: "AOS", pkg: "aos", version: "2.3.4", files: [["css", "dist/aos.css"], ["js", "dist/aos.js"]] },
  { name: "Animate.css", pkg: "animate.css", version: "4.1.1", files: [["css", "animate.min.css"]] },
  { name: "Swiper", pkg: "swiper", version: "11.1.4", files: [["css", "swiper-bundle.min.css"], ["js", "swiper-bundle.min.js"]] },
  { name: "Chart.js", pkg: "chart.js", version: "4.4.3", files: [["js", "dist/chart.umd.js"]] },
  { name: "Day.js", pkg: "dayjs", version: "1.11.11", files: [["js", "dayjs.min.js"]] }
];
const cdn = (pkg, v, path) => `https://cdn.jsdelivr.net/npm/${pkg}@${v}/${path}`;
function renderDeps(){
  const s = proj(), box = $("#depList"); box.innerHTML = "";
  s.deps.forEach((d, i) => { const row = document.createElement("div"); row.className = "dep";
    row.innerHTML = `<label class="check"><input type="checkbox"> <b></b></label><span class="ty"></span><input class="ver" spellcheck="false"><button class="chk"></button><button class="rm" aria-label="remove">✕</button><code></code><span class="res"></span>`;
    const [on] = row.querySelectorAll("input"); on.checked = d.on !== false; row.querySelector("b").textContent = d.name; row.querySelector(".ty").textContent = d.type;
    const ver = row.querySelector(".ver"); ver.value = d.version || ""; ver.placeholder = t("depVersion"); ver.disabled = !d.pkg; ver.setAttribute("aria-label", t("depVersion"));
    row.querySelector("code").textContent = d.url; row.querySelector(".chk").textContent = t("depCheck");
    on.addEventListener("change", () => { snapshot(); d.on = on.checked; save(); schedulePreview(); });
    ver.addEventListener("change", () => { snapshot(); d.version = ver.value.trim().replace(/[^\w.\-^~]/g, ""); d.url = cdn(d.pkg, d.version, d.path); save(); renderDeps(); schedulePreview(); });
    row.querySelector(".chk").addEventListener("click", async () => { const r = row.querySelector(".res"); r.textContent = "…"; try { const res = await fetch(d.url, { method: "HEAD" }); r.textContent = res.ok ? t("depOk") : `${t("depFail")} (${res.status})`; } catch (err) { r.textContent = t("depFail"); } });
    row.querySelector(".rm").addEventListener("click", () => { snapshot(); s.deps.splice(i, 1); save(); renderDeps(); schedulePreview(); });
    box.append(row); });
  const pr = $("#depPresets"); pr.innerHTML = "";
  PRESETS.forEach(p => { const b = document.createElement("button"); b.textContent = `＋ ${p.name} ${p.version}`; b.disabled = s.deps.some(d => d.pkg === p.pkg);
    b.addEventListener("click", () => { snapshot(); p.files.forEach(([type, path, defer]) => s.deps.push({ name: p.name, pkg: p.pkg, version: p.version, path, type, defer: !!defer, url: cdn(p.pkg, p.version, path), on: true })); save(); renderDeps(); schedulePreview(); }); pr.append(b); });
}
$("#dAdd").addEventListener("click", () => { const url = $("#dUrl").value.trim(), name = $("#dName").value.trim() || url.split("/").pop(); if (!/^https:\/\/[^\s"'<>]+\.(js|css)(\?[^\s"'<>]*)?$/i.test(url)) return status(t("depUrl")); snapshot(); proj().deps.push({ name, url, type: /\.css(\?|$)/i.test(url) ? "css" : "js", on: true }); save(); $("#dUrl").value = $("#dName").value = ""; renderDeps(); schedulePreview(); });

/* ================================================================ code injection */
function fillInject(){ const j = proj().inject; $("#injOn").checked = !!j.on; $("#injHead").value = j.head || ""; $("#injBody").value = j.body || ""; injWarnings(); }
function injWarnings(){
  const j = proj().inject, ul = $("#injWarn"); ul.innerHTML = "";
  [["head", j.head], ["body", j.body]].forEach(([w, code]) => { if (!code) return; const r = cleanInject(code, w);
    Object.entries(r.warn).forEach(([tag, n]) => { const li = document.createElement("li"); li.className = "bad"; li.textContent = `${w}: ${t("injRemoved")(tag, n)}`; ul.append(li); });
    if (r.attrs) { const li = document.createElement("li"); li.className = "bad"; li.textContent = `${w}: ${t("injAttr")(r.attrs)}`; ul.append(li); }
    if (!Object.keys(r.warn).length && !r.attrs) { const li = document.createElement("li"); li.className = "ok"; li.textContent = `${w}: ${t("injOk")}`; ul.append(li); } });
}
$("#injOn").addEventListener("change", e => { snapshot(); proj().inject.on = e.target.checked; save(); schedulePreview(); });
let injT; ["injHead", "injBody"].forEach(id => $("#" + id).addEventListener("input", e => { clearTimeout(injT); injT = setTimeout(() => { proj().inject[id === "injHead" ? "head" : "body"] = e.target.value.slice(0, 20000); save(); injWarnings(); schedulePreview(); }, 350); }));

/* ================================================================ search & replace */
function makeRe(){ const q = $("#sFind").value; if (!q) return null; let src = $("#sRegex").checked ? q : q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); if ($("#sWord").checked) src = `\\b${src}\\b`; try { return new RegExp(src, $("#sCase").checked ? "g" : "gi"); } catch (e) { status(t("badRegex")); return null; } }
function runSearch(){
  const re = makeRe(), ol = $("#sResults"); ol.innerHTML = ""; if (!re) return { n: 0 };
  let n = 0, fset = new Set();
  files().filter(f => !f.readonly).forEach(f => { readFile(f).split("\n").forEach((line, i) => { re.lastIndex = 0; const m = line.match(re); if (!m) return; n += m.length; fset.add(f.path);
    if (ol.children.length > 300) return; const li = document.createElement("li"), b = document.createElement("button");
    b.innerHTML = `<small></small><code></code>`; b.querySelector("small").textContent = `${f.path}:${i + 1}`;
    const code = b.querySelector("code"), tl = line.trim().slice(0, 140); re.lastIndex = 0; code.innerHTML = H(tl).replace(new RegExp(re.source.replace(/&/g, "&amp;").replace(/</g, "&lt;"), re.flags), x => `<mark>${x}</mark>`);
    b.addEventListener("click", () => { openFile(f.path); const lines = ta.value.split("\n"), start = lines.slice(0, i).join("\n").length + (i ? 1 : 0); ta.focus(); ta.setSelectionRange(start, start + lines[i].length); ta.scrollTop = Math.max(0, i * parseFloat(getComputedStyle(ta).lineHeight) - 80); syncScroll(); });
    li.append(b); ol.append(li); }); });
  $("#sCount").textContent = t("hits")(n, fset.size); return { n };
}
$("#sRun").addEventListener("click", runSearch); $("#sFind").addEventListener("keydown", e => { if (e.key === "Enter") runSearch(); });
$("#sReplAll").addEventListener("click", () => {
  const re = makeRe(); if (!re) return; const rep = $("#sRepl").value; let n = 0; snapshot();
  files().filter(f => !f.readonly).forEach(f => { const src = readFile(f); const m = src.match(re); if (!m) return; n += m.length; const out = src.replace(re, rep);
    if (f.page) { applyHtml(f.page, out); delete bufs[f.page.id]; } else proj().files[f.path] = out; });
  save(); showFile(); runSearch(); renderTree(); schedulePreview(); status(t("replaced")(n));
});

/* ================================================================ versions & diff */
function snapshotFiles(){ const o = {}; files().filter(f => !f.readonly).forEach(f => o[f.path] = readFile(f)); return o; }
async function saveVersion(label){ const s = proj(); s.versions.unshift({ id: uid(), label: label || new Date().toLocaleString(), time: Date.now(), files: snapshotFiles() }); s.versions = s.versions.slice(0, 20); save(); fillVersions(); }
$("#vSave").addEventListener("click", async () => { const n = await ask(t("vName"), new Date().toLocaleString()); if (n) saveVersion(n); });
function fillVersions(){
  const s = proj(), vs = $("#vSel"), cur = vs.value; vs.innerHTML = "";
  if (!s.versions.length) { const o = document.createElement("option"); o.textContent = t("vNone"); o.value = ""; vs.append(o); }
  s.versions.forEach(v => { const o = document.createElement("option"); o.value = v.id; o.textContent = v.label; vs.append(o); }); if (s.versions.some(v => v.id === cur)) vs.value = cur;
  const vf = $("#vFile"), curF = vf.value; vf.innerHTML = ""; const v = s.versions.find(x => x.id === vs.value);
  const paths = [...new Set([...Object.keys(v ? v.files : {}), ...files().filter(f => !f.readonly).map(f => f.path)])].sort();
  paths.forEach(p => { const o = document.createElement("option"); o.value = p; o.textContent = p; vf.append(o); }); if (paths.includes(curF)) vf.value = curF; else if (paths.includes(active)) vf.value = active;
  showDiff();
}
function diffLines(a, b){
  const A = a.split("\n"), B = b.split("\n"), n = A.length, m = B.length;
  if (n * m > 4e6) return [...A.map(x => ["-", x]), ...B.map(x => ["+", x])];
  const L = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = []; let i = 0, j = 0;
  while (i < n && j < m) { if (A[i] === B[j]) { out.push([" ", A[i], i + 1, j + 1]); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) { out.push(["-", A[i], i + 1, ""]); i++; } else { out.push(["+", B[j], "", j + 1]); j++; } }
  while (i < n) { out.push(["-", A[i], i + 1, ""]); i++; } while (j < m) { out.push(["+", B[j], "", j + 1]); j++; }
  return out;
}
function showDiff(){
  const s = proj(), v = s.versions.find(x => x.id === $("#vSel").value), path = $("#vFile").value, dv = $("#diffView");
  if (!v || !path) { $("#vStat").textContent = ""; return; }
  const f = fileByPath(path), before = v.files[path] ?? "", now = f ? readFile(f) : "";
  const d = diffLines(before, now), add = d.filter(x => x[0] === "+").length, rem = d.filter(x => x[0] === "-").length;
  $("#vStat").textContent = add || rem ? t("diffStat")(add, rem) : t("same");
  let html = `<div class="dhead"><b></b><button id="dClose">${t("closeDiff")}</button></div><table class="dtable"><tbody>`;
  let ctxRun = 0; d.forEach((x, i) => { const near = d.slice(Math.max(0, i - 3), i + 4).some(y => y[0] !== " ");
    if (x[0] === " " && !near) { if (!ctxRun++) html += `<tr class="skip"><td colspan="3">⋯</td></tr>`; return; } ctxRun = 0;
    html += `<tr class="d${x[0] === "+" ? "add" : x[0] === "-" ? "rem" : "ctx"}"><td class="ln">${x[2] || ""}</td><td class="ln">${x[3] || ""}</td><td><code>${x[0]} ${H(x[1])}</code></td></tr>`; });
  dv.innerHTML = html + "</tbody></table>"; dv.querySelector("b").textContent = `${path}  ·  ${v.label} → now`;
  dv.querySelector("#dClose").addEventListener("click", () => { dv.hidden = true; $("#codeArea").hidden = false; });
  if (!$("[data-ipane=diff]").hidden) { dv.hidden = false; $("#codeArea").hidden = true; }
}
$("#vSel").addEventListener("change", fillVersions); $("#vFile").addEventListener("change", showDiff);
$("#vRestore").addEventListener("click", () => { const v = proj().versions.find(x => x.id === $("#vSel").value), path = $("#vFile").value; if (!v || !(path in v.files)) return; snapshot();
  const f = fileByPath(path); if (f && f.page) { applyHtml(f.page, v.files[path]); delete bufs[f.page.id]; } else if (!f || !f.readonly) proj().files[path] = v.files[path]; save(); renderTree(); showFile(); showDiff(); schedulePreview(); });
$("#vDel").addEventListener("click", () => { const s = proj(); s.versions = s.versions.filter(v => v.id !== $("#vSel").value); save(); fillVersions(); });

/* ================================================================ import */
async function unzip(buf){
  const dv = new DataView(buf), out = []; let eocd = -1;
  for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 66000); i--) if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error("not a zip");
  const count = dv.getUint16(eocd + 10, true); let p = dv.getUint32(eocd + 16, true); const dec = new TextDecoder();
  for (let k = 0; k < count && k < 2000; k++) {
    if (dv.getUint32(p, true) !== 0x02014b50) break;
    const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true), nlen = dv.getUint16(p + 28, true), elen = dv.getUint16(p + 30, true), clen = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true);
    const name = dec.decode(new Uint8Array(buf, p + 46, nlen)); p += 46 + nlen + elen + clen;
    if (name.endsWith("/") || csize > 20e6) continue;
    const lnl = dv.getUint16(off + 26, true), lel = dv.getUint16(off + 28, true), data = new Uint8Array(buf, off + 30 + lnl + lel, csize);
    let bytes;
    if (method === 0) bytes = data;
    else if (method === 8 && "DecompressionStream" in window) bytes = new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());
    else continue;
    out.push({ name, bytes });
  }
  return out;
}
const MIME = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", svg: "image/svg+xml", webp: "image/webp" };
async function importEntries(entries){
  const s = proj(), log = []; await saveVersion("Before import");
  const strip = n => n.replace(/^\.?\/*/, ""), common = (() => { const parts = entries.map(e => strip(e.name).split("/")); if (parts.length < 2 || parts.some(p => p.length < 2)) return ""; const first = parts[0][0]; return parts.every(p => p[0] === first) ? first + "/" : ""; })();
  const files = entries.map(e => ({ path: strip(e.name).slice(common.length), bytes: e.bytes })).filter(f => !/(^|\/)(\.|__MACOSX)/.test(f.path));
  const text = b => new TextDecoder().decode(b), byPath = Object.fromEntries(files.map(f => [f.path.toLowerCase(), f]));
  const resolve = (from, ref) => { try { return decodeURIComponent(new URL(ref, "https://x.invalid/" + from).pathname.slice(1)).toLowerCase(); } catch (e) { return ""; } };
  let pages = 0, nfiles = 0, scripts = 0, ons = 0, libs = 0, imgs = 0;
  const htmlFiles = files.filter(f => /\.html?$/i.test(f.path)).sort((a, b) => (/(^|\/)index\.html?$/i.test(b.path)) - (/(^|\/)index\.html?$/i.test(a.path)));
  const usedAsset = new Set();
  for (const f of htmlFiles) {
    const doc = new DOMParser().parseFromString(text(f.bytes), "text/html");
    doc.querySelectorAll("*").forEach(el => [...el.attributes].forEach(a => { if (/^on/i.test(a.name)) { el.removeAttribute(a.name); ons++; } }));
    let js = "", css = "";
    doc.querySelectorAll("script").forEach(sc => { const src = sc.getAttribute("src");
      if (src && /^https?:\/\//i.test(src)) { if (!/bootstrap(\.bundle)?(\.min)?\.js/i.test(src) && !s.deps.some(d => d.url === src) && /^https:/i.test(src)) { s.deps.push({ name: src.split("/").pop(), url: src, type: "js", on: true }); libs++; } }
      else if (src) { const hit = byPath[resolve(f.path, src)]; if (hit && !usedAsset.has(hit.path)) { usedAsset.add(hit.path); s.files["js/" + hit.path.split("/").pop()] = text(hit.bytes); nfiles++; } }
      else if (sc.textContent.trim() && !/application\/ld\+json/i.test(sc.type)) js += `\n// from ${f.path}\n${sc.textContent.trim()}\n`;
      scripts++; sc.remove(); });
    doc.querySelectorAll('link[rel~="stylesheet"]').forEach(l => { const href = l.getAttribute("href") || "";
      if (/^https?:\/\//i.test(href)) { if (!/bootstrap(\.min)?\.css/i.test(href) && /^https:/i.test(href) && !s.deps.some(d => d.url === href)) { s.deps.push({ name: href.split("/").pop(), url: href, type: "css", on: true }); libs++; } }
      else { const hit = byPath[resolve(f.path, href)]; if (hit && !usedAsset.has(hit.path)) { usedAsset.add(hit.path); css += `\n/* from ${hit.path} */\n${text(hit.bytes)}\n`; } } l.remove(); });
    doc.querySelectorAll("style").forEach(st => { css += `\n/* <style> in ${f.path} */\n${st.textContent}\n`; st.remove(); });
    doc.querySelectorAll("img[src], source[src], video[poster]").forEach(im => { const attr = im.hasAttribute("src") ? "src" : "poster", ref = im.getAttribute(attr); if (/^(https?:|data:)/i.test(ref)) return; const hit = byPath[resolve(f.path, ref)]; const ext = hit && (hit.path.split(".").pop() || "").toLowerCase();
      if (hit && MIME[ext] && hit.bytes.length < 1.5e6) { let bin = ""; hit.bytes.forEach(b => bin += String.fromCharCode(b)); im.setAttribute(attr, `data:${MIME[ext]};base64,${btoa(bin)}`); imgs++; } });
    if (js) { s.files["js/main.js"] = (s.files["js/main.js"] || "") + js; }
    if (css) { s.files["css/custom.css"] = (s.files["css/custom.css"] || "") + css; }
    const slug = slugify(f.path.replace(/\.html?$/i, "").replace(/\//g, "-")) || "page";
    const body = doc.body ? doc.body.innerHTML : "";
    const pg = { id: uid(), name: (doc.title || slug).slice(0, 40), slug: /^index$/i.test(slug) && !pages ? "index" : slug, title: doc.title || "", desc: (doc.querySelector('meta[name="description"]') || {}).content || "", keywords: (doc.querySelector('meta[name="keywords"]') || {}).content || "", robots: "index,follow", og: "", blocks: [] };
    applyHtml(pg, formatHtml(body));
    if (!pages) { s.pages = [pg]; } else s.pages.push(pg); pages++;
  }
  files.forEach(f => { if (usedAsset.has(f.path) || /\.html?$/i.test(f.path)) return; const ext = (f.path.split(".").pop() || "").toLowerCase();
    if (/^(js|css|txt|md|json|svg)$/.test(ext) && f.bytes.length < 1e6) { const path = (ext === "js" ? "js/" : ext === "css" ? "css/" : "") + f.path.split("/").pop(); if (okPath(path)) { s.files[path] = text(f.bytes); nfiles++; } } });
  fixSlugs(s); store.pageOf[s.id] = s.pages[0].id; Object.keys(bufs).forEach(k => delete bufs[k]); save(true);
  log.push(t("impDone")(pages, nfiles)); if (scripts) log.push(t("impScripts")(scripts)); if (ons) log.push(t("impOn")(ons)); if (libs) log.push(t("impLibs")(libs)); if (imgs) log.push(t("impImgs")(imgs));
  const ol = $("#impLog"); ol.innerHTML = ""; log.forEach(x => { const li = document.createElement("li"); li.textContent = x; ol.append(li); });
  active = null; openTabs = []; renderTree(); openFile(`${s.pages[0].slug}.html`); fillPreviewPages(); renderDeps(); refreshPreview(true); fillVersions();
}
async function readPicked(list){
  const entries = []; const fails = [];
  for (const f of list) { try { const buf = await f.arrayBuffer(); if (/\.zip$/i.test(f.name)) (await unzip(buf)).forEach(x => entries.push(x)); else entries.push({ name: f.webkitRelativePath || f.name, bytes: new Uint8Array(buf) }); } catch (e) { fails.push(f.name); } }
  if (fails.length) status(t("impFail")(fails.join(", ")));
  if (entries.some(e => /\.html?$/i.test(e.name))) await importEntries(entries); else if (entries.length) await importEntries([{ name: "index.html", bytes: new TextEncoder().encode("<body></body>") }, ...entries]);
}
$("#impFiles").addEventListener("click", () => $("#impInput").click()); $("#impFolder").addEventListener("click", () => $("#impDir").click());
$("#impInput").addEventListener("change", e => { readPicked([...e.target.files]); e.target.value = ""; });
$("#impDir").addEventListener("change", e => { readPicked([...e.target.files]); e.target.value = ""; });
$("#impPasteBtn").addEventListener("click", () => { const h = $("#impHtml").value.trim(); if (!h) return; importEntries([{ name: "index.html", bytes: new TextEncoder().encode(h) }]); });

/* ================================================================ tabs, layout, hooks */
function itab(name){ $$(".itabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.itab === name)); $$(".ipane").forEach(p => p.hidden = p.dataset.ipane !== name);
  if (name === "diff") { fillVersions(); } else { $("#diffView").hidden = true; $("#codeArea").hidden = false; } if (name === "deps") renderDeps(); if (name === "inject") fillInject(); }
$$(".itabs button").forEach(b => b.addEventListener("click", () => itab(b.dataset.itab)));
addEventListener("keydown", e => { if (mode !== "code") return; const mod = e.ctrlKey || e.metaKey;
  if (mod && e.shiftKey && e.key.toLowerCase() === "f") { e.preventDefault(); itab("search"); $("#sFind").value = ta.value.slice(ta.selectionStart, ta.selectionEnd) || $("#sFind").value; $("#sFind").focus(); } }, true);
const _render = render;
render = function(){ _render(); if (mode === "code") { renderTree(); fillPreviewPages(); } };
const _applyLang = applyLang;
applyLang = function(){ _applyLang(); if (mode === "code") { renderTree(); renderTabs(); showFile(); renderDeps(); fillInject(); fillVersions(); } };
$$("[data-i18n]").forEach(e => { const v = t(e.dataset.i18n); if (typeof v === "string") e.textContent = v; });
$$("[data-i18n-aria]").forEach(e => { const v = t(e.dataset.i18nAria); if (typeof v === "string") e.setAttribute("aria-label", v); });
window.__se.ide = { setMode, openFile, formatHtml, formatCss, formatJs, cleanInject, importEntries, unzip, files, readFile, refreshPreview, applyActive };
})();

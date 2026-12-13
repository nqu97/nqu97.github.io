"use strict";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

/* ------------------------------------------------------------------ text */
const UI = {
  en: { back: "← All sites", site: "Site", new: "＋ New site", more: "More", rename: "✏️ Rename", duplicate: "⧉ Duplicate", delete: "🗑 Delete site", undo: "Undo", redo: "Redo",
    device: "Preview size", desktop: "Desktop", tablet: "Tablet", mobile: "Mobile", preview: "👁 Preview", export: "⬇ Download ZIP", uiTheme: "Editor light/dark",
    tBlocks: "Blocks", tTemplates: "Templates", tTheme: "Theme",
    dragHint: "Drag a block onto the page, or click it to add it after the selected block. Click any text on the page to edit it.",
    structure: "Page structure", selected: "Selected element", linkUrl: "Link address", replaceImg: "🖼 Replace image", altText: "Image description (alt text)", delElement: "Remove element",
    tplHint: "Start a new site from a template. Your current site is kept.", use: "Use →",
    siteName: "Site name", mainColor: "Main colour", font: "Font", radius: "Corner rounding (px)", darkSite: "Dark site",
    fonts: { system: "System sans", serif: "Serif (Georgia)", humanist: "Humanist (Trebuchet)", mono: "Monospace" },
    canvasAria: "Page being edited", cancel: "Cancel", up: "Move up", down: "Move down", dupBlock: "Duplicate block", delBlock: "Delete block",
    newName: "Name of the new site:", renameTo: "New name:", confirmDel: n => `Delete the site “${n}”? This can't be undone.`, untitled: "My site",
    saved: "Saved", zipped: n => `Downloaded ${n}`, quota: "Storage is full: remove large uploaded images.", added: n => `Added: ${n}`, imgBig: "Large image: it is stored inside the page and makes the ZIP bigger.",
    readme: n => `${n}\n\nMade with the Site editor (Bootstrap 5.3).\n\nOpen index.html in a browser. Everything works offline.\nFiles:\n  index.html            the page\n  assets/css/style.css  your theme (colours, font, rounding)\n  assets/css/bootstrap.min.css, assets/js/bootstrap.bundle.min.js  Bootstrap 5.3 (MIT licence)\n\nThe contact form is only a design: connect it to a form service before using it.\n` },
  sv: { back: "← Alla sidor", site: "Webbplats", new: "＋ Ny webbplats", more: "Mer", rename: "✏️ Byt namn", duplicate: "⧉ Duplicera", delete: "🗑 Ta bort webbplats", undo: "Ångra", redo: "Gör om",
    device: "Förhandsstorlek", desktop: "Dator", tablet: "Surfplatta", mobile: "Mobil", preview: "👁 Förhandsvisa", export: "⬇ Ladda ner ZIP", uiTheme: "Editor ljus/mörk",
    tBlocks: "Block", tTemplates: "Mallar", tTheme: "Tema",
    dragHint: "Dra ett block till sidan, eller klicka för att lägga det efter det valda blocket. Klicka på valfri text på sidan för att ändra den.",
    structure: "Sidans struktur", selected: "Valt element", linkUrl: "Länkadress", replaceImg: "🖼 Byt bild", altText: "Bildbeskrivning (alt-text)", delElement: "Ta bort element",
    tplHint: "Starta en ny webbplats från en mall. Din nuvarande webbplats sparas.", use: "Använd →",
    siteName: "Webbplatsens namn", mainColor: "Huvudfärg", font: "Typsnitt", radius: "Rundade hörn (px)", darkSite: "Mörk webbplats",
    fonts: { system: "System sans", serif: "Serif (Georgia)", humanist: "Humanistisk (Trebuchet)", mono: "Monospace" },
    canvasAria: "Sidan som redigeras", cancel: "Avbryt", up: "Flytta upp", down: "Flytta ner", dupBlock: "Duplicera block", delBlock: "Ta bort block",
    newName: "Namn på den nya webbplatsen:", renameTo: "Nytt namn:", confirmDel: n => `Ta bort webbplatsen ”${n}”? Det går inte att ångra.`, untitled: "Min webbplats",
    saved: "Sparat", zipped: n => `Laddade ner ${n}`, quota: "Lagringen är full: ta bort stora uppladdade bilder.", added: n => `Tillagt: ${n}`, imgBig: "Stor bild: den sparas inuti sidan och gör ZIP-filen större.",
    readme: n => `${n}\n\nGjord med Site editor (Bootstrap 5.3).\n\nÖppna index.html i en webbläsare. Allt fungerar offline.\nFiler:\n  index.html            sidan\n  assets/css/style.css  ditt tema (färger, typsnitt, rundning)\n  assets/css/bootstrap.min.css, assets/js/bootstrap.bundle.min.js  Bootstrap 5.3 (MIT-licens)\n\nKontaktformuläret är bara en design: koppla det till en formulärtjänst innan det används.\n` }
};
let lang = localStorage.getItem("se:lang") || ((navigator.language || "").toLowerCase().startsWith("sv") ? "sv" : "en");
const t = k => UI[lang][k];
const uid = () => Math.random().toString(36).slice(2, 9);
const blockName = type => BLOCKS[type] ? `${BLOCKS[type].ico} ${BLOCKS[type][lang]}` : type;

/* ------------------------------------------------------------------ state & storage */
let store = { current: null, sites: {} };
try { store = Object.assign(store, JSON.parse(localStorage.getItem("se:store")) || {}); } catch (e) {}
const site = () => store.sites[store.current];
function newSite(tplId = "startup", name){
  const tpl = TEMPLATES.find(x => x.id === tplId) || TEMPLATES[0];
  const s = { id: uid(), name: name || (tplId === "blank" ? t("untitled") : tpl[lang]), theme: { ...tpl.theme }, blocks: tpl.blocks.map(type => makeBlock(type)), created: Date.now() };
  store.sites[s.id] = s; store.current = s.id; return s;
}
function makeBlock(type){ const id = uid(); return { id, type, html: BLOCKS[type].html(TX[lang], id) }; }
let saveTimer;
function save(now){
  clearTimeout(saveTimer);
  const go = () => { try { localStorage.setItem("se:store", JSON.stringify(store)); } catch (e) { status(t("quota")); } };
  now ? go() : (saveTimer = setTimeout(go, 300));
}
// undo / redo: snapshots of the current site
const hist = { undo: [], redo: [] };
function snapshot(){ hist.undo.push(JSON.stringify(site())); if (hist.undo.length > 60) hist.undo.shift(); hist.redo = []; updateUndo(); }
function restore(from, to){ if (!from.length) return; to.push(JSON.stringify(site())); const s = JSON.parse(from.pop()); store.sites[s.id] = s; save(); render(); updateUndo(); }
function updateUndo(){ $("#undo").disabled = !hist.undo.length; $("#redo").disabled = !hist.redo.length; }
$("#undo").addEventListener("click", () => restore(hist.undo, hist.redo));
$("#redo").addEventListener("click", () => restore(hist.redo, hist.undo));
addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && !e.target.closest("input,textarea")) { e.preventDefault(); e.shiftKey ? restore(hist.redo, hist.undo) : restore(hist.undo, hist.redo); } });

/* ------------------------------------------------------------------ theme → CSS */
const hexRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const shade = (h, f) => "#" + hexRgb(h).map(c => Math.max(0, Math.min(255, Math.round(c * f))).toString(16).padStart(2, "0")).join("");
function themeCss(th){
  const c = /^#[0-9a-f]{6}$/i.test(th.color) ? th.color : "#0d6efd", rgb = hexRgb(c).join(","), r = Math.max(0, Math.min(28, +th.radius || 0));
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
}
[data-bs-theme=dark] { --bs-primary-text-emphasis: ${shade(c, 1.4)}; --bs-link-color: ${shade(c, 1.3)}; --bs-primary-bg-subtle: rgba(${rgb}, .2); }
.btn-primary { --bs-btn-bg: ${c}; --bs-btn-border-color: ${c}; --bs-btn-hover-bg: ${shade(c, .88)}; --bs-btn-hover-border-color: ${shade(c, .85)}; --bs-btn-active-bg: ${shade(c, .8)}; --bs-btn-active-border-color: ${shade(c, .8)}; --bs-btn-disabled-bg: ${c}; --bs-btn-disabled-border-color: ${c}; }
.btn-outline-primary { --bs-btn-color: ${c}; --bs-btn-border-color: ${c}; --bs-btn-hover-bg: ${c}; --bs-btn-hover-border-color: ${c}; --bs-btn-active-bg: ${c}; --bs-btn-active-border-color: ${c}; }
.rounded-3 { border-radius: var(--bs-border-radius-lg) !important; }
.rounded-4 { border-radius: var(--bs-border-radius-xl) !important; }
.accordion { --bs-accordion-active-color: var(--bs-primary-text-emphasis); --bs-accordion-active-bg: var(--bs-primary-bg-subtle); }
.form-control:focus { border-color: ${c}; box-shadow: 0 0 0 .25rem rgba(${rgb}, .25); }
`;
}

/* ------------------------------------------------------------------ export */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function cleanHtml(html){
  const tpl = document.createElement("template"); tpl.innerHTML = html;
  tpl.content.querySelectorAll("[data-edit],[data-img],[data-link],[contenteditable],[spellcheck]").forEach(el => { ["data-edit", "data-img", "data-link", "contenteditable", "spellcheck"].forEach(a => el.removeAttribute(a)); });
  tpl.content.querySelectorAll(".se-sel").forEach(el => el.classList.remove("se-sel"));
  tpl.content.querySelectorAll("[class='']").forEach(el => el.removeAttribute("class"));
  return tpl.innerHTML;
}
function pageHtml(s, { forEditor = false, base = "assets/" } = {}){
  const body = forEditor
    ? s.blocks.map(b => `<div class="se-block" data-block="${b.id}">${b.html}</div>`).join("\n")
    : s.blocks.map(b => cleanHtml(b.html)).join("\n");
  const css = forEditor ? `<style>${themeCss(s.theme)}</style>` : `<link rel="stylesheet" href="${base}css/style.css">`;
  return `<!doctype html>
<html lang="${lang}" data-bs-theme="${s.theme.dark ? "dark" : "light"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(s.name)}</title>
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
function absPage(s, forEditor){ return pageHtml(s, { forEditor, base: "§" }).replace('href="§css/bootstrap.min.css"', `href="${vendorUrl}bootstrap.min.css"`).replace('src="§js/bootstrap.bundle.min.js"', `src="${vendorUrl}bootstrap.bundle.min.js"`).replace('<link rel="stylesheet" href="§css/style.css">', `<style>${themeCss(s.theme)}</style>`); }
const slugify = s => (s || "site").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "site";
let vendorCache = null;
async function exportZip(){
  const s = site();
  if (!vendorCache) vendorCache = await Promise.all(["bootstrap.min.css", "bootstrap.bundle.min.js", "bootstrap-LICENSE.txt"].map(f => fetch("vendor/" + f).then(r => r.arrayBuffer()).then(b => new Uint8Array(b))));
  const name = slugify(s.name);
  const blob = makeZip([
    { name: `${name}/index.html`, data: pageHtml(s) },
    { name: `${name}/assets/css/style.css`, data: themeCss(s.theme) },
    { name: `${name}/assets/css/bootstrap.min.css`, data: vendorCache[0] },
    { name: `${name}/assets/js/bootstrap.bundle.min.js`, data: vendorCache[1] },
    { name: `${name}/assets/BOOTSTRAP-LICENSE.txt`, data: vendorCache[2] },
    { name: `${name}/README.txt`, data: t("readme")(s.name) }
  ]);
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `${name}.zip`; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000); status(t("zipped")(`${name}.zip`));
  return blob;
}
$("#export").addEventListener("click", exportZip);
$("#preview").addEventListener("click", () => { const w = open(URL.createObjectURL(new Blob([absPage(site(), false)], { type: "text/html" })), "_blank"); if (w) w.opener = null; });

/* ------------------------------------------------------------------ canvas (iframe) */
const frame = $("#frame");
let sel = { block: null, el: null };
const EDITOR_CSS = `
.se-block{position:relative;outline:2px solid transparent;outline-offset:-2px;transition:outline-color .12s}
.se-block:hover{outline-color:rgba(124,108,255,.55)}
.se-block.se-active{outline-color:#7c6cff}
[data-edit]{cursor:text}
[data-edit]:hover{box-shadow:0 0 0 1px rgba(34,195,166,.7);border-radius:3px}
[contenteditable=true]{outline:2px solid #22c3a6!important;outline-offset:2px;border-radius:3px}
img[data-img]{cursor:pointer}
.se-sel{box-shadow:0 0 0 2px #22c3a6!important}
#se-tools{position:absolute;z-index:9999;display:none;gap:4px;background:#161b24;border-radius:8px;padding:4px;box-shadow:0 6px 20px rgba(0,0,0,.35);font:13px system-ui,sans-serif}
#se-tools button{all:unset;color:#fff;cursor:pointer;padding:4px 8px;border-radius:6px;line-height:1.2}
#se-tools button:hover,#se-tools button:focus-visible{background:#7c6cff}
#se-tools span{color:#9aa6b8;padding:4px 6px}`;
function render(){
  const s = site(); if (!s) return;
  const doc = absPage(s, true).replace("</head>", `<style>${EDITOR_CSS}</style></head>`);
  const y = frame.contentWindow ? frame.contentWindow.scrollY : 0;
  frame.onload = () => { wireFrame(); frame.contentWindow.scrollTo(0, y); };
  frame.srcdoc = doc;
  renderOutline(); renderSites(); fillTheme();
}
function fd(){ return frame.contentDocument; }
function blockEl(id){ return fd().querySelector(`[data-block="${id}"]`); }
function storeBlockHtml(wrapper){
  const b = site().blocks.find(x => x.id === wrapper.dataset.block); if (!b) return;
  const clone = wrapper.cloneNode(true); clone.querySelectorAll("[contenteditable]").forEach(e => e.removeAttribute("contenteditable"));
  clone.querySelectorAll(".se-sel").forEach(e => e.classList.remove("se-sel"));
  b.html = clone.innerHTML; save();
}
function wireFrame(){
  const doc = fd(); if (!doc) return;
  const tools = doc.createElement("div"); tools.id = "se-tools"; tools.setAttribute("role", "toolbar");
  tools.innerHTML = `<span></span><button data-a="up" title="${t("up")}">↑</button><button data-a="down" title="${t("down")}">↓</button><button data-a="dup" title="${t("dupBlock")}">⧉</button><button data-a="del" title="${t("delBlock")}">🗑</button>`;
  doc.body.append(tools);
  let hoverId = null;
  const place = w => { if (!w) return; const r = w.getBoundingClientRect(), b = site().blocks.find(x => x.id === w.dataset.block); tools.style.display = "flex";
    // short blocks (like a navbar) would be covered: put the toolbar just below them instead
    tools.style.top = (r.height < 140 ? r.bottom + doc.defaultView.scrollY + 4 : r.top + doc.defaultView.scrollY + 8) + "px"; tools.style.left = Math.max(8, r.right + doc.defaultView.scrollX - tools.offsetWidth - 8) + "px"; tools.querySelector("span").textContent = b ? BLOCKS[b.type][lang] : ""; hoverId = w.dataset.block; };
  doc.addEventListener("mouseover", e => { const w = e.target.closest(".se-block"); if (w) place(w); });
  tools.addEventListener("click", e => { const a = e.target.closest("button"); if (!a || !hoverId) return; e.preventDefault(); blockAction(a.dataset.a, hoverId); });
  doc.addEventListener("click", e => {
    if (e.target.closest("#se-tools")) return;
    const a = e.target.closest("a, button[type=submit], form"); if (a) e.preventDefault();          // no navigation while editing
    const w = e.target.closest(".se-block"); if (!w) return;
    selectBlock(w.dataset.block, false); place(w);
    const ed = e.target.closest("[data-edit]"), im = e.target.closest("img[data-img]");
    doc.querySelectorAll(".se-sel").forEach(x => x.classList.remove("se-sel"));
    if (im) { sel.el = im; im.classList.add("se-sel"); showSel(); return; }
    if (ed) {
      sel.el = ed; ed.classList.add("se-sel");
      if (ed.getAttribute("contenteditable") !== "true") { snapshot(); ed.setAttribute("contenteditable", "true"); ed.setAttribute("spellcheck", "true"); ed.focus(); }
      showSel();
    } else { sel.el = null; showSel(); }
  }, true);
  doc.addEventListener("submit", e => e.preventDefault(), true);
  doc.addEventListener("input", e => { const w = e.target.closest(".se-block"); if (w) storeBlockHtml(w); });
  doc.addEventListener("focusout", e => { const ed = e.target.closest("[contenteditable=true]"); if (!ed) return; ed.removeAttribute("contenteditable"); ed.removeAttribute("spellcheck"); const w = ed.closest(".se-block"); if (w) { storeBlockHtml(w); renderOutline(); } });
  doc.addEventListener("keydown", e => {
    const ed = e.target.closest("[contenteditable=true]");
    if (ed && e.key === "Enter" && !e.shiftKey && !/^(P|DIV|BLOCKQUOTE)$/.test(ed.tagName)) { e.preventDefault(); ed.blur(); }
    if (ed && e.key === "Escape") ed.blur();
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && !ed) { e.preventDefault(); e.shiftKey ? restore(hist.redo, hist.undo) : restore(hist.undo, hist.redo); }
  });
  doc.addEventListener("paste", e => { const ed = e.target.closest("[contenteditable=true]"); if (!ed) return; e.preventDefault(); doc.execCommand("insertText", false, (e.clipboardData || window.clipboardData).getData("text/plain")); });
  if (sel.block && blockEl(sel.block)) blockEl(sel.block).classList.add("se-active");
}

/* ------------------------------------------------------------------ block actions */
function blockAction(a, id){
  const s = site(), i = s.blocks.findIndex(b => b.id === id); if (i < 0) return;
  snapshot();
  if (a === "up" && i > 0) [s.blocks[i - 1], s.blocks[i]] = [s.blocks[i], s.blocks[i - 1]];
  if (a === "down" && i < s.blocks.length - 1) [s.blocks[i + 1], s.blocks[i]] = [s.blocks[i], s.blocks[i + 1]];
  if (a === "dup") { const nid = uid(); s.blocks.splice(i + 1, 0, { id: nid, type: s.blocks[i].type, html: s.blocks[i].html.split(id).join(nid) }); }   // fresh ids for collapse/accordion/form targets
  if (a === "del") { s.blocks.splice(i, 1); if (sel.block === id) { sel = { block: null, el: null }; showSel(); } }
  save(); render();
}
function insertBlock(type, index){
  const s = site(); snapshot();
  const b = makeBlock(type);
  if (index == null) { const i = s.blocks.findIndex(x => x.id === sel.block); index = i < 0 ? s.blocks.length : i + 1; }
  s.blocks.splice(index, 0, b); sel = { block: b.id, el: null };
  save(); render(); status(t("added")(BLOCKS[type][lang]));
  frame.addEventListener("load", () => { const el = blockEl(b.id); if (el) el.scrollIntoView({ block: "center" }); }, { once: true });
}
function selectBlock(id, scroll = true){
  sel.block = id; renderOutline();
  const doc = fd(); if (!doc) return;
  doc.querySelectorAll(".se-active").forEach(x => x.classList.remove("se-active"));
  const el = blockEl(id); if (el) { el.classList.add("se-active"); if (scroll) el.scrollIntoView({ block: "start", behavior: "smooth" }); }
}

/* ------------------------------------------------------------------ selected element panel */
function showSel(){
  const el = sel.el; $("#selbox").hidden = !el;
  if (!el) return;
  const isA = el.tagName === "A", isImg = el.tagName === "IMG";
  $("#selType").textContent = `<${el.tagName.toLowerCase()}>${el.className ? " ." + el.className.split(" ").filter(c => c && c !== "se-sel").slice(0, 3).join(".") : ""}`;
  $("#linkRow").hidden = !isA; if (isA) $("#linkUrl").value = el.getAttribute("href") || "";
  $("#imgRow").hidden = !isImg; $("#altRow").hidden = !isImg; if (isImg) $("#altText").value = el.getAttribute("alt") || "";
}
const commitEl = () => { const w = sel.el && sel.el.closest(".se-block"); if (w) storeBlockHtml(w); };
$("#linkUrl").addEventListener("change", e => { if (!sel.el) return; snapshot(); const v = e.target.value.trim(); if (/^\s*javascript:/i.test(v)) return; sel.el.setAttribute("href", v || "#"); commitEl(); });
$("#altText").addEventListener("change", e => { if (!sel.el) return; snapshot(); sel.el.setAttribute("alt", e.target.value); commitEl(); });
$("#imgBtn").addEventListener("click", () => $("#imgFile").click());
$("#imgFile").addEventListener("change", e => {
  const f = e.target.files[0]; if (!f || !sel.el) return;
  if (f.size > 600 * 1024) status(t("imgBig"));
  const r = new FileReader(); r.onload = () => { snapshot(); sel.el.src = r.result; sel.el.removeAttribute("width"); sel.el.removeAttribute("height"); commitEl(); save(true); }; r.readAsDataURL(f); e.target.value = "";
});
$("#elDel").addEventListener("click", () => { if (!sel.el) return; snapshot(); const w = sel.el.closest(".se-block"); sel.el.remove(); sel.el = null; if (w) storeBlockHtml(w); showSel(); renderOutline(); });

/* ------------------------------------------------------------------ library + drag and drop */
function renderLib(){
  const lib = $("#lib"); lib.innerHTML = "";
  Object.entries(BLOCKS).forEach(([type, b]) => {
    const el = document.createElement("button"); el.className = "libitem"; el.draggable = true; el.dataset.type = type;
    el.innerHTML = `<span aria-hidden="true">${b.ico}</span><b></b>`; el.querySelector("b").textContent = b[lang];
    el.addEventListener("click", () => insertBlock(type));
    el.addEventListener("dragstart", e => { e.dataTransfer.setData("text/plain", "block:" + type); e.dataTransfer.effectAllowed = "copy"; $("#drop").hidden = false; });
    el.addEventListener("dragend", () => { $("#drop").hidden = true; $("#dropLine").style.display = "none"; });
    lib.append(el);
  });
}
function dropIndex(clientY){
  const fr = frame.getBoundingClientRect(), y = clientY - fr.top, wraps = [...fd().querySelectorAll(".se-block")];
  let i = 0; for (const w of wraps) { const r = w.getBoundingClientRect(); if (y > r.top + r.height / 2) i++; }
  const ref = wraps[i] ? wraps[i].getBoundingClientRect().top : wraps.length ? wraps[wraps.length - 1].getBoundingClientRect().bottom : 0;
  return { i, line: fr.top + Math.max(0, Math.min(fr.height - 4, ref)) };
}
const drop = $("#drop");
drop.addEventListener("dragover", e => { e.preventDefault(); const { line } = dropIndex(e.clientY), cr = $("#canvas").getBoundingClientRect(), l = $("#dropLine"); l.style.display = "block"; l.style.top = (line - cr.top + $("#canvas").scrollTop - 2) + "px"; });
drop.addEventListener("drop", e => { e.preventDefault(); const d = e.dataTransfer.getData("text/plain"); drop.hidden = true; $("#dropLine").style.display = "none"; if (d.startsWith("block:")) insertBlock(d.slice(6), dropIndex(e.clientY).i); });
drop.addEventListener("dragleave", e => { if (e.target === drop && !drop.contains(e.relatedTarget)) $("#dropLine").style.display = "none"; });

/* outline: reorder by drag, or with the buttons */
function renderOutline(){
  const ol = $("#outline"), s = site(); ol.innerHTML = "";
  s.blocks.forEach((b, i) => {
    const li = document.createElement("li"); li.draggable = true; li.dataset.id = b.id; li.classList.toggle("sel", sel.block === b.id);
    li.innerHTML = `<button class="nm"></button><button class="b" data-a="up">↑</button><button class="b" data-a="down">↓</button><button class="b" data-a="del">✕</button>`;
    li.querySelector(".nm").textContent = blockName(b.type);
    const [up, down, del] = li.querySelectorAll(".b"); up.setAttribute("aria-label", t("up")); down.setAttribute("aria-label", t("down")); del.setAttribute("aria-label", t("delBlock"));
    up.disabled = i === 0; down.disabled = i === s.blocks.length - 1;
    li.querySelector(".nm").addEventListener("click", () => selectBlock(b.id));
    li.querySelectorAll(".b").forEach(x => x.addEventListener("click", () => blockAction(x.dataset.a, b.id)));
    li.addEventListener("dragstart", e => { e.dataTransfer.setData("text/plain", "move:" + b.id); e.dataTransfer.effectAllowed = "move"; });
    li.addEventListener("dragover", e => { e.preventDefault(); li.classList.add("over"); });
    li.addEventListener("dragleave", () => li.classList.remove("over"));
    li.addEventListener("drop", e => {
      e.preventDefault(); li.classList.remove("over"); const d = e.dataTransfer.getData("text/plain"), to = s.blocks.findIndex(x => x.id === b.id);
      if (d.startsWith("block:")) return insertBlock(d.slice(6), to);
      if (!d.startsWith("move:")) return; const from = s.blocks.findIndex(x => x.id === d.slice(5)); if (from < 0 || from === to) return;
      snapshot(); const [m] = s.blocks.splice(from, 1); s.blocks.splice(from < to ? to - 1 : to, 0, m); save(); render();
    });
    ol.append(li);
  });
}

/* ------------------------------------------------------------------ templates gallery */
function renderTemplates(){
  const box = $("#tpls"); box.innerHTML = "";
  TEMPLATES.forEach(tp => {
    const b = document.createElement("button"); b.className = "tpl";
    b.innerHTML = `<div class="thumb"><iframe tabindex="-1" aria-hidden="true" loading="lazy"></iframe></div><div class="cap"><span></span><small></small></div>`;
    b.querySelector(".cap span").textContent = `${tp.ico} ${tp[lang]}`; b.querySelector(".cap small").textContent = t("use");
    const demo = { name: tp[lang], theme: tp.theme, blocks: tp.blocks.map(type => ({ id: "x" + type, type, html: BLOCKS[type].html(TX[lang], "x" + type) })) };
    b.querySelector("iframe").srcdoc = absPage(demo, false);
    b.addEventListener("click", () => { snapshot(); newSite(tp.id); hist.undo = []; updateUndo(); save(true); sel = { block: null, el: null }; showSel(); render(); switchTab("blocks"); });
    box.append(b);
  });
}

/* ------------------------------------------------------------------ theme panel */
const SWATCHES = ["#0d6efd", "#6366f1", "#7c3aed", "#ec4899", "#dc2626", "#ea580c", "#ca8a04", "#16a34a", "#0d9488", "#0ea5e9", "#111827"];
function fillTheme(){
  const s = site(); $("#tName").value = s.name; $("#tColor").value = s.theme.color; $("#tRadius").value = s.theme.radius; $("#oRadius").textContent = s.theme.radius; $("#tDark").checked = !!s.theme.dark;
  const f = $("#tFont"); if (!f.options.length || f.dataset.lang !== lang) { f.innerHTML = ""; Object.keys(FONTS).forEach(k => { const o = document.createElement("option"); o.value = k; o.textContent = t("fonts")[k]; f.append(o); }); f.dataset.lang = lang; }
  f.value = s.theme.font;
}
function setTheme(k, v, live){
  const s = site(); if (!live) snapshot(); s.theme[k] = v; save();
  if (k === "dark") return render();
  const doc = fd(); const st = doc && doc.querySelector("head style"); if (st) st.textContent = themeCss(s.theme); else render();
}
SWATCHES.forEach(c => { const b = document.createElement("button"); b.style.background = c; b.setAttribute("aria-label", c); b.addEventListener("click", () => { $("#tColor").value = c; setTheme("color", c); }); $("#swatches").append(b); });
$("#tColor").addEventListener("input", e => setTheme("color", e.target.value, true));
$("#tColor").addEventListener("change", () => snapshot());
$("#tFont").addEventListener("change", e => setTheme("font", e.target.value));
$("#tRadius").addEventListener("input", e => { $("#oRadius").textContent = e.target.value; setTheme("radius", +e.target.value, true); });
$("#tDark").addEventListener("change", e => setTheme("dark", e.target.checked));
$("#tName").addEventListener("change", e => { snapshot(); site().name = e.target.value.trim() || t("untitled"); save(); renderSites(); });

/* ------------------------------------------------------------------ sites (projects) */
function renderSites(){
  const sel = $("#siteSel"); sel.innerHTML = "";
  Object.values(store.sites).sort((a, b) => a.created - b.created).forEach(s => { const o = document.createElement("option"); o.value = s.id; o.textContent = s.name; sel.append(o); });
  sel.value = store.current; $("#del").disabled = Object.keys(store.sites).length < 2;
}
$("#siteSel").addEventListener("change", e => { store.current = e.target.value; hist.undo = []; hist.redo = []; updateUndo(); sel = { block: null, el: null }; showSel(); save(true); render(); });
function ask(text, value){ return new Promise(res => { const d = $("#dlg"); $("#dlgText").textContent = text; const inp = $("#dlgInput"); inp.hidden = value == null; inp.value = value || ""; d.returnValue = ""; d.showModal(); if (value != null) inp.select(); d.addEventListener("close", () => res(d.returnValue === "ok" ? (value == null ? true : inp.value.trim()) : null), { once: true }); }); }
$("#newSite").addEventListener("click", () => switchTab("templates"));
const menu = $("#moreMenu");
$("#moreBtn").addEventListener("click", e => { e.stopPropagation(); menu.hidden = !menu.hidden; $("#moreBtn").setAttribute("aria-expanded", !menu.hidden); });
document.addEventListener("click", e => { if (!e.target.closest(".proj")) { menu.hidden = true; $("#moreBtn").setAttribute("aria-expanded", false); } });
$("#rename").addEventListener("click", async () => { menu.hidden = true; const n = await ask(t("renameTo"), site().name); if (n) { snapshot(); site().name = n; save(true); renderSites(); fillTheme(); } });
$("#dup").addEventListener("click", () => { menu.hidden = true; const s = JSON.parse(JSON.stringify(site())); s.id = uid(); s.name += " (2)"; s.created = Date.now(); store.sites[s.id] = s; store.current = s.id; hist.undo = []; updateUndo(); save(true); render(); });
$("#del").addEventListener("click", async () => { menu.hidden = true; if (Object.keys(store.sites).length < 2) return; const ok = await ask(t("confirmDel")(site().name)); if (!ok) return; delete store.sites[store.current]; store.current = Object.keys(store.sites)[0]; hist.undo = []; updateUndo(); save(true); render(); });

/* ------------------------------------------------------------------ misc UI */
function switchTab(name){ $$(".tabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.tab === name)); $$(".pane").forEach(p => p.hidden = p.dataset.pane !== name); if (name === "templates") renderTemplates(); }
$$(".tabs button").forEach(b => b.addEventListener("click", () => switchTab(b.dataset.tab)));
$$("[data-dev]").forEach(b => b.addEventListener("click", () => { $$("[data-dev]").forEach(x => x.setAttribute("aria-pressed", x === b)); $("#frameWrap").className = "frameWrap " + (b.dataset.dev === "desktop" ? "" : b.dataset.dev); }));
let stT; function status(msg){ $("#status").textContent = msg; clearTimeout(stT); stT = setTimeout(() => $("#status").textContent = "", 3500); }
function setUi(th){ document.documentElement.dataset.theme = th; localStorage.setItem("se:ui", th); $("#ui").textContent = th === "dark" ? "☀️" : "🌙"; }
$("#ui").addEventListener("click", () => setUi(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
function applyLang(){
  document.documentElement.lang = lang; document.title = lang === "sv" ? "Webbplatsredigerare" : "Site editor";
  $$("[data-i18n]").forEach(e => e.textContent = t(e.dataset.i18n));
  $$("[data-i18n-aria]").forEach(e => e.setAttribute("aria-label", t(e.dataset.i18nAria)));
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  setUi(document.documentElement.dataset.theme);
  renderLib(); if (!$("[data-pane=templates]").hidden) renderTemplates(); render();
}
$$("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("se:lang", lang); applyLang(); }));

if (!store.current || !site()) { store.sites = {}; newSite("startup"); save(true); }
updateUndo(); applyLang();
window.__se = { store, site, exportZip, insertBlock, pageHtml, cleanHtml };

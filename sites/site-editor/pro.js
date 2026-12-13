"use strict";
/* Site editor – pro tools.
   Element inspector, DOM tree / layers, visual CSS, flexbox & grid builders, spacing box,
   animations, context menu, multi-select, components (incl. global ones), design variables
   and alignment guides. Loaded after script.js and extends it. */
(() => {
/* ---------------------------------------------------------------- strings */
Object.assign(UI.en, {
  inspectMode: "Inspect mode: click any element", guides: "Alignment guides", tLayers: "Layers",
  layersHint: "Every element on the page. Click to select, Shift+click to add to the selection, 👁 to hide.", wrapDiv: "⧉ Group in div", unwrap: "⇱ Ungroup", selParent: "↖ Parent",
  myComps: "My components", compEmpty: "Save a block as a component to reuse it here.", saveComp: "💾 Save as component", makeGlobal: "🌐 Make global", unlink: "⛓ Unlink", allPages: "📄 Add to all pages",
  globalNote: "Global: editing this block updates it on every page.", compName: "Component name:", global: "global", insertComp: "Insert", delComp: "Delete component", confirmDelComp: n => `Delete the component “${n}”? Blocks already on pages stay.`,
  inspector: "Inspector", multi: n => `${n} elements selected: style changes apply to all of them.`, spacingEd: "Spacing (margin & padding)", margin: "margin", padding: "padding",
  layoutH: "Layout: flexbox & grid", display: "Display", fDir: "Direction", fWrap: "Wrap", fJustify: "Justify", fAlign: "Align items", fGap: "Gap",
  gridH: "CSS grid", gCols: "Columns", gGap: "Grid gap", gTpl: "Custom columns (grid-template-columns)", gStack: "One column on phones",
  cssH: "CSS (visual)", animH: "Animation", aEnter: "Entrance", aHover: "On hover", aDur: "Duration", aDelay: "Delay", aPlay: "▶ Play animation", animNote: "Entrance animations start when the element scrolls into view. Visitors who prefer reduced motion see no animation.",
  varsH: "Design variables", containerW: "Content width (px)", sectionGap: "Section spacing", customVars: "Your CSS variables", customVarsNote: "Use them anywhere as var(--name), e.g. in inline styles or extra CSS.", addVar: "＋ Add variable",
  colorNames: { secondary: "Secondary", success: "Success", danger: "Danger", warning: "Warning", info: "Info", bodyBg: "Page background", bodyColor: "Text colour" },
  ctx: { edit: "✏️ Edit text", parent: "↖ Select parent", inspect: "🔍 Inspect", copyStyle: "📋 Copy style", pasteStyle: "📌 Paste style", dup: "⧉ Duplicate", wrap: "⧉ Group in div", unwrap: "⇱ Ungroup", hide: "👁 Hide / show", up: "↑ Move up", down: "↓ Move down", saveComp: "💾 Save block as component", del: "🗑 Delete" },
  anims: { "": "None", fade: "Fade in", up: "Slide up", left: "Slide from left", right: "Slide from right", zoom: "Zoom in", flip: "Flip" }, hovers: { "": "None", lift: "Lift", grow: "Grow", glow: "Glow", tilt: "Tilt" },
  cssProps: { color: "Text colour", "background-color": "Background", "font-size": "Font size", "font-weight": "Weight", width: "Width", "max-width": "Max width", "min-height": "Min height", "border-width": "Border width", "border-style": "Border style", "border-color": "Border colour", "border-radius": "Corner radius", "box-shadow": "Shadow", "background-image": "Background image URL" },
  shadows: { "": "None", sm: "Small", md: "Medium", lg: "Large", glow: "Glow" }, removed: n => `Removed ${n}`, styleCopied: "Style copied", attrBlocked: "That attribute is not allowed."
});
Object.assign(UI.sv, {
  inspectMode: "Inspektionsläge: klicka på valfritt element", guides: "Stödlinjer", tLayers: "Lager",
  layersHint: "Alla element på sidan. Klicka för att välja, Skift+klick för att lägga till i markeringen, 👁 för att dölja.", wrapDiv: "⧉ Gruppera i div", unwrap: "⇱ Dela upp", selParent: "↖ Förälder",
  myComps: "Mina komponenter", compEmpty: "Spara ett block som komponent för att återanvända det här.", saveComp: "💾 Spara som komponent", makeGlobal: "🌐 Gör global", unlink: "⛓ Koppla loss", allPages: "📄 Lägg på alla sidor",
  globalNote: "Global: ändrar du blocket uppdateras det på alla sidor.", compName: "Komponentens namn:", global: "global", insertComp: "Infoga", delComp: "Ta bort komponent", confirmDelComp: n => `Ta bort komponenten ”${n}”? Block som redan ligger på sidor finns kvar.`,
  inspector: "Inspektör", multi: n => `${n} element valda: stiländringar gäller alla.`, spacingEd: "Avstånd (margin & padding)", margin: "margin", padding: "padding",
  layoutH: "Layout: flexbox & grid", display: "Visning", fDir: "Riktning", fWrap: "Radbrytning", fJustify: "Fördela", fAlign: "Justera", fGap: "Mellanrum",
  gridH: "CSS grid", gCols: "Kolumner", gGap: "Mellanrum", gTpl: "Egna kolumner (grid-template-columns)", gStack: "En kolumn på mobil",
  cssH: "CSS (visuellt)", animH: "Animation", aEnter: "Intro", aHover: "Vid hovring", aDur: "Längd", aDelay: "Fördröjning", aPlay: "▶ Spela animation", animNote: "Introanimationer startar när elementet scrollas in. Besökare som vill ha mindre rörelse ser ingen animation.",
  varsH: "Designvariabler", containerW: "Innehållsbredd (px)", sectionGap: "Luft mellan sektioner", customVars: "Dina CSS-variabler", customVarsNote: "Använd dem var som helst som var(--namn), t.ex. i inline-stil eller extra CSS.", addVar: "＋ Lägg till variabel",
  colorNames: { secondary: "Sekundär", success: "Lyckad", danger: "Fara", warning: "Varning", info: "Info", bodyBg: "Sidbakgrund", bodyColor: "Textfärg" },
  ctx: { edit: "✏️ Redigera text", parent: "↖ Välj förälder", inspect: "🔍 Inspektera", copyStyle: "📋 Kopiera stil", pasteStyle: "📌 Klistra in stil", dup: "⧉ Duplicera", wrap: "⧉ Gruppera i div", unwrap: "⇱ Dela upp", hide: "👁 Dölj / visa", up: "↑ Flytta upp", down: "↓ Flytta ner", saveComp: "💾 Spara blocket som komponent", del: "🗑 Ta bort" },
  anims: { "": "Ingen", fade: "Tona in", up: "Glid upp", left: "Glid från vänster", right: "Glid från höger", zoom: "Zooma in", flip: "Vänd" }, hovers: { "": "Ingen", lift: "Lyft", grow: "Väx", glow: "Glöd", tilt: "Luta" },
  cssProps: { color: "Textfärg", "background-color": "Bakgrund", "font-size": "Textstorlek", "font-weight": "Tjocklek", width: "Bredd", "max-width": "Maxbredd", "min-height": "Minsta höjd", "border-width": "Kantbredd", "border-style": "Kantstil", "border-color": "Kantfärg", "border-radius": "Hörnradie", "box-shadow": "Skugga", "background-image": "Bakgrundsbild (URL)" },
  shadows: { "": "Ingen", sm: "Liten", md: "Mellan", lg: "Stor", glow: "Glöd" }, removed: n => `Tog bort ${n}`, styleCopied: "Stil kopierad", attrBlocked: "Det attributet är inte tillåtet."
});

/* ---------------------------------------------------------------- utility groups (Bootstrap classes) */
const sp = k => [["", "", ""], ...["0", "1", "2", "3", "4", "5", ...(k[0] === "m" ? ["auto"] : [])].map(n => [`${k}-${n}`, n, n])];
Object.assign(GROUPS, { mt: sp("mt"), mb: sp("mb"), ms: sp("ms"), me: sp("me"), pt: sp("pt"), pb: sp("pb"), ps: sp("ps"), pe: sp("pe"),
  display: [["", "", ""], ["d-block", "Block", "Block"], ["d-inline-block", "Inline block", "Inline block"], ["d-flex", "Flex", "Flex"], ["d-inline-flex", "Inline flex", "Inline flex"], ["d-grid", "Grid", "Grid"], ["d-none", "Hidden", "Dold"]],
  fdir: [["", "", ""], ["flex-row", "Row →", "Rad →"], ["flex-row-reverse", "Row ←", "Rad ←"], ["flex-column", "Column ↓", "Kolumn ↓"], ["flex-column-reverse", "Column ↑", "Kolumn ↑"], ["flex-column flex-md-row", "Column on phones, row on desktop", "Kolumn på mobil, rad på dator"]],
  fwrap: [["", "", ""], ["flex-wrap", "Wrap", "Bryt"], ["flex-nowrap", "No wrap", "Bryt inte"]],
  justify: [["", "", ""], ...["start", "center", "end", "between", "around", "evenly"].map(v => [`justify-content-${v}`, v, v])],
  alignItems: [["", "", ""], ...["start", "center", "end", "stretch", "baseline"].map(v => [`align-items-${v}`, v, v])],
  gap: [["", "", ""], ...[0, 1, 2, 3, 4, 5].map(n => [`gap-${n}`, String(n), String(n)])] });
Object.assign(GROUP_RE, { mt: /^mt-(\d|auto)$/, mb: /^mb-(\d|auto)$/, ms: /^ms-(\d|auto)$/, me: /^me-(\d|auto)$/, pt: /^pt-\d$/, pb: /^pb-\d$/, ps: /^ps-\d$/, pe: /^pe-\d$/,
  display: /^d-(block|inline-block|flex|inline-flex|grid|none|inline)$/, fdir: /^flex-(md-)?(row|column)(-reverse)?$/, fwrap: /^flex-(wrap|nowrap|wrap-reverse)$/, justify: /^justify-content-/, alignItems: /^align-items-/, gap: /^gap-\d$/ });
const PRO_GROUPS = ["mt", "mb", "ms", "me", "pt", "pb", "ps", "pe", "display", "fdir", "fwrap", "justify", "alignItems", "gap"];

/* ---------------------------------------------------------------- selection: single + multi */
sel.multi = [];
const targets = () => [sel.el, ...(sel.multi || [])].filter(el => el && el.isConnected);
function commitAll(els){ new Set(els.map(el => el.closest(".se-block")).filter(Boolean)).forEach(w => storeBlockHtml(w)); }
// style changes from the existing panel now apply to every selected element
styleEdit = function(fn){ const els = targets(); if (!els.length) return; snapshot(); els.forEach(el => fn(el)); commitAll(els); fillStyle(sel.el); refreshPro(); };
function markSel(){ const doc = fd(); if (!doc) return; doc.querySelectorAll(".se-sel,.se-msel").forEach(x => x.classList.remove("se-sel", "se-msel")); if (sel.el && sel.el.isConnected) sel.el.classList.add("se-sel"); (sel.multi || []).forEach(x => x.isConnected && x.classList.add("se-msel")); }
function selectEl(el, additive){
  if (!el) return; const w = el.closest(".se-block"); if (!w) return; sel.multi = sel.multi || [];
  if (additive && sel.el && sel.el !== el) { const i = sel.multi.indexOf(el); i < 0 ? sel.multi.push(el) : sel.multi.splice(i, 1); }
  else { if (sel.block !== w.dataset.block) selectBlock(w.dataset.block, false); sel.el = el; sel.multi = []; }
  markSel(); showEdit(); renderTree();
}

/* ---------------------------------------------------------------- frame hooks: inspect, multi-select, context menu, guides */
let inspect = false, guides = false, hoverEl = null, copiedStyle = null;
const PRO_CSS = `
.se-msel{box-shadow:0 0 0 2px #f59e0b!important}
.se-hov{outline:1px dashed #22c3a6!important;outline-offset:1px}
[data-se-hidden]{display:block!important;opacity:.28!important;background-image:repeating-linear-gradient(45deg,transparent 0 6px,rgba(127,127,127,.25) 6px 12px)!important}
.se-anim:not(.se-play){opacity:1!important;animation:none!important}
[class*="se-hover-"]:not(.se-play):hover{transform:none!important}
#se-guides{position:absolute;inset:0;pointer-events:none;z-index:9990}
#se-guides .col{position:absolute;top:0;bottom:0;background:rgba(236,72,153,.06);border-left:1px solid rgba(236,72,153,.25);border-right:1px solid rgba(236,72,153,.25)}
#se-guides .mid{position:absolute;top:0;bottom:0;width:0;border-left:1px dashed rgba(34,195,166,.7)}
#se-guides .gap{position:absolute;background:#ef4444}
#se-guides .lbl,#se-guides .size{position:absolute;font:11px/1 system-ui,sans-serif;background:#ef4444;color:#fff;padding:2px 4px;border-radius:3px;white-space:nowrap}
#se-guides .size{background:#7c6cff}
#se-guides .box{position:absolute;border:1px solid #ef4444}`;
const _wire = wireFrame;
wireFrame = function(){
  _wire();
  const doc = fd(); if (!doc || !doc.head) return;
  const st = doc.createElement("style"); st.textContent = PRO_CSS; doc.head.append(st);
  const win = doc.defaultView;
  // runs before the editor's own click handler (window capture comes first)
  win.addEventListener("click", e => {
    const el = e.target.closest && e.target.closest(".se-block *"); if (!el || e.target.closest("#se-tools")) return;
    if (e.shiftKey || inspect || e.altKey) {
      e.preventDefault(); e.stopImmediatePropagation();
      if (inspect && !e.shiftKey) { const ed = el.closest("[contenteditable=true]"); if (ed && ed === el) return; }
      selectEl(el, e.shiftKey && !!sel.el);
    }
  }, true);
  doc.addEventListener("click", () => setTimeout(() => { sel.multi = (sel.multi || []).filter(x => x !== sel.el); markSel(); refreshPro(); renderTree(); }), false);
  doc.addEventListener("contextmenu", e => {
    const el = e.target.closest && e.target.closest(".se-block *, .se-block"); if (!el) return;
    e.preventDefault(); if (!targets().includes(el)) selectEl(el.classList.contains("se-block") ? el.firstElementChild : el, false);
    const fr = frame.getBoundingClientRect(); openCtx(fr.left + e.clientX * scale, fr.top + e.clientY * scale);
  });
  doc.addEventListener("mousemove", e => { const el = e.target.closest && e.target.closest(".se-block *"); if (el !== hoverEl) { hoverEl = el; drawGuides(); } });
  doc.addEventListener("scroll", drawGuides, { passive: true });
  const g = doc.createElement("div"); g.id = "se-guides"; doc.body.append(g);
  markSel(); renderTree(); drawGuides();
};
$("#inspectBtn").addEventListener("click", () => { inspect = !inspect; $("#inspectBtn").setAttribute("aria-pressed", inspect); });
$("#guidesBtn").addEventListener("click", () => { guides = !guides; $("#guidesBtn").setAttribute("aria-pressed", guides); drawGuides(); });

/* guides: 12-column grid of the container, centre line, element size and distance to the hovered element */
function drawGuides(){
  const doc = fd(); const g = doc && doc.getElementById("se-guides"); if (!g) return; g.innerHTML = "";
  if (!guides) return;
  const sy = doc.defaultView.scrollY, sx = doc.defaultView.scrollX, add = (cls, css, text) => { const d = doc.createElement("div"); d.className = cls; Object.assign(d.style, css); if (text) d.textContent = text; g.append(d); };
  g.style.height = doc.documentElement.scrollHeight + "px";
  const ref = (sel.el || hoverEl || doc.querySelector(".container")); const cont = ref && (ref.closest(".container,.container-fluid") || doc.querySelector(".container"));
  if (cont) { const r = cont.getBoundingClientRect(), cs = doc.defaultView.getComputedStyle(cont), pl = parseFloat(cs.paddingLeft), inner = r.width - pl * 2, gut = 24, cw = (inner - gut * 11) / 12;
    for (let i = 0; i < 12; i++) add("col", { left: (r.left + sx + pl + i * (cw + gut)) + "px", width: cw + "px" }); }
  add("mid", { left: doc.documentElement.clientWidth / 2 + "px" });
  const box = (el, color) => { const r = el.getBoundingClientRect(); add("box", { left: r.left + sx + "px", top: r.top + sy + "px", width: r.width + "px", height: r.height + "px", borderColor: color }); return r; };
  if (sel.el && sel.el.isConnected) { const a = box(sel.el, "#7c6cff"); add("size", { left: a.left + sx + "px", top: a.bottom + sy + 3 + "px" }, `${Math.round(a.width)} × ${Math.round(a.height)}`);
    if (hoverEl && hoverEl !== sel.el && !sel.el.contains(hoverEl) && !hoverEl.contains(sel.el)) { const b = box(hoverEl, "#ef4444");
      const vGap = b.top >= a.bottom ? [a.bottom, b.top] : a.top >= b.bottom ? [b.bottom, a.top] : null, hGap = b.left >= a.right ? [a.right, b.left] : a.left >= b.right ? [b.right, a.left] : null;
      if (vGap) { const x = Math.max(a.left, b.left) + Math.min(a.width, b.width) / 2; add("gap", { left: x + sx + "px", top: vGap[0] + sy + "px", width: "1px", height: vGap[1] - vGap[0] + "px" }); add("lbl", { left: x + sx + 4 + "px", top: (vGap[0] + vGap[1]) / 2 + sy - 7 + "px" }, Math.round(vGap[1] - vGap[0]) + " px"); }
      if (hGap) { const y = Math.max(a.top, b.top) + Math.min(a.height, b.height) / 2; add("gap", { left: hGap[0] + sx + "px", top: y + sy + "px", height: "1px", width: hGap[1] - hGap[0] + "px" }); add("lbl", { left: (hGap[0] + hGap[1]) / 2 + sx - 14 + "px", top: y + sy + 4 + "px" }, Math.round(hGap[1] - hGap[0]) + " px"); }
      const ca = a.left + a.width / 2, cb = b.left + b.width / 2; if (Math.abs(ca - cb) < 2) add("mid", { left: ca + sx + "px", borderLeftColor: "#ef4444" });
    } }
}

/* ---------------------------------------------------------------- context menu */
const ctx = $("#ctx");
function openCtx(x, y){
  const C = t("ctx"), el = sel.el, w = el && el.closest(".se-block"), items = [
    el && el.matches("[data-edit]") && ["edit", () => { const doc = fd(); el.setAttribute("contenteditable", "true"); el.focus(); }],
    el && el.parentElement && !el.parentElement.classList.contains("se-block") && ["parent", () => selectEl(el.parentElement)],
    ["inspect", () => { switchTab("edit"); $("#inspBox").open = true; }],
    ["copyStyle", () => { copiedStyle = { cls: [...el.classList].filter(c => !c.startsWith("se-")), style: el.getAttribute("style") || "" }; status(t("styleCopied")); }],
    copiedStyle && ["pasteStyle", () => styleEdit(x => { const keep = [...x.classList].filter(c => c.startsWith("se-")); x.setAttribute("class", [...copiedStyle.cls, ...keep].join(" ")); copiedStyle.style ? x.setAttribute("style", copiedStyle.style) : x.removeAttribute("style"); })],
    ["dup", () => elemEdit(x => { const c = x.cloneNode(true); c.classList.remove("se-sel", "se-msel"); c.removeAttribute("id"); x.after(c); })],
    ["wrap", wrapSel], el && el.children.length && ["unwrap", unwrapSel],
    ["hide", () => elemEdit(x => toggleHide(x))],
    ["up", () => elemEdit(x => x.previousElementSibling && x.previousElementSibling.before(x))], ["down", () => elemEdit(x => x.nextElementSibling && x.nextElementSibling.after(x))],
    w && ["saveComp", () => saveComponent(w.dataset.block)],
    ["del", () => { const els = targets(); snapshot(); const ws = els.map(x => x.closest(".se-block")); els.forEach(x => x.remove()); sel.el = null; sel.multi = []; new Set(ws).forEach(x => x && storeBlockHtml(x)); showEdit(); renderTree(); status(t("removed")(els.length)); }]
  ].filter(Boolean);
  ctx.innerHTML = ""; items.forEach(([k, fn]) => { const b = document.createElement("button"); b.setAttribute("role", "menuitem"); b.textContent = C[k]; if (k === "del") b.className = "danger"; b.addEventListener("click", () => { closeCtx(); fn(); }); ctx.append(b); });
  ctx.hidden = false; const r = ctx.getBoundingClientRect();
  ctx.style.left = Math.min(x, innerWidth - r.width - 8) + "px"; ctx.style.top = Math.min(y, innerHeight - r.height - 8) + "px"; ctx.querySelector("button").focus();
}
function closeCtx(){ ctx.hidden = true; }
document.addEventListener("click", e => { if (!e.target.closest("#ctx")) closeCtx(); });
ctx.addEventListener("keydown", e => { const bs = [...ctx.querySelectorAll("button")], i = bs.indexOf(document.activeElement);
  if (e.key === "Escape") { closeCtx(); } if (e.key === "ArrowDown") { e.preventDefault(); bs[(i + 1) % bs.length].focus(); } if (e.key === "ArrowUp") { e.preventDefault(); bs[(i - 1 + bs.length) % bs.length].focus(); } });
addEventListener("keydown", e => { if (e.key === "Escape") closeCtx(); });
function elemEdit(fn){ const els = targets(); if (!els.length) return; snapshot(); const ws = els.map(x => x.closest(".se-block")); els.forEach(fn); new Set(ws).forEach(x => x && storeBlockHtml(x)); markSel(); showEdit(); renderTree(); }
function toggleHide(x){ if (x.hasAttribute("data-se-hidden")) { x.removeAttribute("data-se-hidden"); x.classList.remove("d-none"); } else { x.setAttribute("data-se-hidden", ""); x.classList.add("d-none"); } }
function wrapSel(){
  const els = targets(); if (!els.length) return; const parent = els[0].parentElement; if (els.some(x => x.parentElement !== parent)) return;
  snapshot(); const d = fd().createElement("div"); els.sort((a, b) => a.compareDocumentPosition(b) & 4 ? -1 : 1); els[0].before(d); els.forEach(x => d.append(x));
  storeBlockHtml(d.closest(".se-block")); sel.el = d; sel.multi = []; markSel(); showEdit(); renderTree();
}
function unwrapSel(){ const el = sel.el; if (!el || !el.children.length || el.parentElement.classList.contains("se-block")) return; snapshot(); const w = el.closest(".se-block"), first = el.firstElementChild; el.replaceWith(...el.childNodes); storeBlockHtml(w); sel.el = first; markSel(); showEdit(); renderTree(); }
$("#lyWrap").addEventListener("click", wrapSel); $("#lyUnwrap").addEventListener("click", unwrapSel);
$("#lyParent").addEventListener("click", () => { const el = sel.el; if (el && el.parentElement && !el.parentElement.classList.contains("se-block")) selectEl(el.parentElement); });

/* ---------------------------------------------------------------- DOM tree / layers */
let treeT;
function renderTree(){ clearTimeout(treeT); treeT = setTimeout(buildTree, 30); }
function label(el){ const id = el.id ? `#${el.id}` : "", cls = [...el.classList].filter(c => !c.startsWith("se-")).slice(0, 2).map(c => "." + c).join(""); const txt = el.children.length ? "" : (el.textContent || "").trim().slice(0, 24); return [el.tagName.toLowerCase() + id + cls, txt]; }
function buildTree(){
  const box = $("#tree"); if (!box || $("[data-pane=layers]").hidden) return; box.innerHTML = ""; const doc = fd(); if (!doc) return;
  let n = 0;
  const node = (el, depth, parentUl) => {
    if (n++ > 900) return;
    const li = document.createElement("li"); li.setAttribute("role", "treeitem");
    const row = document.createElement("div"); row.className = "trow"; row.style.paddingLeft = depth * 12 + "px";
    const isBlock = el.classList.contains("se-block"), kids = [...el.children].filter(c => !/^(SCRIPT|STYLE)$/.test(c.tagName));
    const tog = document.createElement("button"); tog.className = "tog"; tog.textContent = kids.length ? "▸" : "·"; tog.tabIndex = -1; tog.disabled = !kids.length;
    const name = document.createElement("button"); name.className = "tname";
    if (isBlock) { const b = findBlock(el.dataset.block); name.textContent = b ? (b.type === "component" ? `🧩 ${b.name || "Component"}` : blockName(b.type)) + (b && b.compId ? " 🌐" : "") : "block"; name.classList.add("blk"); }
    else { const [l, tx] = label(el); name.innerHTML = `<code></code><small></small>`; name.firstChild.textContent = l; name.lastChild.textContent = tx; }
    const eye = document.createElement("button"); eye.className = "eye"; eye.textContent = el.hasAttribute("data-se-hidden") ? "🚫" : "👁"; eye.setAttribute("aria-label", t("ctx").hide); eye.hidden = isBlock;
    row.append(tog, name, eye); li.append(row);
    if (!isBlock && (el === sel.el)) row.classList.add("on"); if ((sel.multi || []).includes(el)) row.classList.add("multi"); if (isBlock && sel.block === el.dataset.block && !sel.el) row.classList.add("on");
    name.addEventListener("click", e => { if (isBlock) { sel.el = null; sel.multi = []; selectBlock(el.dataset.block); markSel(); buildTree(); } else { selectEl(el, e.shiftKey); el.scrollIntoView({ block: "center", behavior: "smooth" }); } });
    name.addEventListener("mouseenter", () => el.classList.add("se-hov")); name.addEventListener("mouseleave", () => el.classList.remove("se-hov"));
    eye.addEventListener("click", () => { snapshot(); toggleHide(el); storeBlockHtml(el.closest(".se-block")); buildTree(); });
    parentUl.append(li);
    if (kids.length) {
      const ul = document.createElement("ul"); ul.setAttribute("role", "group"); li.append(ul);
      const open = isBlock ? sel.block === el.dataset.block : (sel.el && el.contains(sel.el));
      ul.hidden = !open; tog.textContent = open ? "▾" : "▸";
      tog.addEventListener("click", () => { ul.hidden = !ul.hidden; tog.textContent = ul.hidden ? "▸" : "▾"; if (!ul.hidden && !ul.children.length) kids.forEach(k => node(k, depth + 1, ul)); });
      if (open) kids.forEach(k => node(k, depth + 1, ul));
    }
  };
  const root = document.createElement("ul"); box.append(root);
  doc.querySelectorAll(".se-block").forEach(w => node(w, 0, root));
  const on = box.querySelector(".trow.on"); if (on) on.scrollIntoView({ block: "nearest" });
}

/* ---------------------------------------------------------------- edit pane: inspector, spacing, layout, css, animation */
function fillGroupSelect(selEl, el){
  const g = selEl.dataset.group; selEl.innerHTML = "";
  GROUPS[g].forEach(([v, en, sv]) => { const o = document.createElement("option"); o.value = v; o.textContent = v ? (lang === "sv" ? sv : en) : (selEl.classList.contains("bm") ? "–" : t("groupDefault")); selEl.append(o); });
  const cur = GROUPS[g].map(x => x[0]).filter(Boolean).find(v => v.split(" ").every(c => el.classList.contains(c)));
  selEl.value = cur || "";
}
document.querySelectorAll("#boxBox select[data-group], #layoutBox select[data-group]").forEach(selEl => selEl.addEventListener("change", e => styleEdit(el => {
  const g = selEl.dataset.group; [...el.classList].filter(c => GROUP_RE[g].test(c)).forEach(c => el.classList.remove(c));
  if (e.target.value) e.target.value.split(" ").forEach(c => el.classList.add(c));
})));
const CSS_FIELDS = [["color", "color"], ["background-color", "color"], ["font-size", "text", "1.25rem"], ["font-weight", "select", ["", "300", "400", "500", "600", "700", "800", "900"]], ["width", "text", "100%"], ["max-width", "text", "640px"], ["min-height", "text", "60vh"],
  ["border-width", "text", "1px"], ["border-style", "select", ["", "solid", "dashed", "dotted", "double", "none"]], ["border-color", "color"], ["border-radius", "text", "12px"], ["box-shadow", "shadow"], ["background-image", "text", "https://…/photo.jpg"]];
const SHADOWS = { sm: "0 1px 3px rgba(0,0,0,.12)", md: "0 8px 24px rgba(0,0,0,.15)", lg: "0 24px 60px rgba(0,0,0,.25)", glow: "0 0 0 4px rgba(var(--bs-primary-rgb),.25), 0 10px 30px rgba(var(--bs-primary-rgb),.35)" };
function buildCssFields(){
  const box = $("#cssFields"); box.innerHTML = "";
  CSS_FIELDS.forEach(([prop, type, extra]) => {
    const l = document.createElement("label"); l.innerHTML = `<span></span>`; l.firstChild.textContent = t("cssProps")[prop];
    let inp;
    if (type === "select" || type === "shadow") { inp = document.createElement("select"); (type === "shadow" ? Object.keys(t("shadows")) : extra).forEach(v => { const o = document.createElement("option"); o.value = v; o.textContent = type === "shadow" ? t("shadows")[v] : (v || t("groupDefault")); inp.append(o); }); }
    else if (type === "color") { inp = document.createElement("span"); inp.className = "colorpair"; inp.innerHTML = `<input type="color"><button type="button" aria-label="Clear">✕</button>`; }
    else { inp = document.createElement("input"); inp.placeholder = extra; inp.spellcheck = false; }
    inp.dataset.prop = prop; inp.dataset.type = type; l.append(inp); if (prop === "background-image") l.classList.add("wide"); box.append(l);
    const setV = v => styleEdit(el => {
      if (type === "shadow") { v ? el.style.setProperty("box-shadow", SHADOWS[v]) : el.style.removeProperty("box-shadow"); }
      else if (prop === "background-image") { if (/^https:\/\/[^\s"'()]+$/i.test(v)) { el.style.backgroundImage = `url("${v}")`; el.style.backgroundSize = "cover"; el.style.backgroundPosition = "center"; } else if (!v) { el.style.removeProperty("background-image"); el.style.removeProperty("background-size"); el.style.removeProperty("background-position"); } }
      else if (v) el.style.setProperty(prop, cleanStyle(v).replace(/[;{}]/g, "")); else el.style.removeProperty(prop);
      if (!el.getAttribute("style")) el.removeAttribute("style");
    });
    if (type === "color") { inp.querySelector("input").addEventListener("change", e => setV(e.target.value)); inp.querySelector("button").addEventListener("click", () => setV("")); }
    else inp.addEventListener("change", e => setV(e.target.value.trim()));
  });
}
function fillCss(el){
  $$("#cssFields [data-prop]").forEach(inp => {
    const prop = inp.dataset.prop, type = inp.dataset.type, v = el.style.getPropertyValue(prop);
    if (type === "color") inp.querySelector("input").value = /^#[0-9a-f]{6}$/i.test(toHex(v)) ? toHex(v) : "#000000";
    else if (type === "shadow") inp.value = Object.keys(SHADOWS).find(k => SHADOWS[k].replace(/\s/g, "") === v.replace(/\s/g, "")) || "";
    else if (prop === "background-image") inp.value = (v.match(/url\("?([^")]+)"?\)/) || [])[1] || "";
    else inp.value = v;
  });
}
// grid builder (inline grid styles + optional stacking class)
function fillGrid(el){
  const gc = $("#gCols"), gg = $("#gGap");
  if (!gc.options.length) { ["", 1, 2, 3, 4, 5, 6, 12].forEach(n => { const o = document.createElement("option"); o.value = n; o.textContent = n || "–"; gc.append(o); }); ["", "0", ".5rem", "1rem", "1.5rem", "2rem", "3rem"].forEach(n => { const o = document.createElement("option"); o.value = n; o.textContent = n || "–"; gg.append(o); }); }
  const tpl = el.style.gridTemplateColumns, m = tpl.match(/^repeat\((\d+),/);
  gc.value = m ? m[1] : ""; $("#gTpl").value = m ? "" : tpl; gg.value = el.style.gap || ""; $("#gStack").checked = el.classList.contains("se-grid-stack");
  const n = m ? +m[1] : tpl ? tpl.split(/\s+/).length : 0, prev = $("#gridPrev"); prev.innerHTML = ""; prev.style.gridTemplateColumns = m ? `repeat(${n},1fr)` : (tpl || "none"); prev.hidden = !n; for (let i = 0; i < Math.min(12, n || 0) * 2; i++) prev.append(document.createElement("i"));
}
const gridSet = fn => styleEdit(el => { fn(el); const on = el.style.gridTemplateColumns; if (on) { el.style.display = "grid"; } else { el.style.removeProperty("display"); el.style.removeProperty("gap"); el.classList.remove("se-grid-stack"); } if (!el.getAttribute("style")) el.removeAttribute("style"); });
$("#gCols").addEventListener("change", e => gridSet(el => { const n = +e.target.value; n ? el.style.gridTemplateColumns = `repeat(${n}, minmax(0, 1fr))` : el.style.removeProperty("grid-template-columns"); }));
$("#gTpl").addEventListener("change", e => gridSet(el => { const v = cleanStyle(e.target.value).replace(/[;{}]/g, "").trim(); v ? el.style.gridTemplateColumns = v : el.style.removeProperty("grid-template-columns"); }));
$("#gGap").addEventListener("change", e => gridSet(el => { e.target.value ? el.style.gap = e.target.value : el.style.removeProperty("gap"); }));
$("#gStack").addEventListener("change", e => gridSet(el => el.classList.toggle("se-grid-stack", e.target.checked)));
// animations
const DUR = ["", "300", "500", "800", "1200", "1800"], DELAY = ["", "100", "200", "400", "700", "1000"];
function fillAnim(el){
  const opt = (s, obj) => { s.innerHTML = ""; Object.entries(obj).forEach(([k, v]) => { const o = document.createElement("option"); o.value = k; o.textContent = v; s.append(o); }); };
  opt($("#aEnter"), t("anims")); opt($("#aHover"), t("hovers"));
  opt($("#aDur"), Object.fromEntries(DUR.map(d => [d, d ? d + " ms" : t("groupDefault")]))); opt($("#aDelay"), Object.fromEntries(DELAY.map(d => [d, d ? d + " ms" : "0"])));
  $("#aEnter").value = el.dataset.anim || ""; $("#aHover").value = (el.className.match(/se-hover-(\w+)/) || [])[1] || "";
  $("#aDur").value = (el.style.getPropertyValue("--se-dur").match(/\d+/) || [""])[0]; $("#aDelay").value = (el.style.getPropertyValue("--se-delay").match(/\d+/) || [""])[0];
}
$("#aEnter").addEventListener("change", e => styleEdit(el => { [...el.classList].filter(c => /^se-anim/.test(c)).forEach(c => el.classList.remove(c)); if (e.target.value) { el.classList.add("se-anim", "se-anim-" + e.target.value); el.dataset.anim = e.target.value; } else delete el.dataset.anim; }));
$("#aHover").addEventListener("change", e => styleEdit(el => { [...el.classList].filter(c => /^se-hover-/.test(c)).forEach(c => el.classList.remove(c)); if (e.target.value) el.classList.add("se-hover-" + e.target.value); }));
$("#aDur").addEventListener("change", e => styleEdit(el => { e.target.value ? el.style.setProperty("--se-dur", e.target.value + "ms") : el.style.removeProperty("--se-dur"); if (!el.getAttribute("style")) el.removeAttribute("style"); }));
$("#aDelay").addEventListener("change", e => styleEdit(el => { e.target.value ? el.style.setProperty("--se-delay", e.target.value + "ms") : el.style.removeProperty("--se-delay"); if (!el.getAttribute("style")) el.removeAttribute("style"); }));
$("#aPlay").addEventListener("click", () => targets().forEach(el => { if (!el.dataset.anim) return; el.classList.remove("se-in", "se-play"); void el.offsetWidth; el.classList.add("se-in", "se-play"); setTimeout(() => el.classList.remove("se-play"), 2500); }));
// inspector: attributes
const BLOCKED_ATTR = /^(on|data-se-|contenteditable|spellcheck|data-edit|data-img|data-link|data-block|class|style|id)/i;
function fillInspector(el){
  const path = []; let x = el; while (x && !x.classList.contains("se-block")) { path.unshift(x.tagName.toLowerCase()); x = x.parentElement; } $("#inspPath").textContent = path.join(" › ");
  const box = $("#attrs"); box.innerHTML = "";
  [...el.attributes].filter(a => !BLOCKED_ATTR.test(a.name)).forEach(a => {
    const row = document.createElement("div"); row.className = "attr"; row.innerHTML = `<code></code><input spellcheck="false"><button aria-label="remove">✕</button>`;
    row.querySelector("code").textContent = a.name; const inp = row.querySelector("input"); inp.value = a.value; inp.setAttribute("aria-label", a.name);
    inp.addEventListener("change", () => setAttr(a.name, inp.value)); row.querySelector("button").addEventListener("click", () => setAttr(a.name, null)); box.append(row);
  });
}
function setAttr(name, value){
  name = String(name).trim().toLowerCase(); if (!/^[a-z_:][-a-z0-9_:.]*$/.test(name) || BLOCKED_ATTR.test(name)) return status(t("attrBlocked"));
  if (value != null && /^(href|src|action|formaction|xlink:href|srcdoc)$/.test(name) && /^\s*(javascript|vbscript|data:text)/i.test(value)) return status(t("attrBlocked"));
  if (name === "srcdoc") return status(t("attrBlocked"));
  styleEdit(el => value == null ? el.removeAttribute(name) : el.setAttribute(name, value)); fillInspector(sel.el);
}
$("#attrAdd").addEventListener("click", () => { setAttr($("#attrName").value, $("#attrVal").value); $("#attrName").value = ""; $("#attrVal").value = ""; });

function refreshPro(){
  const el = sel.el && sel.el.isConnected ? sel.el : null;
  const n = targets().length; $("#multiInfo").hidden = n < 2; $("#multiInfo").textContent = t("multi")(n);
  ["inspBox", "boxBox", "layoutBox", "cssBox", "animBox"].forEach(id => $("#" + id).hidden = !el);
  if (!el) return;
  document.querySelectorAll("#boxBox select[data-group], #layoutBox select[data-group]").forEach(s => fillGroupSelect(s, el));
  $("#bmCore").textContent = el.tagName.toLowerCase(); fillCss(el); fillGrid(el); fillAnim(el); fillInspector(el); drawGuides();
}
const _showEdit = showEdit;
showEdit = function(){ _showEdit(); refreshPro(); refreshCompButtons(); };

/* ---------------------------------------------------------------- components: library + global (linked) blocks */
BLOCKS.component = { ico: "🧩", en: "Component", sv: "Komponent", html: () => "" };
BLOCKS.grid = { ico: "▦", en: "CSS grid layout", sv: "CSS grid-layout", html: x => `<section class="py-5"><div class="container"><h2 class="fw-bold mb-4" data-edit>${lang === "sv" ? "Rutnät" : "Grid"}</h2><div class="se-grid-stack" style="display:grid;grid-template-columns:2fr 1fr 1fr;gap:1rem">${["A", "B", "C", "D", "E", "F"].map((l, i) => `<div class="p-4 rounded-4 ${i === 0 ? "bg-primary text-white" : "bg-body-tertiary"}" ${i === 0 ? 'style="grid-row:span 2"' : ""}><h3 class="h5 fw-bold" data-edit>${l}</h3><p class="mb-0" data-edit>${lang === "sv" ? "Ändra rutnätet under Layout." : "Change the grid under Layout."}</p></div>`).join("")}</div></div></section>` };
const comps = () => (site().components = site().components || []);
async function saveComponent(blockId){
  const b = findBlock(blockId); if (!b) return;
  const name = await ask(t("compName"), b.name || (BLOCKS[b.type] ? BLOCKS[b.type][lang] : "Component")); if (!name) return;
  snapshot(); comps().push({ id: uid(), name, type: b.type, html: b.html, global: false }); save(); renderComps();
}
function freshIds(html, oldId, newId){ return oldId ? html.split(oldId).join(newId) : html; }
function insertComp(c, index){
  const p = page(); snapshot(); const id = uid();
  const b = { id, type: "component", name: c.name, html: c.html, opts: {}, srcType: c.type, ...(c.global ? { compId: c.id } : {}) };
  if (index == null) { const i = p.blocks.findIndex(x => x.id === sel.block); index = i < 0 ? p.blocks.length : i + 1; }
  p.blocks.splice(index, 0, b); sel = Object.assign(sel, { block: id, el: null, multi: [] }); save(); render();
}
function renderComps(){
  const ul = $("#comps"); if (!ul) return; ul.innerHTML = ""; const list = comps(); $("#compEmpty").hidden = !!list.length;
  list.forEach(c => { const li = document.createElement("li"); li.draggable = true;
    li.innerHTML = `<button class="cn"></button><button class="b" aria-label="${t("delComp")}">✕</button>`;
    li.querySelector(".cn").textContent = `🧩 ${c.name}${c.global ? " · 🌐 " + t("global") : ""}`;
    li.querySelector(".cn").addEventListener("click", () => insertComp(c));
    li.querySelector(".b").addEventListener("click", async () => { if (!(await ask(t("confirmDelComp")(c.name)))) return; snapshot(); site().components = comps().filter(x => x !== c); site().pages.forEach(p => p.blocks.forEach(b => { if (b.compId === c.id) delete b.compId; })); save(); renderComps(); });
    li.addEventListener("dragstart", e => { e.dataTransfer.setData("text/plain", "comp:" + c.id); $("#drop").hidden = false; });
    li.addEventListener("dragend", () => { $("#drop").hidden = true; $("#dropLine").style.display = "none"; });
    ul.append(li); });
}
$("#drop").addEventListener("drop", e => { const d = e.dataTransfer.getData("text/plain"); if (!d.startsWith("comp:")) return; const c = comps().find(x => x.id === d.slice(5)); if (c) insertComp(c, dropIndex(e.clientY).i); });
function refreshCompButtons(){
  const b = sel.block && findBlock(sel.block); if (!b) return;
  const g = !!b.compId; $("#makeGlobal").hidden = g; $("#unlinkComp").hidden = !g; $("#allPages").hidden = !g; $("#globalNote").hidden = !g;
}
$("#saveComp").addEventListener("click", () => sel.block && saveComponent(sel.block));
$("#makeGlobal").addEventListener("click", async () => {
  const b = findBlock(sel.block); if (!b) return; const name = await ask(t("compName"), BLOCKS[b.type] ? BLOCKS[b.type][lang] : "Component"); if (!name) return;
  snapshot(); const c = { id: uid(), name, type: b.type, html: b.html, global: true }; comps().push(c); b.compId = c.id; save(); renderComps(); showEdit(); renderOutline();
});
$("#unlinkComp").addEventListener("click", () => { const b = findBlock(sel.block); if (!b) return; snapshot(); delete b.compId; save(); showEdit(); renderOutline(); });
$("#allPages").addEventListener("click", () => {
  const b = findBlock(sel.block); if (!b || !b.compId) return; snapshot();
  const top = /navbar/.test(b.srcType || b.type);
  site().pages.forEach(p => { if (p.blocks.some(x => x.compId === b.compId)) return; const nb = { ...JSON.parse(JSON.stringify(b)), id: uid() }; top ? p.blocks.unshift(nb) : p.blocks.push(nb); });
  save(); renderPages(); status("✓");
});
// keep global copies in sync whenever a linked block is edited
const _store = storeBlockHtml;
storeBlockHtml = function(wrapper){
  _store(wrapper);
  const b = wrapper && findBlock(wrapper.dataset.block); if (!b || !b.compId) return;
  const c = comps().find(x => x.id === b.compId); if (c) c.html = b.html;
  site().pages.forEach(p => p.blocks.forEach(x => { if (x !== b && x.compId === b.compId) x.html = b.html; }));
  save();
};
const _outline = renderOutline;
renderOutline = function(){ _outline(); const p = page(); $$("#outline li").forEach((li, i) => { const b = p.blocks[i]; if (!b) return; const nm = li.querySelector(".nm"); if (b.type === "component") nm.textContent = `🧩 ${b.name || "Component"}`; if (b.compId) nm.textContent += " 🌐"; }); };

/* ---------------------------------------------------------------- design variables → CSS; animation + grid CSS; export */
const COLOR_KEYS = ["secondary", "success", "danger", "warning", "info"];
const SECTION = { "": "", tight: "3rem", normal: "5rem", airy: "7rem" };
const _themeCss = themeCss;
themeCss = function(th){
  let css = _themeCss(th);
  const v = th.vars || {}, rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(","), ok = h => /^#[0-9a-f]{6}$/i.test(h || "");
  const root = [];
  COLOR_KEYS.forEach(k => { if (ok(v[k])) root.push(`--bs-${k}: ${v[k]};`, `--bs-${k}-rgb: ${rgb(v[k])};`); });
  if (ok(v.bodyBg)) root.push(`--bs-body-bg: ${v.bodyBg};`, `--bs-body-bg-rgb: ${rgb(v.bodyBg)};`);
  if (ok(v.bodyColor)) root.push(`--bs-body-color: ${v.bodyColor};`, `--bs-body-color-rgb: ${rgb(v.bodyColor)};`);
  (th.custom || []).forEach(({ name, value }) => { const n = String(name || "").replace(/[^a-z0-9-]/gi, ""); if (n && value) root.push(`--${n}: ${cleanStyle(value).replace(/[;{}]/g, "")};`); });
  if (root.length) css += `:root, [data-bs-theme] {\n  ${root.join("\n  ")}\n}\n`;
  COLOR_KEYS.forEach(k => { if (ok(v[k])) css += `.btn-${k} { --bs-btn-bg: ${v[k]}; --bs-btn-border-color: ${v[k]}; --bs-btn-hover-bg: ${shade(v[k], .88)}; --bs-btn-hover-border-color: ${shade(v[k], .85)}; --bs-btn-active-bg: ${shade(v[k], .8)}; }\n.btn-outline-${k} { --bs-btn-color: ${v[k]}; --bs-btn-border-color: ${v[k]}; --bs-btn-hover-bg: ${v[k]}; --bs-btn-hover-border-color: ${v[k]}; }\n`; });
  if (+th.container) css += `@media (min-width: 1200px) { .container { max-width: ${Math.max(900, Math.min(1600, +th.container))}px; } }\n`;
  if (SECTION[th.section]) css += `section.py-5, header.py-5 { padding-top: ${SECTION[th.section]} !important; padding-bottom: ${SECTION[th.section]} !important; }\n`;
  css += `@media (max-width: 767.98px) { .se-grid-stack { grid-template-columns: 1fr !important; } .se-grid-stack > * { grid-row: auto !important; grid-column: auto !important; } }
.se-anim { opacity: 0; }
.se-anim.se-in { animation: se-fade var(--se-dur, 700ms) cubic-bezier(.2,.7,.2,1) var(--se-delay, 0ms) both; }
.se-anim-up.se-in { animation-name: se-up; } .se-anim-left.se-in { animation-name: se-left; } .se-anim-right.se-in { animation-name: se-right; } .se-anim-zoom.se-in { animation-name: se-zoom; } .se-anim-flip.se-in { animation-name: se-flip; }
@keyframes se-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes se-up { from { opacity: 0; transform: translateY(32px); } to { opacity: 1; transform: none; } }
@keyframes se-left { from { opacity: 0; transform: translateX(-40px); } to { opacity: 1; transform: none; } }
@keyframes se-right { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: none; } }
@keyframes se-zoom { from { opacity: 0; transform: scale(.9); } to { opacity: 1; transform: none; } }
@keyframes se-flip { from { opacity: 0; transform: perspective(800px) rotateX(35deg); } to { opacity: 1; transform: none; } }
[class*="se-hover-"] { transition: transform .25s ease, box-shadow .25s ease; }
.se-hover-lift:hover { transform: translateY(-6px); box-shadow: 0 16px 40px rgba(0,0,0,.15); } .se-hover-grow:hover { transform: scale(1.04); } .se-hover-glow:hover { box-shadow: 0 0 0 4px rgba(var(--bs-primary-rgb),.25), 0 10px 30px rgba(var(--bs-primary-rgb),.35); } .se-hover-tilt:hover { transform: rotate(-1.5deg); }
@media (prefers-reduced-motion: reduce) { .se-anim { opacity: 1 !important; animation: none !important; } [class*="se-hover-"] { transition: none; } }
`;
  return css;
};
const ANIM_JS = `<script>(function(){var els=document.querySelectorAll('.se-anim');if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('se-in')});return}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('se-in');io.unobserve(e.target)}})},{threshold:.15});els.forEach(function(e){io.observe(e)})})();</script>`;
const _page = pageHtml;
pageHtml = function(s, p, o = {}){
  let h = _page(s, p, o);
  if (!o.forEditor && /\bse-anim\b/.test(h)) h = h.replace("</body>", `<noscript><style>.se-anim{opacity:1}</style></noscript>\n${ANIM_JS}\n</body>`);
  return h;
};
const _clean = cleanHtml;
cleanHtml = function(html){
  const tpl = document.createElement("template"); tpl.innerHTML = _clean(html);
  tpl.content.querySelectorAll("[data-se-hidden]").forEach(el => el.removeAttribute("data-se-hidden"));
  tpl.content.querySelectorAll(".se-msel,.se-hov,.se-in,.se-play").forEach(el => el.classList.remove("se-msel", "se-hov", "se-in", "se-play"));
  tpl.content.querySelectorAll("[class='']").forEach(el => el.removeAttribute("class"));
  return tpl.innerHTML;
};
// editor preview of animations: run them on demand
const PLAY_CSS = "";
function fillVars(){
  const th = site().theme; th.vars = th.vars || {}; th.custom = th.custom || [];
  const box = $("#colorVars"); box.innerHTML = "";
  [...COLOR_KEYS, "bodyBg", "bodyColor"].forEach(k => { const l = document.createElement("label"); l.className = "vrow"; l.innerHTML = `<span></span><span class="colorpair"><input type="color"><button type="button" aria-label="Clear">✕</button></span>`;
    l.firstChild.textContent = t("colorNames")[k]; const inp = l.querySelector("input"); inp.value = /^#[0-9a-f]{6}$/i.test(th.vars[k] || "") ? th.vars[k] : "#888888"; l.classList.toggle("unset", !th.vars[k]);
    inp.addEventListener("input", () => { th.vars[k] = inp.value; l.classList.remove("unset"); liveTheme(); }); inp.addEventListener("change", () => snapshot());
    l.querySelector("button").addEventListener("click", () => { snapshot(); delete th.vars[k]; fillVars(); liveTheme(); }); box.append(l); });
  $("#tCont").value = th.container || 1320; $("#oCont").textContent = th.container ? th.container : "1320";
  const ts = $("#tSection"); ts.innerHTML = ""; Object.entries({ "": t("groupDefault"), tight: lang === "sv" ? "Tätt" : "Tight", normal: lang === "sv" ? "Normalt" : "Normal", airy: lang === "sv" ? "Luftigt" : "Airy" }).forEach(([k, v]) => { const o = document.createElement("option"); o.value = k; o.textContent = v; ts.append(o); }); ts.value = th.section || "";
  const cv = $("#customVars"); cv.innerHTML = "";
  th.custom.forEach((v, i) => { const row = document.createElement("div"); row.className = "cvar"; row.innerHTML = `<span>--</span><input class="n" spellcheck="false" placeholder="brand-gap"><input class="v" spellcheck="false" placeholder="2rem"><button aria-label="remove">✕</button>`;
    row.querySelector(".n").value = v.name; row.querySelector(".v").value = v.value;
    row.querySelector(".n").addEventListener("change", e => { snapshot(); v.name = e.target.value.replace(/[^a-z0-9-]/gi, ""); e.target.value = v.name; liveTheme(); });
    row.querySelector(".v").addEventListener("change", e => { snapshot(); v.value = e.target.value; liveTheme(); });
    row.querySelector("button").addEventListener("click", () => { snapshot(); th.custom.splice(i, 1); fillVars(); liveTheme(); }); cv.append(row); });
}
function liveTheme(){ save(); const st = fd() && fd().getElementById("se-theme"); if (st) st.textContent = themeCss(site().theme) + PLAY_CSS; }
$("#tCont").addEventListener("input", e => { site().theme.container = +e.target.value; $("#oCont").textContent = e.target.value; liveTheme(); });
$("#tCont").addEventListener("change", () => snapshot());
$("#tSection").addEventListener("change", e => { snapshot(); site().theme.section = e.target.value; liveTheme(); });
$("#addVar").addEventListener("click", () => { snapshot(); site().theme.custom = site().theme.custom || []; site().theme.custom.push({ name: "my-var", value: "" }); fillVars(); });
const _fillTheme = fillTheme;
fillTheme = function(){ _fillTheme(); fillVars(); };

/* ---------------------------------------------------------------- tabs, render hooks, shortcuts, language */
const _switch = switchTab;
switchTab = function(name){ _switch(name); if (name === "layers") buildTree(); };
const _render = render;
render = function(){ sel.multi = []; _render(); renderComps(); };
const _renderLib = renderLib;
renderLib = function(){ _renderLib(); renderComps(); };
addEventListener("keydown", e => {
  if (e.target.closest && e.target.closest("input, textarea, select")) return;
  if (e.key.toLowerCase() === "i" && (e.ctrlKey || e.metaKey) && e.shiftKey) { e.preventDefault(); $("#inspectBtn").click(); }
});
UI.en.keyList.push(["Shift+click", "Select several elements"], ["Alt+click / 🔍", "Select any element (inspect)"], ["Right-click", "Element menu"], ["Ctrl+Shift+I", "Toggle inspect mode"]);
UI.sv.keyList.push(["Skift+klick", "Välj flera element"], ["Alt+klick / 🔍", "Välj valfritt element (inspektera)"], ["Högerklick", "Elementmeny"], ["Ctrl+Skift+I", "Inspektionsläge av/på"]);
buildCssFields();
const _apply = applyLang;
applyLang = function(){ _apply(); buildCssFields(); renderComps(); buildTree(); refreshPro(); fillVars(); };
// first paint with the new pieces
$$("[data-i18n]").forEach(e => { const v = t(e.dataset.i18n); if (typeof v === "string") e.textContent = v; });
$$("[data-i18n-aria]").forEach(e => { const v = t(e.dataset.i18nAria); if (typeof v === "string") e.setAttribute("aria-label", v); });
fillVars(); renderComps(); render();
window.__se.pro = { selectEl, targets, openCtx, buildTree, themeCss: () => themeCss(site().theme) };
})();

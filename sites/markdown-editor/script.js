const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const KEY = "md-editor:docs", ACTIVE = "md-editor:active", VIEW = "md-editor:view";
const ed = $("#editor"), pv = $("#preview");

const WELCOME = `# Welcome to the markdown editor

Write on the **left**, see the result on the *right*. Everything is saved in this browser.

## What works

- **Bold**, *italic*, ~~strikethrough~~ and \`inline code\`
- [Links](https://example.com) and plain URLs like https://example.com
- Nested lists
  - like this one
- Task lists:
  - [x] Build a parser
  - [ ] Write more notes

1. Numbered lists
2. Start where you want

> Block quotes can contain **formatting** too.

| Shortcut | Action |
|:---------|-------:|
| Ctrl+B   | Bold   |
| Ctrl+I   | Italic |
| Ctrl+K   | Link   |
| Ctrl+E   | Code   |

\`\`\`js
// fenced code blocks keep <html> as text
const greet = name => \`Hello, \${name}!\`;
\`\`\`

---

Tip: end a line with two spaces  
to force a line break.
`;

/* ---------- documents ---------- */
const uid = () => crypto.randomUUID?.() || String(Date.now() + Math.random());
let docs = load(), activeId = localStorage.getItem(ACTIVE);
if (!docs.find(d => d.id === activeId)) activeId = docs[0].id;
function load(){
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(d) && d.length) return d; } catch {}
  return [{ id: uid(), text: WELCOME, updated: Date.now() }];
}
let saveTimer = null;
function saveNow(){
  clearTimeout(saveTimer); saveTimer = null;
  try { localStorage.setItem(KEY, JSON.stringify(docs)); localStorage.setItem(ACTIVE, activeId); $("#saved").textContent = L("Saved"); }
  catch { $("#saved").textContent = L("⚠ Could not save (storage full?)"); }
}
function persist(){ clearTimeout(saveTimer); $("#saved").textContent = L("Saving…"); saveTimer = setTimeout(saveNow, 300); }
// never lose the last keystrokes when the tab is closed, reloaded or hidden
addEventListener("pagehide", () => { if (saveTimer) saveNow(); });
document.addEventListener("visibilitychange", () => { if (document.hidden && saveTimer) saveNow(); });
const active = () => docs.find(d => d.id === activeId);
const titleOf = d => (d.text.match(/^\s*#{1,6}\s+(.+)$/m)?.[1] || d.text.trim().split("\n")[0] || L("Untitled")).replace(/[*_`~#>\[\]]/g, "").trim().slice(0, 60) || L("Untitled");
const ago = t => { const s = (Date.now() - t) / 1000; return s < 60 ? L("just now") : s < 3600 ? L("{n} min ago", { n: Math.floor(s / 60) }) : s < 86400 ? L("{n} h ago", { n: Math.floor(s / 3600) }) : new Date(t).toLocaleDateString(KIT.lang === "sv" ? "sv-SE" : "en-GB", { day: "numeric", month: "short" }); };

function renderDocs(){
  const q = $("#filter").value.trim().toLowerCase(), ul = $("#docs"); ul.innerHTML = "";
  [...docs].sort((a, b) => b.updated - a.updated).filter(d => !q || d.text.toLowerCase().includes(q)).forEach(d => {
    const li = document.createElement("li"); li.className = d.id === activeId ? "on" : "";
    const open = document.createElement("button"); open.className = "open";
    const b = document.createElement("b"); b.textContent = titleOf(d);
    const sm = document.createElement("small"); sm.textContent = `${ago(d.updated)} · ${wordCount(d.text)} words`;
    open.append(b, sm); open.addEventListener("click", () => openDoc(d.id));
    const del = document.createElement("button"); del.className = "del"; del.textContent = "🗑"; del.setAttribute("aria-label", L("Delete {t}", { t: titleOf(d) }));
    del.addEventListener("click", () => deleteDoc(d.id));
    li.append(open, del); ul.append(li);
  });
}
function openDoc(id){
  activeId = id; ed.value = active().text; render(); renderDocs(); persist();
  if (matchMedia("(max-width:800px)").matches) $("#app").classList.add("side-hidden");
  ed.focus();
}
function newDoc(text = "# Untitled\n\n"){
  const d = { id: uid(), text, updated: Date.now() }; docs.push(d); openDoc(d.id);
  ed.setSelectionRange(2, 10);
}
let lastDeleted = null;
function deleteDoc(id){
  const d = docs.find(x => x.id === id);
  if (!confirm(L("Delete \"{t}\"? This cannot be undone.", { t: titleOf(d) }))) return;
  docs = docs.filter(x => x.id !== id);
  if (!docs.length) docs.push({ id: uid(), text: "# Untitled\n\n", updated: Date.now() });
  if (id === activeId) activeId = docs[0].id;
  openDoc(activeId); toast(L("Document deleted"));
}
$("#newDoc").addEventListener("click", () => newDoc());
$("#filter").addEventListener("input", renderDocs);
$("#toggleSide").addEventListener("click", () => $("#app").classList.toggle("side-hidden"));
if (matchMedia("(max-width:800px)").matches) $("#app").classList.add("side-hidden");

/* ---------- rendering ---------- */
const wordCount = t => (t.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) || []).length;
let renderQueued = false;
function render(){
  pv.innerHTML = Markdown.parse(ed.value).html;
  const words = wordCount(ed.value);
  $("#stats").textContent = L("{w} words · {c} characters · {m} min read", { w: words, c: ed.value.length, m: Math.max(1, Math.round(words / 200)) });
  document.title = `${titleOf(active())} · Markdown editor`;
}
ed.addEventListener("input", () => {
  const d = active(); d.text = ed.value; d.updated = Date.now(); persist();
  if (!renderQueued) { renderQueued = true; requestAnimationFrame(() => { renderQueued = false; render(); renderDocs(); }); }
});

/* scroll sync: keep the preview at the same relative position as the editor */
let syncing = false;
const sync = (from, to) => () => {
  if (syncing || $("#app").dataset.view !== "split") return;
  syncing = true;
  const max = from.scrollHeight - from.clientHeight;
  to.scrollTop = max > 0 ? (from.scrollTop / max) * (to.scrollHeight - to.clientHeight) : 0;
  requestAnimationFrame(() => syncing = false);
};
ed.addEventListener("scroll", sync(ed, pv));
pv.addEventListener("scroll", sync(pv, ed));

/* ---------- formatting commands ---------- */
function wrap(before, after = before, placeholder = "text"){
  const { selectionStart: s, selectionEnd: e, value } = ed;
  const sel = value.slice(s, e) || placeholder;
  // toggle off if already wrapped
  if (value.slice(s - before.length, s) === before && value.slice(e, e + after.length) === after) {
    ed.setRangeText(sel, s - before.length, e + after.length, "select");
  } else {
    ed.setRangeText(before + sel + after, s, e, "end");
    ed.setSelectionRange(s + before.length, s + before.length + sel.length);
  }
  changed();
}
function linePrefix(prefix, numbered = false){
  const { selectionStart: s, selectionEnd: e, value } = ed;
  const start = value.lastIndexOf("\n", s - 1) + 1, endIdx = value.indexOf("\n", e), end = endIdx < 0 ? value.length : endIdx;
  const lines = value.slice(start, end).split("\n");
  const allHave = lines.every((l, i) => l.startsWith(numbered ? `${i + 1}. ` : prefix));
  const next = lines.map((l, i) => allHave ? l.slice((numbered ? `${i + 1}. ` : prefix).length) : (numbered ? `${i + 1}. ` : prefix) + l.replace(/^(#{1,6}\s|>\s|[-*]\s(\[[ x]\]\s)?|\d+\.\s)/, ""));
  ed.setRangeText(next.join("\n"), start, end, "select"); changed();
}
function insertBlock(text, selectFrom, selectLen){
  const { selectionStart: s, value } = ed;
  const needsNL = s > 0 && value[s - 1] !== "\n" ? "\n\n" : "";
  ed.setRangeText(needsNL + text, s, ed.selectionEnd, "end");
  if (selectFrom != null) { const base = s + needsNL.length + selectFrom; ed.setSelectionRange(base, base + selectLen); }
  changed();
}
const commands = {
  h1: () => { const { selectionStart: s, value } = ed; const start = value.lastIndexOf("\n", s - 1) + 1; const m = value.slice(start).match(/^(#{0,6})\s?/); const lvl = m[1].length; const next = lvl >= 3 ? "" : "#".repeat(lvl + 1) + " "; ed.setRangeText(next, start, start + m[0].length, "end"); changed(); },
  bold: () => wrap("**"), italic: () => wrap("*"), strike: () => wrap("~~"), code: () => wrap("`", "`", "code"),
  link: () => { const { selectionStart: s, selectionEnd: e, value } = ed; const t = value.slice(s, e) || "link text"; const isUrl = /^https?:\/\//.test(t);
    ed.setRangeText(isUrl ? `[link text](${t})` : `[${t}](https://)`, s, e, "end");
    const pos = isUrl ? s + 1 : s + t.length + 3; ed.setSelectionRange(pos, pos + (isUrl ? 9 : 8)); changed(); },
  quote: () => linePrefix("> "), ul: () => linePrefix("- "), ol: () => linePrefix("", true), task: () => linePrefix("- [ ] "),
  codeblock: () => insertBlock("```js\ncode\n```\n", 6, 4),
  table: () => insertBlock("| Column | Column |\n|--------|--------|\n| Cell   | Cell   |\n", 2, 6),
  hr: () => insertBlock("---\n")
};
function changed(){ ed.dispatchEvent(new Event("input")); ed.focus(); }
$$("[data-cmd]").forEach(b => b.addEventListener("click", () => commands[b.dataset.cmd]()));

ed.addEventListener("keydown", e => {
  const mod = e.ctrlKey || e.metaKey;
  if (mod && !e.shiftKey && !e.altKey) {
    const map = { b: "bold", i: "italic", k: "link", e: "code" };
    if (map[e.key.toLowerCase()]) { e.preventDefault(); commands[map[e.key.toLowerCase()]](); return; }
  }
  if (e.key === "Tab") { // indent / outdent
    e.preventDefault();
    const { selectionStart: s, selectionEnd: en, value } = ed;
    const start = value.lastIndexOf("\n", s - 1) + 1;
    const block = value.slice(start, en);
    const next = e.shiftKey ? block.replace(/^ {1,2}/gm, "") : block.replace(/^/gm, "  ");
    ed.setRangeText(next, start, en, "end");
    if (s === en) { const p = Math.max(start, s + (next.length - block.length)); ed.setSelectionRange(p, p); }
    changed();
  }
  if (e.key === "Enter" && !e.shiftKey) { // continue lists and quotes
    const { selectionStart: s, value } = ed;
    const start = value.lastIndexOf("\n", s - 1) + 1, line = value.slice(start, s);
    const m = line.match(/^(\s*)([-*+] \[[ xX]\] |[-*+] |(\d+)([.)]) |> )/);
    if (!m) return;
    e.preventDefault();
    if (line.trim() === m[2].trim()) { ed.setRangeText("", start, s, "end"); changed(); return; } // empty item ends the list
    const marker = m[3] ? `${+m[3] + 1}${m[4]} ` : m[2].replace(/\[[xX]\]/, "[ ]");
    ed.setRangeText("\n" + m[1] + marker, s, ed.selectionEnd, "end"); changed();
  }
});
addEventListener("keydown", e => { if (e.altKey && e.key.toLowerCase() === "n") { e.preventDefault(); newDoc(); } });

/* ---------- view modes ---------- */
function setView(v){
  $("#app").dataset.view = v; localStorage.setItem(VIEW, v);
  $$("[data-view]").forEach(b => b.tagName === "BUTTON" && b.classList.toggle("on", b.dataset.view === v));
}
$$("button[data-view]").forEach(b => b.addEventListener("click", () => setView(b.dataset.view)));
setView(localStorage.getItem(VIEW) || "split");

/* ---------- import / export ---------- */
function toast(msg){ const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2000); }
const fileName = ext => (titleOf(active()).toLowerCase().replace(/[^\wÀ-ɏ]+/g, "-").replace(/^-|-$/g, "") || "note") + "." + ext;
function download(name, text, type){ const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }
function htmlDoc(){
  const title = Markdown.escape(titleOf(active()));
  return `<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title>
<style>body{font-family:system-ui,sans-serif;max-width:760px;margin:40px auto;padding:0 20px;line-height:1.7;color:#1b1f27}pre,code{background:#f4f5f7;border-radius:6px}pre{padding:12px;overflow:auto}code{padding:.1em .3em}blockquote{border-left:4px solid #a78bfa;margin:0;padding:.2em 1em;color:#555}table{border-collapse:collapse}th,td{border:1px solid #ddd;padding:6px 12px}img{max-width:100%}li.task{list-style:none}</style>
</head><body>\n${Markdown.parse(ed.value).html}\n</body></html>\n`;
}
$("#exportBtn").addEventListener("click", e => { const m = $("#exportMenu"); m.hidden = !m.hidden; e.currentTarget.setAttribute("aria-expanded", !m.hidden); });
document.addEventListener("click", e => { if (!e.target.closest(".menu")) { $("#exportMenu").hidden = true; $("#exportBtn").setAttribute("aria-expanded", "false"); } });
$$("[data-export]").forEach(b => b.addEventListener("click", async () => {
  $("#exportMenu").hidden = true;
  const kind = b.dataset.export;
  if (kind === "md") download(fileName("md"), ed.value, "text/markdown");
  if (kind === "html") download(fileName("html"), htmlDoc(), "text/html");
  if (kind === "copy") { try { await navigator.clipboard.writeText(Markdown.parse(ed.value).html); toast(L("HTML copied")); } catch { toast(L("Could not copy")); } }
  if (kind === "print") { const prev = $("#app").dataset.view; setView("preview"); setTimeout(() => { print(); setView(prev); }, 50); }
}));
$("#importFile").addEventListener("change", async e => {
  const f = e.target.files[0]; if (!f) return;
  if (f.size > 2_000_000) { toast(L("File is too large (max 2 MB)")); return; }
  newDoc(await f.text()); toast(`Imported ${f.name}`); e.target.value = "";
});
// drop a .md file anywhere
addEventListener("dragover", e => e.preventDefault());
addEventListener("drop", async e => { e.preventDefault(); const f = [...e.dataTransfer.files].find(f => /\.(md|markdown|txt)$/i.test(f.name) || f.type.startsWith("text/")); if (f) { newDoc(await f.text()); toast(`Imported ${f.name}`); } });

/* keep tabs in sync */
addEventListener("storage", e => { if (e.key === KEY) { docs = load(); if (!docs.find(d => d.id === activeId)) activeId = docs[0].id; if (document.activeElement !== ed) ed.value = active().text; render(); renderDocs(); } });

/* ---------- start ---------- */
ed.value = active().text;
render(); renderDocs();
KIT.i18n(window.I18N, () => { render(); renderDocs(); });

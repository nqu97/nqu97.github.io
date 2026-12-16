"use strict";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const KEY = "scratchpad:v1";
const LANGS = { js: "JavaScript", py: "Python", html: "HTML", css: "CSS", bash: "Shell", sql: "SQL", json: "JSON", text: "Plain text" };

/* ---------- storage: "tab" items in sessionStorage, the rest in localStorage ---------- */
const read = store => { try { const d = JSON.parse(store.getItem(KEY)); return Array.isArray(d) ? d : []; } catch { return []; } };
let items = [...read(localStorage), ...read(sessionStorage)];
function persist(){
  try {
    localStorage.setItem(KEY, JSON.stringify(items.filter(i => i.ttl !== "tab")));
    sessionStorage.setItem(KEY, JSON.stringify(items.filter(i => i.ttl === "tab")));
  } catch { toast(L("⚠ Could not save: storage is full.")); }
}
const uid = () => crypto.randomUUID?.() || String(Date.now() + Math.random());
const expiresAt = i => (i.pinned || i.ttl === "keep" || i.ttl === "tab") ? null : i.created + Number(i.ttl);
function purge(){
  const now = Date.now(), before = items.length;
  items = items.filter(i => { const e = expiresAt(i); return e === null || e > now; });
  if (items.length !== before) { persist(); return before - items.length; }
  return 0;
}

/* ---------- composer ---------- */
let kind = "note";
function setKind(k){
  kind = k;
  $$("[data-kind]").forEach(b => b.classList.toggle("on", b.dataset.kind === k));
  $(".composer").classList.toggle("snippet", k === "snippet");
  $("#langWrap").hidden = k !== "snippet";
  $("#body").placeholder = k === "snippet" ? L("Paste or write code… (Ctrl+Enter to save, Tab indents)") : L("Write a note… (Ctrl+Enter to save)");
  $("#body").spellcheck = k === "note";
}
$$("[data-kind]").forEach(b => b.addEventListener("click", () => { setKind(b.dataset.kind); $("#body").focus(); }));
$("#body").addEventListener("paste", () => setTimeout(() => {
  const g = Highlight.guess($("#body").value);
  if (g && kind === "note") { setKind("snippet"); $("#lang").value = g; $("#hint").textContent = L("Looks like {l}: switched to snippet.", { l: LANGS[g] }); }
  else if (g && kind === "snippet") { $("#lang").value = g; $("#hint").textContent = `Detected ${LANGS[g]}.`; }
}, 0));
$("#body").addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); save(); }
  if (e.key === "Tab" && kind === "snippet") { e.preventDefault(); e.target.setRangeText("  ", e.target.selectionStart, e.target.selectionEnd, "end"); }
});
$("#title").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); $("#body").focus(); } });
$("#save").addEventListener("click", save);
function save(){
  const body = $("#body").value;
  if (!body.trim()) { $("#hint").textContent = L("Write something first."); $("#body").focus(); return; }
  items.unshift({ id: uid(), kind, title: $("#title").value.trim(), body, lang: kind === "snippet" ? $("#lang").value : null, ttl: $("#ttl").value, created: Date.now(), pinned: false });
  persist(); $("#body").value = ""; $("#title").value = ""; $("#hint").textContent = L("Saved."); render(); $("#body").focus();
}

/* ---------- list ---------- */
let filter = "all";
$$("[data-f]").forEach(b => b.addEventListener("click", () => { filter = b.dataset.f; $$("[data-f]").forEach(x => x.classList.toggle("on", x === b)); render(); }));
$("#q").addEventListener("input", render);
const left = ms => { const m = Math.ceil(ms / 60000); return m < 60 ? L("{n} min", { n: m }) : m < 48 * 60 ? L("{n} h", { n: Math.round(m / 60) }) : L("{n} days", { n: Math.round(m / 1440) }); };
const ago = t => { const s = (Date.now() - t) / 1000; return s < 60 ? L("just now") : s < 3600 ? L("{n} min ago", { n: Math.floor(s / 60) }) : s < 86400 ? L("{n} h ago", { n: Math.floor(s / 3600) }) : new Date(t).toLocaleDateString(KIT.lang === "sv" ? "sv-SE" : "en-GB", { day: "numeric", month: "short" }); };
function expiryBadge(i){
  if (i.pinned) return [L("📌 pinned, kept"), ""];
  if (i.ttl === "keep") return [L("kept"), ""];
  if (i.ttl === "tab") return [L("until tab closes"), ""];
  const ms = expiresAt(i) - Date.now();
  return [L("⏳ {t} left", { t: left(ms) }), ms < 3600000 ? "soon" : ""];
}
// highlight search matches in text only (never inside tags); the query is escaped like the text was
function markText(html, q){
  if (!q) return html;
  const re = new RegExp(Highlight.escape(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
  return html.replace(/(^|>)([^<]+)/g, (m, a, txt) => a + txt.replace(re, x => `<mark>${x}</mark>`));
}

function render(){
  const q = $("#q").value.trim().toLowerCase();
  const list = items
    .filter(i => filter === "all" || (filter === "pinned" ? i.pinned : i.kind === filter))
    .filter(i => !q || (i.title + "\n" + i.body).toLowerCase().includes(q))
    .sort((a, b) => (b.pinned - a.pinned) || (b.created - a.created));
  const ul = $("#list"); ul.innerHTML = "";
  for (const i of list) ul.append(card(i, q));
  const empty = $("#empty"); empty.hidden = list.length > 0;
  empty.textContent = items.length ? L("Nothing matches.") : L("Nothing here yet. Jot something down above; it will clean itself up later.");
  const notes = items.filter(i => i.kind === "note").length, snips = items.length - notes, temp = items.filter(i => !i.pinned && i.ttl !== "keep").length;
  const pl = (n, w) => L(n === 1 ? `{n} ${w}` : `{n} ${w}s`, { n });
  $("#stats").innerHTML = `<span>${pl(notes, "note")}</span><span>${pl(snips, "snippet")}</span><span>${L("{n} temporary", { n: temp })}</span>`;
}
function card(i, q){
  const li = document.createElement("li");
  const [expText, soon] = expiryBadge(i);
  li.className = `item ${i.kind}${i.pinned ? " pinned" : ""}${soon ? " expiring" : ""}`;
  const head = document.createElement("div"); head.className = "item-head";
  const t = document.createElement("span"); t.className = "t"; t.textContent = i.title || (i.kind === "note" ? i.body.split("\n")[0].slice(0, 60) : L("Untitled snippet"));
  const badges = document.createElement("span"); badges.className = "acts";
  const mk = (txt, cls = "") => { const b = document.createElement("span"); b.className = "badge " + cls; b.textContent = txt; return b; };
  if (i.kind === "snippet") head.append(mk(LANGS[i.lang] || i.lang));
  head.prepend(t);
  head.append(mk(expText, "exp " + soon), mk(ago(i.created)));
  const acts = document.createElement("span"); acts.className = "acts";
  const btn = (label, title, fn) => { const b = document.createElement("button"); b.textContent = label; b.title = title; b.setAttribute("aria-label", title); b.addEventListener("click", fn); acts.append(b); };
  btn("📋", L("Copy"), async () => { try { await navigator.clipboard.writeText(i.body); toast(L("Copied")); } catch { toast(L("Copy failed: select the text instead")); } });
  btn(i.pinned ? "📌" : "📍", i.pinned ? L("Unpin (expire as set)") : L("Pin (keep forever)"), () => { i.pinned = !i.pinned; if (!i.pinned && i.ttl !== "keep" && i.ttl !== "tab") i.created = Date.now(); persist(); render(); });
  btn("✏️", L("Edit"), () => edit(li, i));
  btn("⧉", L("Duplicate"), () => { items.unshift({ ...i, id: uid(), created: Date.now(), pinned: false, title: (i.title || "") + (i.title ? L(" (copy)") : "") }); persist(); render(); });
  btn("🗑", L("Delete"), () => remove(i));
  head.append(acts);
  const body = document.createElement("div");
  if (i.kind === "snippet") { body.className = "item-body code"; body.innerHTML = markText(Highlight.highlight(i.body, i.lang), q); }
  else { body.className = "item-body clamp"; body.innerHTML = markText(Highlight.escape(i.body), q); }
  li.append(head, body);
  return li;
}
function edit(li, i){
  const body = li.querySelector(".item-body"), ta = document.createElement("textarea");
  ta.className = "edit"; ta.value = i.body; ta.setAttribute("aria-label", L("Edit content"));
  body.replaceWith(ta); ta.focus();
  const done = commit => { if (commit && ta.value.trim()) { i.body = ta.value; persist(); } render(); };
  ta.addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") done(true); if (e.key === "Escape") done(false); if (e.key === "Tab" && i.kind === "snippet") { e.preventDefault(); ta.setRangeText("  ", ta.selectionStart, ta.selectionEnd, "end"); } });
  ta.addEventListener("blur", () => done(true));
}
let undo = null;
function remove(i){
  const idx = items.indexOf(i); items.splice(idx, 1); persist(); render();
  undo = { i, idx };
  toast(L("Deleted"), L("Undo"), () => { if (!undo) return; items.splice(undo.idx, 0, undo.i); undo = null; persist(); render(); });
}

/* ---------- menu: export / import / clear ---------- */
$("#moreBtn").addEventListener("click", e => { const m = $("#moreMenu"); m.hidden = !m.hidden; e.currentTarget.setAttribute("aria-expanded", !m.hidden); });
document.addEventListener("click", e => { if (!e.target.closest(".menu")) { $("#moreMenu").hidden = true; $("#moreBtn").setAttribute("aria-expanded", "false"); } });
$("#exportBtn").addEventListener("click", () => {
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: "scratchpad", exported: new Date().toISOString(), items }, null, 2)], { type: "application/json" }));
  a.download = `scratchpad-${new Date().toISOString().slice(0, 10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
$("#importFile").addEventListener("change", async e => {
  const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  try {
    const data = JSON.parse(await f.text()), list = Array.isArray(data) ? data : data.items;
    if (!Array.isArray(list)) throw 0;
    const clean = list.filter(x => x && typeof x.body === "string").map(x => ({ id: uid(), kind: x.kind === "snippet" ? "snippet" : "note", title: String(x.title || "").slice(0, 120), body: x.body, lang: LANGS[x.lang] ? x.lang : (x.kind === "snippet" ? "text" : null), ttl: ["tab", "keep", "3600000", "86400000", "604800000"].includes(String(x.ttl)) ? String(x.ttl) : "86400000", created: Date.now(), pinned: !!x.pinned }));
    items = [...clean, ...items]; persist(); render(); toast(L("Imported {n} items", { n: clean.length }));
  } catch { toast(L("That file isn't a scratchpad export.")); }
});
$("#clearTemp").addEventListener("click", () => { const n = items.filter(i => !i.pinned && i.ttl !== "keep").length; if (!n || !confirm(L("Delete {n} temporary items?", { n }))) return; items = items.filter(i => i.pinned || i.ttl === "keep"); persist(); render(); toast(`Deleted ${n} items`); });
$("#clearAll").addEventListener("click", () => { if (!items.length || !confirm(L("Delete all {n} items? This can't be undone.", { n: items.length }))) return; items = []; persist(); render(); });

/* ---------- toast ---------- */
let toastTimer;
function toast(msg, action, fn){
  const t = $("#toast"); t.innerHTML = ""; t.append(msg);
  if (action) { const b = document.createElement("button"); b.textContent = action; b.addEventListener("click", () => { fn(); t.classList.remove("show"); }); t.append(b); }
  t.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), action ? 5000 : 2000);
}

/* ---------- keyboard, sync, timers ---------- */
addEventListener("keydown", e => { if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) { e.preventDefault(); $("#q").focus(); } });
addEventListener("storage", e => { if (e.key === KEY) { items = [...read(localStorage), ...read(sessionStorage)]; render(); } });
setInterval(() => { const n = purge(); if (n) toast(L("{n} item(s) expired and were deleted", { n })); render(); }, 30000);

const gone = purge();
setKind("note"); render();
KIT.i18n(window.I18N, () => { setKind(kind); render(); });
if (gone) toast(L("{n} expired item(s) cleaned up", { n: gone }));
window.__pad = { get items(){ return items; }, purge, render };

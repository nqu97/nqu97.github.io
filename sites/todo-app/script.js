const $ = s => document.querySelector(s);
const KEY = "todo-app:v1";
const PRIO = { high: 0, med: 1, low: 2 };
const PRIO_LABEL = { high: "High", med: "Medium", low: "Low" };

let todos = load();
let filter = "all";
let lastDeleted = null, undoTimer, justAdded = null;

function load(){
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(d)) return d; } catch {}
  return [
    { id: uid(), text: "Try adding a task above", done: false, prio: "med", due: "" },
    { id: uid(), text: "Double-click me to edit", done: false, prio: "low", due: "" },
    { id: uid(), text: "Check me off", done: true, prio: "high", due: "" }
  ];
}
function save(){ try { localStorage.setItem(KEY, JSON.stringify(todos)); } catch {} }
function uid(){ return crypto.randomUUID?.() || String(Date.now() + Math.random()); }
const todayISO = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };

function visible(){
  const q = $("#search").value.trim().toLowerCase();
  let list = todos.filter(t =>
    (filter === "all" || (filter === "done") === t.done) &&
    (!q || t.text.toLowerCase().includes(q)));
  const sort = $("#sort").value;
  if (sort === "due") list = [...list].sort((a, b) => (a.due || "9999") .localeCompare(b.due || "9999"));
  if (sort === "prio") list = [...list].sort((a, b) => PRIO[a.prio] - PRIO[b.prio]);
  return list;
}

function render(){
  const ul = $("#list"), list = visible(), today = todayISO();
  ul.innerHTML = "";
  for (const t of list) {
    const li = document.createElement("li");
    li.className = `item p-${t.prio}${t.done ? " done" : ""}${t.id === justAdded ? " new" : ""}`;
    li.dataset.id = t.id;
    li.draggable = $("#sort").value === "manual";

    const grip = document.createElement("span");
    grip.className = "grip"; grip.textContent = "⋮⋮"; grip.title = "Drag to reorder"; grip.setAttribute("aria-hidden", "true");

    const cb = document.createElement("input");
    cb.type = "checkbox"; cb.checked = t.done; cb.setAttribute("aria-label", `Mark "${t.text}" as done`);
    cb.addEventListener("change", () => update(t.id, { done: cb.checked }));

    const text = document.createElement("span");
    text.className = "text"; text.textContent = t.text; text.tabIndex = 0;
    text.addEventListener("dblclick", () => startEdit(li, t));
    text.addEventListener("keydown", e => { if (e.key === "Enter") startEdit(li, t); });

    const meta = document.createElement("span");
    meta.className = "meta";
    const prio = document.createElement("span"); prio.className = "prio"; prio.textContent = PRIO_LABEL[t.prio];
    meta.append(prio);
    if (t.due) {
      const due = document.createElement("span");
      due.className = "due" + (!t.done && t.due < today ? " overdue" : !t.done && t.due === today ? " today" : "");
      due.textContent = t.due === today ? "Today" : new Date(t.due + "T00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" });
      meta.append(due);
    }

    const del = document.createElement("button");
    del.className = "del"; del.textContent = "✕"; del.setAttribute("aria-label", `Delete "${t.text}"`);
    del.addEventListener("click", () => remove(t.id));

    li.append(grip, cb, text, meta, del);
    ul.append(li);
  }

  const done = todos.filter(t => t.done).length, left = todos.length - done;
  $("#count").textContent = `${left} left · ${done} done`;
  $("#bar").style.width = todos.length ? (done / todos.length) * 100 + "%" : "0";
  const empty = $("#empty");
  empty.hidden = list.length > 0;
  empty.textContent = todos.length === 0 ? "Nothing to do. Enjoy your day! 🎉" : "No tasks match this filter.";
  $("#clearDone").disabled = done === 0;
  $("#toggleAll").disabled = todos.length === 0;
}

function add(text, prio, due){
  text = text.trim();
  if (!text) return;
  const id = uid();
  todos.unshift({ id, text, done: false, prio, due });
  justAdded = id; save(); render(); justAdded = null;
}
function update(id, patch){
  const t = todos.find(x => x.id === id); if (!t) return;
  Object.assign(t, patch); save(); render();
}
function remove(id){
  const i = todos.findIndex(x => x.id === id); if (i < 0) return;
  lastDeleted = { item: todos[i], index: i };
  todos.splice(i, 1); save(); render();
  const btn = $("#undo"); btn.hidden = false;
  clearTimeout(undoTimer); undoTimer = setTimeout(() => { btn.hidden = true; lastDeleted = null; }, 6000);
}

function startEdit(li, t){
  const span = li.querySelector(".text");
  const input = document.createElement("input");
  input.className = "edit"; input.value = t.text; input.maxLength = 200; input.setAttribute("aria-label", "Edit task");
  span.replaceWith(input); input.focus(); input.select();
  let finished = false;
  const finish = commit => {
    if (finished) return; finished = true;
    const v = input.value.trim();
    if (commit && v) update(t.id, { text: v });
    else if (commit && !v) remove(t.id);
    else render();
  };
  input.addEventListener("keydown", e => { if (e.key === "Enter") finish(true); if (e.key === "Escape") finish(false); });
  input.addEventListener("blur", () => finish(true));
}

/* drag & drop reorder (manual sort only) */
let dragId = null;
$("#list").addEventListener("dragstart", e => { const li = e.target.closest(".item"); if (!li) return; dragId = li.dataset.id; li.classList.add("dragging"); e.dataTransfer.effectAllowed = "move"; });
$("#list").addEventListener("dragend", e => { e.target.closest(".item")?.classList.remove("dragging"); document.querySelectorAll(".over").forEach(x => x.classList.remove("over")); });
$("#list").addEventListener("dragover", e => { const li = e.target.closest(".item"); if (!li || !dragId) return; e.preventDefault(); document.querySelectorAll(".over").forEach(x => x.classList.remove("over")); li.classList.add("over"); });
$("#list").addEventListener("drop", e => {
  e.preventDefault();
  const li = e.target.closest(".item"); if (!li || !dragId || li.dataset.id === dragId) return;
  const from = todos.findIndex(t => t.id === dragId), [moved] = todos.splice(from, 1);
  const to = todos.findIndex(t => t.id === li.dataset.id);
  todos.splice(to + (from <= to ? 1 : 0), 0, moved);
  dragId = null; save(); render();
});

/* controls */
$("#addForm").addEventListener("submit", e => {
  e.preventDefault();
  add($("#newText").value, $("#newPrio").value, $("#newDue").value);
  $("#newText").value = ""; $("#newDue").value = ""; $("#newText").focus();
});
document.querySelectorAll("[data-filter]").forEach(b => b.addEventListener("click", () => {
  filter = b.dataset.filter;
  document.querySelectorAll("[data-filter]").forEach(x => x.classList.toggle("on", x === b));
  render();
}));
$("#search").addEventListener("input", render);
$("#sort").addEventListener("change", render);
$("#clearDone").addEventListener("click", () => { todos = todos.filter(t => !t.done); save(); render(); });
$("#toggleAll").addEventListener("click", () => { const all = todos.every(t => t.done); todos.forEach(t => t.done = !all); save(); render(); });
$("#undo").addEventListener("click", () => {
  if (!lastDeleted) return;
  todos.splice(lastDeleted.index, 0, lastDeleted.item); lastDeleted = null;
  $("#undo").hidden = true; save(); render();
});
addEventListener("keydown", e => {
  if (e.key === "/" && !["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) { e.preventDefault(); $("#newText").focus(); }
});
addEventListener("storage", e => { if (e.key === KEY) { todos = load(); render(); } });

$("#today").textContent = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
render();

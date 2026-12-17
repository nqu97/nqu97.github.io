const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
let sites = [];
function render(){
  const q = document.getElementById("q").value.toLowerCase();
  const list = sites.filter(s => [s.title, s.slug, ...(s.tags || [])].join(" ").toLowerCase().includes(q));
  document.getElementById("grid").innerHTML = list.length ? list.map(s => `
    <a class="card" href="${encodeURIComponent(s.slug)}/">
      <h2>${esc(s.title)}</h2><p>${esc(s.description)}</p>
      <div class="meta"><span class="tag status">${esc(s.status || "in progress")}</span>${(s.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join("")}${s.created ? `<span class="tag">${esc(s.created)}</span>` : ""}</div>
    </a>`).join("") : `<div class="empty">${sites.length ? "No sites match." : "No sites yet. Create one with <code>scripts/new-site.sh my-site \"My site\"</code>."}</div>`;
}
document.getElementById("q").oninput = render;
fetch("sites.json", { cache: "no-store" }).then(r => r.json()).then(d => { sites = d; render(); }).catch(() => render());

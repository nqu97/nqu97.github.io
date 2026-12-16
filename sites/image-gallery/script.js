const I18N = {
  sv:{title:"Galleri",back:"← Alla sidor",h:"🖼️ Galleri",sub:"Genererad konst (inga externa bilder) · lägg till egna foton också",filterA:"Filtrera på kategori",addPhotos:"＋ Lägg till foton",shuffle:"⤮ Blanda",size:"Storlek",sizeA:"Miniatyrstorlek",drop:"Släpp bilder för att lägga till dem",viewer:"Bildvisare",toggleFav:"Favorit på/av",download:"Ladda ner",close:"Stäng",prev:"Föregående bild",next:"Nästa bild",
    hint:"Klicka på en bild för att öppna · ← → för att bläddra · mellanslag för bildspel · F för favorit · dubbelklicka för att zooma · svep på pekskärm · uppladdade foton finns bara i den här fliken",
    all:"Alla",myPhotos:"Mina foton",open:"Öppna {t}",fav:"Favoritmarkera {t}",empty:"Inga bilder här än.",noFav:"Inga favoriter än. Tryck ♡ på en bild.",favs:"Favoriter",startShow:"Starta bildspel",pauseShow:"Pausa bildspel"},
  en:{title:"Image gallery",back:"← All sites",h:"🖼️ Gallery",sub:"Generated artwork (no external images) · add your own photos too",filterA:"Filter by category",addPhotos:"＋ Add photos",shuffle:"⤮ Shuffle",size:"Size",sizeA:"Thumbnail size",drop:"Drop images to add them",viewer:"Image viewer",toggleFav:"Toggle favorite",download:"Download",close:"Close",prev:"Previous image",next:"Next image",
    hint:"Click an image to open · ← → to navigate · Space for slideshow · F to favorite · double-click to zoom · swipe on touch · uploaded photos stay in this tab only",
    all:"All",myPhotos:"My photos",open:"Open {t}",fav:"Favorite {t}",empty:"No images here yet.",noFav:"No favorites yet. Tap ♡ on an image.",favs:"Favorites",startShow:"Start slideshow",pauseShow:"Pause slideshow"}
};
const tr = (k, v) => KIT.t(k, v);
const CATSV = { Sunset: "Solnedgång", Ocean: "Hav", Forest: "Skog", Neon: "Neon" };
const catName = c => c === "All" ? tr("all") : c === "My photos" ? tr("myPhotos") : KIT.lang === "sv" ? (CATSV[c] || c) : c;
const $ = s => document.querySelector(s);
const FAV_KEY = "image-gallery:favs";

/* ---------- generated artwork (SVG data URLs, deterministic by seed) ---------- */
function rng(seed){ return () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296; }
const PALETTES = {
  Sunset: [["#ff7e5f", "#feb47b"], ["#f83600", "#f9d423"], ["#ee0979", "#ff6a00"]],
  Ocean: [["#2193b0", "#6dd5ed"], ["#0f2027", "#2c5364"], ["#1cb5e0", "#000851"]],
  Forest: [["#134e5e", "#71b280"], ["#0b3d0b", "#a8e063"], ["#3a6073", "#16222a"]],
  Neon: [["#fc00ff", "#00dbde"], ["#7f00ff", "#e100ff"], ["#f953c6", "#b91d73"]]
};
function artwork(seed, category){
  const r = rng(seed), [c1, c2] = PALETTES[category][Math.floor(r() * 3)];
  const w = 600, h = [400, 600, 800, 750, 450][Math.floor(r() * 5)];
  let shapes = "";
  const n = 6 + Math.floor(r() * 10);
  for (let i = 0; i < n; i++) {
    const x = r() * w, y = r() * h, s = 20 + r() * 180, o = (0.08 + r() * 0.35).toFixed(2), fill = r() > .5 ? "#fff" : "#000";
    const kind = Math.floor(r() * 3);
    if (kind === 0) shapes += `<circle cx="${x|0}" cy="${y|0}" r="${s|0}" fill="${fill}" fill-opacity="${o}"/>`;
    else if (kind === 1) shapes += `<rect x="${x|0}" y="${y|0}" width="${s|0}" height="${(s*0.6)|0}" rx="${(s/6)|0}" fill="${fill}" fill-opacity="${o}" transform="rotate(${(r()*90)|0} ${x|0} ${y|0})"/>`;
    else shapes += `<path d="M0 ${(y)|0} Q ${(w/2)|0} ${(y - s)|0} ${w} ${(y + s/2)|0}" stroke="${fill}" stroke-opacity="${o}" stroke-width="${(2 + r()*10)|0}" fill="none"/>`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/>${shapes}</svg>`;
  return { src: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg), w, h };
}
const TITLES = ["Drift", "Echo", "Bloom", "Static", "Tide", "Ember", "Halo", "Fold", "Pulse", "Grain", "Orbit", "Vapor", "Glow", "Ridge", "Swell", "Lumen", "Moss", "Prism", "Dusk", "Shore"];
let images = [];
let id = 0;
Object.keys(PALETTES).forEach((cat, ci) => {
  for (let i = 0; i < 5; i++) {
    const seed = ci * 100 + i * 7 + 3, a = artwork(seed, cat);
    images.push({ id: "g" + id++, title: `${TITLES[(ci * 5 + i) % TITLES.length]} ${i + 1}`, category: cat, ...a });
  }
});

/* ---------- state ---------- */
let favs = new Set(JSON.parse(localStorage.getItem(FAV_KEY) || "[]"));
let filter = "All", favOnly = false, current = -1, slideshow = null;
const saveFavs = () => localStorage.setItem(FAV_KEY, JSON.stringify([...favs]));
const visible = () => images.filter(i => (filter === "All" || i.category === filter) && (!favOnly || favs.has(i.id)));

/* ---------- grid ---------- */
function renderFilters(){
  const cats = ["All", ...new Set(images.map(i => i.category))];
  $("#filters").innerHTML = "";
  for (const c of cats) {
    const b = document.createElement("button");
    b.className = c === filter ? "on" : "";
    b.textContent = catName(c);
    const count = document.createElement("small");
    count.textContent = c === "All" ? images.length : images.filter(i => i.category === c).length;
    b.append(count);
    b.addEventListener("click", () => { filter = c; renderFilters(); renderGrid(); });
    $("#filters").append(b);
  }
}
function renderGrid(){
  const grid = $("#grid"), list = visible();
  grid.innerHTML = "";
  list.forEach((img, i) => {
    const tile = document.createElement("div");
    tile.className = "tile"; tile.tabIndex = 0; tile.setAttribute("role", "button");
    tile.setAttribute("aria-label", tr("open", { t: img.title }));
    tile.style.animationDelay = Math.min(i * 25, 400) + "ms";
    const im = document.createElement("img");
    im.src = img.src; im.alt = img.title; im.loading = "lazy"; im.decoding = "async";
    if (img.w && img.h) { im.width = img.w; im.height = img.h; }
    const cap = document.createElement("span"); cap.className = "cap"; cap.textContent = img.title;
    const badge = document.createElement("span"); badge.className = "badge"; badge.textContent = catName(img.category);
    const fav = document.createElement("button");
    fav.className = "fav" + (favs.has(img.id) ? " on" : ""); fav.textContent = favs.has(img.id) ? "♥" : "♡";
    fav.setAttribute("aria-label", tr("fav", { t: img.title })); fav.setAttribute("aria-pressed", favs.has(img.id));
    fav.addEventListener("click", e => { e.stopPropagation(); toggleFav(img.id); });
    tile.append(im, badge, cap, fav);
    tile.addEventListener("click", () => openAt(i));
    tile.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(i); } });
    grid.append(tile);
  });
  const empty = $("#empty");
  empty.hidden = list.length > 0;
  empty.textContent = favOnly ? tr("noFav") : tr("empty");
}
function toggleFav(imgId){
  favs.has(imgId) ? favs.delete(imgId) : favs.add(imgId);
  saveFavs(); renderGrid(); if ($("#lightbox").open) updateLightbox();
}

/* ---------- lightbox ---------- */
const lb = $("#lightbox"), lbImg = $("#lbImg");
function openAt(i){ current = i; buildThumbs(); updateLightbox(); if (!lb.open) lb.showModal(); }
function buildThumbs(){
  const t = $("#lbThumbs"); t.innerHTML = "";
  visible().forEach((img, i) => {
    const th = document.createElement("img");
    th.src = img.src; th.alt = ""; th.loading = "lazy";
    th.addEventListener("click", () => { current = i; updateLightbox(); });
    t.append(th);
  });
}
function updateLightbox(){
  const list = visible(); if (!list.length) return closeLb();
  current = (current + list.length) % list.length;
  const img = list[current];
  lbImg.classList.remove("zoom"); lbImg.classList.add("loading");
  lbImg.onload = () => lbImg.classList.remove("loading");
  lbImg.src = img.src; lbImg.alt = img.title;
  $("#lbCap").textContent = `${img.title} · ${catName(img.category)}`;
  $("#lbCount").textContent = `${current + 1} / ${list.length}`;
  const f = $("#lbFav"); f.textContent = favs.has(img.id) ? "♥" : "♡"; f.classList.toggle("on", favs.has(img.id));
  const dl = $("#lbDownload"); dl.href = img.src; dl.download = img.title.replace(/\s+/g, "-").toLowerCase() + (img.src.startsWith("data:image/svg") ? ".svg" : "");
  [...$("#lbThumbs").children].forEach((th, i) => th.classList.toggle("on", i === current));
  $("#lbThumbs").children[current]?.scrollIntoView({ block: "nearest", inline: "center" });
  [list[current + 1], list[current - 1]].forEach(n => { if (n) new Image().src = n.src; }); // preload neighbours
}
const step = d => { current += d; updateLightbox(); };
function closeLb(){ stopShow(); lb.close(); }
function startShow(){ slideshow = setInterval(() => step(1), 2500); $("#lbPlay").textContent = "⏸"; $("#lbPlay").setAttribute("aria-label", tr("pauseShow")); }
function stopShow(){ clearInterval(slideshow); slideshow = null; $("#lbPlay").textContent = "▶"; $("#lbPlay").setAttribute("aria-label", tr("startShow")); }

$("#lbPrev").addEventListener("click", () => step(-1));
$("#lbNext").addEventListener("click", () => step(1));
$("#lbClose").addEventListener("click", closeLb);
$("#lbPlay").addEventListener("click", () => slideshow ? stopShow() : startShow());
$("#lbFav").addEventListener("click", () => toggleFav(visible()[current].id));
lb.addEventListener("close", stopShow);
lb.addEventListener("click", e => { if (e.target === lb || e.target === $("#lbStage")) closeLb(); });
lbImg.addEventListener("dblclick", () => lbImg.classList.toggle("zoom"));
lb.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") step(1);
  else if (e.key === "ArrowLeft") step(-1);
  else if (e.key === " ") { e.preventDefault(); slideshow ? stopShow() : startShow(); }
  else if (e.key.toLowerCase() === "f") toggleFav(visible()[current].id);
});
let touchX = null;
$("#lbStage").addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
$("#lbStage").addEventListener("touchend", e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX; touchX = null;
  if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
});

/* ---------- toolbar ---------- */
$("#favOnly").addEventListener("click", e => { favOnly = !favOnly; e.currentTarget.setAttribute("aria-pressed", favOnly); favLabel(); renderGrid(); });
function favLabel(){ $("#favOnly").textContent = (favOnly ? "♥ " : "♡ ") + tr("favs"); }
$("#shuffle").addEventListener("click", () => { for (let i = images.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [images[i], images[j]] = [images[j], images[i]]; } renderGrid(); });
$("#size").addEventListener("input", e => document.documentElement.style.setProperty("--size", e.target.value + "px"));

/* ---------- uploads (kept in memory for this tab) ---------- */
function addFiles(files){
  const imgs = [...files].filter(f => f.type.startsWith("image/"));
  imgs.forEach(f => images.unshift({ id: "u" + id++, title: f.name.replace(/\.[^.]+$/, ""), category: "My photos", src: URL.createObjectURL(f) }));
  if (imgs.length) { filter = "My photos"; renderFilters(); renderGrid(); }
}
$("#upload").addEventListener("change", e => { addFiles(e.target.files); e.target.value = ""; });
let dragDepth = 0;
addEventListener("dragenter", e => { if ([...e.dataTransfer.types].includes("Files")) { dragDepth++; $("#drop").hidden = false; } });
addEventListener("dragleave", () => { if (--dragDepth <= 0) { dragDepth = 0; $("#drop").hidden = true; } });
addEventListener("dragover", e => e.preventDefault());
addEventListener("drop", e => { e.preventDefault(); dragDepth = 0; $("#drop").hidden = true; addFiles(e.dataTransfer.files); });

KIT.i18n(I18N, () => { favLabel(); renderFilters(); renderGrid(); });

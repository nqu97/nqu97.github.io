"use strict";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
let lang = "sv"; try { lang = (localStorage.getItem("kit-lang") || localStorage.getItem("is-lang")) || "sv"; } catch (e) {}
const L = (sv, en) => lang === "sv" ? sv : en;
const nf = (n, d = 0) => new Intl.NumberFormat(lang === "sv" ? "sv-SE" : "en-GB", { maximumFractionDigits: d }).format(n);

const T = {
 sv:{back:"← Alla sidor",nGlobe:"Globen",nNum:"Siffror",nScale:"Skala",nLayers:"Lager",nJourney:"Resan",kicker:"Ett 3D-uppslag",h1:"Hur stort är internet?",lead:"Internet är inget moln – det är hundratals undervattenskablar, tusentals datacenter och miljarder enheter som pratar samma språk. Dra i globen för att snurra den, scrolla för att zooma och klicka på en nod.",spin:"Rotera",packets:"Datapaket",labelsT:"Namn",globeNote:"Illustrativt urval av knutpunkter och kabelvägar – inte exakta rutter.",numH:"Internet i siffror",numP:"Avrundade uppskattningar från offentliga källor (ITU, TeleGeography, IDC m.fl.). Olika källor ger olika siffror.",liveH:"Sedan du öppnade sidan …",scaleH:"Utforska skalan",scaleP:"Dra reglaget från en enda byte till all data som finns. Varje kub i 3D-vyn är 1000 gånger större än den förra.",medium:"Lagra på",layH:"Internets lager",layP:"All trafik packas i lager, som kuvert i kuvert. Klicka på ett lager.",jH:"Resan när du öppnar en webbsida",jPlay:"▶ Spela upp",dist:"Avstånd till servern",more:"📚 Vill du läsa mer? Öppna nätverksdokumentationen (IP, DNS, ISP:er, P2P, säkerhet …)",foot:"Siffrorna är avrundade uppskattningar och ändras hela tiden. Gjord som en övningssida."},
 en:{back:"← All sites",nGlobe:"Globe",nNum:"Numbers",nScale:"Scale",nLayers:"Layers",nJourney:"Journey",kicker:"A 3D explainer",h1:"How big is the Internet?",lead:"The internet is not a cloud – it is hundreds of undersea cables, thousands of data centres and billions of devices speaking the same language. Drag the globe to spin it, scroll to zoom and click a node.",spin:"Rotate",packets:"Data packets",labelsT:"Labels",globeNote:"Illustrative selection of hubs and cable paths – not exact routes.",numH:"The Internet in numbers",numP:"Rounded estimates from public sources (ITU, TeleGeography, IDC and others). Different sources give different figures.",liveH:"Since you opened this page …",scaleH:"Explore the scale",scaleP:"Drag the slider from a single byte to all the data there is. Each cube in the 3D view is 1000 times bigger than the previous one.",medium:"Store on",layH:"The layers of the Internet",layP:"All traffic is packed in layers, like envelopes inside envelopes. Click a layer.",jH:"The journey when you open a web page",jPlay:"▶ Play",dist:"Distance to the server",more:"📚 Want to read more? Open the network documentation (IP, DNS, ISPs, P2P, security …)",foot:"The figures are rounded estimates and change all the time. Made as a practice site."}};

/* ================= 3D globe ================= */
const HUBS = [
 ["Stockholm",59.3,18.1,"Netnod – Nordens stora knutpunkt där näten utbyter trafik.","Netnod – a major Nordic exchange point where networks swap traffic."],
 ["London",51.5,-0.1,"LINX och kablar till Nordamerika och Afrika.","LINX and cables to North America and Africa."],
 ["Amsterdam",52.4,4.9,"AMS-IX – en av världens största internetknutpunkter.","AMS-IX – one of the world's largest internet exchanges."],
 ["Frankfurt",50.1,8.7,"DE-CIX – mätt i trafik en av de största knutpunkterna i världen.","DE-CIX – by traffic one of the largest exchanges in the world."],
 ["Marseille",43.3,5.4,"Landningsplats för många kablar mellan Europa, Afrika och Asien.","Landing point for many cables between Europe, Africa and Asia."],
 ["New York",40.7,-74,"Kablar över Atlanten landar längs USA:s östkust.","Transatlantic cables land along the US east coast."],
 ["Ashburn",39,-77.5,"Ett av världens tätaste datacenterområden.","One of the densest data-centre areas in the world."],
 ["Miami",25.8,-80.2,"Port mellan Nord- och Sydamerika.","Gateway between North and South America."],
 ["Fortaleza",-3.7,-38.5,"Brasiliens kabelport mot USA, Europa och Afrika.","Brazil's cable gateway to the US, Europe and Africa."],
 ["São Paulo",-23.5,-46.6,"IX.br – Latinamerikas största trafikutbyte.","IX.br – Latin America's largest traffic exchange."],
 ["Lagos",6.5,3.4,"Västafrikas växande nav för kablar och datacenter.","West Africa's growing hub for cables and data centres."],
 ["Cape Town",-33.9,18.4,"Kablar runt Afrikas västra och östra kust.","Cables along Africa's west and east coasts."],
 ["Cairo",30,31.2,"Många Europa–Asien-kablar passerar Egypten och Röda havet.","Many Europe–Asia cables pass Egypt and the Red Sea."],
 ["Dubai",25.2,55.3,"Mellanösterns nav mellan Europa och Asien.","The Middle East hub between Europe and Asia."],
 ["Mumbai",19.1,72.9,"Indiens största landningsplats för undervattenskablar.","India's largest landing point for undersea cables."],
 ["Singapore",1.35,103.8,"Sydostasiens kabelnav med tät datacenterklustring.","South-East Asia's cable hub with dense data centres."],
 ["Hong Kong",22.3,114.2,"Viktig knutpunkt mellan Kina och resten av Asien.","Key junction between China and the rest of Asia."],
 ["Tokyo",35.7,139.7,"Kablar över Stilla havet till USA:s västkust.","Cables across the Pacific to the US west coast."],
 ["Sydney",-33.9,151.2,"Australiens länkar till Asien och USA.","Australia's links to Asia and the US."],
 ["Los Angeles",34,-118.2,"Västkustens port mot Asien och Oceanien.","The west coast gateway to Asia and Oceania."],
 ["Seattle",47.6,-122.3,"Moln- och kabelnav i nordvästra USA.","Cloud and cable hub in the north-western US."]];
const CABLES = [["New York","London"],["Ashburn","Frankfurt"],["New York","Amsterdam"],["Miami","São Paulo"],["Miami","Fortaleza"],["Fortaleza","Marseille"],["Fortaleza","Lagos"],["London","Lagos"],["Lagos","Cape Town"],["Cape Town","Mumbai"],["Marseille","Cairo"],["Cairo","Dubai"],["Dubai","Mumbai"],["Mumbai","Singapore"],["Singapore","Hong Kong"],["Hong Kong","Tokyo"],["Tokyo","Los Angeles"],["Tokyo","Seattle"],["Singapore","Sydney"],["Sydney","Los Angeles"],["Hong Kong","Los Angeles"],["Stockholm","Frankfurt"],["Stockholm","Amsterdam"],["Amsterdam","London"],["Frankfurt","Marseille"],["Ashburn","Miami"],["Ashburn","Los Angeles"],["Seattle","Ashburn"],["New York","Ashburn"],["Singapore","Marseille"]];
const vec = (lat, lon) => { const p = lat * Math.PI / 180, l = lon * Math.PI / 180; return [Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)]; };
const hubV = Object.fromEntries(HUBS.map(h => [h[0], vec(h[1], h[2])]));
const arcs = CABLES.map(([a, b], i) => { const A = hubV[a], B = hubV[b], om = Math.acos(Math.max(-1, Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2]))), pts = [];
  for (let k = 0; k <= 48; k++) { const t = k / 48, s = Math.sin(om), wa = Math.sin((1 - t) * om) / s, wb = Math.sin(t * om) / s, h = 1 + Math.sin(Math.PI * t) * om * .06; pts.push([(A[0] * wa + B[0] * wb) * h, (A[1] * wa + B[1] * wb) * h, (A[2] * wa + B[2] * wb) * h]); }
  return { pts, ph: Math.random(), sp: .12 + Math.random() * .12, hue: i % 3 }; });
const dots = Array.from({ length: 1400 }, (_, i) => { const y = 1 - (i + .5) / 700, r = Math.sqrt(1 - y * y), th = i * 2.39996; return [Math.cos(th) * r, y, Math.sin(th) * r]; });
const gcv = $("#globeCv"), gx = gcv.getContext("2d");
let yaw = -0.3, pitch = 0.45, zoomG = 1, gW = 0, sel = null, dragging = null, vyaw = 0;
function rot([x, y, z]){ const cy = Math.cos(yaw), sy = Math.sin(yaw), x1 = x * cy + z * sy, z1 = -x * sy + z * cy, cp = Math.cos(pitch), sp = Math.sin(pitch); return [x1, y * cp - z1 * sp, y * sp + z1 * cp]; }
function sizeG(){ const r = gcv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); gW = r.width; gcv.width = gW * d; gcv.height = gW * d; gx.setTransform(d, 0, 0, d, 0, 0); }
function proj(v){ const R = gW * .38 * zoomG, [x, y, z] = rot(v); return [gW / 2 + x * R, gW / 2 - y * R, z]; }
let lastT = performance.now();
function drawGlobe(now){
  const dt = Math.min(50, now - lastT) / 1000; lastT = now;
  if (!dragging) { if ($("#spin").checked) yaw += dt * .12; yaw += vyaw; vyaw *= .94; }
  const R = gW * .38 * zoomG, c = gW / 2; gx.clearRect(0, 0, gW, gW);
  const halo = gx.createRadialGradient(c, c, R * .9, c, c, R * 1.35); halo.addColorStop(0, "#36d1ff33"); halo.addColorStop(1, "#36d1ff00"); gx.fillStyle = halo; gx.beginPath(); gx.arc(c, c, R * 1.35, 0, 7); gx.fill();
  const body = gx.createRadialGradient(c - R * .35, c - R * .35, R * .1, c, c, R); body.addColorStop(0, "#14305e"); body.addColorStop(1, "#060d22"); gx.fillStyle = body; gx.beginPath(); gx.arc(c, c, R, 0, 7); gx.fill();
  for (const d of dots) { const [sx, sy, z] = proj(d); if (z < 0) continue; gx.fillStyle = `rgba(120,170,255,${.12 + z * .35})`; gx.fillRect(sx, sy, 1.4, 1.4); }
  gx.lineWidth = 1.2;
  for (const a of arcs) {
    const P = a.pts.map(proj), col = ["54,209,255", "176,107,255", "78,240,168"][a.hue];
    for (let k = 1; k < P.length; k++) { const z = (P[k][2] + P[k - 1][2]) / 2; gx.strokeStyle = `rgba(${col},${z > 0 ? .25 + z * .5 : .05})`; gx.beginPath(); gx.moveTo(P[k - 1][0], P[k - 1][1]); gx.lineTo(P[k][0], P[k][1]); gx.stroke(); }
    if ($("#packets").checked) { a.ph = (a.ph + dt * a.sp) % 1; for (const off of [0, .5]) { const f = ((a.ph + off) % 1) * (P.length - 1), i = Math.floor(f), p = P[i]; if (p[2] > -.1) { gx.fillStyle = `rgb(${col})`; gx.shadowColor = `rgb(${col})`; gx.shadowBlur = 8; gx.beginPath(); gx.arc(p[0], p[1], 2.4, 0, 7); gx.fill(); gx.shadowBlur = 0; } } }
  }
  gx.font = "11px system-ui"; 
  for (const h of HUBS) { const [sx, sy, z] = proj(hubV[h[0]]); if (z < 0) continue; const on = sel === h[0]; gx.fillStyle = on ? "#fff" : "#ffd36e"; gx.beginPath(); gx.arc(sx, sy, on ? 5 : 3.2, 0, 7); gx.fill(); if (on) { gx.strokeStyle = "#fff"; gx.beginPath(); gx.arc(sx, sy, 10 + Math.sin(now / 200) * 2, 0, 7); gx.stroke(); } if ($("#labels").checked && z > .25) { gx.fillStyle = `rgba(230,236,250,${Math.min(1, z * 1.4)})`; gx.fillText(h[0], sx + 6, sy - 5); } }
  requestAnimationFrame(drawGlobe);
}
gcv.addEventListener("pointerdown", e => { dragging = { x: e.clientX, y: e.clientY, moved: 0 }; gcv.setPointerCapture(e.pointerId); });
gcv.addEventListener("pointermove", e => { if (!dragging) return; const dx = e.clientX - dragging.x, dy = e.clientY - dragging.y; dragging.moved += Math.abs(dx) + Math.abs(dy); yaw += dx * .008; pitch = Math.max(-1.3, Math.min(1.3, pitch + dy * .008)); vyaw = dx * .0015; dragging.x = e.clientX; dragging.y = e.clientY; });
gcv.addEventListener("pointerup", e => { const d = dragging; dragging = null; if (!d || d.moved > 6) return; const r = gcv.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top; let best = null, bd = 18;
  for (const h of HUBS) { const [sx, sy, z] = proj(hubV[h[0]]); if (z < 0) continue; const dd = Math.hypot(sx - mx, sy - my); if (dd < bd) { bd = dd; best = h; } } sel = best ? best[0] : null; showHub(); });
gcv.addEventListener("wheel", e => { e.preventDefault(); zoomG = Math.max(.6, Math.min(1.9, zoomG * (e.deltaY < 0 ? 1.08 : .93))); }, { passive: false });
function showHub(){ const h = HUBS.find(h => h[0] === sel); if (!h) { $("#hubInfo").innerHTML = ""; return; } const links = CABLES.filter(c => c.includes(h[0])).map(c => c[0] === h[0] ? c[1] : c[0]);
  $("#hubInfo").innerHTML = `<b>${h[0]}</b> · ${Math.abs(h[1]).toFixed(1)}°${h[1] >= 0 ? "N" : "S"} ${Math.abs(h[2]).toFixed(1)}°${h[2] >= 0 ? "E" : "W"}<br>${L(h[3], h[4])}<br><small>${L("Förbindelser i modellen", "Links in the model")}: ${links.join(", ")}</small>`; }

/* ================= numbers + live counters ================= */
const STATS = () => [
 ["≈ 5,5 " + L("miljarder", "billion"), L("människor använder internet", "people use the internet"), L("ungefär 2 av 3 på jorden (ITU, 2024)", "about 2 in 3 people on Earth (ITU, 2024)")],
 ["≈ 18 " + L("miljarder", "billion"), L("uppkopplade IoT-prylar", "connected IoT devices"), L("kameror, sensorer, klockor, bilar …", "cameras, sensors, watches, cars …")],
 ["≈ 1,1 " + L("miljarder", "billion"), L("webbplatser", "websites"), L("men bara runt 200 miljoner är aktiva", "but only around 200 million are active")],
 ["≈ 360 " + L("miljoner", "million"), L("registrerade domännamn", "registered domain names"), L(".com är störst", ".com is the largest")],
 ["≈ 1,4 " + L("miljoner km", "million km"), L("undervattenskabel", "of undersea cable"), L("hundratals kablar, ~35 varv runt jorden", "hundreds of cables, ~35 times around Earth")],
 ["≈ 10 000+", L("datacenter", "data centres"), L("från små serverrum till hallar stora som fotbollsplaner", "from small rooms to halls the size of football pitches")],
 ["≈ 175 ZB", L("all data i världen", "all data in the world"), L("IDC:s prognos för 2025 (1 ZB = 10²¹ byte)", "IDC forecast for 2025 (1 ZB = 10²¹ bytes)")],
 ["4,3 " + L("miljarder", "billion"), L("IPv4-adresser – slut sedan länge", "IPv4 addresses – long since used up"), L("IPv6 har 3,4 × 10³⁸ adresser", "IPv6 has 3.4 × 10³⁸ addresses")]];
const RATES = () => [
 [150e12, "bytes", L("data skickad över internet", "data sent over the internet")],
 [4.2e6, "", L("e-postmeddelanden (mest skräppost)", "emails (mostly spam)")],
 [9.8e4, "", L("sökningar på Google", "Google searches")],
 [8.3, "h", L("timmar video uppladdat till YouTube", "hours of video uploaded to YouTube")]];
const start = performance.now();
function human(b){ const u = ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"]; let i = 0; while (b >= 1000 && i < u.length - 1) { b /= 1000; i++; } return nf(b, b < 10 ? 2 : b < 100 ? 1 : 0) + " " + u[i]; }
function renderStats(){ $("#stats").innerHTML = STATS().map(([v, l, s]) => `<div class="stat"><b>${v.replace(/,/g, lang === "sv" ? "," : ".")}</b><span>${l}</span><small>${s}</small></div>`).join(""); }
function tickLive(){ const s = (performance.now() - start) / 1000; $("#live").innerHTML = RATES().map(([r, u, l]) => `<div><b>${u === "bytes" ? human(r * s) : u === "h" ? nf(r * s, 0) + " h" : nf(r * s)}</b><span>${l}</span></div>`).join(""); }
setInterval(tickLive, 250);

/* ================= scale explorer ================= */
const EX = () => ({0: L("En bokstav", "One letter"), 3: L("Ett kort mejl i ren text (~1 KB)", "A short plain-text email (~1 KB)"), 6: L("En hel roman i ren text (~1 MB)", "A whole novel in plain text (~1 MB)"), 7: L("Ett foto från mobilen (~3–10 MB)", "A phone photo (~3–10 MB)"), 9: L("En film i HD (~1–5 GB)", "An HD film (~1–5 GB)"), 12: L("Disken i en vanlig laptop (~1 TB)", "A typical laptop disk (~1 TB)"), 15: L("Ungefär 200 000 HD-filmer", "About 200,000 HD films"), 18: L("Ungefär 2 timmar av all världens internettrafik", "About 2 hours of all the world's internet traffic"), 21: L("Ungefär 2,5 månader av all internettrafik", "About 2.5 months of all internet traffic"), 23: L("I närheten av all data som finns (~175 ZB, 2025)", "Close to all data that exists (~175 ZB, 2025)"), 24: L("Mer än all data mänskligheten har skapat", "More than all data humanity has created")});
const MEDIA = () => [["dvd", "DVD (4,7 GB)", 4.7e9, 1.2e-3], ["bd", "Blu-ray (25 GB)", 25e9, 1.2e-3], ["sd", "microSD (1 TB)", 1e12, 1e-3], ["hdd", L("Hårddisk 3,5″ (20 TB)", "3.5″ hard drive (20 TB)"), 20e12, 26.1e-3], ["a4", L("A4-papper med text (~2 KB)", "A4 page of text (~2 KB)"), 2e3, 1e-4], ["fd", L("Diskett (1,44 MB)", "Floppy disk (1.44 MB)"), 1.44e6, 3.3e-3]];
const REFS = () => [[330, L("Eiffeltornet", "the Eiffel Tower")], [8849, "Mount Everest"], [4e5, L("ISS omloppsbana", "the ISS orbit")], [3.844e8, L("avståndet till månen", "the distance to the Moon")], [1.496e11, L("avståndet till solen", "the distance to the Sun")], [4.5e12, L("avståndet till Neptunus", "the distance to Neptune")], [9.461e15, L("ett ljusår", "one light-year")]];
function dur(s){ if (s < 1) return nf(s * 1000, 0) + " ms"; const u = [[31557600, L("år", "years")], [86400, L("dygn", "days")], [3600, "h"], [60, "min"], [1, "s"]]; for (const [d, n] of u) if (s >= d) return nf(s / d, s / d < 10 ? 1 : 0) + " " + n; }
function len(m){ return m < 1 ? nf(m * 1000, 1) + " mm" : m < 1000 ? nf(m, 1) + " m" : nf(m / 1000, m < 1e5 ? 1 : 0) + " km"; }
function renderScale(){
  const e = +$("#mag").value, b = 10 ** e, ex = EX(); let k = e; while (!(k in ex)) k--;
  $("#magOut").textContent = human(b) + ` (10^${e} B)`; $("#magEx").textContent = (k === e ? "" : "≥ ") + ex[k];
  const m = MEDIA().find(x => x[0] === $("#medium").value) || MEDIA()[0], n = Math.ceil(b / m[2]), h = n * m[3], refs = REFS(); let ref = null; for (const r of refs) if (h >= r[0] * .5) ref = r;
  $("#cmp").innerHTML = [[L("Antal", "Count"), nf(n)], [L("Höjd om de staplas", "Height if stacked"), len(h)], [L("Jämförelse", "Comparison"), ref ? `${nf(h / ref[0], h / ref[0] < 10 ? 1 : 0)} × ${ref[1]}` : "–"], [L("Nedladdning, 100 Mbit/s", "Download at 100 Mbit/s"), dur(b * 8 / 1e8)], [L("Nedladdning, 10 Gbit/s", "Download at 10 Gbit/s"), dur(b * 8 / 1e10)]].map(([a, v]) => `<tr><td>${a}</td><td>${v}</td></tr>`).join("");
}
const ccv = $("#cubeCv"), cc = ccv.getContext("2d"); let cW = 0, cAng = 0;
function sizeC(){ const r = ccv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); cW = r.width; ccv.width = cW * d; ccv.height = cW * d; cc.setTransform(d, 0, 0, d, 0, 0); }
function drawCubes(){
  cAng += .006; const e = +$("#mag").value, lvl = Math.floor(e / 3), units = ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"], frac = (e % 3) / 3;
  cc.clearRect(0, 0, cW, cW); const S = cW * .26, c = cW / 2, ca = Math.cos(cAng), sa = Math.sin(cAng), tilt = .5;
  const P = (x, y, z) => { const x1 = x * ca + z * sa, z1 = -x * sa + z * ca, y1 = y * Math.cos(tilt) - z1 * Math.sin(tilt), z2 = y * Math.sin(tilt) + z1 * Math.cos(tilt), f = 3 / (3 + z2 * .6); return [c + x1 * S * f, c - y1 * S * f, z2]; };
  const box = (s, ox, oy, oz, col, w) => { const v = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]].map(([x, y, z]) => P(ox + x * s, oy + y * s, oz + z * s)); cc.strokeStyle = col; cc.lineWidth = w; cc.beginPath(); [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(([a, b]) => { cc.moveTo(v[a][0], v[a][1]); cc.lineTo(v[b][0], v[b][1]); }); cc.stroke(); };
  for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) for (let k = 0; k < 10; k++) { const [sx, sy, z] = P(-.9 + i * .2, -.9 + j * .2, -.9 + k * .2); cc.fillStyle = `rgba(54,209,255,${.18 + (1 - z) * .12})`; cc.fillRect(sx - 1, sy - 1, 2, 2); }
  box(.1, -.9, -.9, -.9, "#4ef0a8", 2); box(1, 0, 0, 0, "#36d1ff", 2);
  const g = 1 + frac * 9; if (frac > 0) box(g > 9.5 ? 1 : g / 10, 0, 0, 0, "#b06bff88", 1);
  cc.fillStyle = "#e6ecfa"; cc.font = "600 15px system-ui"; cc.textAlign = "center";
  cc.fillText(`1 ${units[Math.min(8, lvl + 1)] || "YB"} = 1000 × ${units[lvl]}`, c, cW - 16);
  const [lx, ly] = P(-.9, -.75, -.9); cc.fillStyle = "#4ef0a8"; cc.font = "12px system-ui"; cc.textAlign = "left"; cc.fillText("1 " + units[lvl], lx + 8, ly);
  requestAnimationFrame(drawCubes);
}
$("#mag").oninput = renderScale; $("#medium").onchange = renderScale;

/* ================= layers ================= */
const LAYERS = () => [
 ["#b06bff", L("Applikation", "Application"), "HTTP · HTTPS · DNS · SMTP · WebSocket", L("Det du faktiskt ser: webbsidor, mejl, video och appar. Här ber webbläsaren om en sida och servern svarar.", "What you actually see: web pages, email, video and apps. Here the browser asks for a page and the server answers."), L("DNS översätter namn som example.com till IP-adresser – som en telefonkatalog.", "DNS turns names like example.com into IP addresses – like a phone book.")],
 ["#7b7bff", L("Säkerhet", "Security"), "TLS 1.3 · QUIC-kryptering", L("Krypterar trafiken så att ingen på vägen kan läsa eller ändra den. Hänglåset i webbläsaren betyder att TLS används.", "Encrypts traffic so nobody along the way can read or change it. The padlock in the browser means TLS is in use."), L("Idag är den stora majoriteten av all webbtrafik krypterad.", "Today the vast majority of web traffic is encrypted.")],
 ["#36d1ff", "Transport", "TCP · UDP · QUIC", L("Delar data i segment, numrerar dem och ser till att allt kommer fram i rätt ordning – eller skickar snabbt utan garanti (UDP) för t.ex. samtal och spel.", "Splits data into segments, numbers them and makes sure everything arrives in order – or sends fast without guarantees (UDP) for calls and games."), L("Portnummer (t.ex. 443) talar om vilket program på datorn som ska få paketet.", "Port numbers (e.g. 443) tell which program on the computer gets the packet.")],
 ["#4ef0a8", L("Nätverk", "Network"), "IPv4 · IPv6 · BGP", L("Varje paket får en avsändar- och mottagaradress. Routrar skickar det hopp för hopp mot målet; BGP är hur näten berättar för varandra vilka vägar som finns.", "Each packet gets a source and destination address. Routers forward it hop by hop; BGP is how networks tell each other which routes exist."), L("Internet består av över 70 000 självständiga nät (autonoma system) som samarbetar.", "The internet is made of over 70,000 independent networks (autonomous systems) working together.")],
 ["#ffd36e", L("Länk & fysiskt", "Link & physical"), "Ethernet · Wi-Fi · 5G · " + L("fiber · kopparkabel", "fibre · copper"), L("Bitarna blir ljuspulser i fiber, radiovågor i luften eller elektriska signaler i koppar. Undervattenskablar bär nästan all trafik mellan kontinenter.", "Bits become light pulses in fibre, radio waves in the air or electrical signals in copper. Undersea cables carry almost all traffic between continents."), L("En modern undervattenskabel kan bära hundratals terabit per sekund.", "A modern undersea cable can carry hundreds of terabits per second.")]];
let layerSel = 0;
function renderLayers(){
  const ls = LAYERS(); $("#stack").innerHTML = ls.map((l, i) => `<button class="layer${i === layerSel ? " on" : ""}" data-i="${i}" style="top:${i * 58}px;background:linear-gradient(135deg,${l[0]}cc,${l[0]}55);--glow:${l[0]};transform:rotateX(58deg) rotateZ(-28deg) translateZ(${(ls.length - i) * 6 + (i === layerSel ? 34 : 0)}px)">${l[1]}</button>`).join("");
  const l = ls[layerSel]; $("#layInfo").innerHTML = `<h3>${layerSel + 1}. ${l[1]}</h3><div class="tags">${l[2].split(" · ").map(x => `<span>${x}</span>`).join("")}</div><p>${l[3]}</p><p class="muted">💡 ${l[4]}</p>`;
}
$("#stack").onclick = e => { const b = e.target.closest(".layer"); if (b) { layerSel = +b.dataset.i; renderLayers(); } };

/* ================= journey ================= */
const DISTS = () => [[2, L("Samma stad (~2 ms)", "Same city (~2 ms)")], [12, L("Samma land (~12 ms)", "Same country (~12 ms)")], [35, L("Inom Europa (~35 ms)", "Within Europe (~35 ms)")], [110, L("Europa → USA (~110 ms)", "Europe → US (~110 ms)")], [300, L("Europa → Australien (~300 ms)", "Europe → Australia (~300 ms)")]];
const STEPS = rtt => [
 [L("DNS-uppslag", "DNS lookup"), L("Datorn frågar en DNS-server vilken IP-adress namnet har (ofta redan cachat).", "The computer asks a DNS server for the name's IP address (often already cached)."), Math.min(rtt, 20) + 5],
 [L("TCP-handslag", "TCP handshake"), L("SYN → SYN-ACK → ACK: datorn och servern kommer överens om att prata.", "SYN → SYN-ACK → ACK: computer and server agree to talk."), rtt],
 [L("TLS-kryptering", "TLS encryption"), L("Nycklar utbyts och serverns certifikat kontrolleras.", "Keys are exchanged and the server's certificate is checked."), rtt + 4],
 [L("HTTP-förfrågan", "HTTP request"), L("GET / skickas; servern (eller en CDN-nod nära dig) bygger svaret.", "GET / is sent; the server (or a CDN node near you) builds the response."), rtt + 30],
 [L("Hämta filer", "Fetch files"), L("HTML, CSS, JavaScript och bilder laddas, ofta parallellt.", "HTML, CSS, JavaScript and images load, often in parallel."), rtt * 2 + 60],
 [L("Rendera", "Render"), L("Webbläsaren bygger sidan och ritar pixlarna på skärmen.", "The browser builds the page and paints the pixels."), 50]];
let jTimer = null;
function renderJourney(active = -1){
  const rtt = +$("#jDist").value, st = STEPS(rtt), tot = st.reduce((a, s) => a + s[2], 0);
  $("#jList").innerHTML = st.map((s, i) => `<li class="${i < active ? "done" : i === active ? "on" : ""}"><div><b>${s[0]}</b><span>${s[1]}</span></div><em>${nf(s[2])} ms</em></li>`).join("");
  $("#jTotal").textContent = `${L("Totalt ungefär", "Total roughly")} ${nf(tot)} ms – ${L("ljuset i fiber färdas ca 200 000 km/s, så avståndet sätter en gräns som ingen teknik kan slå.", "light in fibre travels about 200,000 km/s, so distance sets a limit no technology can beat.")}`;
}
$("#jPlay").onclick = () => { clearTimeout(jTimer); const st = STEPS(+$("#jDist").value); let i = 0; const go = () => { renderJourney(i); if (i < st.length) jTimer = setTimeout(() => { i++; go(); }, Math.max(350, Math.min(1400, st[i].at || st[i][2] * 4))); }; go(); };
$("#jDist").onchange = () => { clearTimeout(jTimer); renderJourney(); };

/* ================= i18n ================= */
function applyLang(){
  document.documentElement.lang = lang; document.title = T[lang].h1;
  $$("[data-t]").forEach(e => e.textContent = T[lang][e.dataset.t]);
  $$(".langs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === lang));
  const mv = $("#medium").value || "dvd"; $("#medium").innerHTML = MEDIA().map(m => `<option value="${m[0]}">${m[1]}</option>`).join(""); $("#medium").value = mv;
  const dv = $("#jDist").value || "110"; $("#jDist").innerHTML = DISTS().map(d => `<option value="${d[0]}">${d[1]}</option>`).join(""); $("#jDist").value = dv;
  $("[data-t=more]").href = lang === "en" ? "../internet-docs/en.html" : "../internet-docs/";
  renderStats(); tickLive(); renderScale(); renderLayers(); renderJourney(); showHub();
}
$$(".langs button").forEach(b => b.onclick = () => { lang = b.dataset.l; try { localStorage.setItem("is-lang", lang); localStorage.setItem("kit-lang", lang); } catch (e) {} applyLang(); });
addEventListener("resize", () => { sizeG(); sizeC(); });
sizeG(); sizeC(); applyLang(); requestAnimationFrame(drawGlobe); requestAnimationFrame(drawCubes);

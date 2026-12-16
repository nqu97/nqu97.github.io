"use strict";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const STR = {
  en: { back: "← All sites", eyebrow: "UI mockups", title: "Interfaces for every dimension", lead: "What would an app screen look like if it only had a point, a line, a plane, depth, or a fourth direction to work with? Five mockups of one imaginary app, “Hop”, each one designed for its dimension. Try them: they're clickable.", kitShort: "UI kit",
    d0h: "0D: a single point", d0p: "No space at all, just one place. The only thing a point can do is change state: on or off, this colour or that. Our watch shows the whole app as one dot.", d0n1: "One input: tap. One output: state.", d0n2: "Real-world cousin: a status LED or a notification light.", d0aria: "Toggle the point", d0on: "Ready to hop", d0off: "Tap the point",
    d1h: "1D: a single line", d1p: "Now there's one direction: forward and back. Everything must sit in a row, so the line becomes a scrubber through destinations. No stacking, no side-by-side.", d1n1: "Navigation is only previous / next (or ← →).", d1n2: "Real-world cousin: a progress bar, a ticker, a volume slider.", d1aria: "Destinations on a line",
    d2h: "2D: a flat screen", d2p: "Width and height let us use grids, cards and tab bars: the UI we use every day. Things can sit beside each other and above each other, but never in front.", d2n1: "Cards are picked by position: row and column.", d2n2: "Tap a card to select a destination.",
    appName: "Hop", greet: "Where to today?", tabHome: "Home", tabTrips: "Trips", tabMe: "Me",
    d3h: "3D: depth and layers", d3p: "With depth, screens can stack in front of each other. Menus can float above content, and you can pull layers apart to see how they're built.", d3n1: "Turn on “explode” to see the three layers.", d3n2: "Real-world cousin: AR headsets and parallax effects.", l1: "Content", l1s: "the map", l2: "Controls", l2s: "buttons float here", l3: "Alerts", l3s: "always on top", explode: "Explode layers",
    d4h: "4D: slices through a fourth direction", d4p: "A 4D object can't be shown whole on a flat screen, so the UI shows one 3D slice at a time and a slider for the fourth coordinate, w. Move it and things appear, grow, shrink and vanish, just like a sphere passing through a flat world.", d4n1: "Drag the w slider and watch the blobs change size.", d4n2: "A 4D ball crossing our space would look like a ball that grows and then shrinks away.", wSlider: "w position",
    kit: "UI kit", kitP: "Shared colours and parts used by all five mockups.", kBtn: "Hop now", kGhost: "Later",
    fine: "These are design mockups: nothing here is a real product.",
    dests: [["🪐","Ringworld","1D · 3 min"],["🌌","Deep field","2D · 12 min"],["🧊","Cube city","3D · 6 min"],["🌀","Tesseract","4D · ? min"],["🌋","Ember","2D · 20 min"],["🌊","Tide","3D · 9 min"]] },
  sv: { back: "← Alla sidor", eyebrow: "UI-mockups", title: "Gränssnitt för varje dimension", lead: "Hur skulle en appskärm se ut om den bara hade en punkt, en linje, ett plan, djup eller en fjärde riktning att jobba med? Fem mockups av en påhittad app, ”Hop”, var och en designad för sin dimension. Testa dem: de är klickbara.", kitShort: "UI-kit",
    d0h: "0D: en enda punkt", d0p: "Inget utrymme alls, bara en plats. Det enda en punkt kan göra är att byta läge: på eller av, den här färgen eller den. Vår klocka visar hela appen som en prick.", d0n1: "En inmatning: tryck. En utmatning: läge.", d0n2: "Verklig släkting: en statuslampa eller notislampa.", d0aria: "Växla punkten", d0on: "Redo att hoppa", d0off: "Tryck på punkten",
    d1h: "1D: en enda linje", d1p: "Nu finns en riktning: framåt och bakåt. Allt måste ligga på rad, så linjen blir en spolare genom resmål. Inget staplat, inget bredvid.", d1n1: "Navigering är bara föregående / nästa (eller ← →).", d1n2: "Verklig släkting: förloppsindikator, nyhetsremsa, volymreglage.", d1aria: "Resmål på en linje",
    d2h: "2D: en platt skärm", d2p: "Bredd och höjd ger oss rutnät, kort och flikrader: gränssnittet vi använder varje dag. Saker kan ligga bredvid och ovanför varandra, men aldrig framför.", d2n1: "Kort väljs efter position: rad och kolumn.", d2n2: "Tryck på ett kort för att välja resmål.",
    appName: "Hop", greet: "Vart ska vi idag?", tabHome: "Hem", tabTrips: "Resor", tabMe: "Jag",
    d3h: "3D: djup och lager", d3p: "Med djup kan skärmar ligga framför varandra. Menyer kan sväva över innehållet, och man kan dra isär lagren för att se hur de är byggda.", d3n1: "Slå på ”sprängvy” för att se de tre lagren.", d3n2: "Verklig släkting: AR-glasögon och parallax-effekter.", l1: "Innehåll", l1s: "kartan", l2: "Kontroller", l2s: "knappar svävar här", l3: "Varningar", l3s: "alltid överst", explode: "Sprängvy",
    d4h: "4D: skivor genom en fjärde riktning", d4p: "Ett 4D-föremål kan inte visas helt på en platt skärm, så gränssnittet visar en 3D-skiva i taget och ett reglage för den fjärde koordinaten, w. Flytta det så dyker saker upp, växer, krymper och försvinner, precis som ett klot som passerar genom en platt värld.", d4n1: "Dra w-reglaget och se klumparna ändra storlek.", d4n2: "Ett 4D-klot som passerar genom vårt rum skulle se ut som ett klot som växer och sedan krymper bort.", wSlider: "w-läge",
    kit: "UI-kit", kitP: "Gemensamma färger och delar som alla fem mockups använder.", kBtn: "Hoppa nu", kGhost: "Senare",
    fine: "Det här är designmockups: inget här är en riktig produkt.",
    dests: [["🪐","Ringvärld","1D · 3 min"],["🌌","Djupfält","2D · 12 min"],["🧊","Kubstaden","3D · 6 min"],["🌀","Tesserakt","4D · ? min"],["🌋","Glöd","2D · 20 min"],["🌊","Tidvatten","3D · 9 min"]] }
};
let lang = (localStorage.getItem("kit-lang") || localStorage.getItem("dui:lang")) || ((navigator.language || "").toLowerCase().startsWith("sv") ? "sv" : "en");
const t = k => STR[lang][k];

/* 0D */
let on0 = false;
$("#dot0").addEventListener("click", () => { on0 = !on0; $("#dot0").classList.toggle("on", on0); $("#dot0").setAttribute("aria-pressed", on0); render0(); });
const render0 = () => $("#s0label").textContent = on0 ? t("d0on") : t("d0off");

/* 1D */
let pos1 = 2;
for (let i = 0; i < 6; i++) { const s = document.createElement("span"); s.setAttribute("role", "option"); $("#line").append(s); }
function render1(){ $$("#line span").forEach((s, i) => { s.classList.toggle("on", i === pos1); s.setAttribute("aria-selected", i === pos1); s.setAttribute("aria-label", t("dests")[i][1]); });
  const d = t("dests")[pos1]; $("#s1cap").textContent = `${pos1 + 1}/6 · ${d[0]} ${d[1]}`; }
const move1 = k => { pos1 = (pos1 + k + 6) % 6; render1(); };
$("#s1prev").addEventListener("click", () => move1(-1)); $("#s1next").addEventListener("click", () => move1(1));
$("#line").addEventListener("keydown", e => { if (e.key === "ArrowLeft") { e.preventDefault(); move1(-1); } if (e.key === "ArrowRight") { e.preventDefault(); move1(1); } });

/* 2D */
let sel2 = 0;
function render2(){ $("#cards").innerHTML = ""; t("dests").forEach(([i, n, m], k) => { const b = document.createElement("button"); b.className = "card" + (k === sel2 ? " sel" : ""); b.setAttribute("aria-pressed", k === sel2);
  b.innerHTML = `<i>${i}</i><b></b><small></small>`; b.querySelector("b").textContent = n; b.querySelector("small").textContent = m; b.addEventListener("click", () => { sel2 = k; render2(); }); $("#cards").append(b); }); }

/* 3D */
$("#explode").addEventListener("change", e => $("#s3").classList.toggle("ex", e.target.checked));
let tilt = 0; (function spin(){ if (!matchMedia("(prefers-reduced-motion: reduce)").matches) { tilt += .15; $("#stack").style.transform = `rotateX(55deg) rotateZ(${-35 + Math.sin(tilt / 30) * 12}deg)`; } requestAnimationFrame(spin); })();

/* 4D: 4D balls; each slice at w shows a 3D ball of radius sqrt(R² - (w - w0)²) */
const BALLS = [{ x: 30, y: 45, w: 25, r: 28, c: "#7c9cff", n: "🪐" }, { x: 65, y: 35, w: 55, r: 24, c: "#ff7cc8", n: "🌀" }, { x: 50, y: 70, w: 80, r: 30, c: "#5ef0c0", n: "🧊" }];
for (let i = 0; i < 40; i++) $("#timeline").append(document.createElement("i"));
BALLS.forEach(b => { const d = document.createElement("div"); d.className = "blob"; d.textContent = b.n; $("#slice").append(d); b.el = d; });
function render4(){ const w = +$("#w").value; $("#wval").textContent = "w = " + (w / 100).toFixed(2);
  BALLS.forEach(b => { const q = b.r * b.r - (w - b.w) ** 2, r = q > 0 ? Math.sqrt(q) : 0;
    Object.assign(b.el.style, { left: `calc(${b.x}% - ${r}%)`, top: `calc(${b.y}% - ${r * 1.33}%)`, width: r * 2 + "%", height: r * 2.66 + "%", opacity: r ? 1 : 0, background: `radial-gradient(circle at 35% 35%, #fff, ${b.c} 45%, transparent 72%)` }); });
  $$("#timeline i").forEach((el, i) => el.classList.toggle("on", Math.abs(i / 39 * 100 - w) < 2)); }
$("#w").addEventListener("input", render4);

/* kit */
[["--a", "#7c9cff"], ["--b", "#ff7cc8"], ["--c", "#5ef0c0"], ["--d", "#ffd36e"], ["--card", "#151529"]].forEach(([n, v]) => { const s = document.createElement("div"); s.className = "sw"; s.style.background = v; if (n === "--card") s.style.color = "#eef0ff"; s.textContent = `${n} ${v}`; $("#swatches").append(s); });

function applyLang(){
  document.documentElement.lang = lang; document.title = t("title");
  $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  render0(); render1(); render2(); render4();
}
$$("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("dui:lang", lang); localStorage.setItem("kit-lang", lang); applyLang(); }));
applyLang();

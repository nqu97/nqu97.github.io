"use strict";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const NS = "http://www.w3.org/2000/svg";
const NODES = [
  { id: "wallet", x: 100, y: 70, ico: "👛" }, { id: "sign", x: 360, y: 70, ico: "✍️" }, { id: "broadcast", x: 620, y: 70, ico: "📡" }, { id: "mempool", x: 880, y: 70, ico: "⏳" },
  { id: "validate", x: 880, y: 340, ico: "⛏️" }, { id: "block", x: 620, y: 340, ico: "🧱" }, { id: "chain", x: 360, y: 340, ico: "⛓️" }, { id: "receive", x: 100, y: 340, ico: "✅" }
];
const T = {
  en: { back: "← All sites", eyebrow: "Interactive diagram", title: "How a cryptocurrency transaction works", lead: "Follow a payment from one wallet to another, step by step, then break a blockchain yourself to see why it's hard to cheat.",
    flowH: "From wallet to blockchain", prev: "◀ Back", next: "Next ▶", play: "▶ Play", pause: "⏸ Pause", diaTitle: "Diagram: wallet, sign, broadcast, mempool, miners or validators, new block, blockchain, recipient",
    nodes: { wallet: ["Wallet", "holds your keys"], sign: ["Sign", "private key"], broadcast: ["Broadcast", "peer-to-peer"], mempool: ["Mempool", "waiting room"], validate: ["Miners / validators", "check & order"], block: ["New block", "bundle of txs"], chain: ["Blockchain", "linked by hashes"], receive: ["Recipient", "confirmed"] },
    edges: ["create tx", "send", "queue", "pick up", "build", "append", "confirm"],
    steps: [
      ["1. Wallet", "A wallet doesn't store coins. It stores your private key (a secret number) and shows an address made from your public key. The coins are entries on the blockchain."],
      ["2. Sign the transaction", "You write “send 0.01 to address X, fee Y” and the wallet signs it with your private key. Anyone can check the signature with your public key, but nobody can forge it without the private key."],
      ["3. Broadcast", "The signed transaction is sent to a few computers (nodes) in the network, which pass it on to others. Within seconds thousands of nodes have a copy."],
      ["4. Mempool", "Each node keeps unconfirmed transactions in a waiting area called the mempool. When the network is busy, transactions with higher fees tend to be picked first."],
      ["5. Miners or validators", "Miners (proof of work, e.g. Bitcoin) or validators (proof of stake, e.g. Ethereum) check each transaction: is the signature valid, and is the money not already spent?"],
      ["6. New block", "Valid transactions are bundled into a block. In proof of work, miners race to find a number (nonce) that gives the block a hash below a target; on Bitcoin that takes about 10 minutes on average."],
      ["7. Added to the chain", "Each block contains the hash of the previous block. Changing an old block changes its hash and breaks every link after it, which is why history is so hard to rewrite. Try it below."],
      ["8. Received", "The recipient's wallet sees the transaction in a block: one confirmation. Each new block on top adds another; for large amounts people often wait for several."]
    ],
    chainH: "Try it: a tiny blockchain", chainP: "Each block's hash is SHA-256 of its number, data, previous hash and nonce. A block is valid when its hash starts with 000. Edit the data in a block and watch it, and every block after it, turn red. Then mine them again.",
    block: "Block", data: "Data", prevH: "Previous hash", nonce: "Nonce", hash: "Hash", mine: "⛏ Mine", mining: "Mining…", mineAll: "⛏ Mine all", resetChain: "↺ Reset",
    valid: "Chain valid ✓", invalid: n => `Chain broken from block ${n} ✗`, tries: (n, ms) => `Found after ${n.toLocaleString("en")} tries (${ms} ms)`,
    datas: ["Genesis", "Alice → Bob: 2", "Bob → Cleo: 0.5", "Cleo → Dan: 0.1"],
    compareH: "Two well-known examples", rows: [["", "Bitcoin", "Ethereum"], ["Launched", "2009", "2015"], ["Consensus", "Proof of work", "Proof of stake (since Sept 2022)"], ["New block", "about every 10 minutes", "a slot every 12 seconds"], ["Supply", "capped at 21 million BTC", "no fixed cap"], ["Smallest unit", "satoshi = 0.00000001 BTC", "wei = 10⁻¹⁸ ETH"]],
    disclaimer: "For learning only. This page is not financial advice, and the demo blockchain is a simplified model.",
    glossH: "Glossary", gloss: [["Blockchain", "A shared list of blocks where each one points to the one before it by hash."], ["Private key", "Secret number that lets you spend. Whoever has it controls the funds."], ["Address", "Public identifier derived from your public key; safe to share."], ["Hash", "A fingerprint of data. A tiny change gives a completely different hash."], ["Mempool", "Pending transactions waiting to be put in a block."], ["Proof of work", "Security by spending computing power to find valid block hashes."], ["Proof of stake", "Security by locking up coins as a deposit that can be lost for cheating."], ["Seed phrase", "12 or 24 words that back up your keys. Never share them."]] },
  sv: { back: "← Alla sidor", eyebrow: "Interaktivt diagram", title: "Så fungerar en kryptovalutatransaktion", lead: "Följ en betalning från en plånbok till en annan, steg för steg, och knäck sedan en blockkedja själv för att se varför det är svårt att fuska.",
    flowH: "Från plånbok till blockkedja", prev: "◀ Bakåt", next: "Nästa ▶", play: "▶ Spela", pause: "⏸ Pausa", diaTitle: "Diagram: plånbok, signera, sänd, mempool, miners eller validerare, nytt block, blockkedja, mottagare",
    nodes: { wallet: ["Plånbok", "har dina nycklar"], sign: ["Signera", "privat nyckel"], broadcast: ["Sänd ut", "peer-to-peer"], mempool: ["Mempool", "väntrum"], validate: ["Miners / validerare", "kontrollerar"], block: ["Nytt block", "samling tx"], chain: ["Blockkedja", "länkad med hash"], receive: ["Mottagare", "bekräftad"] },
    edges: ["skapa tx", "skicka", "köa", "hämta", "bygg", "lägg till", "bekräfta"],
    steps: [
      ["1. Plånbok", "En plånbok lagrar inga mynt. Den lagrar din privata nyckel (ett hemligt tal) och visar en adress gjord av din publika nyckel. Mynten är poster i blockkedjan."],
      ["2. Signera transaktionen", "Du skriver ”skicka 0,01 till adress X, avgift Y” och plånboken signerar med din privata nyckel. Vem som helst kan kontrollera signaturen med din publika nyckel, men ingen kan förfalska den utan den privata nyckeln."],
      ["3. Sänd ut", "Den signerade transaktionen skickas till några datorer (noder) i nätverket, som skickar den vidare. Inom sekunder har tusentals noder en kopia."],
      ["4. Mempool", "Varje nod sparar obekräftade transaktioner i ett väntrum som kallas mempool. När nätverket är upptaget brukar transaktioner med högre avgift väljas först."],
      ["5. Miners eller validerare", "Miners (proof of work, t.ex. Bitcoin) eller validerare (proof of stake, t.ex. Ethereum) kontrollerar varje transaktion: är signaturen giltig och är pengarna inte redan spenderade?"],
      ["6. Nytt block", "Giltiga transaktioner samlas i ett block. Med proof of work tävlar miners om att hitta ett tal (nonce) som ger blocket en hash under ett mål; på Bitcoin tar det i snitt ungefär 10 minuter."],
      ["7. Läggs till i kedjan", "Varje block innehåller hashen av blocket före. Ändrar man ett gammalt block ändras dess hash och alla länkar efter det går sönder, därför är historiken så svår att skriva om. Testa nedan."],
      ["8. Mottagen", "Mottagarens plånbok ser transaktionen i ett block: en bekräftelse. Varje nytt block ovanpå ger en till; för stora belopp väntar man ofta på flera."]
    ],
    chainH: "Testa: en pytteliten blockkedja", chainP: "Varje blocks hash är SHA-256 av blocknummer, data, föregående hash och nonce. Ett block är giltigt när hashen börjar med 000. Ändra datan i ett block och se det, och alla block efter, bli röda. Mina dem sedan igen.",
    block: "Block", data: "Data", prevH: "Föregående hash", nonce: "Nonce", hash: "Hash", mine: "⛏ Mina", mining: "Minar…", mineAll: "⛏ Mina alla", resetChain: "↺ Återställ",
    valid: "Kedjan giltig ✓", invalid: n => `Kedjan bruten från block ${n} ✗`, tries: (n, ms) => `Hittad efter ${n.toLocaleString("sv")} försök (${ms} ms)`,
    datas: ["Första blocket", "Alice → Bob: 2", "Bob → Cleo: 0,5", "Cleo → Dan: 0,1"],
    compareH: "Två välkända exempel", rows: [["", "Bitcoin", "Ethereum"], ["Lanserad", "2009", "2015"], ["Konsensus", "Proof of work", "Proof of stake (sedan sept 2022)"], ["Nytt block", "ungefär var 10:e minut", "en plats var 12:e sekund"], ["Utbud", "max 21 miljoner BTC", "inget fast tak"], ["Minsta enhet", "satoshi = 0,00000001 BTC", "wei = 10⁻¹⁸ ETH"]],
    disclaimer: "Endast för lärande. Sidan är inte finansiell rådgivning, och demokedjan är en förenklad modell.",
    glossH: "Ordlista", gloss: [["Blockkedja", "En delad lista med block där varje block pekar på det före med en hash."], ["Privat nyckel", "Hemligt tal som låter dig spendera. Den som har den styr pengarna."], ["Adress", "Publik identitet gjord av din publika nyckel; säker att dela."], ["Hash", "Ett fingeravtryck av data. En liten ändring ger en helt annan hash."], ["Mempool", "Väntande transaktioner som ska in i ett block."], ["Proof of work", "Säkerhet genom att lägga datorkraft på att hitta giltiga blockhashar."], ["Proof of stake", "Säkerhet genom att låsa mynt som en insats som kan förloras vid fusk."], ["Seedfras", "12 eller 24 ord som är backup för dina nycklar. Dela dem aldrig."]] }
};
let lang = (localStorage.getItem("kit-lang") || localStorage.getItem("cd:lang")) || ((navigator.language || "").toLowerCase().startsWith("sv") ? "sv" : "en");
const t = k => T[lang][k];
const el = (n, a = {}, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p && p.append(e); return e; };
const W = 184, H = 96;

/* ---------- diagram ---------- */
let step = 0, timer = null;
function edgePath(a, b){
  if (a.y === b.y) { const dir = Math.sign(b.x - a.x); return `M${a.x + dir * W / 2},${a.y} L${b.x - dir * (W / 2 + 4)},${b.y}`; }
  return `M${a.x},${a.y + H / 2} L${b.x},${b.y - H / 2 - 4}`;
}
function drawDiagram(){
  $("#edges").innerHTML = ""; $("#nodes").innerHTML = ""; $("#dTitle").textContent = t("diaTitle");
  for (let i = 0; i < NODES.length - 1; i++) {
    const a = NODES[i], b = NODES[i + 1], d = edgePath(a, b);
    el("path", { d, class: "edge", id: "e" + i, "marker-end": "url(#arr)" }, $("#edges"));
    const lx = (a.x + b.x) / 2 + (a.y === b.y ? 0 : 44), ly = (a.y + b.y) / 2 - (a.y === b.y ? 10 : 0);
    el("text", { x: lx, y: ly, class: "edge-label" }, $("#edges")).textContent = t("edges")[i];
  }
  NODES.forEach((n, i) => {
    const g = el("g", { class: "node", tabindex: 0, role: "button", "aria-label": t("nodes")[n.id][0], transform: `translate(${n.x - W / 2},${n.y - H / 2})` }, $("#nodes"));
    el("rect", { width: W, height: H, rx: 16 }, g);
    el("text", { x: W / 2, y: 34, class: "ico" }, g).textContent = n.ico;
    el("text", { x: W / 2, y: 60 }, g).textContent = t("nodes")[n.id][0];
    el("text", { x: W / 2, y: 80, class: "sub" }, g).textContent = t("nodes")[n.id][1];
    g.addEventListener("click", () => go(i)); g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(i); } });
  });
  show(false);
}
function show(animate = true){
  $$(".node").forEach((g, i) => { g.classList.toggle("on", i === step); g.classList.toggle("done", i < step); });
  $$(".edge").forEach((e, i) => { const on = i < step; e.classList.toggle("on", on); e.setAttribute("marker-end", on ? "url(#arrOn)" : "url(#arr)"); });
  const [h, p] = t("steps")[step]; $("#exH").textContent = h; $("#exP").textContent = p; $("#stepN").textContent = `${step + 1} / ${NODES.length}`;
  const coin = $("#coin");
  if (animate && step > 0 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const path = $("#e" + (step - 1)), len = path.getTotalLength(), t0 = performance.now(); coin.setAttribute("opacity", 1);
    (function f(now){ const k = Math.min(1, (now - t0) / 700), pt = path.getPointAtLength(len * k); coin.setAttribute("cx", pt.x); coin.setAttribute("cy", pt.y); if (k < 1) requestAnimationFrame(f); else coin.setAttribute("opacity", 0); })(t0);
  }
}
const go = i => { step = Math.max(0, Math.min(NODES.length - 1, i)); show(); };
$("#next").addEventListener("click", () => go(step + 1)); $("#prev").addEventListener("click", () => go(step - 1));
function setPlay(on){ clearInterval(timer); timer = on ? setInterval(() => { if (step >= NODES.length - 1) { step = -1; } go(step + 1); }, 2600) : null; $("#play").setAttribute("aria-pressed", on); $("#play").textContent = on ? t("pause") : t("play"); }
$("#play").addEventListener("click", () => setPlay(!timer));

/* ---------- mini blockchain ---------- */
const enc = new TextEncoder();
async function sha(s){ const b = await crypto.subtle.digest("SHA-256", enc.encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); }
const DIFF = "000";
let blocks = [];
const input = b => `${b.n}|${b.data}|${b.prev}|${b.nonce}`;
async function mine(b){ const t0 = performance.now(); let n = 0; b.nonce = 0; for (;;) { b.hash = await sha(input(b)); n++; if (b.hash.startsWith(DIFF)) break; b.nonce++; } return [n, Math.round(performance.now() - t0)]; }
async function recompute(from = 0){
  for (let i = from; i < blocks.length; i++) { blocks[i].prev = i ? blocks[i - 1].hash : "0".repeat(64); blocks[i].hash = await sha(input(blocks[i])); }
  paintChain();
}
function paintChain(){
  let broken = -1;
  blocks.forEach((b, i) => { const ok = b.hash.startsWith(DIFF) && (i === 0 || b.prev === blocks[i - 1].hash); if (!ok && broken < 0) broken = i; const box = $(`#blk${i}`); if (!box) return;
    box.classList.toggle("bad", !ok); box.querySelector(".prev").textContent = b.prev; box.querySelector(".nonceIn").value = b.nonce;
    const h = box.querySelector(".hashOut"); h.textContent = b.hash; h.className = "hash hashOut " + (ok ? "ok" : "no"); });
  $("#chainStatus").textContent = broken < 0 ? t("valid") : t("invalid")(broken + 1);
}
function buildChainUI(){
  const box = $("#chain"); box.innerHTML = "";
  blocks.forEach((b, i) => {
    const d = document.createElement("div"); d.className = "block"; d.id = "blk" + i;
    d.innerHTML = `<h3><span>${t("block")} #${i + 1}</span></h3><label>${t("data")}<textarea class="dataIn" rows="2"></textarea></label><label>${t("prevH")}<div class="hash prev"></div></label><label>${t("nonce")}<input class="nonceIn" type="number" min="0"></label><label>${t("hash")}<div class="hash hashOut"></div></label><button class="mine">${t("mine")}</button><div class="note tries"></div>`;
    d.querySelector(".dataIn").value = b.data;
    d.querySelector(".dataIn").addEventListener("input", e => { b.data = e.target.value; recompute(i); });
    d.querySelector(".nonceIn").addEventListener("input", e => { b.nonce = Math.max(0, parseInt(e.target.value) || 0); recompute(i); });
    d.querySelector(".mine").addEventListener("click", async e => { e.target.disabled = true; e.target.textContent = t("mining"); await recompute(i); const [n, ms] = await mine(b); d.querySelector(".tries").textContent = t("tries")(n, ms); await recompute(i + 1); e.target.disabled = false; e.target.textContent = t("mine"); paintChain(); });
    box.append(d);
  });
  paintChain();
}
async function resetChain(){
  blocks = t("datas").map((data, n) => ({ n: n + 1, data, prev: "", nonce: 0, hash: "" }));
  for (let i = 0; i < blocks.length; i++) { blocks[i].prev = i ? blocks[i - 1].hash : "0".repeat(64); await mine(blocks[i]); }
  buildChainUI();
}
$("#resetChain").addEventListener("click", resetChain);
$("#mineAll").addEventListener("click", async () => { for (let i = 0; i < blocks.length; i++) { blocks[i].prev = i ? blocks[i - 1].hash : "0".repeat(64); if (!blocks[i].hash.startsWith(DIFF) || (await sha(input(blocks[i]))) !== blocks[i].hash) await mine(blocks[i]); else blocks[i].hash = await sha(input(blocks[i])); } paintChain(); });

/* ---------- static parts ---------- */
function staticParts(){
  const r = t("rows"); $("#ctable").innerHTML = `<thead><tr>${r[0].map(x => `<th>${x}</th>`).join("")}</tr></thead><tbody>${r.slice(1).map(row => `<tr>${row.map((x, i) => i ? `<td>${x}</td>` : `<th>${x}</th>`).join("")}</tr>`).join("")}</tbody>`;
  $("#gloss").innerHTML = t("gloss").map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("");
}
function applyLang(){
  document.documentElement.lang = lang; document.title = t("title");
  $$("[data-i18n]").forEach(e => e.textContent = t(e.dataset.i18n));
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $("#play").textContent = timer ? t("pause") : t("play");
  drawDiagram(); staticParts();
  if (blocks.length) {
    // untouched demo data: re-create it in the new language (already mined); edited data: keep it as typed
    const other = T[lang === "en" ? "sv" : "en"].datas;
    if (blocks.every((b, i) => b.data === other[i])) resetChain(); else buildChainUI();
  }
}
$$("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("cd:lang", lang); localStorage.setItem("kit-lang", lang); applyLang(); }));
addEventListener("keydown", e => { if (e.target.closest("input,textarea")) return; if (e.key === "ArrowRight") go(step + 1); if (e.key === "ArrowLeft") go(step - 1); });
applyLang(); resetChain();
window.__cd = { get blocks(){ return blocks; }, go };

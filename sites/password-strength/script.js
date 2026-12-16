"use strict";
const TRXMAP = [["longer than the age of the universe", "längre än universums ålder"], ["instantly", "direkt"], ["million centuries", "miljoner sekler"], ["centuries", "sekler"], ["century", "sekel"], ["seconds", "sekunder"], ["second", "sekund"], ["minutes", "minuter"], ["minute", "minut"], ["hours", "timmar"], ["hour", "timme"], ["days", "dagar"], ["day", "dag"], ["months", "månader"], ["month", "månad"], ["years", "år"], ["1 year", "1 år"], ["year", "årtal"], ["common password", "vanligt lösenord"], ["common name", "vanligt namn"], ["Swedish word", "svenskt ord"], ["English word", "engelskt ord"], ["reversed", "baklänges"], ["keyboard pattern", "tangentbordsmönster"], ["reverse sequence", "omvänd sekvens"], ["sequence", "sekvens"], ["repeated", "upprepat"], ["random-looking characters", "slumpmässiga tecken"], ["random-looking character", "slumpmässigt tecken"], ["date", "datum"]];
const TRX = s => { if (KIT.lang !== "sv" || !s) return s; let r = String(s); for (const [a, b] of TRXMAP) r = r.split(a).join(b); return r; };
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const LABELS = ["Very weak", "Weak", "Fair", "Strong", "Very strong"];
const COLORS = ["var(--s0)", "var(--s1)", "var(--s2)", "var(--s3)", "var(--s4)"];
const pw = $("#pw");

function render(){
  const v = pw.value;
  const bars = $$(".meter i");
  if (!v) {
    bars.forEach(b => b.style.background = "");
    $("#label").textContent = L("Start typing"); $("#label").style.color = ""; $("#bits").textContent = "";
    $("#segments").innerHTML = ""; $("#times").innerHTML = ""; $("#guesses").textContent = "";
    $("#warning").hidden = true; $("#tips").innerHTML = '<li class="muted">' + L("Tips appear here.") + '</li>';
    renderChecks(""); return;
  }
  const r = Strength.estimate(v);
  bars.forEach((b, i) => b.style.background = i <= r.score ? COLORS[r.score] : "");
  $("#label").textContent = L(LABELS[r.score]); $("#label").style.color = COLORS[r.score];
  $("#bits").textContent = L("≈ 10^{l} guesses · {n} characters", { l: r.log10.toFixed(1), n: v.length });

  // pattern breakdown (built with textContent so nothing is interpreted as HTML)
  const segBox = $("#segments"); segBox.innerHTML = "";
  for (const s of r.sequence) {
    const d = document.createElement("div"); d.className = "seg " + s.type;
    const c = document.createElement("code"); c.textContent = s.token.replace(/ /g, "␣");
    const sm = document.createElement("small"); sm.textContent = TRX(s.info);
    d.append(c, sm); segBox.append(d);
  }

  $("#times").innerHTML = "";
  for (const t of Strength.crackTimes(r.log10)) {
    const tr = document.createElement("tr"), a = document.createElement("td"), b = document.createElement("td");
    a.textContent = L(t.name); const sm = document.createElement("small"); sm.textContent = L(t.desc); a.append(sm);
    b.textContent = TRX(t.text); b.style.color = t.seconds < 3600 ? "var(--s0)" : t.seconds < 86400 * 365 ? "var(--s2)" : "var(--s4)";
    tr.append(a, b); $("#times").append(tr);
  }
  $("#guesses").textContent = L("Estimated guesses needed: about {g}.", { g: r.log10 < 15 ? Math.round(r.guesses).toLocaleString(KIT.lang === "sv" ? "sv-SE" : "en-US") : "10^" + r.log10.toFixed(1) });

  const fb = Strength.feedback(v, r);
  $("#warning").hidden = !fb.warning; $("#warning").textContent = fb.warning ? "⚠ " + L(fb.warning) : "";
  $("#tips").innerHTML = ""; fb.tips.forEach(t => { const li = document.createElement("li"); li.textContent = L(t); $("#tips").append(li); });
  renderChecks(v, r);
}
function renderChecks(v, r){
  const common = r?.sequence.some(s => s.type === "dictionary" && s.dname === "passwords");
  const items = [
    [v.length >= 12, "At least 12 characters"], [v.length >= 16, "16+ characters (even better)"],
    [/[a-z]/.test(v), "Lowercase letters"], [/[A-Z]/.test(v), "Uppercase letters"], [/\d/.test(v), "Numbers"], [/[^A-Za-z0-9]/.test(v), "Symbols or spaces"],
    [v && !common, "Not a common password"], [v && !r?.sequence.some(s => ["spatial", "sequence", "repeat"].includes(s.type)), "No keyboard runs, sequences or repeats"]
  ];
  $("#checks").innerHTML = "";
  for (const [ok, text] of items) { const li = document.createElement("li"); li.className = ok ? "ok" : "no"; li.textContent = L(text); $("#checks").append(li); }
}
let raf = 0;
pw.addEventListener("input", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(render); });
$("#show").addEventListener("click", e => { const on = pw.type === "password"; pw.type = on ? "text" : "password"; e.currentTarget.setAttribute("aria-pressed", on); e.currentTarget.textContent = on ? L("🙈 Hide") : L("👁 Show"); e.currentTarget.setAttribute("aria-label", on ? "Hide password" : "Show password"); });
$$("[data-ex]").forEach(b => b.addEventListener("click", () => { pw.value = b.dataset.ex; pw.type = "text"; $("#show").setAttribute("aria-pressed", "true"); $("#show").textContent = L("🙈 Hide"); render(); pw.focus(); }));

/* ---------- generator ---------- */
const randInt = n => { // unbiased random integer in [0, n)
  const max = Math.floor(0xFFFFFFFF / n) * n, a = new Uint32Array(1);
  do crypto.getRandomValues(a); while (a[0] >= max);
  return a[0] % n;
};
let genType = "phrase";
const WORDS = [...new Set(window.WORDLISTS.english.filter(w => w.length >= 4 && w.length <= 8))];
function generate(){
  const n = +$("#genLen").value;
  if (genType === "phrase") return Array.from({ length: n }, () => WORDS[randInt(WORDS.length)]).join("-") + "-" + randInt(100);
  const chars = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%&*?-_=+";
  return Array.from({ length: n }, () => chars[randInt(chars.length)]).join("");
}
const genLen = { phrase: 5, random: 18 }; // remembered separately for each type
function syncGen(){
  const r = $("#genLen"), phrase = genType === "phrase";
  r.min = phrase ? 3 : 10; r.max = phrase ? 8 : 40; r.value = genLen[genType]; // set the limits first, then the value
  $("#genLenVal").textContent = `${r.value} ${phrase ? "words" : "characters"}`;
}
$$("[data-gen]").forEach(b => b.addEventListener("click", () => { genType = b.dataset.gen; $$("[data-gen]").forEach(x => x.classList.toggle("on", x === b)); syncGen(); }));
$("#genLen").addEventListener("input", e => { genLen[genType] = +e.target.value; syncGen(); });
$("#genBtn").addEventListener("click", () => { $("#genOut").textContent = generate(); $("#genCopy").disabled = $("#genTest").disabled = false; });
$("#genCopy").addEventListener("click", async () => { try { await navigator.clipboard.writeText($("#genOut").textContent); $("#genCopy").textContent = "✓ Copied"; setTimeout(() => $("#genCopy").textContent = "📋 Copy", 1500); } catch { getSelection().selectAllChildren($("#genOut")); } });
$("#genTest").addEventListener("click", () => { pw.value = $("#genOut").textContent; render(); pw.scrollIntoView({ behavior: "smooth", block: "center" }); });

syncGen(); render();
KIT.i18n(window.I18N, () => { $("#show").textContent = L(pw.type === "password" ? "👁 Show" : "🙈 Hide"); render(); });
window.__render = render;

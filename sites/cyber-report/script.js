"use strict";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const SRC = [
  ["IBM Security / Ponemon Institute, Cost of a Data Breach Report 2024", "https://www.ibm.com/reports/data-breach"],
  ["Verizon, 2024 Data Breach Investigations Report (DBIR)", "https://www.verizon.com/business/resources/reports/dbir/"],
  ["NIST, Cybersecurity Framework (CSF) 2.0, February 2024", "https://www.nist.gov/cyberframework"],
  ["CISA, Known Exploited Vulnerabilities Catalog", "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"],
  ["Microsoft Security Blog, “One simple action you can take to prevent 99.9 percent of attacks on your accounts”, 2019", "https://www.microsoft.com/en-us/security/blog/2019/08/20/one-simple-action-you-can-take-to-prevent-99-9-percent-of-account-attacks/"],
  ["Directive (EU) 2022/2555 (NIS2)", "https://eur-lex.europa.eu/eli/dir/2022/2555/oj"],
  ["CISA, Apache Log4j Vulnerability Guidance", "https://www.cisa.gov/news-events/news/apache-log4j-vulnerability-guidance"],
  ["CISA, Advisory AA23-158A: CL0P exploits MOVEit vulnerability", "https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-158a"],
  ["CISA, Emergency Directive 21-01: SolarWinds Orion code compromise", "https://www.cisa.gov/news-events/directives/ed-21-01-mitigate-solarwinds-orion-code-compromise"],
  ["UK National Audit Office, Investigation: WannaCry cyber attack and the NHS, 2017", "https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/"]
];
const c = n => `<sup><a href="#src${n}" aria-label="source ${n}">[${n}]</a></sup>`;
const COST = [[2020, 3.86], [2021, 4.24], [2022, 4.35], [2023, 4.45], [2024, 4.88]];

const T = {
  en: { back: "← All sites", print: "🖨 Print / PDF", toc: "Contents",
    kicker: "Example research report", title: "The state of cybersecurity: threats, cases and what works",
    meta: "Example report for practice · Based on public reports up to 2024 · Check the sources for newer editions",
    sections: [
      ["summary", "Executive summary", `<p>Cyberattacks keep getting more expensive. The average cost of a data breach reached <b>USD 4.88 million</b> in 2024, about 10 % more than the year before ${c(1)}. Most breaches still start with people: <b>68 %</b> involved a non-malicious human element such as falling for phishing or making a mistake ${c(2)}. At the same time, attackers exploiting software vulnerabilities to get in grew by <b>180 %</b> ${c(2)}.</p>
        <div class="kpis"><div class="kpi"><b>$4.88M</b><span>average breach cost, 2024 ${c(1)}</span></div><div class="kpi"><b>68%</b><span>breaches with a human element ${c(2)}</span></div><div class="kpi"><b>+180%</b><span>exploited vulnerabilities as way in ${c(2)}</span></div><div class="kpi"><b>99.9%</b><span>account attacks stopped by MFA ${c(5)}</span></div></div>
        <div class="callout"><b>Key finding:</b> a few basic controls (multi-factor authentication, fast patching of known exploited bugs, tested offline backups and phishing-resistant processes) cover a large share of real attacks.</div>`],
      ["cost", "The cost of a breach", `<p>IBM and the Ponemon Institute have measured breach costs every year for nearly two decades. The global average has risen every year shown below ${c(1)}.</p><figure id="chart"></figure>`],
      ["threats", "Threat landscape", `<div class="tblwrap"><table><thead><tr><th>Threat</th><th>How it works</th><th>Impact</th></tr></thead><tbody>
        <tr><td><b>Ransomware & extortion</b></td><td>Attackers encrypt or steal data and demand payment. Many now skip encryption and only threaten to leak.</td><td><span class="tag hi">High</span></td></tr>
        <tr><td><b>Phishing & social engineering</b></td><td>Fake emails, texts or calls trick people into giving passwords or approving logins. AI tools make messages more convincing.</td><td><span class="tag hi">High</span></td></tr>
        <tr><td><b>Exploited vulnerabilities</b></td><td>Unpatched internet-facing systems (VPNs, file-transfer tools, web apps) are attacked within days of a fix being published ${c(4)}.</td><td><span class="tag hi">High</span></td></tr>
        <tr><td><b>Supply chain</b></td><td>Attackers compromise a supplier or software update to reach many victims at once.</td><td><span class="tag md">Medium–high</span></td></tr>
        <tr><td><b>Stolen credentials</b></td><td>Reused or leaked passwords are tried against many services.</td><td><span class="tag md">Medium</span></td></tr>
        <tr><td><b>Misconfiguration & errors</b></td><td>Open cloud storage, wrong recipients, exposed databases.</td><td><span class="tag md">Medium</span></td></tr></tbody></table></div>`],
      ["cases", "Case studies", `<h3>WannaCry (2017)</h3><p>A ransomware worm spread through an unpatched Windows vulnerability. In the UK it disrupted the National Health Service; the National Audit Office found that the affected organisations had not applied available patches or managed their firewalls well enough ${c(10)}. <i>Lesson: patching and network segmentation.</i></p>
        <h3>SolarWinds Orion (2020)</h3><p>Attackers inserted malicious code into updates of a widely used network-monitoring product, reaching government agencies and companies. CISA ordered US federal agencies to disconnect affected versions ${c(9)}. <i>Lesson: supply chain trust and monitoring.</i></p>
        <h3>Log4Shell (2021)</h3><p>A critical flaw in the Log4j logging library allowed remote code execution in countless applications. Many organisations didn't know where they used it ${c(7)}. <i>Lesson: keep a software inventory (SBOM).</i></p>
        <h3>MOVEit Transfer (2023)</h3><p>The CL0P group exploited a zero-day in a file-transfer product to steal data from many organisations at once, then extorted them ${c(8)}. <i>Lesson: internet-facing tools are prime targets; limit what data they hold.</i></p>`],
      ["framework", "A framework for defence", `<p>NIST's Cybersecurity Framework 2.0 groups security work into six functions ${c(3)}. Version 2.0 added <b>Govern</b>, putting leadership responsibility first.</p>
        <div class="tblwrap"><table><thead><tr><th>Function</th><th>In plain words</th></tr></thead><tbody>
        <tr><td><b>Govern</b></td><td>Decide who's responsible, set policy and risk appetite.</td></tr><tr><td><b>Identify</b></td><td>Know your systems, data and risks.</td></tr>
        <tr><td><b>Protect</b></td><td>MFA, patching, backups, training, encryption.</td></tr><tr><td><b>Detect</b></td><td>Logging and alerts to spot attacks early.</td></tr>
        <tr><td><b>Respond</b></td><td>A tested plan for what to do during an incident.</td></tr><tr><td><b>Recover</b></td><td>Restore systems and learn from what happened.</td></tr></tbody></table></div>
        <p>In the EU, the <b>NIS2 directive</b> widens which organisations must manage cyber risk and report serious incidents; member states had to adopt it into national law by 17 October 2024 ${c(6)}.</p>`],
      ["recs", "Recommendations", `<ul class="check"><li>Turn on multi-factor authentication everywhere, preferring phishing-resistant methods (passkeys, security keys) ${c(5)}.</li><li>Patch internet-facing systems first; track CISA's list of vulnerabilities known to be exploited ${c(4)}.</li><li>Keep offline, tested backups and practise restoring them.</li><li>Keep an inventory of hardware, software and dependencies.</li><li>Train staff with realistic phishing exercises and make reporting easy and blame-free.</li><li>Collect logs centrally and write an incident response plan; rehearse it once a year.</li><li>Ask suppliers about their security and limit their access.</li></ul>
        <div class="callout warn"><b>Limitations:</b> this is an example report for practice. Figures come from the cited reports and are averages across very different organisations. Newer editions may have different numbers.</div>`],
      ["sources", "Sources", null]
    ] },
  sv: { back: "← Alla sidor", print: "🖨 Skriv ut / PDF", toc: "Innehåll",
    kicker: "Exempel på forskningsrapport", title: "Läget inom cybersäkerhet: hot, fall och vad som fungerar",
    meta: "Exempelrapport för övning · Bygger på offentliga rapporter fram till 2024 · Kolla källorna efter nyare utgåvor",
    sections: [
      ["summary", "Sammanfattning", `<p>Cyberattacker blir allt dyrare. Den genomsnittliga kostnaden för ett dataintrång nådde <b>4,88 miljoner USD</b> 2024, ungefär 10 % mer än året innan ${c(1)}. De flesta intrång börjar fortfarande med människor: <b>68 %</b> innehöll ett icke-illasinnat mänskligt inslag, som att gå på nätfiske eller göra ett misstag ${c(2)}. Samtidigt ökade intrång via utnyttjade sårbarheter i mjukvara med <b>180 %</b> ${c(2)}.</p>
        <div class="kpis"><div class="kpi"><b>4,88 mn $</b><span>snittkostnad per intrång, 2024 ${c(1)}</span></div><div class="kpi"><b>68 %</b><span>intrång med mänskligt inslag ${c(2)}</span></div><div class="kpi"><b>+180 %</b><span>utnyttjade sårbarheter som väg in ${c(2)}</span></div><div class="kpi"><b>99,9 %</b><span>kontoattacker stoppade av MFA ${c(5)}</span></div></div>
        <div class="callout"><b>Huvudslutsats:</b> några grundläggande åtgärder (tvåfaktorsinloggning, snabb patchning av kända utnyttjade buggar, testade offline-backuper och rutiner som står emot nätfiske) täcker en stor del av verkliga attacker.</div>`],
      ["cost", "Vad ett intrång kostar", `<p>IBM och Ponemon Institute har mätt kostnaden för intrång varje år i nästan två decennier. Det globala snittet har ökat varje år i diagrammet nedan ${c(1)}.</p><figure id="chart"></figure>`],
      ["threats", "Hotbild", `<div class="tblwrap"><table><thead><tr><th>Hot</th><th>Hur det fungerar</th><th>Påverkan</th></tr></thead><tbody>
        <tr><td><b>Ransomware & utpressning</b></td><td>Angripare krypterar eller stjäl data och kräver betalning. Många hoppar nu över krypteringen och hotar bara att läcka.</td><td><span class="tag hi">Hög</span></td></tr>
        <tr><td><b>Nätfiske & social manipulation</b></td><td>Falska mejl, sms eller samtal lurar folk att lämna lösenord eller godkänna inloggningar. AI-verktyg gör meddelandena mer trovärdiga.</td><td><span class="tag hi">Hög</span></td></tr>
        <tr><td><b>Utnyttjade sårbarheter</b></td><td>Opatchade system som syns mot internet (VPN, filöverföring, webbappar) attackeras inom dagar efter att en fix släppts ${c(4)}.</td><td><span class="tag hi">Hög</span></td></tr>
        <tr><td><b>Leverantörskedjan</b></td><td>Angripare tar sig in hos en leverantör eller i en mjukvaruuppdatering för att nå många offer på en gång.</td><td><span class="tag md">Medel–hög</span></td></tr>
        <tr><td><b>Stulna inloggningar</b></td><td>Återanvända eller läckta lösenord provas mot många tjänster.</td><td><span class="tag md">Medel</span></td></tr>
        <tr><td><b>Felkonfiguration & misstag</b></td><td>Öppen molnlagring, fel mottagare, exponerade databaser.</td><td><span class="tag md">Medel</span></td></tr></tbody></table></div>`],
      ["cases", "Fallstudier", `<h3>WannaCry (2017)</h3><p>En ransomware-mask spreds genom en opatchad sårbarhet i Windows. I Storbritannien störde den sjukvården (NHS); National Audit Office kom fram till att de drabbade inte hade installerat tillgängliga patchar eller skött sina brandväggar tillräckligt väl ${c(10)}. <i>Lärdom: patchning och nätverkssegmentering.</i></p>
        <h3>SolarWinds Orion (2020)</h3><p>Angripare la in skadlig kod i uppdateringar av en vanlig produkt för nätverksövervakning och nådde myndigheter och företag. CISA beordrade amerikanska federala myndigheter att koppla bort de drabbade versionerna ${c(9)}. <i>Lärdom: förtroende och övervakning i leverantörskedjan.</i></p>
        <h3>Log4Shell (2021)</h3><p>En kritisk brist i loggbiblioteket Log4j gjorde det möjligt att köra kod på distans i otaliga program. Många organisationer visste inte var de använde det ${c(7)}. <i>Lärdom: ha en förteckning över mjukvaran (SBOM).</i></p>
        <h3>MOVEit Transfer (2023)</h3><p>Gruppen CL0P utnyttjade en nolldagssårbarhet i en filöverföringsprodukt för att stjäla data från många organisationer samtidigt och sedan utpressa dem ${c(8)}. <i>Lärdom: verktyg som syns mot internet är givna mål; begränsa vilken data de har.</i></p>`],
      ["framework", "Ett ramverk för försvar", `<p>NIST:s Cybersecurity Framework 2.0 delar in säkerhetsarbetet i sex funktioner ${c(3)}. Version 2.0 lade till <b>Govern (styra)</b>, som sätter ledningens ansvar först.</p>
        <div class="tblwrap"><table><thead><tr><th>Funktion</th><th>Med enkla ord</th></tr></thead><tbody>
        <tr><td><b>Styra</b></td><td>Bestäm vem som ansvarar, sätt policy och hur mycket risk som är okej.</td></tr><tr><td><b>Identifiera</b></td><td>Känn till era system, er data och era risker.</td></tr>
        <tr><td><b>Skydda</b></td><td>MFA, patchning, backup, utbildning, kryptering.</td></tr><tr><td><b>Upptäcka</b></td><td>Loggning och larm för att se attacker tidigt.</td></tr>
        <tr><td><b>Hantera</b></td><td>En testad plan för vad man gör under en incident.</td></tr><tr><td><b>Återställa</b></td><td>Få igång systemen och lär av det som hände.</td></tr></tbody></table></div>
        <p>I EU breddar <b>NIS2-direktivet</b> vilka organisationer som måste hantera cyberrisker och rapportera allvarliga incidenter; medlemsländerna skulle ha infört det i nationell lag senast 17 oktober 2024 ${c(6)}.</p>`],
      ["recs", "Rekommendationer", `<ul class="check"><li>Slå på tvåfaktorsinloggning överallt, helst metoder som står emot nätfiske (passkeys, säkerhetsnycklar) ${c(5)}.</li><li>Patcha system som syns mot internet först; följ CISA:s lista över sårbarheter som utnyttjas ${c(4)}.</li><li>Ha offline-backuper som testas och öva på att återställa dem.</li><li>Ha en förteckning över hårdvara, mjukvara och beroenden.</li><li>Utbilda personalen med realistiska nätfiskeövningar och gör det enkelt och skuldfritt att rapportera.</li><li>Samla loggar centralt och skriv en incidentplan; öva den en gång om året.</li><li>Fråga leverantörer om deras säkerhet och begränsa deras åtkomst.</li></ul>
        <div class="callout warn"><b>Begränsningar:</b> detta är en exempelrapport för övning. Siffrorna kommer från de citerade rapporterna och är snitt över mycket olika organisationer. Nyare utgåvor kan ha andra siffror.</div>`],
      ["sources", "Källor", null]
    ] }
};
let lang = (localStorage.getItem("kit-lang") || localStorage.getItem("cyber:lang")) || ((navigator.language || "").toLowerCase().startsWith("sv") ? "sv" : "en");

function chart(){
  const W = 640, H = 280, P = { l: 48, r: 16, t: 20, b: 36 }, max = 5.5, bw = (W - P.l - P.r) / COST.length;
  const y = v => H - P.b - v / max * (H - P.t - P.b), fmt = v => lang === "sv" ? v.toFixed(2).replace(".", ",") : v.toFixed(2);
  let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-labelledby="chT"><title id="chT">${lang === "sv" ? "Genomsnittlig kostnad per dataintrång, miljoner USD, 2020–2024" : "Average cost of a data breach, USD millions, 2020–2024"}</title>`;
  for (let v = 0; v <= 5; v++) s += `<line x1="${P.l}" x2="${W - P.r}" y1="${y(v)}" y2="${y(v)}" stroke="#e2e6ee"/><text x="${P.l - 8}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="#5b6478">${v}</text>`;
  COST.forEach(([yr, v], i) => { const x = P.l + i * bw + bw * .2, w = bw * .6, last = i === COST.length - 1;
    s += `<rect x="${x}" y="${y(v)}" width="${w}" height="${y(0) - y(v)}" rx="3" fill="${last ? "#0b6bcb" : "#9cc3ec"}"><title>${yr}: ${fmt(v)}</title></rect><text x="${x + w / 2}" y="${y(v) - 6}" text-anchor="middle" font-size="13" font-weight="600" fill="#1c2230">${fmt(v)}</text><text x="${x + w / 2}" y="${H - P.b + 18}" text-anchor="middle" font-size="12" fill="#5b6478">${yr}</text>`; });
  s += `</svg><figcaption>${lang === "sv" ? "Figur 1. Genomsnittlig global kostnad per dataintrång, miljoner USD." : "Figure 1. Average global cost of a data breach, USD millions."} ${lang === "sv" ? "Källa" : "Source"}: IBM / Ponemon ${c(1)}</figcaption>`;
  return s;
}
function render(){
  const L = T[lang];
  document.documentElement.lang = lang; document.title = L.title;
  $$("[data-i18n]").forEach(el => el.textContent = L[el.dataset.i18n]);
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  let h = `<p class="kicker">${L.kicker}</p><h1>${L.title}</h1><p class="meta">${L.meta}</p>`;
  L.sections.forEach(([id, title, body], i) => {
    if (id === "sources") body = `<ol class="sources">${SRC.map(([n, u], k) => `<li id="src${k + 1}">${n}. <a href="${u}" rel="noopener">${u}</a></li>`).join("")}</ol>`;
    h += `<h2 id="${id}">${i + 1}. ${title}</h2>${body}`;
  });
  $("#report").innerHTML = h; $("#chart").innerHTML = chart();
  $("#toc").innerHTML = L.sections.map(([id, title]) => `<li><a href="#${id}">${title}</a></li>`).join("");
  spy();
}
// highlight the current section in the contents list
let io;
function spy(){ io && io.disconnect(); io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$("#toc a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-20% 0px -70% 0px" }); $$("#report h2").forEach(h => io.observe(h)); }
$$("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("cyber:lang", lang); localStorage.setItem("kit-lang", lang); render(); }));
$("#print").addEventListener("click", () => print());
render();

"use strict";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
// Fictional example person. Contact details use reserved example values.
const UI = {
  en: { back: "← All sites", theme: "🌙 Dark", themeOn: "☀️ Light", print: "🖨 Print / PDF", banner: "Example CV with a made-up person, to show how an IT / data résumé can be structured. Use it as a template.",
    contact: "Contact", skills: "Skills", languages: "Languages", profile: "Profile", experience: "Experience", projects: "Selected projects", education: "Education", certs: "Certifications", present: "present" },
  sv: { back: "← Alla sidor", theme: "🌙 Mörkt", themeOn: "☀️ Ljust", print: "🖨 Skriv ut / PDF", banner: "Exempel-CV med en påhittad person, för att visa hur ett CV inom IT / data kan byggas upp. Använd det som mall.",
    contact: "Kontakt", skills: "Kompetenser", languages: "Språk", profile: "Profil", experience: "Erfarenhet", projects: "Utvalda projekt", education: "Utbildning", certs: "Certifieringar", present: "nu" }
};
const CV = {
  name: "Alex Lindqvist", initials: "AL",
  role: { en: "Data Engineer / Backend Developer", sv: "Dataingenjör / Backendutvecklare" },
  contact: [["✉", "alex.lindqvist@example.com", "mailto:alex.lindqvist@example.com"], ["☎", "+46 70 000 00 00"], ["⌂", { en: "Stockholm, Sweden", sv: "Stockholm, Sverige" }], ["⌥", "github.com/example", "https://github.com/example"], ["in", "linkedin.com/in/example", "https://www.linkedin.com/in/example"]],
  skills: [["Python", 92], ["SQL / PostgreSQL", 90], ["Apache Spark", 78], ["Airflow / dbt", 80], ["Docker / Kubernetes", 70], ["AWS / Azure", 72], ["Go", 55], ["Power BI", 65]],
  languages: [[{ en: "Swedish", sv: "Svenska" }, { en: "Native", sv: "Modersmål" }], [{ en: "English", sv: "Engelska" }, { en: "Fluent", sv: "Flytande" }], [{ en: "German", sv: "Tyska" }, { en: "Basic", sv: "Grundläggande" }]],
  profile: { en: "Data engineer with 7 years of experience building reliable data pipelines and backend services. I like turning messy data into clean, tested datasets that analysts and products can trust. Comfortable across the stack from SQL tuning to cloud infrastructure, and happy mentoring junior developers.",
    sv: "Dataingenjör med 7 års erfarenhet av att bygga pålitliga datapipelines och backendtjänster. Jag gillar att göra rörig data till rena, testade dataset som analytiker och produkter kan lita på. Trivs i hela kedjan från SQL-optimering till molninfrastruktur, och handleder gärna juniora utvecklare." },
  jobs: [
    { title: { en: "Senior Data Engineer", sv: "Senior dataingenjör" }, org: "Nordlys Logistics AB (fictional)", from: "2022-03", to: null,
      points: { en: ["Designed a lakehouse on AWS (S3, Spark, Delta) replacing a 9-year-old warehouse; <span class=metric>query costs −38%</span>.", "Built 60+ Airflow DAGs with data-quality checks; failed nightly loads dropped from weekly to <span class=metric>about once a quarter</span>.", "Mentored 3 junior engineers and introduced code review guidelines."],
        sv: ["Designade ett lakehouse på AWS (S3, Spark, Delta) som ersatte ett 9 år gammalt datalager; <span class=metric>frågekostnader −38 %</span>.", "Byggde 60+ Airflow-DAG:ar med datakvalitetskontroller; misslyckade nattkörningar minskade från varje vecka till <span class=metric>ungefär en gång per kvartal</span>.", "Handledde 3 juniora ingenjörer och införde riktlinjer för kodgranskning."] },
      tags: ["Python", "Spark", "Airflow", "AWS", "Terraform"] },
    { title: { en: "Backend Developer", sv: "Backendutvecklare" }, org: "Kodverket Consulting (fictional)", from: "2019-08", to: "2022-02",
      points: { en: ["Built REST and event-driven services in Python and Go for retail and healthcare clients.", "Cut API p95 latency from 820 ms to <span class=metric>140 ms</span> with indexing, caching and query rewrites.", "Set up CI/CD with GitHub Actions and Docker for 12 services."],
        sv: ["Byggde REST- och händelsestyrda tjänster i Python och Go för kunder inom handel och vård.", "Sänkte API:ets p95-svarstid från 820 ms till <span class=metric>140 ms</span> med index, cache och omskrivna frågor.", "Satte upp CI/CD med GitHub Actions och Docker för 12 tjänster."] },
      tags: ["Go", "FastAPI", "PostgreSQL", "Redis", "Docker"] },
    { title: { en: "IT Support Technician (part time)", sv: "IT-supporttekniker (deltid)" }, org: { en: "University IT desk (fictional)", sv: "Universitetets IT-support (påhittad)" }, from: "2016-09", to: "2019-06",
      points: { en: ["Handled around 40 tickets a week: accounts, networks, laptops.", "Wrote PowerShell scripts that automated new-student account setup."], sv: ["Hanterade runt 40 ärenden i veckan: konton, nätverk, datorer.", "Skrev PowerShell-skript som automatiserade konton för nya studenter."] },
      tags: ["Windows", "Active Directory", "PowerShell"] }
  ],
  projects: [
    { name: "openmetro-etl", desc: { en: "Open-source pipeline that loads public transport data into DuckDB. 300+ GitHub stars.", sv: "Öppen källkods-pipeline som laddar kollektivtrafikdata till DuckDB. 300+ stjärnor på GitHub." } },
    { name: { en: "Energy dashboard", sv: "Energidashboard" }, desc: { en: "Home energy dashboard with Grafana and a Raspberry Pi reading the electricity meter.", sv: "Energidashboard för hemmet med Grafana och en Raspberry Pi som läser elmätaren." } },
    { name: { en: "SQL course", sv: "SQL-kurs" }, desc: { en: "Free 6-part SQL course for beginners, held at a local library.", sv: "Gratis SQL-kurs i 6 delar för nybörjare, hållen på ett lokalt bibliotek." } },
    { name: "dq-lint", desc: { en: "Small CLI that checks CSV/Parquet files against a YAML schema.", sv: "Litet CLI som kontrollerar CSV/Parquet-filer mot ett YAML-schema." } }
  ],
  education: [{ title: { en: "M.Sc. Computer Science", sv: "Civilingenjör, datateknik" }, org: { en: "Technical university (fictional)", sv: "Tekniska högskolan (påhittad)" }, from: "2014", to: "2019",
    points: { en: ["Thesis: incremental processing of streaming sensor data."], sv: ["Exjobb: inkrementell bearbetning av strömmande sensordata."] } }],
  certs: [["AWS Certified Data Engineer – Associate", "2024"], ["Microsoft Certified: Azure Fundamentals", "2021"], ["Certified Kubernetes Application Developer (CKAD)", "2023"]]
};
let lang = (localStorage.getItem("kit-lang") || localStorage.getItem("cv:lang")) || ((navigator.language || "").toLowerCase().startsWith("sv") ? "sv" : "en");
const L = v => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] : v);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const u = k => UI[lang][k];
function fmt(d){ if (!d) return u("present"); if (d.length === 4) return d; const [y, m] = d.split("-"); return new Date(+y, +m - 1).toLocaleDateString(lang === "sv" ? "sv-SE" : "en-GB", { month: "short", year: "numeric" }); }
const entry = j => `<article class="job"><header><div><h4>${esc(L(j.title))}</h4><div class="org">${esc(L(j.org))}</div></div><time>${fmt(j.from)} – ${fmt(j.to)}</time></header>
  <ul>${L(j.points).map(p => `<li>${p}</li>`).join("")}</ul>${j.tags ? `<div class="chips">${j.tags.map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>` : ""}</article>`;
function render(){
  $("#cv").innerHTML = `<aside class="side"><div class="avatar" aria-hidden="true">${CV.initials}</div><h1>${CV.name}</h1><p class="role">${esc(L(CV.role))}</p>
    <h3>${u("contact")}</h3><ul class="contact">${CV.contact.map(([i, v, href]) => `<li><span aria-hidden="true">${i}</span> ${href ? `<a href="${href}">${esc(L(v))}</a>` : esc(L(v))}</li>`).join("")}</ul>
    <h3>${u("skills")}</h3>${CV.skills.map(([n, p]) => `<div class="skill">${esc(n)}<div class="bar" role="meter" aria-label="${esc(n)}" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div></div>`).join("")}
    <h3>${u("languages")}</h3><ul class="langs">${CV.languages.map(([a, b]) => `<li>${esc(L(a))}<span>${esc(L(b))}</span></li>`).join("")}</ul></aside>
  <div class="main"><h2>${u("profile")}</h2><p class="summary">${esc(L(CV.profile))}</p>
    <h2>${u("experience")}</h2>${CV.jobs.map(entry).join("")}
    <h2>${u("projects")}</h2><div class="projects">${CV.projects.map(p => `<div class="proj"><h4>${esc(L(p.name))}</h4><p>${esc(L(p.desc))}</p></div>`).join("")}</div>
    <h2>${u("education")}</h2>${CV.education.map(entry).join("")}
    <h2>${u("certs")}</h2><ul class="certs">${CV.certs.map(([n, y]) => `<li>${esc(n)}<time>${y}</time></li>`).join("")}</ul></div>`;
}
function applyLang(){
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach(el => el.textContent = u(el.dataset.i18n));
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $("#theme").textContent = document.body.classList.contains("dark") ? u("themeOn") : u("theme");
  document.title = `${CV.name} – CV`; render();
}
$$("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("cv:lang", lang); localStorage.setItem("kit-lang", lang); applyLang(); }));
$("#theme").addEventListener("click", () => { const d = document.body.classList.toggle("dark"); localStorage.setItem("cv:dark", d); $("#theme").setAttribute("aria-pressed", d); applyLang(); });
$("#print").addEventListener("click", () => print());
if (localStorage.getItem("cv:dark") === "true") { document.body.classList.add("dark"); $("#theme").setAttribute("aria-pressed", true); }
applyLang();

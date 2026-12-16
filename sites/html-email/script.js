"use strict";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const UI = {
  en: { back: "← All sites", title: "HTML email design", template: "Template", tWelcome: "Welcome", tNews: "Newsletter", tAlert: "Alert", content: "Content",
    to: "To (only stored in this browser)", toNote: "Not sent anywhere. Leave the example address or type your own to see it in the preview.", name: "Recipient name", brand: "Sender / brand", accent: "Accent colour",
    preview: "Preview", desktop: "🖥 Desktop", mobile: "📱 Mobile", darkPrev: "Dark mode preview", export: "Export", copy: "📋 Copy HTML", download: "⬇ Download .html",
    copied: "HTML copied to the clipboard.", copyFail: "Couldn't copy: use Download instead.", saved: "Saved as email.html.",
    tipsH: "Why it's built this way", tips: ["Tables for layout: many email clients (above all Outlook on Windows) ignore modern CSS layout.", "Inline styles: some clients strip <style> blocks, so every important style sits on the element.", "Max width 600 px, which fits most reading panes; a media query makes it full width on phones.", "Hidden preheader text controls the preview line shown in the inbox.", "A dark-mode block uses prefers-color-scheme for clients that support it.", "Real text instead of images, so the email still reads when images are blocked."] },
  sv: { back: "← Alla sidor", title: "HTML-mejldesign", template: "Mall", tWelcome: "Välkommen", tNews: "Nyhetsbrev", tAlert: "Avisering", content: "Innehåll",
    to: "Till (sparas bara i den här webbläsaren)", toNote: "Skickas ingenstans. Låt exempeladressen stå eller skriv din egen för att se den i förhandsvisningen.", name: "Mottagarens namn", brand: "Avsändare / varumärke", accent: "Accentfärg",
    preview: "Förhandsvisning", desktop: "🖥 Dator", mobile: "📱 Mobil", darkPrev: "Förhandsvisa mörkt läge", export: "Exportera", copy: "📋 Kopiera HTML", download: "⬇ Ladda ner .html",
    copied: "HTML kopierad till urklipp.", copyFail: "Kunde inte kopiera: använd Ladda ner i stället.", saved: "Sparad som email.html.",
    tipsH: "Varför den är byggd så här", tips: ["Tabeller för layout: många mejlprogram (framför allt Outlook i Windows) ignorerar modern CSS-layout.", "Inline-stilar: vissa program tar bort <style>-block, så alla viktiga stilar sitter på elementen.", "Max 600 px bred, vilket passar de flesta läsfönster; en media query gör den fullbred på mobiler.", "Dold preheader-text styr förhandsraden som syns i inkorgen.", "Ett block för mörkt läge använder prefers-color-scheme i program som stöder det.", "Riktig text i stället för bilder, så mejlet går att läsa även när bilder blockeras."] }
};
const MAIL = {
  en: {
    welcome: n => ({ subj: `Welcome aboard, ${n}!`, pre: "Your account is ready. Here's how to get started in 3 steps.", h: `Welcome, ${n} 👋`, lead: "Thanks for signing up. Your account is ready, and here's how to get the most out of it.",
      list: [["1", "Set up your profile", "Add a photo and a short bio so people recognise you."], ["2", "Create your first project", "Start from a template or a blank page."], ["3", "Invite your team", "Work together in real time."]], cta: "Get started", after: "Questions? Just reply to this email." }),
    news: n => ({ subj: "This month: 3 things worth knowing", pre: `Hi ${n}, here's your monthly roundup.`, h: "Monthly roundup", lead: `Hi ${n}, here's what happened this month.`,
      list: [["✨", "New: dark mode", "Everything now looks great at night too."], ["⚡", "Twice as fast", "Pages load in half the time after our latest update."], ["📚", "Guide: keyboard shortcuts", "Ten shortcuts that will save you an hour a week."]], cta: "Read the full update", after: "You get this email because you subscribed to updates." }),
    alert: n => ({ subj: "New sign-in to your account", pre: "We noticed a new sign-in. Was this you?", h: "New sign-in detected", lead: `Hi ${n}, your account was just signed in to from a new device.`,
      list: [["💻", "Device", "Chrome on Windows"], ["📍", "Approximate location", "Stockholm, Sweden"], ["🕒", "Time", "Today, 14:32"]], cta: "Review activity", after: "If this was you, you don't need to do anything. If not, change your password right away." }),
    footer: (b) => `© ${new Date().getFullYear()} ${b} · Example email, not a real service`, unsub: "Unsubscribe", prefs: "Email preferences", view: "View in browser" },
  sv: {
    welcome: n => ({ subj: `Välkommen ombord, ${n}!`, pre: "Ditt konto är klart. Så kommer du igång i 3 steg.", h: `Välkommen, ${n} 👋`, lead: "Tack för att du registrerade dig. Ditt konto är klart, och så här får du ut mest av det.",
      list: [["1", "Fyll i din profil", "Lägg till en bild och en kort presentation så att folk känner igen dig."], ["2", "Skapa ditt första projekt", "Börja från en mall eller en tom sida."], ["3", "Bjud in ditt team", "Jobba tillsammans i realtid."]], cta: "Kom igång", after: "Frågor? Svara bara på det här mejlet." }),
    news: n => ({ subj: "Den här månaden: 3 saker värda att veta", pre: `Hej ${n}, här är månadens sammanfattning.`, h: "Månadens sammanfattning", lead: `Hej ${n}, här är det som hände den här månaden.`,
      list: [["✨", "Nytt: mörkt läge", "Allt ser nu bra ut på kvällen också."], ["⚡", "Dubbelt så snabbt", "Sidorna laddar på halva tiden efter senaste uppdateringen."], ["📚", "Guide: kortkommandon", "Tio kortkommandon som sparar dig en timme i veckan."]], cta: "Läs hela uppdateringen", after: "Du får det här mejlet för att du prenumererar på uppdateringar." }),
    alert: n => ({ subj: "Ny inloggning på ditt konto", pre: "Vi såg en ny inloggning. Var det du?", h: "Ny inloggning upptäckt", lead: `Hej ${n}, någon loggade nyss in på ditt konto från en ny enhet.`,
      list: [["💻", "Enhet", "Chrome på Windows"], ["📍", "Ungefärlig plats", "Stockholm, Sverige"], ["🕒", "Tid", "Idag, 14:32"]], cta: "Granska aktivitet", after: "Om det var du behöver du inte göra något. Om inte, byt lösenord direkt." }),
    footer: (b) => `© ${new Date().getFullYear()} ${b} · Exempelmejl, ingen riktig tjänst`, unsub: "Avsluta prenumeration", prefs: "Mejlinställningar", view: "Visa i webbläsaren" }
};
let lang = (localStorage.getItem("kit-lang") || localStorage.getItem("mail:lang")) || ((navigator.language || "").toLowerCase().startsWith("sv") ? "sv" : "en");
const st = { tpl: "welcome", size: "desk", dark: false };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const val = (id, d) => ($(id).value.trim() || d);

function buildEmail(forPreview){
  const M = MAIL[lang], name = esc(val("#name", lang === "sv" ? "Sam" : "Sam")), brand = esc(val("#brand", "Nova")), acc = /^#[0-9a-f]{6}$/i.test($("#accent").value) ? $("#accent").value : "#4f46e5";
  const m = M[st.tpl](name), font = "font-family:Segoe UI,Helvetica,Arial,sans-serif;";
  const rows = m.list.map(([i, h, p]) => `<tr><td width="44" valign="top" style="padding:10px 0;"><div style="width:32px;height:32px;line-height:32px;border-radius:16px;background:${acc}1a;color:${acc};text-align:center;${font}font-weight:700;font-size:15px;">${i}</div></td><td valign="top" style="padding:10px 0;${font}"><div class="t1" style="font-size:16px;font-weight:600;color:#1f2433;">${h}</div><div class="t2" style="font-size:14px;line-height:21px;color:#5b6176;">${p}</div></td></tr>`).join("");
  const darkRules = `.bg{background:#111318!important}.card{background:#1b1e26!important}.t1,.h1{color:#f1f3f8!important}.t2,.lead{color:#b5bbcb!important}.foot,.foot a{color:#8a90a3!important}`;
  return `<!DOCTYPE html>
<html lang="${lang}" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>${m.subj}</title>
<style>
  body{margin:0;padding:0;}
  table{border-collapse:collapse;}
  @media (max-width:620px){ .wrap{width:100%!important;} .pad{padding:24px 20px!important;} .h1{font-size:24px!important;line-height:30px!important;} }
  @media (prefers-color-scheme:dark){ ${darkRules} }
  ${forPreview && st.dark ? darkRules : ""}
</style>
</head>
<body style="margin:0;padding:0;background:#f3f4f7;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${m.pre}&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>
<table role="presentation" class="bg" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f7;">
<tr><td align="center" style="padding:24px 12px;">
  <table role="presentation" class="wrap" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:600px;">
    <tr><td style="padding:0 4px 16px;${font}font-size:13px;" class="foot"><a href="#" style="color:#8a90a3;">${M.view}</a></td></tr>
    <tr><td style="background:${acc};border-radius:14px 14px 0 0;padding:22px 32px;${font}font-size:20px;font-weight:800;color:#ffffff;letter-spacing:.5px;">◆ ${brand}</td></tr>
    <tr><td class="card pad" style="background:#ffffff;border-radius:0 0 14px 14px;padding:36px 40px;">
      <h1 class="h1" style="margin:0 0 12px;${font}font-size:28px;line-height:34px;color:#1f2433;">${m.h}</h1>
      <p class="lead" style="margin:0 0 18px;${font}font-size:16px;line-height:25px;color:#5b6176;">${m.lead}</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:26px 0 8px;"><tr><td align="center" bgcolor="${acc}" style="border-radius:10px;">
        <a href="#" style="display:inline-block;padding:14px 28px;${font}font-size:16px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:10px;">${m.cta} →</a>
      </td></tr></table>
      <p class="t2" style="margin:18px 0 0;${font}font-size:14px;line-height:21px;color:#5b6176;">${m.after}</p>
    </td></tr>
    <tr><td align="center" class="foot" style="padding:22px 20px;${font}font-size:12px;line-height:19px;color:#8a90a3;">
      ${M.footer(brand)}<br><a href="#" style="color:#8a90a3;">${M.unsub}</a> · <a href="#" style="color:#8a90a3;">${M.prefs}</a>
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;
}
function render(){
  const M = MAIL[lang], m = M[st.tpl](esc(val("#name", "Sam")));
  $("#frame").srcdoc = buildEmail(true);
  $("#hFrom").textContent = val("#brand", "Nova"); $("#hTo").textContent = "→ " + val("#to", "you@example.com");
  $("#hSubj").innerHTML = m.subj; $("#hPre").innerHTML = m.pre;
  $("#inbox").classList.toggle("mob", st.size === "mob");
  $$("#tpl button").forEach(b => b.setAttribute("aria-pressed", b.dataset.t === st.tpl));
  $$("#size button").forEach(b => b.setAttribute("aria-pressed", b.dataset.s === st.size));
  $("#frame").onload = () => { try { $("#frame").style.height = $("#frame").contentDocument.documentElement.scrollHeight + "px"; } catch (e) {} };
}
$$("#tpl button").forEach(b => b.addEventListener("click", () => { st.tpl = b.dataset.t; render(); }));
$$("#size button").forEach(b => b.addEventListener("click", () => { st.size = b.dataset.s; render(); }));
$("#dark").addEventListener("change", e => { st.dark = e.target.checked; render(); });
["#name", "#brand", "#accent"].forEach(id => $(id).addEventListener("input", render));
$("#to").addEventListener("input", () => { localStorage.setItem("mail:to", $("#to").value); render(); });
$("#to").value = localStorage.getItem("mail:to") || "";
const say = k => { $("#status").textContent = UI[lang][k]; };
$("#copy").addEventListener("click", async () => { try { await navigator.clipboard.writeText(buildEmail(false)); say("copied"); } catch (e) { say("copyFail"); } });
$("#dl").addEventListener("click", () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([buildEmail(false)], { type: "text/html" })); a.download = "email.html"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); say("saved"); });
function applyLang(){
  document.documentElement.lang = lang; document.title = UI[lang].title;
  $$("[data-i18n]").forEach(el => el.textContent = UI[lang][el.dataset.i18n]);
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $("#tips").innerHTML = ""; UI[lang].tips.forEach(x => { const li = document.createElement("li"); li.textContent = x; $("#tips").append(li); });
  $("#status").textContent = ""; render();
}
$$("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("mail:lang", lang); localStorage.setItem("kit-lang", lang); applyLang(); }));
$("#brand").placeholder = "Nova"; $("#name").placeholder = "Sam";
applyLang();

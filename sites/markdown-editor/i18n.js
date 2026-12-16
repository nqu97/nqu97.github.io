/* SV/EN texts: I18N for data-t attributes, SVMAP for strings built in script.js (L()). */
window.I18N = {
"sv": {
"k0": "← Alla sidor",
"k1": "📝 Anteckningar",
"k2": "＋ Ny",
"k3": "Filtrera dokument",
"k4": "Importera .md",
"k6": "Redigera",
"k7": "Delad",
"k8": "Förhandsvisning",
"k9": "Exportera ▾",
"k10": "Ladda ner .md",
"k11": "Ladda ner .html",
"k12": "Kopiera HTML",
"k13": "Skriv ut / PDF",
"title": "Markdown-editor",
"filterPh": "Filtrera …",
"edPh": "Börja skriva markdown …",
"fmtA": "Formatering",
"viewA": "Vy",
"sideA": "Visa/dölj dokumentlistan"
},
"en": {
"k0": "← All sites",
"k1": "📝 Notes",
"k2": "＋ New",
"k3": "Filter documents",
"k4": "Import .md",
"k6": "Edit",
"k7": "Split",
"k8": "Preview",
"k9": "Export ▾",
"k10": "Download .md",
"k11": "Download .html",
"k12": "Copy HTML",
"k13": "Print / PDF",
"title": "Markdown editor",
"filterPh": "Filter…",
"edPh": "Start writing markdown…",
"fmtA": "Formatting",
"viewA": "View",
"sideA": "Toggle document list"
}
};
window.SVMAP = {
"Saved": "Sparat",
"⚠ Could not save (storage full?)": "⚠ Kunde inte spara (lagringen full?)",
"Saving…": "Sparar …",
"Untitled": "Namnlös",
"just now": "nyss",
"{n} min ago": "för {n} min sedan",
"{n} h ago": "för {n} h sedan",
"Delete {t}": "Ta bort {t}",
"Delete \"{t}\"? This cannot be undone.": "Ta bort ”{t}”? Det går inte att ångra.",
"Document deleted": "Dokumentet togs bort",
"{w} words · {c} characters · {m} min read": "{w} ord · {c} tecken · {m} min läsning",
"HTML copied": "HTML kopierad",
"Could not copy": "Kunde inte kopiera",
"File is too large (max 2 MB)": "Filen är för stor (max 2 MB)"
};
window.L = (s, v) => { let r = KIT.lang === "sv" && SVMAP[s] || s; if (v) r = r.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? ""); return r; };

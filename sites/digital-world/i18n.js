/* SV/EN texts: I18N for data-t attributes, SVMAP for strings built in script.js (L()). */
window.I18N = {
"sv": {
"k1": "← Alla sidor",
"k2": "Digital värld",
"k3": "Gå runt i en neonvärld och samla de svävande datakuberna.",
"k5": "<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> / pilar",
"k6": "gå",
"k7": "Mus",
"k8": "titta runt",
"k10": "hoppa",
"k12": "spring",
"k13": "visa/dölj karta",
"k15": "paus",
"k16": "Pekskärm",
"k17": "vänster spak flyttar, dra på högra sidan för att titta, tryck ⤒ för att hoppa",
"title": "Digital värld"
},
"en": {
"k1": "← All sites",
"k2": "Digital world",
"k3": "Walk through a neon world and collect the floating data cubes.",
"k5": "<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> / arrows",
"k6": "move",
"k7": "Mouse",
"k8": "look around",
"k10": "jump",
"k12": "run",
"k13": "toggle map",
"k15": "pause",
"k16": "Touch",
"k17": "left stick moves, drag right side to look, tap ⤒ to jump",
"title": "Digital world"
}
};
window.SVMAP = {
"Enter": "Gå in",
"Resume": "Fortsätt",
"🎉 All data collected!": "🎉 All data insamlad!",
"+1 data cube ({n} left)": "+1 datakub ({n} kvar)",
"Sector": "Sektor",
"Touch controls enabled.": "Pekkontroller aktiverade.",
"Click Enter to capture the mouse.": "Klicka på Gå in för att fånga musen."
};
window.L = (s, v) => { let r = KIT.lang === "sv" && SVMAP[s] || s; if (v) r = r.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? ""); return r; };

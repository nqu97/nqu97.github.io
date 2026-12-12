/* All text on the page in English and Swedish.
   UI strings live in STR; depth data (zones, life, vessels, the depth guide) carry both languages. */
// generic vessel names read better with an article inside Swedish sentences
const svName = n => n === "Militär ubåt" ? "en militär ubåt" : n;
const cap = s => s[0].toUpperCase() + s.slice(1);
window.I18N = {
STR: {
  en: {
    title: "Deep ocean dive",
    back: "← All sites",
    h1: "Dive into the deep ocean",
    intro: "Scroll down to sink from the surface to the deepest point on Earth, almost 11 km down. Watch the pressure, light and life change, read what happens to the body and to vessels at each depth, and see how deep different submarines can go.",
    ride: "Ride along in:",
    rideNone: "Nothing, just watch",
    fish: "Show fish and sharks",
    scroll: "↓ Scroll to dive ↓",
    hudLabel: "Current depth",
    surface: "Surface",
    pressure: "Pressure", perCm: "On every cm²", temp: "Temperature", light: "Sunlight",
    almostNone: "almost none", none: "none",
    guideWhat: "What happens here", guideRisk: "Risks", guideFact: "Did you know?",
    guideToggle: "Depth guide",
    withinRated: (n, r) => `✓ Within ${n}'s rated depth (${r} m).`,
    creaking: p => `⚠ The hull is creaking. Hull stress ${p} %`,
    deeperThan: (n, r, p) => `⚠ Deeper than ${n} was built for (${r} m). Hull stress ${p} %`,
    titanLostHud: "Titan was lost near this depth on 18 June 2023.",
    failHud: r => `Hull failure (illustration): far beyond ${r} m.`,
    crashTitanH: "Titan's hull failed near this depth",
    crashTitanP: "On 18 June 2023 the hull collapsed in a few milliseconds at about 3 800 m. All five people on board died. This sequence is an illustration.",
    crashH: "💥 Hull failure (illustration)",
    crashP: (n, r) => `${n} went far beyond its rated depth of ${r} m. Real vessels are designed with safety margins, and the exact failure depth can't be known in advance.`,
    backToSurface: "Back to the surface",
    labH: "🔬 Pressure lab",
    labP: "Choose a vessel and a depth. See how much the water presses on it, and whether it's inside what it was built for.",
    vessel: "Vessel", depth: "Depth",
    labPress: "Water pressure", labForce: "Force on a 50 cm window", labLike: "That's like the weight of", labRated: "Rated depth", labStatus: "Status",
    tonnes: "tonnes", estimate: "(estimate)", almostNothing: "almost nothing",
    like: ["a bag of sugar", "an adult person", "a car", "an elephant", "a loaded truck", "a blue whale", "a jumbo jet"],
    labOk: n => `Within what ${n} was built for.`,
    labOver: "Beyond the rated depth: no longer safe, even if the hull might still hold for now.",
    labLost: "Far beyond the rated depth: the hull would be expected to fail (illustration).",
    labTitan: "Titan's hull failed at about this depth in 2023 (illustration below).",
    labNote: "The implosion animation is an illustration. Real vessels are designed with safety margins and the exact depth at which a hull fails is not known in advance; it depends on its material, flaws and how many dives it has already done.",
    barsH: "Deepest dives at a glance",
    barsNote: "Rated or record depths from public sources. Military submarine depths are secret; the value shown is a common public estimate.",
    barsAria: "Bar chart of how deep each vessel or animal can go",
    foot: "Pressure is calculated as 1 atm + water weight (seawater ≈ 1 025 kg/m³). Temperatures, light and the depth limits for divers are typical values; they vary with place, season, equipment and the person. This page is for learning, not diving advice.",
    replay: "▶ Show the illustration in the pressure lab",
    risksH: "⚠ The dangers of going deep",
    bodyH: "What pressure does to the human body",
    vesselH: "What can go wrong for a deep-sea vessel",
    sources: "Sources: NOAA Ocean Exploration, Woods Hole Oceanographic Institution, diving medicine references (DAN), US Coast Guard Marine Board of Investigation (Titan).",
    m: "m", atm: "atm", bar: "bar", kg: "kg"
  },
  sv: {
    title: "Dyk ner i djuphavet",
    back: "← Alla sidor",
    h1: "Dyk ner i djuphavet",
    intro: "Scrolla nedåt för att sjunka från ytan till den djupaste punkten på jorden, nästan 11 km ner. Se hur tryck, ljus och liv förändras, läs vad som händer med kroppen och med farkoster på varje djup, och se hur djupt olika ubåtar klarar.",
    ride: "Åk med i:",
    rideNone: "Ingenting, bara titta",
    fish: "Visa fiskar och hajar",
    scroll: "↓ Scrolla för att dyka ↓",
    hudLabel: "Nuvarande djup",
    surface: "Ytan",
    pressure: "Tryck", perCm: "På varje cm²", temp: "Temperatur", light: "Solljus",
    almostNone: "nästan inget", none: "inget",
    guideWhat: "Vad händer här", guideRisk: "Risker", guideFact: "Visste du?",
    guideToggle: "Djupguide",
    withinRated: (n, r) => `✓ Inom ${svName(n)}s byggda djup (${r} m).`,
    creaking: p => `⚠ Skrovet knakar. Skrovbelastning ${p} %`,
    deeperThan: (n, r, p) => `⚠ Djupare än ${svName(n)} är byggd för (${r} m). Skrovbelastning ${p} %`,
    titanLostHud: "Titan förliste nära detta djup den 18 juni 2023.",
    failHud: r => `Skrovet brister (illustration): långt bortom ${r} m.`,
    crashTitanH: "Titans skrov brast nära detta djup",
    crashTitanP: "Den 18 juni 2023 kollapsade skrovet på några millisekunder på cirka 3 800 m djup. Alla fem ombord omkom. Sekvensen är en illustration.",
    crashH: "💥 Skrovet brister (illustration)",
    crashP: (n, r) => `${cap(svName(n))} gick långt förbi sitt byggda djup på ${r} m. Riktiga farkoster har säkerhetsmarginaler, och exakt vid vilket djup ett skrov brister går inte att veta i förväg.`,
    backToSurface: "Tillbaka till ytan",
    labH: "🔬 Trycklabbet",
    labP: "Välj en farkost och ett djup. Se hur hårt vattnet trycker och om farkosten är inom det den är byggd för.",
    vessel: "Farkost", depth: "Djup",
    labPress: "Vattentryck", labForce: "Kraft på ett fönster (50 cm)", labLike: "Det motsvarar vikten av", labRated: "Byggd för", labStatus: "Status",
    tonnes: "ton", estimate: "(uppskattning)", almostNothing: "nästan ingenting",
    like: ["en påse socker", "en vuxen människa", "en bil", "en elefant", "en fullastad lastbil", "en blåval", "ett jumbojetplan"],
    labOk: n => `Inom det ${svName(n)} är byggd för.`,
    labOver: "Förbi det byggda djupet: inte längre säkert, även om skrovet kanske håller en stund till.",
    labLost: "Långt förbi det byggda djupet: skrovet väntas brista (illustration).",
    labTitan: "Titans skrov brast på ungefär detta djup 2023 (illustration nedan).",
    labNote: "Implosionen är en illustration. Riktiga farkoster har säkerhetsmarginaler och exakt vid vilket djup ett skrov brister går inte att veta i förväg; det beror på material, defekter och hur många dyk det redan gjort.",
    barsH: "De djupaste dyken i jämförelse",
    barsNote: "Byggda djup eller rekorddjup från offentliga källor. Militära ubåtars djup är hemliga; värdet är en vanlig offentlig uppskattning.",
    barsAria: "Stapeldiagram över hur djupt varje farkost eller djur kan gå",
    foot: "Trycket räknas som 1 atm + vattnets vikt (havsvatten ≈ 1 025 kg/m³). Temperatur, ljus och djupgränser för dykare är typiska värden; de varierar med plats, årstid, utrustning och person. Sidan är till för att lära sig, inte dykråd.",
    replay: "▶ Visa illustrationen i trycklabbet",
    risksH: "⚠ Farorna med att gå djupt",
    bodyH: "Vad trycket gör med människokroppen",
    vesselH: "Vad som kan gå fel för en djuphavsfarkost",
    sources: "Källor: NOAA Ocean Exploration, Woods Hole Oceanographic Institution, dykmedicinska källor (DAN), amerikanska kustbevakningens haveriutredning (Titan).",
    m: "m", atm: "atm", bar: "bar", kg: "kg"
  }
},

ZONES: [
  [0, { en: ["Sunlight zone", "Epipelagic · 0–200 m. Enough light for plants and algae, so most ocean life lives here."], sv: ["Solljuszonen", "Epipelagial · 0–200 m. Tillräckligt med ljus för växter och alger, så det mesta av havets liv finns här."] }],
  [200, { en: ["Twilight zone", "Mesopelagic · 200–1 000 m. Faint blue light, no plants. Many animals make their own light."], sv: ["Skymningszonen", "Mesopelagial · 200–1 000 m. Svagt blått ljus, inga växter. Många djur gör sitt eget ljus."] }],
  [1000, { en: ["Midnight zone", "Bathypelagic · 1 000–4 000 m. Total darkness apart from bioluminescence. Around 4 °C."], sv: ["Midnattszonen", "Batypelagial · 1 000–4 000 m. Totalt mörker förutom självlysande djur. Runt 4 °C."] }],
  [4000, { en: ["Abyssal zone", "Abyssopelagic · 4 000–6 000 m. Near freezing; vast muddy plains cover much of the planet."], sv: ["Abyssalzonen", "Abyssopelagial · 4 000–6 000 m. Nära fryspunkten; enorma slätter av slam täcker en stor del av jorden."] }],
  [6000, { en: ["Hadal zone", "Hadalpelagic · 6 000–11 000 m. The deep-sea trenches; very few people have ever been here."], sv: ["Hadalzonen", "Hadalpelagial · 6 000–11 000 m. Djuphavsgravarna; mycket få människor har någonsin varit här."] }]
],

LIFE: [
  [5, "🐬", { en: ["Dolphins and coral reefs", "Most reefs grow in the top 30 m."], sv: ["Delfiner och korallrev", "De flesta rev växer i de översta 30 metrarna."] }],
  [10, "👂", { en: ["Pressure has doubled", "At 10 m you feel it in your ears: 2 atm, twice the surface."], sv: ["Trycket har fördubblats", "På 10 m känner du det i öronen: 2 atm, dubbelt så mycket som vid ytan."] }],
  [40, "🤿", { en: ["Recreational scuba limit", "Around 40 m for trained sport divers."], sv: ["Gränsen för sportdykning", "Runt 40 m för utbildade sportdykare."] }],
  [150, "🐟", { en: ["Tuna and sharks", "Hunting in the sunlit water."], sv: ["Tonfisk och hajar", "Jagar i det solbelysta vattnet."] }],
  [332, "🏅", { en: ["Scuba depth record", "332 m (2014), followed by many hours of decompression."], sv: ["Djuprekord med dykutrustning", "332 m (2014), följt av många timmars dekompression."] }],
  [500, "🦑", { en: ["Lanternfish and squid", "Lanternfish rise toward the surface at night to feed."], sv: ["Prickfisk och bläckfisk", "Prickfiskar stiger mot ytan på natten för att äta."] }],
  [534, "🧑‍🚀", { en: ["Deepest working dive at sea", "Saturation divers reached 534 m in 1988, breathing a hydrogen mix."], sv: ["Djupaste arbetsdyket i havet", "Mättnadsdykare nådde 534 m 1988, med en gasblandning med väte."] }],
  [800, "🐙", { en: ["Giant squid", "Usually found roughly 300–1 000 m down."], sv: ["Jättebläckfisk", "Finns oftast ungefär 300–1 000 m ner."] }],
  [1500, "🎣", { en: ["Anglerfish", "Uses a glowing lure to attract prey in the dark."], sv: ["Marulk (djuphavsmarulk)", "Använder ett lysande bete för att locka till sig byten i mörkret."] }],
  [2000, "🐋", { en: ["Sperm whales hunting", "They dive to around 2 000 m to catch squid."], sv: ["Kaskeloter på jakt", "De dyker till runt 2 000 m för att fånga bläckfisk."] }],
  [2992, "🐳", { en: ["Deepest mammal dive", "A Cuvier's beaked whale was recorded at 2 992 m."], sv: ["Djupaste däggdjursdyket", "En småtandad näbbval har uppmätts på 2 992 m."] }],
  [3800, "⚓", { en: ["Wreck of the Titanic", "Lies about 3 800 m down in the North Atlantic."], sv: ["Titanics vrak", "Ligger cirka 3 800 m ner i Nordatlanten."] }],
  [4500, "🥒", { en: ["Sea cucumbers and tripod fish", "Common on the abyssal plains."], sv: ["Sjögurkor och trefotsfiskar", "Vanliga på djuphavsslätterna."] }],
  [8336, "🐠", { en: ["Deepest fish ever filmed", "A snailfish at 8 336 m (2022) in the Izu–Ogasawara Trench."], sv: ["Djupaste fisken som filmats", "En snigelfisk på 8 336 m (2022) i Izu–Ogasawaragraven."] }],
  [8849, "🏔️", { en: ["If Mount Everest stood here", "It is 8 849 m tall: its peak would still be 2 km under water."], sv: ["Om Mount Everest stod här", "Berget är 8 849 m högt: toppen skulle fortfarande vara 2 km under vattnet."] }],
  [10935, "🕳️", { en: ["Challenger Deep, Mariana Trench", "The deepest known point of the ocean, about 10 900–11 000 m."], sv: ["Challengerdjupet, Marianergraven", "Havets djupaste kända punkt, cirka 10 900–11 000 m."] }]
],

VESSELS: [
  { id: "sub", icon: "🛥️", rated: 450, kind: "est", en: ["Military submarine", "Real test depths are secret; a few hundred metres is a common public estimate."], sv: ["Militär ubåt", "De verkliga provdjupen är hemliga; några hundra meter är en vanlig offentlig uppskattning."] },
  { id: "titan", icon: "🟡", rated: 4000, kind: "titan", lostAt: 3800, en: ["Titan (OceanGate)", "Claimed design depth ~4 000 m. Imploded in 2023 on a dive to ~3 800 m."], sv: ["Titan (OceanGate)", "Påstått konstruktionsdjup ~4 000 m. Implosion 2023 under ett dyk till ~3 800 m."] },
  { id: "alvin", icon: "🔵", rated: 6500, en: ["Alvin (USA)", "Research submersible, upgraded in 2022 to reach 6 500 m."], sv: ["Alvin (USA)", "Forskningsfarkost, uppgraderad 2022 för att nå 6 500 m."] },
  { id: "shinkai", icon: "⚪", rated: 6500, en: ["Shinkai 6500 (Japan)", "Research submersible rated to 6 500 m."], sv: ["Shinkai 6500 (Japan)", "Forskningsfarkost byggd för 6 500 m."] },
  { id: "jiaolong", icon: "🐉", rated: 7062, en: ["Jiaolong (China)", "Reached 7 062 m in the Mariana Trench in 2012."], sv: ["Jiaolong (Kina)", "Nådde 7 062 m i Marianergraven 2012."] },
  { id: "trieste", icon: "🎈", rated: 10916, en: ["Trieste (1960)", "First crewed dive to the Challenger Deep, 1960."], sv: ["Trieste (1960)", "Första bemannade dyket till Challengerdjupet, 1960."] },
  { id: "dc", icon: "🟢", rated: 10908, en: ["Deepsea Challenger (2012)", "Solo dive to the Challenger Deep, 2012."], sv: ["Deepsea Challenger (2012)", "Ensamdyk till Challengerdjupet, 2012."] },
  { id: "lf", icon: "🔺", rated: 10935, en: ["Limiting Factor", "Built and certified for repeated dives to full ocean depth (2019)."], sv: ["Limiting Factor", "Byggd och certifierad för upprepade dyk till havets största djup (2019)."] }
],
ANIMALS_FOR_BARS: [[332, { en: "Scuba record", sv: "Rekord med dykutrustning" }], [534, { en: "Saturation divers (at sea)", sv: "Mättnadsdykare (i havet)" }], [2000, { en: "Sperm whale", sv: "Kaskelot" }], [2992, { en: "Cuvier's beaked whale", sv: "Småtandad näbbval" }], [8336, { en: "Snailfish (deepest fish)", sv: "Snigelfisk (djupaste fisken)" }]],

/* The depth guide: what happens, the risks, and a fact, for each band of depth */
GUIDE: [
  { from: 0, to: 10,
    en: { t: "Just below the surface", what: ["Water is about 800 times denser than air, so pressure rises fast: +1 atm for every 10 m.", "Red light is absorbed first; by 5–10 m red things already look brownish."], risk: ["Ear and sinus squeeze (barotrauma) if you don't equalise.", "Holding your breath while rising on scuba can tear the lungs: the air expands as pressure drops."], fact: "The biggest relative pressure change is in the first 10 m: it doubles." },
    sv: { t: "Strax under ytan", what: ["Vatten är ungefär 800 gånger tätare än luft, så trycket ökar snabbt: +1 atm per 10 m.", "Rött ljus försvinner först; redan på 5–10 m ser röda saker brunaktiga ut."], risk: ["Tryck i öron och bihålor (barotrauma) om man inte tryckutjämnar.", "Att hålla andan när man stiger med dykutrustning kan skada lungorna: luften utvidgar sig när trycket minskar."], fact: "Den största relativa tryckförändringen sker de första 10 metrarna: trycket fördubblas." } },
  { from: 10, to: 30,
    en: { t: "Sport diving depths", what: ["At 20 m the pressure is 3 atm: every breath from the tank contains three times as many molecules.", "Your air runs out faster the deeper you go."], risk: ["Decompression sickness (\"the bends\"): nitrogen dissolves in the body and can form bubbles if you rise too fast.", "Running out of air, getting cold, losing your buddy."], fact: "A balloon filled at the surface would be squeezed to a third of its size at 20 m." },
    sv: { t: "Djup för sportdykning", what: ["På 20 m är trycket 3 atm: varje andetag från flaskan innehåller tre gånger så många molekyler.", "Luften tar slut snabbare ju djupare du är."], risk: ["Dykarsjuka: kväve löses i kroppen och kan bilda bubblor om man stiger för snabbt.", "Att luften tar slut, att man fryser eller tappar bort sin dykkompis."], fact: "En ballong som fylls vid ytan pressas ihop till en tredjedel av sin storlek på 20 m." } },
  { from: 30, to: 60,
    en: { t: "The limit of air", what: ["From around 30 m, nitrogen starts to act like a drug on the brain.", "Below about 56 m the oxygen in normal air reaches levels that can poison the nervous system."], risk: ["Nitrogen narcosis: feeling drunk, poor judgement, slow reactions.", "Oxygen toxicity: sudden seizures underwater, often fatal.", "Long decompression stops are needed on the way up."], fact: "Divers sometimes describe narcosis as like drinking a glass of wine for every 10–15 m." },
    sv: { t: "Luftens gräns", what: ["Från runt 30 m börjar kvävet påverka hjärnan som en drog.", "Under ungefär 56 m blir syret i vanlig luft så koncentrerat att det kan förgifta nervsystemet."], risk: ["Djupberusning (kvävenarkos): man känner sig berusad, tänker sämre och reagerar långsamt.", "Syreförgiftning: plötsliga kramper under vattnet, ofta dödligt.", "Långa dekompressionsstopp krävs på vägen upp."], fact: "Dykare beskriver ibland djupberusning som ett glas vin för var 10–15:e meter." } },
  { from: 60, to: 200,
    en: { t: "Technical diving", what: ["Divers here breathe special mixes with helium (trimix) to avoid narcosis and oxygen poisoning.", "Only blue light remains; by 200 m less than 1 % of the sunlight is left."], risk: ["Hours of decompression for minutes at depth.", "Hypothermia: helium carries heat away from the body faster.", "Equipment failure is hard to survive: you can't simply swim up."], fact: "Below about 100 m the water temperature hardly changes between day and night." },
    sv: { t: "Teknisk dykning", what: ["Dykare här andas särskilda blandningar med helium (trimix) för att undvika djupberusning och syreförgiftning.", "Bara blått ljus finns kvar; på 200 m återstår mindre än 1 % av solljuset."], risk: ["Timmar av dekompression för några minuter på djupet.", "Nedkylning: helium leder bort värme från kroppen snabbare.", "Ett utrustningsfel är svårt att överleva: man kan inte bara simma upp."], fact: "Under ungefär 100 m ändras vattentemperaturen knappt mellan dag och natt." } },
  { from: 200, to: 700,
    en: { t: "Saturation divers and submarines", what: ["Commercial divers live for weeks in pressurised chambers and work at these depths; they only decompress once, at the end.", "Military submarines operate here, keeping 1 atm inside a thick steel hull."], risk: ["High pressure nervous syndrome (HPNS): shaking, nausea and confusion from about 150–200 m.", "For a submarine: going below its test depth, flooding, fire or losing propulsion."], fact: "The deepest working dive at sea was 534 m (1988); in a test chamber divers have been pressurised to the equivalent of 701 m." },
    sv: { t: "Mättnadsdykare och ubåtar", what: ["Yrkesdykare bor i veckor i tryckkammare och arbetar på dessa djup; de dekomprimerar bara en gång, i slutet.", "Militära ubåtar opererar här och håller 1 atm inne i ett tjockt stålskrov."], risk: ["Högtrycksnervsyndrom (HPNS): skakningar, illamående och förvirring från ungefär 150–200 m.", "För en ubåt: att gå under provdjupet, vatteninträngning, brand eller att framdrivningen slutar fungera."], fact: "Det djupaste arbetsdyket i havet var 534 m (1988); i en tryckkammare har dykare trycksatts motsvarande 701 m." } },
  { from: 700, to: 1000,
    en: { t: "Beyond any diver", what: ["No human body can be exposed to this pressure. People only come here inside vessels that keep 1 atm inside.", "The last trace of sunlight disappears around 1 000 m."], risk: ["Everything depends on the hull and its windows holding.", "A leak at this pressure enters as a jet strong enough to cut."], fact: "Sound travels furthest in a layer around 1 000 m deep (the SOFAR channel): whales may use it to call across whole oceans." },
    sv: { t: "Bortom alla dykare", what: ["Ingen människokropp tål det här trycket. Människor kommer bara hit i farkoster som håller 1 atm inuti.", "Det sista spåret av solljus försvinner runt 1 000 m."], risk: ["Allt hänger på att skrovet och fönstren håller.", "En läcka vid det här trycket kommer in som en stråle så kraftig att den kan skära."], fact: "Ljud färdas längst i ett lager på ungefär 1 000 m djup (SOFAR-kanalen): valar kan använda det för att ropa över hela hav." } },
  { from: 1000, to: 4000,
    en: { t: "The midnight zone", what: ["Total darkness. Most animals here make light (bioluminescence) to hunt, hide or find a mate.", "Food arrives as \"marine snow\": dead plankton and particles sinking from above."], risk: ["Getting tangled in wreckage, cables or rock while you can only see a few metres.", "Power or life-support problems: the ascent takes hours.", "A hull weakened by earlier dives can fail without warning, as happened to Titan at ~3 800 m."], fact: "Styrofoam cups taken down on a submersible come back shrunk to about a third of their size." },
    sv: { t: "Midnattszonen", what: ["Totalt mörker. De flesta djur här gör eget ljus (bioluminiscens) för att jaga, gömma sig eller hitta en partner.", "Maten kommer som \"havssnö\": döda plankton och partiklar som sjunker från ytan."], risk: ["Att fastna i vrakdelar, kablar eller berg när man bara ser några meter.", "Problem med ström eller livsuppehållande system: uppstigningen tar timmar.", "Ett skrov som försvagats av tidigare dyk kan brista utan förvarning, som hände Titan på ~3 800 m."], fact: "Frigolitmuggar som följer med en farkost ner kommer upp krympta till ungefär en tredjedel." } },
  { from: 4000, to: 6000,
    en: { t: "The abyss", what: ["Temperatures of 1–2 °C, and plains of soft mud that cover about half of the Earth's surface.", "Animals grow slowly and live long because there is so little food."], risk: ["Rescue is almost impossible: only a handful of vehicles in the world can reach this depth.", "Emergency ascent relies on dropping weights; if they jam, the crew is stuck."], fact: "Most of the sea floor has never been seen by human eyes or mapped in detail." },
    sv: { t: "Djuphavet", what: ["Temperaturer på 1–2 °C, och slätter av mjukt slam som täcker ungefär halva jordens yta.", "Djuren växer långsamt och lever länge eftersom det finns så lite mat."], risk: ["Räddning är nästan omöjlig: bara en handfull farkoster i världen kan nå detta djup.", "Nödupstigning bygger på att man släpper vikter; om de fastnar sitter besättningen fast."], fact: "Större delen av havsbotten har aldrig setts av människor eller kartlagts i detalj." } },
  { from: 6000, to: 11100,
    en: { t: "The trenches", what: ["Pressure over 600–1 100 atm. Even water is squeezed: at the bottom it is about 5 % denser than at the surface.", "Life still exists: amphipods, sea cucumbers and snailfish down to around 8 300 m."], risk: ["Only a few vessels ever built can survive here, and there is no rescue capability at all.", "Every material, seal and window is pushed to its limit; fatigue from many dives matters."], fact: "More people have walked on the Moon (12) than have reached the Challenger Deep in the 20th century (2). Since 2019 the number has grown to a few dozen." },
    sv: { t: "Djuphavsgravarna", what: ["Tryck på över 600–1 100 atm. Till och med vatten pressas ihop: på botten är det ungefär 5 % tätare än vid ytan.", "Det finns fortfarande liv: märlkräftor, sjögurkor och snigelfiskar ner till runt 8 300 m."], risk: ["Bara några få farkoster som någonsin byggts klarar sig här, och det finns ingen räddningsmöjlighet alls.", "Varje material, tätning och fönster pressas till sin gräns; utmattning efter många dyk spelar roll."], fact: "Fler människor har gått på månen (12) än som nådde Challengerdjupet under 1900-talet (2). Sedan 2019 har antalet vuxit till några dussin." } }
],

TITAN: {
  en: `<h2>What happened to Titan?</h2>
    <p class="lead">On 18 June 2023 the submersible <b>Titan</b>, run by the company OceanGate, imploded during a dive to the wreck of the Titanic in the North Atlantic. All <b>five people</b> on board died.</p>
    <ol class="timeline">
      <li><b>The dive:</b> Titan started its descent toward the Titanic wreck, about <b>3 800 m</b> down, where the water pressure is around <b>380 times</b> the pressure at the surface. Contact with the support ship was lost about 1 hour 45 minutes into the dive.</li>
      <li><b>The search:</b> a large international search followed. On 22 June, a remotely operated vehicle found Titan's debris on the seabed about 500 m from the Titanic's bow, consistent with a catastrophic implosion.</li>
      <li><b>The hull:</b> most deep submersibles use a hull of steel or titanium, often a sphere, the best shape for spreading pressure evenly. Titan's passenger hull was an unusual <b>carbon-fibre composite cylinder</b> with titanium end caps. Composites can be damaged by repeated loading in ways that are hard to detect, and Titan was not certified by an independent classification society.</li>
      <li><b>The investigation:</b> the US Coast Guard's Marine Board of Investigation concluded in its 2025 report that the disaster was preventable, pointing to inadequate design, testing and maintenance of the hull and to serious problems with the company's safety culture.</li>
    </ol>
    <div class="physics"><h3>Why an implosion is so fast</h3>
      <p>At 3 800 m every square centimetre of the hull carries the weight of about <b>390 kg</b>. As long as the hull holds, nothing happens. When it fails, the water has nothing to hold it back: the hull collapses inward in a few <b>milliseconds</b>, faster than the nervous system can register. The air inside is compressed so quickly that it heats up sharply.</p></div>
    <p class="small muted">Written with respect for those who died and their families.</p>`,
  sv: `<h2>Vad hände med Titan?</h2>
    <p class="lead">Den 18 juni 2023 imploderade farkosten <b>Titan</b>, som drevs av företaget OceanGate, under ett dyk till Titanics vrak i Nordatlanten. Alla <b>fem personer</b> ombord omkom.</p>
    <ol class="timeline">
      <li><b>Dyket:</b> Titan började sin färd ner mot Titanics vrak, cirka <b>3 800 m</b> ner, där vattentrycket är ungefär <b>380 gånger</b> trycket vid ytan. Kontakten med moderfartyget bröts ungefär 1 timme och 45 minuter in i dyket.</li>
      <li><b>Sökandet:</b> en stor internationell sökinsats följde. Den 22 juni hittade en fjärrstyrd undervattensfarkost Titans vrakdelar på botten, cirka 500 m från Titanics för, vilket stämde med en katastrofal implosion.</li>
      <li><b>Skrovet:</b> de flesta djuphavsfarkoster har ett skrov av stål eller titan, ofta en sfär, den bästa formen för att fördela trycket jämnt. Titans passagerarskrov var en ovanlig <b>cylinder av kolfiberkomposit</b> med gavlar av titan. Kompositer kan skadas av upprepad belastning på sätt som är svåra att upptäcka, och Titan var inte certifierad av något oberoende klassningssällskap.</li>
      <li><b>Utredningen:</b> den amerikanska kustbevakningens haverikommission (Marine Board of Investigation) kom i sin rapport 2025 fram till att olyckan gick att förhindra. Den pekade på brister i hur skrovet konstruerades, testades och underhölls och på allvarliga problem med företagets säkerhetskultur.</li>
    </ol>
    <div class="physics"><h3>Varför en implosion går så fort</h3>
      <p>På 3 800 m bär varje kvadratcentimeter av skrovet vikten av ungefär <b>390 kg</b>. Så länge skrovet håller händer ingenting. När det brister finns inget som håller emot vattnet: skrovet kollapsar inåt på några <b>millisekunder</b>, snabbare än nervsystemet hinner uppfatta. Luften inuti pressas ihop så snabbt att den hettas upp kraftigt.</p></div>
    <p class="small muted">Skrivet med respekt för de omkomna och deras anhöriga.</p>`
},

RISKS: {
  en: `<div class="risk-grid">
    <div><h3>🫁 What pressure does to the human body</h3><ul>
      <li><b>Squeeze (barotrauma):</b> air spaces in ears, sinuses and lungs get compressed; it can burst eardrums if you don't equalise.</li>
      <li><b>Decompression sickness:</b> gas dissolved under pressure forms bubbles if you rise too fast, causing pain, paralysis or death.</li>
      <li><b>Nitrogen narcosis:</b> from ~30 m, breathing air makes you feel drunk.</li>
      <li><b>Oxygen toxicity:</b> below ~56 m on air, oxygen can trigger seizures.</li>
      <li><b>HPNS:</b> from ~150–200 m on helium mixes: tremors, nausea, confusion.</li>
      <li><b>Cold:</b> water draws heat out of the body about 25 times faster than air.</li>
    </ul></div>
    <div><h3>🚢 What can go wrong for a deep-sea vessel</h3><ul>
      <li><b>Hull failure:</b> going too deep, flaws in the material, or fatigue from many dives.</li>
      <li><b>Window or seal failure:</b> the weakest points; at depth even a tiny leak is violent.</li>
      <li><b>Entanglement:</b> on wrecks, cables, nets or rock, in darkness.</li>
      <li><b>Power and life support:</b> batteries, CO₂ scrubbers and oxygen must last until you are back.</li>
      <li><b>Fire:</b> in a closed hull there is nowhere to go.</li>
      <li><b>No rescue:</b> below a few hundred metres, outside help is very limited, so vessels must be able to return on their own (e.g. by dropping weights).</li>
    </ul></div>
  </div>`,
  sv: `<div class="risk-grid">
    <div><h3>🫁 Vad trycket gör med människokroppen</h3><ul>
      <li><b>Tryckskador (barotrauma):</b> luftfyllda hålrum i öron, bihålor och lungor pressas ihop; trumhinnor kan spricka om man inte tryckutjämnar.</li>
      <li><b>Dykarsjuka:</b> gas som lösts i kroppen under tryck bildar bubblor om man stiger för snabbt och kan ge smärta, förlamning eller död.</li>
      <li><b>Djupberusning:</b> från ~30 m gör luften att man känner sig berusad.</li>
      <li><b>Syreförgiftning:</b> under ~56 m med vanlig luft kan syret orsaka kramper.</li>
      <li><b>HPNS:</b> från ~150–200 m med heliumblandningar: darrningar, illamående och förvirring.</li>
      <li><b>Kyla:</b> vatten drar värme ur kroppen ungefär 25 gånger snabbare än luft.</li>
    </ul></div>
    <div><h3>🚢 Vad som kan gå fel för en djuphavsfarkost</h3><ul>
      <li><b>Skrovet brister:</b> för stort djup, defekter i materialet eller utmattning efter många dyk.</li>
      <li><b>Fönster eller tätningar ger vika:</b> de svagaste punkterna; på djupet är även en liten läcka våldsam.</li>
      <li><b>Att fastna:</b> i vrak, kablar, nät eller berg, i mörker.</li>
      <li><b>Ström och livsuppehållande system:</b> batterier, koldioxidrenare och syre måste räcka tills man är uppe igen.</li>
      <li><b>Brand:</b> i ett slutet skrov finns ingenstans att ta vägen.</li>
      <li><b>Ingen räddning:</b> under några hundra meter är hjälp utifrån mycket begränsad, så farkoster måste kunna ta sig upp på egen hand (t.ex. genom att släppa vikter).</li>
    </ul></div>
  </div>`
}
};

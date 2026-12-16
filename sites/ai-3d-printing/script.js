import * as THREE from "../_kit/vendor/three.module.min.js";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

/* ------------------------------------------------------------------ text */
const T = {
  en: {
    back: "← All sites", navSim: "Simulator", navPipe: "Pipeline", navSlicer: "Slicer", navGen: "Generative design", navRisks: "Risks", navBuild: "What you can build", navPrompts: "AI prompts", light: "☀️ Light", dark: "🌙 Dark",
    eyebrow: "3D printing × artificial intelligence", title: "What happens when 3D printers get an AI brain?",
    lead: "A 3D printer builds things layer by layer from a file. AI can help at every step: turning an idea into a model, finding a lighter shape, choosing settings, watching the print and checking the result. Try it below.",
    simH: "1. Print simulator with an AI camera", simP: "Start a print, then cause a failure. With AI monitoring on, a simulated camera model notices the problem and pauses the printer. Turn it off and see how much plastic and time are wasted. (A simulation: the detection timing is illustrative.)",
    canvasAria: "3D printer printing an object layer by layer", start: "▶ Start print", pause: "⏸ Pause", resume: "▶ Resume", reset: "↺ Reset", aiOn: "AI monitoring (camera)", model: "Model", speed: "Speed",
    faultH: "Cause a failure", fSpaghetti: "🍝 Spaghetti", fShift: "↔️ Layer shift", fClog: "🚫 Nozzle clog",
    sLayer: "Layer", sTime: "Print time", sUsed: "Filament used", sWaste: "Wasted", conf: "AI: problem", models: { vase: "Vase", cup: "Cup", rocket: "Rocket" },
    log: { start: "Print started.", done: "Print finished.", paused: "Paused by you.", reset: "Reset.", fault: f => `Failure injected: ${f}.`, aiSees: (f, p) => `AI camera: possible ${f} (${p}% sure)…`, aiStop: (f, l) => `AI paused the print: ${f} detected after ${l} layers. Material saved.`, noAi: f => `No AI watching. The printer keeps going with a ${f}.` },
    alertAi: (f, g) => `⏸ AI paused the print: ${f} detected. Wasted only ${g} g.`, alertNoAi: (f, g) => `⚠️ Print finished with a ${f}. ${g} g of filament wasted, and you only find out now.`, alertDone: "✅ Print finished without problems.",
    faultNames: { spaghetti: "spaghetti failure (part came loose)", shift: "layer shift", clog: "nozzle clog (no plastic comes out)" },
    pipeH: "2. The pipeline: from idea to finished part", pipeP: "Each step, without and with AI. The tags show how far each part has come.", now: "Exists today", soon: "Emerging", future: "Mostly research", without: "Without AI", withAi: "With AI",
    steps: [
      ["💬", "Idea → 3D model", "Describe what you want in words or a sketch.", "You learn CAD and draw every part by hand.", "Text-to-3D and text-to-CAD tools draft a model from a description. The drafts still need checking and fixing before printing.", "soon"],
      ["🧬", "Generative design", "Tell the computer the loads, fixings and material.", "An engineer guesses a shape, tests it, repeats.", "Algorithms grow a light, organic shape that only keeps material where forces flow. Several CAD tools already offer this.", "now"],
      ["🩺", "Printability check", "Make the model printable.", "Fix holes, thin walls and overhangs manually.", "Software repairs meshes, finds the best orientation and adds supports automatically.", "now"],
      ["🔪", "Slicing", "Turn the model into layers and nozzle paths.", "Trial and error with dozens of settings.", "A model suggests layer height, infill and speed for your goal (fast, strong, cheap, pretty). Try it in section 3.", "soon"],
      ["📷", "Watching the print", "A camera looks at the print bed.", "You check now and then, or come back to a mess.", "Computer vision spots spaghetti, detached parts or blobs and pauses the printer. Available on some printers and as add-ons.", "now"],
      ["🔁", "Closed-loop control", "Sensors measure while printing.", "Settings are fixed before the print starts.", "The printer adjusts flow, temperature or speed during the print based on what it measures, like a pilot correcting course.", "soon"],
      ["🔍", "Inspection", "Is the part what we wanted?", "Measure with calipers, look for defects by eye.", "A 3D scan is compared with the CAD model and differences are coloured. Common in industry.", "now"],
      ["🏭", "Self-improving print farm", "Many printers working together.", "People start jobs and swap plates.", "Software schedules jobs across printers, robots swap plates, and data from every print improves the next one.", "future"]
    ],
    slH: "3. Slicer: settings, time and material", slP: "Change the settings and see the estimate. Then ask the helper for a goal: it picks settings and explains why. (A simple rule-based helper that stands in for an AI model; real printers vary.)",
    slObj: "Object", slLayer: "Layer height (mm)", slInfill: "Infill (%)", slWalls: "Walls", slMat: "Material", slGoal: "Ask the helper to optimise for", gFast: "⚡ Speed", gStrong: "💪 Strength", gCheap: "💰 Low cost", gPretty: "✨ Looks",
    rTime: "print time", rMass: "filament", rCost: "material cost", rStr: "strength score", mStr: "Strength", mQual: "Surface quality", mSpeed: "Speed",
    layersAria: "Side view of the layers", slFine: "Estimates assume a 0.4 mm nozzle at about 60 mm/s and typical material densities and prices. Real slicers calculate exact paths.",
    objs: { stand: "Phone stand", vase: "Vase (thin walls)", bracket: "Shelf bracket", mini: "Figurine" },
    mats: { PLA: "PLA (easy, stiff)", PETG: "PETG (tougher)", ABS: "ABS (heat-resistant)", TPU: "TPU (flexible)" },
    goalWhy: {
      fast: "Thicker layers (0.28 mm) mean fewer layers, and low infill means less plastic to lay down. Two walls are enough for a test print.",
      strong: "Strength comes mostly from walls, so it uses four, plus 40 % infill. Thinner layers bond a bit better.",
      cheap: "Low infill and two walls use the least plastic. 0.24 mm layers keep the print reasonably fast.",
      pretty: "Thin 0.12 mm layers hide the stair-step lines on curves. Three walls give a smooth outer surface."
    },
    genH: "4. Generative design: let the computer find the shape", genP: "A shelf bracket is fixed to the wall on the left and carries a load on the right. Drag the slider to let the optimiser remove material where it isn't needed.",
    genIter: "Optimise", genAria: "Bracket shape being optimised", genOut: (m) => `${m}% of the material`, genFine: "Illustration: material is kept along the paths the load travels to the wall. Real tools run a structural simulation (finite element analysis) in every step.",
    riskH: "7. Risks and limits",
    buildH: "5. Powerful things people build with 3D printers", buildP: "From the desk at home to rockets. Green = possible on a normal desktop printer, purple = needs industrial machines (metal, concrete, medical resins). Each card says how AI makes it stronger.",
    bAll: "All", bHome: "🏠 At home", bPro: "🏭 Industry", bAi: "🧠 AI makes the biggest difference", home: "Desktop printer", pro: "Industrial", withAiL: "With AI:",
    prH: "6. Advanced AI prompts for building things", prP: "Pick a prompt, add your topic and copy it to an AI. With “make it printable” on, the prompt also asks for printable parts, materials, print settings and assembly. The prompts are in English because they work best that way with most AI tools.",
    prSearch: "Search prompts", prSearchPh: "Search prompts…", prTopic: "Your topic", prTopicPh: "Your topic, e.g. \"a school garden\" or \"waters plants by itself\"", prPrint: "Make it 3D-printable", prAll: "All", prCopy: "📋 Copy", prCopied: "✓ Copied", prCount: (n, m) => `${n} of ${m} prompts`, prMore: "All 405 prompts, with a document builder:", prLink: "Snippet document writer →",
    printReq: "Requirement: the result must be buildable with 3D printing (a desktop FDM printer where possible). List the printable parts, materials, print settings, non-printed parts and assembly steps, and say which claims are untested.",
    builds: [
      ["🦾", "Prosthetic hands", "Volunteer networks such as e-NABLE print low-cost prosthetic hands, mostly for children who quickly outgrow them.", "home", "fit the design to a phone scan or photos of the arm and adjust finger strength.", true],
      ["🫀", "Surgery planning models", "Hospitals print a patient's own organ or bone from CT scans so surgeons can plan and practise before operating.", "pro", "automatically outline organs in the scan, which used to take hours by hand.", true],
      ["🦷", "Hearing aids & dental aligners", "Most custom in-ear hearing aid shells, and the moulds for clear dental aligners, are 3D printed from a scan of each person.", "pro", "turn a scan into the right shape for each person in seconds.", true],
      ["🚀", "Rocket engine parts", "Rocket companies print engine chambers and parts in metal alloys, with cooling channels that are impossible to machine.", "pro", "generative design packs cooling channels and removes weight.", true],
      ["✈️", "Jet engine fuel nozzles", "GE's LEAP engine fuel nozzle tip is printed as one part instead of about 20 welded pieces, and it lasts longer.", "pro", "find shapes that combine parts and save weight while staying strong.", true],
      ["🏠", "Houses", "Huge printers extrude concrete walls; several homes have been printed this way, much faster than building by hand.", "pro", "optimise layouts, wall shapes and material use for the local climate.", false],
      ["🤖", "Robots & drones", "Frames, grippers, gears and whole robot arms can be printed at home and combined with motors and a microcontroller.", "home", "design light parts for the loads and write the control code.", true],
      ["🔬", "Open lab equipment", "Projects like the OpenFlexure microscope let schools and labs print scientific instruments for a fraction of the price.", "home", "analyse the images the instrument takes, e.g. counting cells.", false],
      ["🔧", "Spare parts & repairs", "Broken clips, knobs and brackets for things that are no longer sold can be measured and printed in an hour.", "home", "turn a photo and a few measurements into a model that fits.", true],
      ["🏭", "Jigs, fixtures & tools", "Factories print holders and tools for their production lines in days instead of waiting weeks for machined ones.", "pro", "suggest the jig shape from the part's CAD model.", false],
      ["🖨️", "Printers that print printers", "The RepRap project started the idea of a printer that can print many of its own parts, which helped make desktop printers cheap.", "home", "improve and test new printer designs in simulation first.", false],
      ["👟", "Lattice structures", "Shoe midsoles, helmet liners and bike saddles use printed lattices that are soft in one place and firm in another.", "pro", "tune the lattice cell by cell for pressure and comfort.", true]
    ],
    risks: [
      ["🫥", "Looks right, isn't", "AI-generated models can look perfect but have thin walls, hidden holes or weak spots. Always check and test."],
      ["🦺", "Safety-critical parts", "Brackets, helmets or car parts need real testing. A layer that bonds badly can break without warning."],
      ["⚖️", "Rights and rules", "Generated designs can copy protected products. Some objects are illegal to make in many countries, AI or not."],
      ["🔥", "Unattended printers", "A hot nozzle running alone is a fire risk. Cameras help, but smoke detectors and supervision still matter."],
      ["🔒", "Cameras and cloud", "A camera watching your room sends images somewhere. Check where the data goes and who can see it."],
      ["♻️", "Plastic waste", "Failed prints and supports become waste. AI can reduce failures, but printing less unnecessary stuff helps most."]
    ],
    foot: "Simulations and estimates on this page are simplified for learning. Tools named as examples change quickly; check current capabilities."
  },
  sv: {
    back: "← Alla sidor", navSim: "Simulator", navPipe: "Kedjan", navSlicer: "Slicer", navGen: "Generativ design", navRisks: "Risker", navBuild: "Vad man kan bygga", navPrompts: "AI-prompter", light: "☀️ Ljust", dark: "🌙 Mörkt",
    eyebrow: "3D-utskrift × artificiell intelligens", title: "Vad händer när 3D-skrivare får en AI-hjärna?",
    lead: "En 3D-skrivare bygger saker lager för lager från en fil. AI kan hjälpa till i varje steg: göra en idé till en modell, hitta en lättare form, välja inställningar, övervaka utskriften och kontrollera resultatet. Testa nedan.",
    simH: "1. Utskriftssimulator med AI-kamera", simP: "Starta en utskrift och orsaka sedan ett fel. Med AI-övervakning på märker en simulerad kameramodell problemet och pausar skrivaren. Stäng av den och se hur mycket plast och tid som går till spillo. (En simulering: tiden till upptäckt är ett exempel.)",
    canvasAria: "3D-skrivare som skriver ut ett föremål lager för lager", start: "▶ Starta utskrift", pause: "⏸ Pausa", resume: "▶ Fortsätt", reset: "↺ Återställ", aiOn: "AI-övervakning (kamera)", model: "Modell", speed: "Fart",
    faultH: "Orsaka ett fel", fSpaghetti: "🍝 Spaghetti", fShift: "↔️ Lagerförskjutning", fClog: "🚫 Igensatt munstycke",
    sLayer: "Lager", sTime: "Utskriftstid", sUsed: "Filament använt", sWaste: "Spill", conf: "AI: problem", models: { vase: "Vas", cup: "Kopp", rocket: "Raket" },
    log: { start: "Utskriften startade.", done: "Utskriften klar.", paused: "Pausad av dig.", reset: "Återställd.", fault: f => `Fel infört: ${f}.`, aiSees: (f, p) => `AI-kamera: möjlig ${f} (${p} % säker)…`, aiStop: (f, l) => `AI pausade utskriften: ${f} upptäckt efter ${l} lager. Material sparat.`, noAi: f => `Ingen AI övervakar. Skrivaren fortsätter med ${f}.` },
    alertAi: (f, g) => `⏸ AI pausade utskriften: ${f} upptäckt. Bara ${g} g spill.`, alertNoAi: (f, g) => `⚠️ Utskriften blev klar med ${f}. ${g} g filament till spillo, och du märker det först nu.`, alertDone: "✅ Utskriften blev klar utan problem.",
    faultNames: { spaghetti: "spaghettifel (delen lossnade)", shift: "lagerförskjutning", clog: "igensatt munstycke (ingen plast kommer ut)" },
    pipeH: "2. Kedjan: från idé till färdig del", pipeP: "Varje steg, utan och med AI. Etiketterna visar hur långt varje del har kommit.", now: "Finns idag", soon: "På väg", future: "Mest forskning", without: "Utan AI", withAi: "Med AI",
    steps: [
      ["💬", "Idé → 3D-modell", "Beskriv vad du vill ha med ord eller en skiss.", "Du lär dig CAD och ritar varje del för hand.", "Text-till-3D- och text-till-CAD-verktyg gör ett utkast utifrån en beskrivning. Utkasten behöver fortfarande kontrolleras och rättas innan utskrift.", "soon"],
      ["🧬", "Generativ design", "Ange belastning, fästpunkter och material.", "En ingenjör gissar en form, testar, upprepar.", "Algoritmer växer fram en lätt, organisk form som bara behåller material där krafterna går. Flera CAD-verktyg har redan detta.", "now"],
      ["🩺", "Kontroll av utskrivbarhet", "Gör modellen utskrivbar.", "Laga hål, tunna väggar och överhäng för hand.", "Programvara lagar modellen, hittar bästa riktningen och lägger till stöd automatiskt.", "now"],
      ["🔪", "Slicing", "Gör om modellen till lager och munstycksbanor.", "Testa dig fram bland dussintals inställningar.", "En modell föreslår lagerhöjd, fyllnad och fart för ditt mål (snabbt, starkt, billigt, snyggt). Testa i avsnitt 3.", "soon"],
      ["📷", "Övervaka utskriften", "En kamera tittar på byggplattan.", "Du kollar ibland, eller kommer tillbaka till en röra.", "Datorseende upptäcker spaghetti, lossnade delar eller klumpar och pausar skrivaren. Finns på vissa skrivare och som tillbehör.", "now"],
      ["🔁", "Sluten reglering", "Sensorer mäter under utskriften.", "Inställningarna låses innan utskriften börjar.", "Skrivaren justerar flöde, temperatur eller fart under utskriften utifrån mätningarna, som en pilot som rättar kursen.", "soon"],
      ["🔍", "Kontroll", "Blev delen som vi ville?", "Mät med skjutmått, leta fel med ögonen.", "En 3D-skanning jämförs med CAD-modellen och skillnader färgas. Vanligt inom industrin.", "now"],
      ["🏭", "Självförbättrande skrivarfarm", "Många skrivare som jobbar ihop.", "Människor startar jobb och byter plattor.", "Programvara fördelar jobb mellan skrivare, robotar byter plattor och data från varje utskrift förbättrar nästa.", "future"]
    ],
    slH: "3. Slicer: inställningar, tid och material", slP: "Ändra inställningarna och se uppskattningen. Be sedan hjälparen om ett mål: den väljer inställningar och förklarar varför. (En enkel regelbaserad hjälpare som står i stället för en AI-modell; riktiga skrivare varierar.)",
    slObj: "Föremål", slLayer: "Lagerhöjd (mm)", slInfill: "Fyllnad (%)", slWalls: "Väggar", slMat: "Material", slGoal: "Be hjälparen optimera för", gFast: "⚡ Fart", gStrong: "💪 Styrka", gCheap: "💰 Låg kostnad", gPretty: "✨ Utseende",
    rTime: "utskriftstid", rMass: "filament", rCost: "materialkostnad", rStr: "styrkepoäng", mStr: "Styrka", mQual: "Ytkvalitet", mSpeed: "Fart",
    layersAria: "Lagren sedda från sidan", slFine: "Uppskattningarna förutsätter ett 0,4 mm-munstycke på ungefär 60 mm/s och typiska materialdensiteter och priser. Riktiga slicers räknar ut exakta banor.",
    objs: { stand: "Mobilställ", vase: "Vas (tunna väggar)", bracket: "Hyllkonsol", mini: "Figur" },
    mats: { PLA: "PLA (lätt, styv)", PETG: "PETG (segare)", ABS: "ABS (tål värme)", TPU: "TPU (flexibel)" },
    goalWhy: {
      fast: "Tjockare lager (0,28 mm) ger färre lager, och låg fyllnad betyder mindre plast att lägga. Två väggar räcker för en testutskrift.",
      strong: "Styrkan kommer mest från väggarna, så den använder fyra, plus 40 % fyllnad. Tunnare lager fäster lite bättre.",
      cheap: "Låg fyllnad och två väggar använder minst plast. 0,24 mm-lager håller utskriften ganska snabb.",
      pretty: "Tunna 0,12 mm-lager döljer trappstegslinjerna på kurvor. Tre väggar ger en jämn yta."
    },
    genH: "4. Generativ design: låt datorn hitta formen", genP: "En hyllkonsol sitter fast i väggen till vänster och bär en last till höger. Dra i reglaget så tar optimeraren bort material där det inte behövs.",
    genIter: "Optimera", genAria: "Konsolens form optimeras", genOut: (m) => `${m} % av materialet`, genFine: "Illustration: materialet behålls längs de vägar som lasten går till väggen. Riktiga verktyg kör en hållfasthetssimulering (finita elementmetoden) i varje steg.",
    riskH: "7. Risker och begränsningar",
    buildH: "5. Kraftfulla saker man bygger med 3D-skrivare", buildP: "Från skrivbordet hemma till raketer. Grönt = går på en vanlig hemmaskrivare, lila = kräver industrimaskiner (metall, betong, medicinska resiner). Varje kort berättar hur AI gör det ännu bättre.",
    bAll: "Alla", bHome: "🏠 Hemma", bPro: "🏭 Industri", bAi: "🧠 AI gör störst skillnad", home: "Hemmaskrivare", pro: "Industri", withAiL: "Med AI:",
    prH: "6. Avancerade AI-prompter för att bygga saker", prP: "Välj en prompt, lägg till ditt ämne och kopiera den till en AI. Med ”gör den utskrivbar” på ber prompten också om utskrivbara delar, material, inställningar och montering. Prompterna är på engelska eftersom de fungerar bäst så med de flesta AI-verktyg.",
    prSearch: "Sök prompter", prSearchPh: "Sök prompter…", prTopic: "Ditt ämne", prTopicPh: "Ditt ämne på engelska, t.ex. \"a school garden\"", prPrint: "Gör den 3D-utskrivbar", prAll: "Alla", prCopy: "📋 Kopiera", prCopied: "✓ Kopierad", prCount: (n, m) => `${n} av ${m} prompter`, prMore: "Alla 405 prompter, med dokumentbyggare:", prLink: "Dokument av snippets →",
    printReq: "Requirement: the result must be buildable with 3D printing (a desktop FDM printer where possible). List the printable parts, materials, print settings, non-printed parts and assembly steps, and say which claims are untested.",
    builds: [
      ["🦾", "Handproteser", "Volontärnätverk som e-NABLE skriver ut billiga handproteser, mest till barn som snabbt växer ur dem.", "home", "anpassa designen efter en mobilskanning eller bilder av armen och justera fingrarnas styrka.", true],
      ["🫀", "Modeller för operationsplanering", "Sjukhus skriver ut patientens eget organ eller ben från en datortomografi så att kirurger kan planera och öva innan operationen.", "pro", "rita ut organen i bilderna automatiskt, något som förut tog timmar för hand.", true],
      ["🦷", "Hörapparater & tandskenor", "De flesta skräddarsydda hörapparatskal som sitter i örat, och formarna till genomskinliga tandskenor, skrivs ut från en skanning av varje person.", "pro", "göra om en skanning till rätt form för varje person på några sekunder.", true],
      ["🚀", "Raketmotordelar", "Raketföretag skriver ut motorkammare och delar i metallegeringar, med kylkanaler som är omöjliga att fräsa fram.", "pro", "generativ design packar kylkanaler och tar bort vikt.", true],
      ["✈️", "Bränslemunstycken i jetmotorer", "Bränslemunstycket i GE:s LEAP-motor skrivs ut som en del i stället för ungefär 20 svetsade delar, och håller längre.", "pro", "hitta former som slår ihop delar och sparar vikt men är lika starka.", true],
      ["🏠", "Hus", "Jättestora skrivare lägger ut betongväggar; flera hus har byggts så, mycket snabbare än för hand.", "pro", "optimera planlösning, väggformer och material för klimatet på platsen.", false],
      ["🤖", "Robotar & drönare", "Ramar, gripdon, kugghjul och hela robotarmar kan skrivas ut hemma och kombineras med motorer och en mikrokontroller.", "home", "konstruera lätta delar för belastningen och skriva styrkoden.", true],
      ["🔬", "Öppen labbutrustning", "Projekt som OpenFlexure-mikroskopet låter skolor och labb skriva ut vetenskapliga instrument för en bråkdel av priset.", "home", "analysera bilderna instrumentet tar, t.ex. räkna celler.", false],
      ["🔧", "Reservdelar & lagning", "Trasiga klämmor, rattar och fästen till saker som inte säljs längre kan mätas upp och skrivas ut på en timme.", "home", "göra om ett foto och några mått till en modell som passar.", true],
      ["🏭", "Fixturer & verktyg", "Fabriker skriver ut hållare och verktyg till produktionen på några dagar i stället för att vänta veckor på frästa.", "pro", "föreslå fixturens form utifrån delens CAD-modell.", false],
      ["🖨️", "Skrivare som skriver ut skrivare", "RepRap-projektet startade idén om en skrivare som kan skriva ut många av sina egna delar, vilket hjälpte till att göra hemmaskrivare billiga.", "home", "förbättra och testa nya skrivardesigner i simulering först.", false],
      ["👟", "Gitterstrukturer", "Skosulor, hjälmfoder och cykelsadlar använder utskrivna gitter som är mjuka på ett ställe och fasta på ett annat.", "pro", "ställa in gittret cell för cell efter tryck och komfort.", true]
    ],
    risks: [
      ["🫥", "Ser rätt ut, är det inte", "AI-gjorda modeller kan se perfekta ut men ha tunna väggar, dolda hål eller svaga punkter. Kontrollera och testa alltid."],
      ["🦺", "Säkerhetskritiska delar", "Konsoler, hjälmar eller bildelar måste testas på riktigt. Ett lager som fäster dåligt kan gå sönder utan förvarning."],
      ["⚖️", "Rättigheter och regler", "Genererade designer kan kopiera skyddade produkter. Vissa föremål är olagliga att tillverka i många länder, med eller utan AI."],
      ["🔥", "Skrivare utan tillsyn", "Ett varmt munstycke som går ensamt är en brandrisk. Kameror hjälper, men brandvarnare och tillsyn behövs fortfarande."],
      ["🔒", "Kameror och moln", "En kamera i ditt rum skickar bilder någonstans. Kolla vart datan går och vem som kan se den."],
      ["♻️", "Plastavfall", "Misslyckade utskrifter och stöd blir avfall. AI kan minska misslyckanden, men att skriva ut mindre onödigt hjälper mest."]
    ],
    foot: "Simuleringar och uppskattningar på sidan är förenklade för lärande. Verktyg som nämns som exempel förändras snabbt; kolla vad de kan idag."
  }
};
let lang = (localStorage.getItem("kit-lang") || localStorage.getItem("ap:lang")) || ((navigator.language || "").toLowerCase().startsWith("sv") ? "sv" : "en");
const t = k => T[lang][k];

/* ------------------------------------------------------------------ theme */
function setTheme(th){ document.documentElement.dataset.theme = th; localStorage.setItem("ap:theme", th); $("#theme").textContent = th === "dark" ? t("light") : t("dark"); }
$("#theme").addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

/* ------------------------------------------------------------------ 1. simulator */
const canvas = $("#c");
let renderer = null;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true }); renderer.setPixelRatio(Math.min(2, devicePixelRatio)); renderer.localClippingEnabled = true; } catch (e) { canvas.replaceWith(Object.assign(document.createElement("p"), { textContent: "WebGL is not available.", className: "note" })); }
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0a0e14);
const camera = new THREE.PerspectiveCamera(38, 4 / 3, .1, 100);
scene.add(new THREE.HemisphereLight(0xffffff, 0x334455, 1.2));
const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(3, 6, 4); scene.add(sun);

const HEIGHT = 2.2, LAYERS = 110, MASS = { vase: 42, cup: 31, rocket: 38 };
const PROFILES = {
  vase: y => .45 + .28 * Math.sin(y * 2.1 + .3) * (1 - y / 4) + .05 * Math.sin(y * 9),
  cup: y => y < .08 ? .55 : .5 + y * .08,
  rocket: y => y < 1.5 ? .42 + .08 * Math.sin(y * 3) : Math.max(.02, .5 * (1 - (y - 1.5) / .72) ** .7)
};
const printer = new THREE.Group(); scene.add(printer);
const metal = new THREE.MeshStandardMaterial({ color: 0x3a4250, metalness: .6, roughness: .4 });
const bed = new THREE.Mesh(new THREE.BoxGeometry(3, .08, 3), new THREE.MeshStandardMaterial({ color: 0x1f2a33, roughness: .8 })); bed.position.y = -.04; printer.add(bed);
const grid = new THREE.GridHelper(3, 12, 0x2f3f4d, 0x24313c); grid.position.y = .002; printer.add(grid);
for (const x of [-1.6, 1.6]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.1, 3.3, .1), metal); p.position.set(x, 1.6, -1.4); printer.add(p); }
const top = new THREE.Mesh(new THREE.BoxGeometry(3.3, .1, .1), metal); top.position.set(0, 3.25, -1.4); printer.add(top);
const gantry = new THREE.Mesh(new THREE.BoxGeometry(3.3, .08, .08), metal); printer.add(gantry);
const head = new THREE.Group(); printer.add(head);
const block = new THREE.Mesh(new THREE.BoxGeometry(.28, .22, .28), new THREE.MeshStandardMaterial({ color: 0xff8a3d, roughness: .5 })); block.position.y = .2; head.add(block);
const nozzle = new THREE.Mesh(new THREE.ConeGeometry(.06, .12, 16), new THREE.MeshStandardMaterial({ color: 0xc9a227, metalness: .8, roughness: .3 })); nozzle.rotation.x = Math.PI; nozzle.position.y = .06; head.add(nozzle);
const glow = new THREE.PointLight(0xff8a3d, 0, 1.2); glow.position.y = .02; head.add(glow);
const camBox = new THREE.Mesh(new THREE.BoxGeometry(.18, .14, .1), new THREE.MeshStandardMaterial({ color: 0x111 })); camBox.position.set(1.45, 2.6, -1.3); camBox.lookAt(0, 1, 0); printer.add(camBox);
const camLed = new THREE.Mesh(new THREE.SphereGeometry(.025), new THREE.MeshBasicMaterial({ color: 0x00ff88 })); camLed.position.set(1.45, 2.6, -1.22); printer.add(camLed);

const plastic = new THREE.MeshStandardMaterial({ color: 0x38d6c4, roughness: .55, side: THREE.DoubleSide });
const plastic2 = plastic.clone();
const cutTop = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), cutTop2 = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), cutBottom2 = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
plastic.clippingPlanes = [cutTop]; plastic2.clippingPlanes = [cutTop2, cutBottom2];
let part = null, part2 = null;
function buildPart(kind){
  [part, part2].forEach(m => m && (printer.remove(m), m.geometry.dispose()));
  const pts = []; for (let i = 0; i <= 120; i++) { const y = i / 120 * HEIGHT; pts.push(new THREE.Vector2(Math.max(.02, PROFILES[kind](y)), y)); }
  const geo = new THREE.LatheGeometry(pts, 72);
  part = new THREE.Mesh(geo, plastic); part2 = new THREE.Mesh(geo, plastic2); part2.visible = false;
  printer.add(part, part2);
}
const spaghetti = new THREE.Group(); printer.add(spaghetti);
const spagMat = new THREE.LineBasicMaterial({ color: 0x38d6c4 });

const sim = { running: false, done: false, layer: 0, progress: 0, theta: 0, fault: null, faultLayer: 0, detectAt: 0, stopped: false, waste: 0, minutes: 0, kind: "vase", conf: 0, shiftX: 0, frozenH: 0 };
function resetSim(){
  Object.assign(sim, { running: false, done: false, layer: 0, progress: 0, theta: 0, fault: null, faultLayer: 0, detectAt: 0, stopped: false, waste: 0, minutes: 0, conf: 0, shiftX: 0, frozenH: 0 });
  sim.kind = $("#model").value || "vase"; buildPart(sim.kind); spaghetti.clear(); part2.position.x = 0; part.visible = true;
  $("#alert").hidden = true; $("#log").innerHTML = ""; updateUi(); setCut(0);
}
function setCut(h){ cutTop.constant = h; }
const log = (msg, cls) => { const li = document.createElement("li"); li.textContent = msg; if (cls) li.className = cls; $("#log").prepend(li); };
const fName = f => t("faultNames")[f];
function fmtTime(min){ const h = Math.floor(min / 60), m = Math.round(min % 60); return h ? `${h} h ${m} min` : `${m} min`; }
function updateUi(){
  $("#sLayer").textContent = `${sim.layer} / ${LAYERS}`;
  $("#sTime").textContent = fmtTime(sim.minutes);
  $("#sUsed").textContent = `${(MASS[sim.kind] * sim.layer / LAYERS).toFixed(1)} g`;
  $("#sWaste").textContent = `${sim.waste.toFixed(1)} g`;
  $("#confBar").style.width = sim.conf + "%"; $("#confVal").textContent = Math.round(sim.conf) + "%";
  $("#start").textContent = sim.running ? t("pause") : sim.layer > 0 && !sim.done ? t("resume") : t("start");
  $("#start").disabled = sim.done; $$("[data-fault]").forEach(b => b.disabled = !sim.running || !!sim.fault);
  $("#camtag").classList.toggle("off", !$("#ai").checked); camLed.material.color.set($("#ai").checked ? 0x00ff88 : 0x333333);
}
function addSpaghetti(y){
  const pts = [], r = PROFILES[sim.kind](Math.min(HEIGHT, y)) + .1;
  let a = Math.random() * 6, x = Math.cos(a) * r, z = Math.sin(a) * r, yy = y;
  for (let i = 0; i < 40; i++) { a += (Math.random() - .5) * 1.6; x += Math.cos(a) * .05; z += Math.sin(a) * .05; yy += (Math.random() - .45) * .03; pts.push(new THREE.Vector3(x, Math.max(.01, yy), z)); }
  spaghetti.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), spagMat));
}
function injectFault(kind){
  if (!sim.running || sim.fault) return;
  sim.fault = kind; sim.faultLayer = sim.layer; sim.detectAt = sim.layer + 3 + Math.floor(Math.random() * 5);
  sim.frozenH = sim.layer / LAYERS * HEIGHT;
  if (kind === "shift") { sim.shiftX = .22; part2.visible = true; part2.position.x = sim.shiftX; cutBottom2.constant = -sim.frozenH; }
  log(t("log").fault(fName(kind)), "bad");
  if (!$("#ai").checked) log(t("log").noAi(fName(kind)), "bad");
}
function finish(byAi){
  sim.running = false; sim.done = true; glow.intensity = 0;
  const a = $("#alert"); a.hidden = false;
  if (byAi) { a.className = "alert"; a.textContent = t("alertAi")(fName(sim.fault), sim.waste.toFixed(1)); log(t("log").aiStop(fName(sim.fault), sim.layer - sim.faultLayer), "ok"); }
  else if (sim.fault) { a.className = "alert"; a.textContent = t("alertNoAi")(fName(sim.fault), sim.waste.toFixed(1)); log(t("log").done); }
  else { a.className = "alert ok"; a.textContent = t("alertDone"); log(t("log").done, "ok"); }
  updateUi();
}
function stepLayer(){
  sim.layer++;
  const y = sim.layer / LAYERS * HEIGHT, r = PROFILES[sim.kind](y);
  sim.minutes += 1.2 + r * 3.2;   // longer outlines take longer
  const gPerLayer = MASS[sim.kind] / LAYERS;
  if (sim.fault) {
    if (sim.fault !== "clog") sim.waste += gPerLayer;
    if (sim.fault === "spaghetti") { addSpaghetti(sim.frozenH + (sim.layer - sim.faultLayer) * .004); }
    if ($("#ai").checked) {
      const k = (sim.layer - sim.faultLayer) / Math.max(1, sim.detectAt - sim.faultLayer);
      sim.conf = Math.min(99, 15 + k * 80);
      if (sim.layer === sim.faultLayer + 1 || sim.layer % 2 === 0) log(t("log").aiSees(fName(sim.fault), Math.round(sim.conf)));
      if (sim.layer >= sim.detectAt) { sim.conf = 96; finish(true); return; }
    } else sim.conf = 0;
  } else sim.conf = Math.max(0, Math.min(8, sim.conf + (Math.random() - .5) * 3));
  // what is visible
  if (!sim.fault) setCut(y);
  else if (sim.fault === "shift") { setCut(sim.frozenH); cutTop2.constant = y; }
  else setCut(sim.frozenH);   // spaghetti and clog: the part stops growing
  if (sim.layer >= LAYERS) finish(false);
}

// simple orbit
const orbit = { th: .7, ph: 1.1, r: 7.2 }, ptr = new Map(); let pinch = 0;
canvas.addEventListener("pointerdown", e => { canvas.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); if (ptr.size === 2) { const [a, b] = [...ptr.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
canvas.addEventListener("pointermove", e => { if (!ptr.has(e.pointerId)) return; const [x, y] = ptr.get(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]);
  if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); orbit.r = Math.min(12, Math.max(4, orbit.r * pinch / d)); pinch = d; return; }
  orbit.th -= (e.clientX - x) * .008; orbit.ph = Math.min(1.45, Math.max(.3, orbit.ph - (e.clientY - y) * .008)); });
const endPtr = e => ptr.delete(e.pointerId); canvas.addEventListener("pointerup", endPtr); canvas.addEventListener("pointercancel", endPtr);
canvas.addEventListener("wheel", e => { e.preventDefault(); orbit.r = Math.min(12, Math.max(4, orbit.r * (1 + Math.sign(e.deltaY) * .08))); }, { passive: false });

let last = performance.now();
function loop(now){
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (sim.running) {
    const lps = +$("#speed").value * 1.6;   // layers per second
    sim.progress += dt * lps; sim.theta += dt * lps * Math.PI * 2;
    while (sim.progress >= 1 && sim.running) { sim.progress -= 1; stepLayer(); }
    updateUi();
  }
  const y = sim.fault && sim.fault !== "shift" ? sim.frozenH + (sim.layer - sim.faultLayer) * .02 * (sim.fault === "clog" ? 1 : .2) : (sim.layer + sim.progress) / LAYERS * HEIGHT;
  const hy = Math.min(HEIGHT + .3, sim.fault ? (sim.layer + sim.progress) / LAYERS * HEIGHT : y);
  const r = PROFILES[sim.kind](Math.min(HEIGHT, hy)) + (sim.fault === "shift" ? 0 : 0);
  const nx = Math.cos(sim.theta) * r + (sim.fault === "shift" ? sim.shiftX : 0), nz = Math.sin(sim.theta) * r;
  head.position.set(sim.layer || sim.running ? nx : 0, hy + .02, sim.layer || sim.running ? nz : 0);
  gantry.position.set(0, hy + .24, head.position.z);
  glow.intensity = sim.running && sim.fault !== "clog" ? 1.2 : 0;
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && !ptr.size && !sim.running) orbit.th += dt * .12;
  camera.position.set(orbit.r * Math.sin(orbit.ph) * Math.cos(orbit.th), 1.3 + orbit.r * Math.cos(orbit.ph), orbit.r * Math.sin(orbit.ph) * Math.sin(orbit.th));
  camera.lookAt(0, 1.1, 0);
  renderer.render(scene, camera); requestAnimationFrame(loop);
}
function resize(){ if (!renderer) return; const r = canvas.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.updateProjectionMatrix(); }
new ResizeObserver(resize).observe(canvas.parentElement);

$("#start").addEventListener("click", () => {
  if (sim.done) return;
  sim.running = !sim.running;
  if (sim.running && sim.layer === 0) log(t("log").start); else if (!sim.running) log(t("log").paused);
  updateUi();
});
$("#reset").addEventListener("click", () => { resetSim(); log(t("log").reset); });
$("#model").addEventListener("change", resetSim);
$("#ai").addEventListener("change", updateUi);
$$("[data-fault]").forEach(b => b.addEventListener("click", () => { injectFault(b.dataset.fault); updateUi(); }));

/* ------------------------------------------------------------------ 2. pipeline */
function renderPipeline(){
  const ol = $("#pipeline"); ol.innerHTML = "";
  t("steps").forEach(([ico, h, p, without, withAi, tag]) => {
    const li = document.createElement("li"); li.className = "step";
    li.innerHTML = `<span class="ico" aria-hidden="true">${ico}</span><h3></h3><span class="tag ${tag}"></span><p class="d"></p><div class="vs"><div><b></b><span class="a"></span></div><div><b></b><span class="c"></span></div></div>`;
    li.querySelector("h3").textContent = h; li.querySelector(".tag").textContent = t(tag); li.querySelector(".d").textContent = p;
    const bs = li.querySelectorAll(".vs b"); bs[0].textContent = t("without"); bs[1].textContent = t("withAi");
    li.querySelector(".a").textContent = without; li.querySelector(".c").textContent = withAi;
    ol.append(li);
  });
}

/* ------------------------------------------------------------------ 3. slicer */
// rough figures: volume cm³, outer surface cm², height mm
const OBJS = { stand: { v: 55, s: 150, h: 85 }, vase: { v: 22, s: 420, h: 160 }, bracket: { v: 70, s: 130, h: 60 }, mini: { v: 12, s: 60, h: 55 } };
const MATS = { PLA: { d: 1.24, kr: 22, str: 1 }, PETG: { d: 1.27, kr: 25, str: 1.15 }, ABS: { d: 1.04, kr: 24, str: 1.05 }, TPU: { d: 1.21, kr: 35, str: .8 } };
function slicer(){
  const o = OBJS[$("#slObj").value], m = MATS[$("#slMat").value];
  const lh = +$("#slLayer").value, inf = +$("#slInfill").value / 100, walls = +$("#slWalls").value;
  $("#oLayer").textContent = lh.toFixed(2); $("#oInfill").textContent = Math.round(inf * 100); $("#oWalls").textContent = walls;
  const shell = Math.min(o.v, o.s * walls * .045 + o.s * .12 * .3);   // walls (0.45 mm lines) + some top/bottom skin
  const vol = shell + (o.v - shell) * inf;                             // cm³ of plastic
  const mass = vol * m.d;
  const flow = .45 * lh * 60;                                          // mm³/s at 60 mm/s
  const layers = o.h / lh, sec = vol * 1000 / flow + layers * 3.5;
  const strength = Math.min(100, (walls * 11 + inf * 45 + (lh < .2 ? 6 : 0)) * m.str);
  const quality = Math.round(100 - (lh - .08) / .24 * 70);
  const speed = Math.round(Math.max(5, 100 - sec / 60 / 6));
  $("#rTime").textContent = fmtTime(sec / 60);
  $("#rMass").textContent = `${mass.toFixed(0)} g`;
  $("#rCost").textContent = `≈ ${(mass / 1000 * m.kr).toFixed(2)} €`;
  $("#rStr").textContent = `${Math.round(strength)}/100`;
  $("#mStr").style.width = strength + "%"; $("#mQual").style.width = quality + "%"; $("#mSpeed").style.width = speed + "%";
  // side view of layers
  const svg = $("#layers"), n = Math.min(60, Math.round(o.h / lh / 4)), H = 100;
  let s = `<rect x="0" y="110" width="200" height="10" fill="#555"/>`;
  for (let i = 0; i < n; i++) { const y = 110 - (i + 1) * H / n; const w = 110 + Math.sin(i / n * 3) * 20; s += `<rect x="${100 - w / 2}" y="${y.toFixed(2)}" width="${w.toFixed(1)}" height="${(H / n * .82).toFixed(2)}" rx="${Math.min(2, H / n / 2).toFixed(2)}" fill="var(--acc2)" opacity="${(.55 + (i % 2) * .25).toFixed(2)}"/>`; }
  svg.innerHTML = s;
}
const GOALS = { fast: [.28, 10, 2], strong: [.16, 40, 4], cheap: [.24, 8, 2], pretty: [.12, 15, 3] };
$$("[data-goal]").forEach(b => b.addEventListener("click", () => {
  const [lh, inf, w] = GOALS[b.dataset.goal]; $("#slLayer").value = lh; $("#slInfill").value = inf; $("#slWalls").value = w;
  $$("[data-goal]").forEach(x => x.setAttribute("aria-pressed", x === b)); $("#why").textContent = t("goalWhy")[b.dataset.goal]; slicer();
}));
["#slObj", "#slMat", "#slLayer", "#slInfill", "#slWalls"].forEach(id => $(id).addEventListener("input", () => { $$("[data-goal]").forEach(x => x.setAttribute("aria-pressed", false)); $("#why").textContent = ""; slicer(); }));

/* ------------------------------------------------------------------ 4. generative design */
const GC = $("#genCanvas"), gx = GC.getContext("2d"), GW = 64, GH = 30, cell = 10;
// importance of each cell: closeness to the load paths from the wall supports to the load point
const imp = []; {
  const load = [GW - 2, 5], sup = [[0, 2], [0, GH - 3]];
  const segs = [[sup[0], load], [sup[1], load], [[0, GH / 2], load], [[GW * .35, 3], [GW * .35, GH - 4]], [[GW * .62, 4], [GW * .62, GH * .55]]];
  const dist = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], k = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(p[0] - a[0] - k * dx, p[1] - a[1] - k * dy); };
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
    const ds = segs.map((s, i) => dist([x, y], s[0], s[1]) * (i > 2 ? 1.6 : 1));
    imp.push(Math.exp(-(Math.min(...ds) ** 2) / 6) + (x < 2 ? 1 : 0) + .02 * Math.sin(x * 1.7 + y));
  }
}
const sorted = [...imp].sort((a, b) => a - b);
function drawGen(){
  const it = +$("#genIter").value / 100, keep = 1 - it * .72, thr = sorted[Math.floor((1 - keep) * (sorted.length - 1))];
  const css = getComputedStyle(document.documentElement), acc = css.getPropertyValue("--acc").trim(), acc2 = css.getPropertyValue("--acc2").trim(), mut = css.getPropertyValue("--mut").trim();
  gx.clearRect(0, 0, GC.width, GC.height);
  gx.fillStyle = mut; gx.fillRect(0, 0, 8, GC.height);   // wall
  let kept = 0;
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) { const v = imp[y * GW + x]; if (v < thr) continue; kept++;
    gx.globalAlpha = Math.min(1, .45 + v * .6); gx.fillStyle = acc2; gx.fillRect(8 + x * (cell - .5) * .98, y * cell, cell - 1, cell - 1); }
  gx.globalAlpha = 1;
  const lx = 8 + (GW - 2) * (cell - .5) * .98 + 4, ly = 5 * cell + 4;
  gx.strokeStyle = acc; gx.fillStyle = acc; gx.lineWidth = 3; gx.beginPath(); gx.moveTo(lx, ly - 46); gx.lineTo(lx, ly - 6); gx.stroke();
  gx.beginPath(); gx.moveTo(lx - 7, ly - 14); gx.lineTo(lx, ly - 2); gx.lineTo(lx + 7, ly - 14); gx.fill();
  gx.font = "bold 13px system-ui"; gx.fillText("F", lx + 8, ly - 30);
  $("#genOut").textContent = t("genOut")(Math.round(kept / imp.length * 100));
}
$("#genIter").addEventListener("input", drawGen);

/* ------------------------------------------------------------------ 5. what you can build */
let buildFilter = "all";
function renderBuild(){
  $$("#buildSeg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.b === buildFilter));
  const g = $("#buildgrid"); g.innerHTML = "";
  t("builds").filter(([, , , lvl, , big]) => buildFilter === "all" || buildFilter === lvl || (buildFilter === "ai" && big)).forEach(([ico, h, p, lvl, ai]) => {
    const d = document.createElement("article"); d.className = "bcard";
    d.innerHTML = `<span class="ico" aria-hidden="true">${ico}</span><h3></h3><p class="d"></p><p class="ai"><b></b> <span></span></p><div class="meta"><span class="lvl-${lvl}"></span></div>`;
    d.querySelector("h3").textContent = h; d.querySelector(".d").textContent = p; d.querySelector(".ai b").textContent = t("withAiL"); d.querySelector(".ai span").textContent = ai; d.querySelector(".meta span").textContent = t(lvl);
    g.append(d);
  });
}
$$("#buildSeg button").forEach(b => b.addEventListener("click", () => { buildFilter = b.dataset.b; renderBuild(); }));

/* ------------------------------------------------------------------ 6. AI prompts (shared data from ../snippet-doc/prompts-data.js) */
const PCATS = typeof CATS !== "undefined" ? CATS : [];
const FEATURED = ["print3d", "combine", "meta", "robotics", "embedded", "cad", "invent", "ai2", "computing"];
const orderedCats = [...FEATURED.map(id => PCATS.find(c => c.id === id)).filter(Boolean), ...PCATS.filter(c => !FEATURED.includes(c.id))];
let prCat = "print3d";
function promptText(it){
  const topic = $("#prTopic").value.trim();
  let s = it.full ? (topic ? `${it.t.replace(/\.$/, "")} (${topic}).` : it.t) : `${it.t} ${topic || "[your topic]"}`;
  if (it.fn && it.fn.en.includes("+")) s += `\nCombine: ${it.fn.en}.`;
  if ($("#prPrint").checked) s += `\n\n${t("printReq")}`;
  return s;
}
function renderPrompts(){
  const box = $("#prCats"); box.innerHTML = "";
  const mk = (id, label) => { const b = document.createElement("button"); b.textContent = label; b.setAttribute("aria-pressed", prCat === id); b.addEventListener("click", () => { prCat = id; renderPrompts(); }); box.append(b); };
  mk("all", t("prAll")); orderedCats.forEach(c => mk(c.id, `${c.ico} ${c[lang]}`));
  const q = $("#prQ").value.trim().toLowerCase(), list = $("#prList"); list.innerHTML = "";
  const total = PCATS.reduce((n, c) => n + c.items.length, 0); let n = 0;
  orderedCats.filter(c => prCat === "all" || c.id === prCat).forEach(c => c.items.forEach(it => {
    if (q && !(it.t + " " + c.en + " " + c.sv + " " + (it.fn ? it.fn.en : "")).toLowerCase().includes(q)) return;
    n++; const li = document.createElement("li");
    li.innerHTML = `<div class="txt"><b></b><small></small></div><button></button>`;
    li.querySelector("b").textContent = it.full ? it.t : it.t + " …"; li.querySelector("small").textContent = `${c.ico} ${it.fn ? it.fn[lang] : c[lang]}`;
    const btn = li.querySelector("button"); btn.textContent = t("prCopy"); btn.setAttribute("aria-label", `${t("prCopy")}: ${it.t}`);
    btn.addEventListener("click", async () => { try { await navigator.clipboard.writeText(promptText(it)); btn.textContent = t("prCopied"); btn.classList.add("done"); setTimeout(() => { btn.textContent = t("prCopy"); btn.classList.remove("done"); }, 1600); } catch (e) {} });
    list.append(li);
  }));
  $("#prCount").textContent = t("prCount")(n, total);
}
$("#prQ").addEventListener("input", renderPrompts);

/* ------------------------------------------------------------------ 7. risks + language */
function renderRisks(){ $("#riskgrid").innerHTML = ""; t("risks").forEach(([i, h, p]) => { const d = document.createElement("div"); d.className = "risk"; d.innerHTML = `<h3><span aria-hidden="true">${i}</span> </h3><p></p>`; d.querySelector("h3").append(h); d.querySelector("p").textContent = p; $("#riskgrid").append(d); }); }
function fillSelect(sel, obj){ const v = sel.value; sel.innerHTML = ""; Object.entries(obj).forEach(([k, n]) => { const o = document.createElement("option"); o.value = k; o.textContent = n; sel.append(o); }); if (v) sel.value = v; }
function applyLang(){
  document.documentElement.lang = lang; document.title = t("title");
  $$("[data-i18n]").forEach(el => { const v = t(el.dataset.i18n); if (typeof v === "string") el.textContent = v; });
  $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  fillSelect($("#model"), t("models")); fillSelect($("#slObj"), t("objs")); fillSelect($("#slMat"), t("mats"));
  setTheme(document.documentElement.dataset.theme);
  renderPipeline(); renderRisks(); renderBuild(); renderPrompts(); slicer(); drawGen(); updateUi();
  const pressed = $("[data-goal][aria-pressed=true]"); $("#why").textContent = pressed ? t("goalWhy")[pressed.dataset.goal] : "";
}
$$("[data-lang]").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("ap:lang", lang); localStorage.setItem("kit-lang", lang); applyLang(); }));
$("#theme").addEventListener("click", drawGen);
applyLang(); resetSim(); resize();
if (renderer) requestAnimationFrame(loop);
window.__ap = { sim, injectFault, slicer, promptText };

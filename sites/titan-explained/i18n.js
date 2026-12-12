/* English and Swedish text. CONTENT holds the longer sections as trusted, static HTML. */
window.I18N = {
STR: {
  en: {
    title: "Titan submersible explained",
    back: "← All sites",
    h1: "The Titan submersible, explained",
    lead: "A 3D look at the submersible that was lost on 18 June 2023 on its way to the Titanic, the enormous pressure its hull had to hold back, what an implosion is, and what investigators found.",
    hint: "Drag to rotate · scroll or pinch to zoom",
    viewMode: "View", viewNormal: "Outside", viewCut: "Cut-away", viewXray: "X-ray",
    labels: "Labels", arrows: "Pressure arrows", spin: "Rotate",
    depthLbl: "Depth",
    implodeBtn: "▶ Show implosion (illustration)", resetBtn: "↺ Reset", slowmo: "Slow motion",
    modelNote: "Simplified model based on public photos and descriptions; proportions are approximate. The implosion is an illustration of the physics, not a reconstruction of the actual event.",
    foot: "Figures are approximate and as publicly reported. Sources: US Coast Guard Marine Board of Investigation (report 2025), NOAA, and news reporting on the 2023 search. This page is for learning.",
    lblHull: "Carbon-fibre hull (~127 mm)", lblCapF: "Titanium end cap + viewport", lblCapA: "Titanium end cap", lblRing: "Titanium ring (glued joint)", lblThr: "Electric thrusters", lblSkid: "Landing skids", lblSensor: "Hull monitoring sensors", lblCabin: "Cabin (no seats)",
    rdDepth: "Depth", rdPress: "Pressure", rdPerCm: "On each cm²", rdTotal: "On the whole hull*", rdStatus: "Status",
    stOk: "Normal operation", stRisk: "Near the depth where Titan was lost", stLost: "Titan was lost at about this depth",
    rdT: t => `t = ${t} ms after failure begins (slowed down)`,
    phases: ["Hull starts to fail", "Water forces the hull inward", "Collapse: air compressed and heated", "Debris and end caps scattered"],
    statDepth: "Titanic wreck", statPress: "Pressure there", statTime: "Collapse time", statPeople: "People on board",
    statDepthV: "~3 800 m", statPressV: "~380 atm", statTimeV: "milliseconds", statPeopleV: "5",
    tonnes: "tonnes", mtonnes: "million tonnes",
    crackBtn: "🪟 Crack the window (illustration)",
    crH: "🪟 What if the window cracks?",
    crHole: "Hole / crack opening (diameter)", crShow: "▶ Show it on the model",
    crJet: "Speed of the water jet", crFlow: "Water coming in", crFill: "Time to fill the cabin*", crForce: "Force on the whole window",
    crPhases: ["A crack appears in the acrylic", "Water starts to jet in", "The crack spreads under the load", "The window gives way: the hull floods instantly"],
    crV1: "Even a pin-sized hole lets in a jet strong enough to cut skin and to fill the cabin with spray. More dangerous still: a cracked window has lost much of its strength.",
    crV2: "A leak this size would flood the cabin within minutes, and the crack would very likely grow until the whole window failed.",
    crV3: "At this size the window is effectively gone: water would enter as a solid jet and the cabin would flood in seconds, just like an implosion.",
    crNote: "* Cabin air space taken as about 4.5 m³. Simple physics (Bernoulli, discharge coefficient 0.6) for a steady hole; a real crack in a loaded window usually grows, so the steady numbers are the best case. Titan's window size is approximate (≈ 48 cm here).",
    memorial: "Five people died in this accident. In the cut-away and x-ray views the model shows five anonymous figures to give a sense of how cramped the cabin was; they are not likenesses of real people, and they are removed before the implosion illustration.",
    people: "5 people (scale)", scale: "Height ruler", sound: "Sound", lblPeople: "5 on board: pilot + 4 passengers", lblRuler: "1.8 m",
    simH: "🎮 Dive simulator", simP: "Descend like Titan did, at about 0.5 m per second. Speed up time, watch the load on the hull rise and listen for creaks. It uses the hull you set up in the lab below: a new, undamaged Titan-like hull by default; press “Titan-like settings” to add wear from many dives.",
    simTarget: "Target depth", simWarp: "Time speed", simStart: "▶ Start dive", simPause: "⏸ Pause", simResume: "▶ Resume", simStop: "■ Stop",
    simTime: "Dive time", simSpeed: "Descent speed", simLoad: "Load on hull",
    logStart: d => `Dive started, heading for ${d} m.`, logPass: d => `Passing ${d} m.`, logCreak: "Acoustic event: the hull creaks.", logWarn: "⚠ Load above 80 %: the hull is close to its limit.",
    logArrive: (d, t) => `Reached ${d} m after ${t}.`, logFail: d => `💥 The hull failed at ${d} m (toy model).`, logStop: "Dive stopped.",
    labH: "🧪 Build your own hull (toy model)", labP: "Change the shape, material, wall thickness and how many dives the hull has already done, then test it in the simulator.",
    labShape: "Hull shape", shapeCyl: "Cylinder", shapeSph: "Sphere", labMat: "Material", matCarbon: "Carbon-fibre composite", matTi: "Titanium alloy", matSteel: "High-strength steel",
    labThick: "Wall thickness", labDives: "Dives already done", labDamage: "Hidden damage (delamination)", labTitanPreset: "Titan-like settings", labTest: "▶ Test in the simulator",
    labFail: "Estimated failure depth", labSF: "Safety factor at target depth", beyond: "> 12 000 m",
    vSafe: "Comfortable margin. Real deep submersibles are designed with large margins and are tested and certified independently.",
    vTight: "Thin margin. A real operator would not dive here without much more testing.",
    vFail: "In this toy model the hull would fail before reaching the target depth.",
    chartAria: "Line chart of estimated failure depth against number of dives", chartX: "Dives already done", chartY: "Failure depth", chartTarget: "Target",
    labToy: "Toy model for playing, not engineering. It combines textbook formulas for yielding and buckling with invented numbers for how a composite hull weakens over many dives. Real composite hulls behave in complex ways that were not well understood, which is exactly what made Titan dangerous. Titan's loss is explained by the investigation, not by this model."
  },
  sv: {
    title: "Titan-ubåten förklarad",
    back: "← Alla sidor",
    h1: "Ubåten Titan förklarad",
    lead: "En 3D-titt på farkosten som förliste den 18 juni 2023 på väg ner till Titanic, det enorma tryck skrovet skulle hålla emot, vad en implosion är och vad utredarna kom fram till.",
    hint: "Dra för att snurra · scrolla eller nyp för att zooma",
    viewMode: "Vy", viewNormal: "Utsida", viewCut: "Genomskärning", viewXray: "Röntgen",
    labels: "Etiketter", arrows: "Tryckpilar", spin: "Rotera",
    depthLbl: "Djup",
    implodeBtn: "▶ Visa implosionen (illustration)", resetBtn: "↺ Återställ", slowmo: "Slow motion",
    modelNote: "Förenklad modell baserad på offentliga bilder och beskrivningar; proportionerna är ungefärliga. Implosionen är en illustration av fysiken, inte en rekonstruktion av den verkliga händelsen.",
    foot: "Siffrorna är ungefärliga och enligt offentliga uppgifter. Källor: amerikanska kustbevakningens haverikommission (rapport 2025), NOAA och nyhetsrapportering om sökinsatsen 2023. Sidan är till för att lära sig.",
    lblHull: "Skrov av kolfiber (~127 mm)", lblCapF: "Gavel av titan + fönster", lblCapA: "Gavel av titan", lblRing: "Titanring (limmad fog)", lblThr: "Elektriska propellrar", lblSkid: "Landningsmedar", lblSensor: "Sensorer som övervakar skrovet", lblCabin: "Kabin (inga säten)",
    rdDepth: "Djup", rdPress: "Tryck", rdPerCm: "På varje cm²", rdTotal: "På hela skrovet*", rdStatus: "Status",
    stOk: "Normal drift", stRisk: "Nära djupet där Titan förliste", stLost: "Titan förliste på ungefär detta djup",
    rdT: t => `t = ${t} ms efter att skrovet börjar ge vika (i slow motion)`,
    phases: ["Skrovet börjar ge vika", "Vattnet trycker in skrovet", "Kollaps: luften pressas ihop och hettas upp", "Vrakdelar och gavlar slungas iväg"],
    statDepth: "Titanics vrak", statPress: "Tryck där", statTime: "Kollapsens längd", statPeople: "Personer ombord",
    statDepthV: "~3 800 m", statPressV: "~380 atm", statTimeV: "millisekunder", statPeopleV: "5",
    tonnes: "ton", mtonnes: "miljoner ton",
    crackBtn: "🪟 Spräck fönstret (illustration)",
    crH: "🪟 Vad händer om fönstret spricker?",
    crHole: "Hålets / sprickans öppning (diameter)", crShow: "▶ Visa det på modellen",
    crJet: "Vattenstrålens fart", crFlow: "Vatten som strömmar in", crFill: "Tid tills kabinen är full*", crForce: "Kraft på hela fönstret",
    crPhases: ["En spricka uppstår i akrylglaset", "Vatten börjar spruta in", "Sprickan växer under belastningen", "Fönstret ger vika: skrovet vattenfylls ögonblickligen"],
    crV1: "Redan ett hål stort som ett knappnålshuvud släpper in en stråle som kan skära i hud och fylla kabinen med vattendimma. Ännu farligare: ett sprucket fönster har förlorat mycket av sin styrka.",
    crV2: "En läcka av den här storleken skulle fylla kabinen på några minuter, och sprickan skulle med stor sannolikhet växa tills hela fönstret gav vika.",
    crV3: "I den här storleken är fönstret i praktiken borta: vattnet skulle komma in som en massiv stråle och kabinen fyllas på sekunder, precis som vid en implosion.",
    crNote: "* Kabinens luftvolym antas vara ungefär 4,5 m³. Enkel fysik (Bernoulli, utflödeskoefficient 0,6) för ett hål som inte växer; en verklig spricka i ett belastat fönster växer oftast, så de jämna siffrorna är det bästa fallet. Titans fönsterstorlek är ungefärlig (≈ 48 cm här).",
    memorial: "Fem personer omkom i olyckan. I genomskärnings- och röntgenvyn visar modellen fem anonyma gestalter för att ge en känsla av hur trång kabinen var; de föreställer inte verkliga personer, och de tas bort innan implosionen illustreras.",
    people: "5 personer (skala)", scale: "Längdskala", sound: "Ljud", lblPeople: "5 ombord: pilot + 4 passagerare", lblRuler: "1,8 m",
    simH: "🎮 Dyksimulator", simP: "Dyk ner som Titan, med ungefär 0,5 m per sekund. Snabba upp tiden, se belastningen på skrovet öka och lyssna efter knakanden. Simulatorn använder skrovet du ställer in i labbet nedan: från början ett nytt, oskadat Titan-likt skrov; tryck på ”Titan-liknande inställningar” för att lägga till slitage från många dyk.",
    simTarget: "Måldjup", simWarp: "Tidshastighet", simStart: "▶ Starta dyket", simPause: "⏸ Pausa", simResume: "▶ Fortsätt", simStop: "■ Stoppa",
    simTime: "Dyktid", simSpeed: "Sjunkhastighet", simLoad: "Belastning på skrovet",
    logStart: d => `Dyket har börjat, på väg mot ${d} m.`, logPass: d => `Passerar ${d} m.`, logCreak: "Akustisk händelse: skrovet knakar.", logWarn: "⚠ Belastningen är över 80 %: skrovet är nära sin gräns.",
    logArrive: (d, t) => `Nådde ${d} m efter ${t}.`, logFail: d => `💥 Skrovet brast på ${d} m (leksaksmodell).`, logStop: "Dyket stoppades.",
    labH: "🧪 Bygg ditt eget skrov (leksaksmodell)", labP: "Ändra form, material, väggtjocklek och hur många dyk skrovet redan gjort, och testa det sedan i simulatorn.",
    labShape: "Skrovets form", shapeCyl: "Cylinder", shapeSph: "Sfär", labMat: "Material", matCarbon: "Kolfiberkomposit", matTi: "Titanlegering", matSteel: "Höghållfast stål",
    labThick: "Väggtjocklek", labDives: "Antal tidigare dyk", labDamage: "Dold skada (delaminering)", labTitanPreset: "Titan-liknande inställningar", labTest: "▶ Testa i simulatorn",
    labFail: "Uppskattat brottdjup", labSF: "Säkerhetsfaktor på måldjupet", beyond: "> 12 000 m",
    vSafe: "God marginal. Riktiga djuphavsfarkoster konstrueras med stora marginaler och testas och certifieras oberoende.",
    vTight: "Liten marginal. En seriös operatör skulle inte dyka här utan betydligt mer testning.",
    vFail: "I den här leksaksmodellen skulle skrovet brista innan det når måldjupet.",
    chartAria: "Linjediagram över uppskattat brottdjup mot antal dyk", chartX: "Antal tidigare dyk", chartY: "Brottdjup", chartTarget: "Mål",
    labToy: "Leksaksmodell att leka med, inte ingenjörsberäkningar. Den kombinerar läroboksformler för flytning och buckling med påhittade siffror för hur ett kompositskrov försvagas efter många dyk. Riktiga kompositskrov beter sig på komplicerade sätt som inte var väl förstådda, och det var precis det som gjorde Titan farlig. Titans förlisning förklaras av utredningen, inte av den här modellen."
  }
},

CONTENT: {
en: `
<section class="card">
  <h2>🔧 What was Titan?</h2>
  <p>Titan was a five-person submersible built and run by the US company OceanGate to take paying passengers to the wreck of the Titanic. It had no engine to reach the site on its own: it was carried on a submerged launch platform, then sank slowly to the bottom under its own weight and came back up by dropping weights.</p>
  <table class="spec">
    <caption>Approximate, as publicly reported</caption>
    <tr><th>Length</th><td>~6.7 m</td></tr>
    <tr><th>Weight</th><td>~10 tonnes</td></tr>
    <tr><th>People on board</th><td>5: a pilot and four passengers, sitting on the floor of the cabin</td></tr>
    <tr><th>Pressure hull</th><td>Cylinder of <b>carbon-fibre composite</b>, about 127 mm thick, glued to <b>titanium</b> rings and end caps</td></tr>
    <tr><th>Window</th><td>A single acrylic viewport in the front cap; its maker reportedly certified it only to 1 300 m</td></tr>
    <tr><th>Claimed depth</th><td>4 000 m</td></tr>
    <tr><th>Safety system</th><td>Acoustic sensors and strain gauges meant to give early warning that the hull was weakening</td></tr>
    <tr><th>Speed</th><td>about 3 knots (5–6 km/h)</td></tr>
  </table>
</section>

<section class="card">
  <h2>🧱 Why the hull mattered so much</h2>
  <div class="two">
    <div>
      <h3>The usual way: a metal sphere</h3>
      <p>Almost every deep-diving crewed submersible (for example Alvin, Shinkai 6500, Limiting Factor and the Trieste) puts the people in a <b>sphere</b> of titanium or steel. A sphere spreads the pressure perfectly evenly, and metals behave predictably: they bend before they break, and they have been tested for decades.</p>
    </div>
    <div>
      <h3>Titan's way: a carbon-fibre cylinder</h3>
      <p>A <b>cylinder</b> holds more people for its weight, but the pressure is not spread as evenly. <b>Carbon fibre</b> is extremely strong when pulled, but much less proven when squeezed again and again. Repeated dives can cause hidden damage, for example layers separating (delamination), that is very hard to see from the outside. The glued joints between carbon fibre and titanium were another weak point.</p>
    </div>
  </div>
  <p class="note">Titan was not checked or certified by an independent classification society such as DNV or ABS, which is normal practice for passenger submersibles.</p>
</section>

<section class="card" id="physics">
  <h2>⚖️ The pressure, in numbers</h2>
  <p>Seawater weighs about 1 025 kg per cubic metre. For every 10 m you go down, the pressure rises by about one atmosphere.</p>
  <div id="physicsCalc"></div>
  <p class="small muted">* For the whole hull we use a simple model: a 1.7 m-wide cylinder, 2.5 m long, with rounded ends. Real dimensions differ a little; the point is the scale.</p>
</section>

<section class="card">
  <h2>💥 What an implosion is</h2>
  <p>An <b>explosion</b> pushes outward from a high pressure inside. An <b>implosion</b> is the opposite: a very high pressure outside crushes a space with low pressure inside. Inside Titan the air was at normal pressure (1 atm); outside it was around 380 atm.</p>
  <ol class="steps">
    <li><b>The hull gives way.</b> Once a weak spot fails, the rest of the structure can no longer share the load.</li>
    <li><b>Water rushes in.</b> Driven by hundreds of atmospheres, the hull walls are pushed inward at very high speed.</li>
    <li><b>The air is crushed.</b> The air inside is compressed almost instantly, which heats it sharply.</li>
    <li><b>It is over in milliseconds,</b> faster than the human nervous system can register anything.</li>
  </ol>
  <p class="small muted">Search teams found the debris on the seabed in several large pieces, including the end caps and the tail cone, consistent with a catastrophic implosion.</p>
</section>

<section class="card">
  <h2>🗓️ Timeline</h2>
  <ol class="timeline">
    <li><b>2018–2021:</b> Titan's carbon-fibre hull is built and tested. Concerns about the design and the lack of independent certification are raised, including by an OceanGate employee and by experts in the industry.</li>
    <li><b>2021–2022:</b> Titan makes dives to the Titanic with paying passengers. Investigators later reported that a loud bang during a 2022 dive likely marked damage to the hull, and that the hull was not adequately examined afterwards.</li>
    <li><b>18 June 2023:</b> Titan begins its morning dive to the Titanic. Contact with the support ship is lost about 1 hour 45 minutes later.</li>
    <li><b>18–22 June:</b> a large international search on the surface and under water.</li>
    <li><b>22 June 2023:</b> a remotely operated vehicle finds the debris about 500 m from the Titanic's bow. Officials confirm that the five people on board died in a catastrophic implosion.</li>
    <li><b>2025:</b> the US Coast Guard's Marine Board of Investigation publishes its report: the disaster was <b>preventable</b>.</li>
  </ol>
</section>

<section class="card">
  <h2>🔍 What the investigation found</h2>
  <ul class="findings">
    <li>The <b>design, certification, maintenance and inspection</b> of the carbon-fibre hull were inadequate for the loads of repeated deep dives.</li>
    <li>Warning signs, including the damage event in 2022 and data from the hull monitoring system, were <b>not acted on</b>.</li>
    <li>The report described a <b>toxic workplace culture</b> at the company, in which safety concerns were discouraged, and it avoided independent review.</li>
    <li>Gaps in <b>regulation and oversight</b> allowed the vessel to operate outside the normal safety framework.</li>
  </ul>
</section>

<section class="card">
  <h2>📊 Titan compared with other deep submersibles</h2>
  <div class="table-wrap"><table class="cmp">
    <thead><tr><th>Vessel</th><th>Crew hull</th><th>Material</th><th>Rated depth</th><th>Independent certification</th></tr></thead>
    <tbody>
      <tr class="hl"><td>Titan</td><td>Cylinder</td><td>Carbon fibre + titanium</td><td>4 000 m (claimed)</td><td>No</td></tr>
      <tr><td>Alvin</td><td>Sphere</td><td>Titanium</td><td>6 500 m</td><td>Yes (US Navy)</td></tr>
      <tr><td>Limiting Factor</td><td>Sphere</td><td>Titanium (~90 mm)</td><td>11 000 m</td><td>Yes (DNV)</td></tr>
      <tr><td>Trieste (1960)</td><td>Sphere</td><td>Steel</td><td>10 916 m (reached)</td><td>n/a</td></tr>
    </tbody>
  </table></div>
</section>

<section class="card">
  <h2>📚 Lessons</h2>
  <ul class="findings">
    <li>New materials need long, independent testing, especially under <b>repeated</b> loads.</li>
    <li>Independent certification exists for a reason: it brings in people whose only job is to find problems.</li>
    <li>A monitoring system that warns about failure is not a substitute for a hull that won't fail.</li>
    <li>Listen to people who raise safety concerns.</li>
  </ul>
</section>`,

sv: `
<section class="card">
  <h2>🔧 Vad var Titan?</h2>
  <p>Titan var en farkost för fem personer som byggdes och drevs av det amerikanska företaget OceanGate för att ta betalande passagerare ner till Titanics vrak. Den kunde inte ta sig till platsen själv: den bars ut på en nedsänkt plattform, sjönk sedan långsamt till botten av sin egen vikt och kom upp igen genom att släppa vikter.</p>
  <table class="spec">
    <caption>Ungefärligt, enligt offentliga uppgifter</caption>
    <tr><th>Längd</th><td>~6,7 m</td></tr>
    <tr><th>Vikt</th><td>~10 ton</td></tr>
    <tr><th>Personer ombord</th><td>5: en pilot och fyra passagerare som satt på golvet i kabinen</td></tr>
    <tr><th>Tryckskrov</th><td>Cylinder av <b>kolfiberkomposit</b>, ungefär 127 mm tjock, limmad mot ringar och gavlar av <b>titan</b></td></tr>
    <tr><th>Fönster</th><td>Ett enda akrylfönster i den främre gaveln; tillverkaren ska enligt uppgift bara ha certifierat det till 1 300 m</td></tr>
    <tr><th>Påstått djup</th><td>4 000 m</td></tr>
    <tr><th>Säkerhetssystem</th><td>Akustiska sensorer och töjningsgivare som skulle varna i förväg om skrovet försvagades</td></tr>
    <tr><th>Fart</th><td>ungefär 3 knop (5–6 km/h)</td></tr>
  </table>
</section>

<section class="card">
  <h2>🧱 Varför skrovet var så viktigt</h2>
  <div class="two">
    <div>
      <h3>Det vanliga sättet: en sfär av metall</h3>
      <p>Nästan alla bemannade farkoster som dyker riktigt djupt (Alvin, Shinkai 6500, Limiting Factor, Trieste) har människorna i en <b>sfär</b> av titan eller stål. En sfär fördelar trycket helt jämnt, och metaller beter sig förutsägbart: de böjer sig innan de brister, och de har testats i årtionden.</p>
    </div>
    <div>
      <h3>Titans sätt: en cylinder av kolfiber</h3>
      <p>En <b>cylinder</b> rymmer fler personer för sin vikt, men trycket fördelas inte lika jämnt. <b>Kolfiber</b> är extremt starkt när det dras isär, men betydligt mindre beprövat när det pressas ihop om och om igen. Upprepade dyk kan ge dolda skador, till exempel att lagren släpper från varandra (delaminering), som är mycket svåra att se utifrån. De limmade fogarna mellan kolfiber och titan var ytterligare en svag punkt.</p>
    </div>
  </div>
  <p class="note">Titan var inte kontrollerad eller certifierad av något oberoende klassningssällskap som DNV eller ABS, vilket är det normala för passagerarfarkoster.</p>
</section>

<section class="card" id="physics">
  <h2>⚖️ Trycket i siffror</h2>
  <p>Havsvatten väger ungefär 1 025 kg per kubikmeter. För varje 10 m du går ner ökar trycket med ungefär en atmosfär.</p>
  <div id="physicsCalc"></div>
  <p class="small muted">* För hela skrovet använder vi en enkel modell: en cylinder som är 1,7 m bred och 2,5 m lång, med rundade gavlar. De verkliga måtten skiljer sig något; poängen är storleksordningen.</p>
</section>

<section class="card">
  <h2>💥 Vad en implosion är</h2>
  <p>En <b>explosion</b> trycker utåt från ett högt tryck inuti. En <b>implosion</b> är tvärtom: ett mycket högt tryck utanför krossar ett utrymme med lågt tryck inuti. Inne i Titan var luften vid normalt tryck (1 atm); utanför var det runt 380 atm.</p>
  <ol class="steps">
    <li><b>Skrovet ger vika.</b> När en svag punkt brister kan resten av konstruktionen inte längre dela på belastningen.</li>
    <li><b>Vattnet forsar in.</b> Driven av hundratals atmosfärer pressas skrovets väggar inåt i mycket hög hastighet.</li>
    <li><b>Luften krossas.</b> Luften inuti pressas ihop nästan ögonblickligen, vilket hettar upp den kraftigt.</li>
    <li><b>Allt är över på millisekunder,</b> snabbare än människans nervsystem hinner uppfatta något.</li>
  </ol>
  <p class="small muted">Sökteamen hittade vrakdelarna på havsbotten i flera stora delar, bland annat gavlarna och akterkonen, vilket stämde med en katastrofal implosion.</p>
</section>

<section class="card">
  <h2>🗓️ Tidslinje</h2>
  <ol class="timeline">
    <li><b>2018–2021:</b> Titans kolfiberskrov byggs och testas. Oro över konstruktionen och bristen på oberoende certifiering lyfts, bland annat av en anställd på OceanGate och av experter i branschen.</li>
    <li><b>2021–2022:</b> Titan gör dyk till Titanic med betalande passagerare. Utredarna rapporterade senare att en hög smäll under ett dyk 2022 troligen var tecken på skador på skrovet, och att skrovet inte undersöktes ordentligt efteråt.</li>
    <li><b>18 juni 2023:</b> Titan börjar sitt förmiddagsdyk ner till Titanic. Kontakten med moderfartyget bryts ungefär 1 timme och 45 minuter senare.</li>
    <li><b>18–22 juni:</b> en stor internationell sökinsats på ytan och under vattnet.</li>
    <li><b>22 juni 2023:</b> en fjärrstyrd undervattensfarkost hittar vrakdelarna cirka 500 m från Titanics för. Myndigheterna bekräftar att de fem ombord omkom i en katastrofal implosion.</li>
    <li><b>2025:</b> amerikanska kustbevakningens haverikommission publicerar sin rapport: olyckan gick att <b>förhindra</b>.</li>
  </ol>
</section>

<section class="card">
  <h2>🔍 Vad utredningen kom fram till</h2>
  <ul class="findings">
    <li><b>Konstruktionen, certifieringen, underhållet och inspektionerna</b> av kolfiberskrovet var otillräckliga för belastningen från upprepade djupa dyk.</li>
    <li>Varningssignaler, bland annat skadan 2022 och data från skrovets övervakningssystem, <b>åtgärdades inte</b>.</li>
    <li>Rapporten beskrev en <b>giftig arbetsplatskultur</b> på företaget, där säkerhetsfrågor motarbetades, och det undvek oberoende granskning.</li>
    <li>Luckor i <b>regler och tillsyn</b> gjorde att farkosten kunde användas utanför de vanliga säkerhetsramarna.</li>
  </ul>
</section>

<section class="card">
  <h2>📊 Titan jämfört med andra djuphavsfarkoster</h2>
  <div class="table-wrap"><table class="cmp">
    <thead><tr><th>Farkost</th><th>Skrov för besättningen</th><th>Material</th><th>Byggd för</th><th>Oberoende certifiering</th></tr></thead>
    <tbody>
      <tr class="hl"><td>Titan</td><td>Cylinder</td><td>Kolfiber + titan</td><td>4 000 m (påstått)</td><td>Nej</td></tr>
      <tr><td>Alvin</td><td>Sfär</td><td>Titan</td><td>6 500 m</td><td>Ja (amerikanska flottan)</td></tr>
      <tr><td>Limiting Factor</td><td>Sfär</td><td>Titan (~90 mm)</td><td>11 000 m</td><td>Ja (DNV)</td></tr>
      <tr><td>Trieste (1960)</td><td>Sfär</td><td>Stål</td><td>10 916 m (nådde)</td><td>–</td></tr>
    </tbody>
  </table></div>
</section>

<section class="card">
  <h2>📚 Lärdomar</h2>
  <ul class="findings">
    <li>Nya material behöver långa, oberoende tester, särskilt under <b>upprepad</b> belastning.</li>
    <li>Oberoende certifiering finns av en anledning: den tar in människor vars enda uppgift är att hitta problem.</li>
    <li>Ett övervakningssystem som varnar för haveri ersätter inte ett skrov som inte havererar.</li>
    <li>Lyssna på dem som lyfter säkerhetsproblem.</li>
  </ul>
</section>`
},

CRACK: {
en: `<p>Titan's front window was a thick, cone-shaped piece of acrylic (a plastic glass). Windows like this are designed so that the water pressure pushes them <b>tighter</b> into their seat. Its maker reportedly certified it only to <b>1 300 m</b>, while Titan dived to about 3 800 m.</p>
  <ul class="findings">
    <li><b>Acrylic creeps and crazes.</b> Under high load it slowly deforms, and repeated dives can create fine cracks (crazing) that weaken it.</li>
    <li><b>A crack concentrates stress.</b> The load that was spread over the whole window now gathers at the tip of the crack, which helps it grow.</li>
    <li><b>The water jet.</b> At 3 800 m water would shoot through even a tiny hole at hundreds of metres per second, faster than a passenger jet flies.</li>
    <li><b>Most likely outcome at depth:</b> not a slow leak, but the window breaking completely in a moment, after which the cabin floods instantly.</li>
  </ul>`,
sv: `<p>Titans främre fönster var en tjock, konformad bit akryl (ett slags plastglas). Sådana fönster är byggda så att vattentrycket pressar dem <b>hårdare</b> in i sitt säte. Tillverkaren ska enligt uppgift bara ha certifierat det till <b>1 300 m</b>, medan Titan dök till ungefär 3 800 m.</p>
  <ul class="findings">
    <li><b>Akryl kryper och får mikrosprickor.</b> Under hög belastning deformeras det långsamt, och upprepade dyk kan ge fina sprickor som försvagar det.</li>
    <li><b>En spricka samlar belastningen.</b> Kraften som var fördelad över hela fönstret samlas vid sprickans spets, vilket får den att växa.</li>
    <li><b>Vattenstrålen.</b> På 3 800 m skulle vatten skjuta in genom även ett litet hål i hundratals meter per sekund, snabbare än ett passagerarflygplan flyger.</li>
    <li><b>Troligast på djupet:</b> ingen långsam läcka, utan att fönstret går sönder helt på ett ögonblick, varefter kabinen fylls direkt.</li>
  </ul>`
}
};

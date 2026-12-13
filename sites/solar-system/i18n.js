window.I18N = {
STR: {
  en: { back: "← All sites", h1: "Solar system 3D", today: "Today", pickDate: "Pick a date", speed: "Time speed",
    orbits: "Orbits", labels: "Labels", belt: "Asteroid belt", trueScale: "True distances",
    hint: "Click a planet · drag to rotate · scroll or pinch to zoom · double-click empty space to zoom out",
    rate: r => r === 0 ? "paused" : `${r > 0 ? "" : "−"}${Math.abs(r) >= 365 ? "1 year" : Math.abs(r) >= 30 ? "1 month" : "1 day"} per second`,
    diameter: "Diameter", distance: "Average distance from the Sun", year: "Orbit (one year)", day: "Rotation (one day)", moons: "Known moons", temp: "Temperature", gravity: "Gravity (Earth = 1)",
    fromSun: "Distance from the Sun now", fromEarth: "Distance from Earth now", light: "Light from here to Earth takes",
    days: "days", years: "years", hours: "h", min: "min", s: "s", retro: "(backwards)", millionKm: "million km", au: "AU",
    types: { star: "Star", rocky: "Rocky planet", gas: "Gas giant", ice: "Ice giant", moon: "Moon" }, sunRole: "The star at the centre: 99.86 % of all the mass in the solar system." },
  sv: { back: "← Alla sidor", h1: "Solsystemet i 3D", today: "Idag", pickDate: "Välj ett datum", speed: "Tidshastighet",
    orbits: "Banor", labels: "Etiketter", belt: "Asteroidbältet", trueScale: "Verkliga avstånd",
    hint: "Klicka på en planet · dra för att snurra · scrolla eller nyp för att zooma · dubbelklicka på tom yta för att zooma ut",
    rate: r => r === 0 ? "pausad" : `${r > 0 ? "" : "−"}${Math.abs(r) >= 365 ? "1 år" : Math.abs(r) >= 30 ? "1 månad" : "1 dag"} per sekund`,
    diameter: "Diameter", distance: "Medelavstånd från solen", year: "Omloppstid (ett år)", day: "Rotation (ett dygn)", moons: "Kända månar", temp: "Temperatur", gravity: "Gravitation (jorden = 1)",
    fromSun: "Avstånd från solen nu", fromEarth: "Avstånd från jorden nu", light: "Ljuset härifrån till jorden tar",
    days: "dagar", years: "år", hours: "h", min: "min", s: "s", retro: "(baklänges)", millionKm: "miljoner km", au: "AE",
    types: { star: "Stjärna", rocky: "Stenplanet", gas: "Gasjätte", ice: "Isjätte", moon: "Måne" }, sunRole: "Stjärnan i mitten: 99,86 % av all massa i solsystemet." }
},
/* facts: diameter km, mean distance AU, orbit days, rotation hours (negative = retrograde), moons (2025, approx.), temperature, gravity */
BODIES: {
  sun: { en: "Sun", sv: "Solen", type: "star", d: 1392700, rot: 609.1, temp: { en: "5 500 °C (surface)", sv: "5 500 °C (ytan)" }, g: 27.9,
    fun: { en: "Light from the Sun's surface takes about 8 minutes 20 seconds to reach Earth.", sv: "Ljuset från solens yta tar ungefär 8 minuter och 20 sekunder att nå jorden." } },
  mercury: { en: "Mercury", sv: "Merkurius", type: "rocky", d: 4879, a: .387, year: 88, rot: 1407.6, moons: "0", temp: { en: "−173 to 427 °C", sv: "−173 till 427 °C" }, g: .38,
    fun: { en: "A day on Mercury (sunrise to sunrise) lasts 176 Earth days, two of its years.", sv: "Ett dygn på Merkurius (från soluppgång till soluppgång) varar 176 jorddygn, två av dess år." } },
  venus: { en: "Venus", sv: "Venus", type: "rocky", d: 12104, a: .723, year: 224.7, rot: -5832.5, moons: "0", temp: { en: "464 °C", sv: "464 °C" }, g: .9,
    fun: { en: "The hottest planet, because its thick CO₂ atmosphere traps heat. It also spins backwards.", sv: "Den hetaste planeten, eftersom den tjocka koldioxidatmosfären stänger inne värmen. Den snurrar dessutom baklänges." } },
  earth: { en: "Earth", sv: "Jorden", type: "rocky", d: 12742, a: 1, year: 365.25, rot: 23.93, moons: "1", temp: { en: "15 °C (average)", sv: "15 °C (medel)" }, g: 1,
    fun: { en: "The only place we know of with liquid water on the surface, and life.", sv: "Den enda plats vi känner till med flytande vatten på ytan, och liv." } },
  moon: { en: "The Moon", sv: "Månen", type: "moon", d: 3474, year: 27.3, rot: 655.7, temp: { en: "−173 to 127 °C", sv: "−173 till 127 °C" }, g: .17,
    fun: { en: "It always shows the same side to Earth, and is slowly moving away by about 3.8 cm a year.", sv: "Den visar alltid samma sida mot jorden och glider långsamt bort, ungefär 3,8 cm per år." } },
  mars: { en: "Mars", sv: "Mars", type: "rocky", d: 6779, a: 1.524, year: 687, rot: 24.62, moons: "2", temp: { en: "−63 °C (average)", sv: "−63 °C (medel)" }, g: .38,
    fun: { en: "Home of Olympus Mons, a volcano about 22 km high, two and a half times Mount Everest.", sv: "Här finns Olympus Mons, en vulkan cirka 22 km hög, två och en halv gånger Mount Everest." } },
  jupiter: { en: "Jupiter", sv: "Jupiter", type: "gas", d: 139820, a: 5.203, year: 4333, rot: 9.93, moons: "95+", temp: { en: "−110 °C (cloud tops)", sv: "−110 °C (molntoppar)" }, g: 2.53,
    fun: { en: "More than twice as massive as all the other planets combined. The Great Red Spot is a storm bigger than Earth.", sv: "Mer än dubbelt så tung som alla andra planeter tillsammans. Den stora röda fläcken är en storm större än jorden." } },
  saturn: { en: "Saturn", sv: "Saturnus", type: "gas", d: 116460, a: 9.537, year: 10759, rot: 10.66, moons: "270+", temp: { en: "−140 °C (cloud tops)", sv: "−140 °C (molntoppar)" }, g: 1.07,
    fun: { en: "Its rings are about 280 000 km wide but mostly only tens of metres thick.", sv: "Ringarna är ungefär 280 000 km breda men oftast bara några tiotals meter tjocka." } },
  uranus: { en: "Uranus", sv: "Uranus", type: "ice", d: 50724, a: 19.19, year: 30687, rot: -17.24, moons: "28+", temp: { en: "−195 °C", sv: "−195 °C" }, g: .89,
    fun: { en: "It rolls around the Sun on its side: its axis is tilted about 98°.", sv: "Den rullar runt solen på sidan: axeln lutar ungefär 98°." } },
  neptune: { en: "Neptune", sv: "Neptunus", type: "ice", d: 49244, a: 30.07, year: 60190, rot: 16.11, moons: "16", temp: { en: "−200 °C", sv: "−200 °C" }, g: 1.14,
    fun: { en: "It has the fastest winds measured in the solar system, over 2 000 km/h.", sv: "Här finns de snabbaste vindar som uppmätts i solsystemet, över 2 000 km/h." } }
}
};

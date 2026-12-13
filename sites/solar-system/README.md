# Solar system 3D

Interactive 3D solar system with real planet positions for any date, time controls and facts (EN/SV)

- **Status:** in progress
- **Live:** https://nqu97.github.io/sites/solar-system/

## Notes

- What it does: the Sun, eight planets, the Moon and the asteroid belt in 3D, placed where they really are on the chosen date. Time controls from −1 year/s to +1 year/s, a date picker and "Today"; click a planet to fly to it and see facts, its distance from the Sun and from Earth right now, and how long its light takes to reach us. Compressed or true distances, orbits, labels, English and Swedish.
- What I'm practicing: Kepler's equation and the JPL approximate orbital elements (valid about 1800–2050), converting ecliptic coordinates to a 3D scene, procedural textures, picking objects on screen, a follow camera, and i18n.
- Accuracy check: Mars–Earth on 12 Jan 2025 = 96 million km, Jupiter opposition 7 Dec 2024 = 611 million km, Earth perihelion 0.9833 AU, matching published values. Planet sizes are exaggerated so they can be seen.
- Library: three.js r170 vendored in `vendor/` (MIT).
- What to try next: moons of Jupiter and Saturn, comets, eclipses, a "view from Earth" mode.

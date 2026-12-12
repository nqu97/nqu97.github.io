# Endless space zoom

Start at Earth and zoom out through the Moon, Solar System, Milky Way and cosmic web, then keep going forever (three.js)

- **Status:** in progress
- **Live:** https://nqu97.github.io/sites/space-zoom/

## Notes

- What I'm practicing: working with huge ranges of scale. The zoom is stored as `z = log10(distance in metres)`; each layer is built in its own unit (Earth radii, AU, light years …) and scaled every frame, so numbers stay small and there is no upper limit. Also: point clouds with additive blending, procedural textures (stylised Earth), cross-fading layers, labels projected from 3D to HTML, and pinch/drag/wheel input.
- Real data: sizes and distances of the Moon, planets, nearby stars, the Milky Way, Andromeda, the Virgo Cluster and the observable universe are real; directions of stars are approximate and the Earth's continents are stylised.
- Beyond the observable universe (≈ 10²⁷ m) everything is imagined: new structures are generated for every factor of 100 in size, forever.
- Library: three.js r170 vendored in `vendor/` (MIT).
- What to try next: click a planet to fly to it, real star positions from a catalogue, sound, a time slider.

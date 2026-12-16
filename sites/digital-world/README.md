# Digital world 3D

Walk around a neon 3D world in first person and collect data cubes (three.js)

- **Status:** in progress
- **Live:** https://nqu97.github.io/sites/digital-world/

## Notes

- What I'm practicing: three.js basics (scene, camera, lights, fog, instanced meshes, edges, points), a first-person controller with Pointer Lock, gravity and jumping, simple circle-vs-box collisions (you can stand on roofs), touch controls with a virtual joystick, a canvas minimap and a HUD.
- Library: three.js r170 is vendored in `../_kit/vendor/` (MIT, see `../_kit/vendor/three-LICENSE.txt`), so the site needs no CDN.
- The world is generated from a fixed seed, so it looks the same every visit.
- What to try next: day/night cycle, sound, bloom post-processing, NPCs, saving progress.

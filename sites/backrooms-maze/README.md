# Backrooms maze

First-person 3D maze in endless yellow rooms: find the exit (three.js)

- **Status:** in progress
- **Live:** https://nqu97.github.io/sites/backrooms-maze/

## Notes

- What I'm practicing: generating a maze (recursive backtracker + extra openings for loops), finding the farthest tile with BFS for the exit, grid collisions, textures drawn on canvas (wallpaper, carpet, ceiling tiles), a handful of moving point lights with flicker, fog for atmosphere, a flashlight, a "seen so far" sketch map, sound made with Web Audio (hum + footsteps), and best times in `localStorage`.
- Library: three.js r170 vendored in `vendor/` (MIT).
- Every visit generates a new maze.
- What to try next: something that follows you, different levels with new textures, almond water pickups.

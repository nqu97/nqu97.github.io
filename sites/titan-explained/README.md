# Titan submersible explained

3D model of the Titan submersible, the pressure on its hull, an illustrated implosion and the facts (EN/SV)

- **Status:** in progress
- **Live:** https://nqu97.github.io/sites/titan-explained/

## Notes

- What it shows: a simplified 3D model of the Titan submersible (carbon-fibre cylinder, titanium rings and end caps, viewport, thrusters, skids) with outside / cut-away / x-ray views and labels; a depth slider with pressure arrows and live numbers; an illustrated, slowed-down implosion; and sections on the design, the physics, the timeline, the investigation, a comparison with other submersibles and the lessons. English and Swedish.
- Play: a dive simulator (time speed, load on the hull, creak sounds, event log) and a toy "build your own hull" lab (cylinder or sphere, carbon fibre / titanium / steel, wall thickness, number of previous dives, hidden damage) with a chart of failure depth against dives; test your hull in the simulator. Five anonymous seated figures show the cabin's scale in the cut-away and x-ray views, and a 1.8 m ruler shows the vessel's size.
- Window crack: a calculator (depth and hole size → jet speed, litres per second, time to flood the cabin, force on the window) and a 3D illustration where a crack spreads across the viewport and a water jet enters; at Titan's depth it ends in the implosion illustration.
- Care: the page is written respectfully, does not depict the people on board, and labels the model and the implosion as simplified illustrations. Figures are approximate and as publicly reported.
- What I'm practicing: building a model from three.js primitives, clipping planes for a cut-away, deforming geometry per vertex, a debris/bubble effect, custom orbit controls, projected HTML labels, and i18n.
- Library: three.js r170 vendored in `vendor/` (MIT).
- What to try next: a cross-section showing stress in the wall, a comparison scene with a titanium sphere.

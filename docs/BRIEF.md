# Brief for drawing scenes of the Pokémon tour

A fan-made "endless zoom" website about the Pokémon world. Every stroke is drawn live by code (WebGL wax crayon +
ballpoint engine). Project root: /Users/mitengineer/dev-ex/ex-6/pokemon (plain ES modules, no build). The engine and
many scenes exist and work. Other agents are drawing other scenes at the same moment.

## Your files

For each scene id you are given, create ONLY `src/scenes/<id>.js` and `src/kit/mon-<id>.js`. Edit nothing else. All
ids are already registered in `src/scenes/index.js`. Your scene's spec is in `docs/TOUR.md`.

## Read first, completely

1. /Users/mitengineer/dev-ex/ex-6/ref/docs/SCENES.md: the engine contract (space, layers, rho, veil and rim, pens,
   live strokes, puppets). Ignore its "no purple" rule and its dinosaur rules.
2. `src/scenes/johto.js` + `src/kit/mon-johto.js` and `src/scenes/alola.js` + `src/kit/mon-alola.js`: finished scenes,
   the standard to match (roundHole, ringVeil, ringRim, puppets with `rig.bone('turn', { at })`,
   `rig.get('root').at = ...`, `ink.at({ x, y, s }, () => creature(ink))`, `S.live` effects).
3. `src/kit/mon.js` (`part(k, pts, color, opts)` and the `M` colors), `src/kit/space.js`, `src/kit/paint.js`,
   `src/kit/palette.js`, `src/kit/plants.js`.

## The scene file

`export default { id, name, when, mood, ma: 0, ratio: 6, paper?, center?, alt, portal: { at, hole }, build(S) {} }`

- `mood` picks the music: one of void, holy, clash, dark, storm, jungle, lab, fire, cosmic, meadow.
- Use `roundHole(AT, 116, id)` from space.js for the hole. Ratio 6 needs every hole point at least 110 units from
  `at`, and `at` within 130 units of `center`.
- Paint the whole sheet within 760 units of `center`.
- A 16:9 window shows only 1080 x 608 units around `center`, a phone 608 x 1080. Keep every creature and the story
  inside about x ±300 and y ±250 of `center` where you can, and never past x ±480.
- Each creature is a function in your `mon-<id>.js`, drawn in local coordinates, recognizable by silhouette, its
  true colors, and one key feature. Several creatures in one scene: make them smaller, not cropped.

## Things people get wrong

- The veil layer must be made after `S.portal()`. The window's veil and rim are `rho: 1`.
- On dark paper use `ink: 'white'` outlines: the blue pen barely shows.
- Crayon fills are not opaque; `part()` already double-coats.
- A wax `dot` is a short rectangle. For round eyes and spots scribble a small ellipse.
- Never use `Math.random` or the clock while building: use `rng('name', ...)`. Pass `seed` to every stroke inside
  `S.live`, and keep a live layer under about 150 strokes.
- Anything with `rho > 1` stays clear of the window's middle.
- No words or letters in the drawing.

## Proofing

Run from the project root and LOOK at every image with the Read tool:

    node tools/shot.mjs --query "only=<id>&solo=1" --size 1200x700 --out out/<id>.png --shot "pos=0,time=3"
    node tools/shot.mjs --query "only=<id>&solo=1" --size 500x900 --dpr 2 --out out/<id>-phone.png --shot "pos=0,time=3"
    node tools/shot.mjs --query "only=<id>" --size 960x540 --out out/<id>-z.png --shot "pos=0.5,time=5"

Script errors print to stdout. A blank cream page with a thin ring means your file failed to import. If Chrome fails
to start or the page never becomes ready, wait a few seconds and run it again (other agents share the machine). Do at
least 5 proof rounds per scene and be hard on the picture: is each creature recognizable, standing or flying
sensibly, uncropped? Is the composition balanced? Is the round thing clearly a real object in the scene?

## Report back (under 120 words)

Files written, what moves, what is still weak. Do not paste code.

# From the first egg

A fan-made endless zoom through the creation myth of the Pokémon world, drawn live in wax crayon and ballpoint.
Nothing is an image: every stroke is made by code.

| # | scene | where | mood |
| --- | --- | --- | --- |
| 1 | An egg in the nothing | Before time | void |
| 2 | The first one wakes | The first day | holy |
| 3 | Time and space | Sinnoh · time begins to flow | clash |
| 4 | The three who gave us a mind | Sinnoh · the three lakes | holy |
| 5 | The banished one | Sinnoh · the Distortion World | dark |
| 6 | The one who pulled the land | Hoenn and Sinnoh · the sealed chambers | void |
| 7 | Land, sea and sky | Hoenn · the world takes shape | storm |
| 8 | The first life | Long, long ago | jungle |
| 9 | The voice of the forest | Johto · Ilex Forest | jungle |
| 10 | The one that was made | Kanto · Cinnabar lab | lab |
| 11 | The winged mirages | Kanto · Seafoam, the Power Plant, Mt. Ember | storm |
| 12 | The first choice | Kanto · the first choice | clash |
| 13 | Old friends | Kanto · Lavender Town road at night | meadow |
| 14 | Eight ways to grow | Anywhere · a sunny garden | meadow |
| 15 | The guardian of the sea | Johto · the Whirl Islands | storm |
| 16 | The tower that burned | Johto · Ecruteak | fire |
| 17 | Wishes and visitors | Hoenn · the night sky | cosmic |
| 18 | Two moons | Sinnoh · Fullmoon and Newmoon Island | dark |
| 19 | The hidden ones | Sinnoh · volcano, sea and meadow | meadow |
| 20 | Truth and ideals | Unova · the castle | clash |
| 21 | What was left behind | Unova · the Giant Chasm | dark |
| 22 | The Swords of Justice | Unova · a burning forest | clash |
| 23 | Wind, thunder and soil | Unova · farmland in a storm | storm |
| 24 | Victory, song and a hunter | Unova · Liberty Garden | lab |
| 25 | The ultimate weapon | Kalos · Geosenge | clash |
| 26 | The one who keeps order | Kalos · Terminus Cave | dark |
| 27 | A princess, a thief and steam | Kalos · a crystal cavern | cosmic |
| 28 | The hole in the sky | Alola · Altar of the Sunne and Moone | cosmic |
| 29 | The one who steals the light | Alola · Ultra Megalopolis | cosmic |
| 30 | Visitors from Ultra Space | Alola · Ultra Space | cosmic |
| 31 | The four guardians | Alola · the four islands | holy |
| 32 | Made, not born | Alola · the Aether lab | lab |
| 33 | The Darkest Day | Galar · Hammerlocke | storm |
| 34 | The forgotten king | Galar · the Crown Tundra | holy |
| 35 | Two towers | Galar · the Isle of Armor | jungle |
| 36 | The bottom of the crater | Paldea · Area Zero | cosmic |
| 37 | The sleeper under the crater | Paldea · the Area Zero Underdepths | cosmic |
| 38 | Out of the time machine | Paldea · Area Zero · the Zero Lab | lab |
| 39 | Four cursed treasures | Paldea · the four shrines | dark |
| 40 | The ogre and the liars | Paldea · Kitakami | jungle |
| 41 | Crowd favorites | Today · a stadium | clash |
| 42 | Your turn | Today | meadow |

Each scene's story and how its Pokémon relate is in `src/lore.js`, shown in the card above the bottom bar (the speech-bubble button hides it).

Sound is synthesized live with Web Audio in `src/sound.js` (no audio files): each scene sets a `mood` that picks its
drone, noise bed, drum pulse and effects (roar, thunder, zap, chime, chirp). It starts on the first click or key press;
the Sound button turns it off.

## Run it

```bash
PORT=5314 node tools/serve.mjs
```

then open <http://127.0.0.1:5314>. Scroll, drag or press ↓ ↑ to travel.

Proof a scene: `node tools/shot.mjs --query "only=mew&solo=1" --size 1200x700 --out out/mew.png --shot "pos=0,time=3"`

## Credit and limits

- Unofficial fan work. Pokémon and all its characters belong to Nintendo, Game Freak, Creatures and The Pokémon
  Company. Keep it personal: do not sell it or present it as official.
- The engine (`src/engine/`, `src/kit/paint.js`, `src/kit/palette.js`, `src/kit/plants.js`, `src/app.js`,
  `src/style.css`, `tools/`) is from [kevintngo/dino-zoom](https://github.com/kevintngo/dino-zoom) by Kevin Ngo, which
  has no license file: ask the author before publishing or redistributing it.
- The scenes (`src/scenes/`), `src/kit/mon*.js`, `src/kit/space.js` and `src/sound.js` are new.

## Video

`film/tour.mp4` is an 84-second fly-through of all 42 scenes (1920x1080, 2 seconds per scene) with the chiptune theme.

    node tools/film.mjs --per=2 --size=1920x1080 --dpr=2 --crf=18 --out=out/master4k.mp4

records a silent 4K master (needs Google Chrome and ffmpeg; about 25 minutes and 1.9 GB). `node tools/theme.mjs`
writes the theme: an original 25.6-second loop in Game Boy style, synthesized from pulse, triangle and noise waves.
It also plays on the site when sound is on (`assets/theme.mp3`).

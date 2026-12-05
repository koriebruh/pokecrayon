# pokecrayon

**The whole Pokémon story, drawn live in crayon by code.** An endless zoom from the first egg to a grassy route
today: 42 scenes, every legendary and mythical Pokémon through Gen 9, and not a single image file.

**Live: [pokecrayon.vercel.app](https://pokecrayon.vercel.app)**

[![pokecrayon](docs/img/cover.jpg)](https://pokecrayon.vercel.app)

| | |
| --- | --- |
| ![Truth and ideals](docs/img/truth-and-ideals.jpg) | ![The tower that burned](docs/img/the-tower-that-burned.jpg) |
| ![The first choice](docs/img/the-first-choice.jpg) | ![Time and space](docs/img/time-and-space.jpg) |

![The sleeper under the crater](docs/img/the-sleeper-under-the-crater.jpg)

## What it is

- **Drawn, not loaded.** Each scene is a program that lays down wax-crayon and ballpoint strokes on WebGL paper while
  you watch. There are no sprites and no pictures.
- **One long zoom.** Every scene has a round window into the next one. Scroll, drag or press ↓ ↑ to travel.
- **Music made on the spot.** `src/sound.js` plays pads, bass and a music-box melody with Web Audio, in one key, and
  changes mood with each scene. Roars, thunder and chimes sit on top. It starts on your first click or key press.
- **The story.** `src/lore.js` holds a short note for each scene, shown in the card above the bottom bar.

## Run it

```bash
PORT=5314 node tools/serve.mjs
```

Then open <http://127.0.0.1:5314>. It is plain ES modules: no build step and no dependencies.

## The 42 scenes

<details>
<summary>Show the full list</summary>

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

</details>

## Project layout

| path | what is in it |
| --- | --- |
| `src/scenes/` | one file per scene: the setting, the window to the next scene, the live effects |
| `src/kit/mon-*.js` | the Pokémon, each one a small drawing function |
| `src/engine/` | the paper, ink, crayon shaders and the zoom stage |
| `src/sound.js` | the music and sound effects |
| `src/lore.js` | the story text |
| `tools/` | local server, screenshots and the video recorder |

## Screenshots and video

Both tools need Google Chrome; the video also needs ffmpeg.

```bash
# one still
node tools/shot.mjs --size 1920x1080 --dpr 2 --out out/still.png --shot "pos=19,time=3,intro=1"

# the full tour with sound, 60 fps (about 15 minutes)
node tools/film.mjs --fps=60 --per=2 --size=1920x1080 --crf=16 --url=pokecrayon.vercel.app --out=out/master.mp4
```

`pos` is the scene number minus one. The video's soundtrack is the site's own music, rendered along the same camera
path. `tools/frame.html` is the page a vertical cut sits in.

## Credits

Made with Claude Fable 5.2.

## Fan work

This is an unofficial fan project, not for sale. Pokémon and all its characters belong to Nintendo, Game Freak,
Creatures and The Pokémon Company.

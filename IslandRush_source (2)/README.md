# Island Rush

A 3D animal racing and party game for the browser (three.js, bundled with esbuild).

## Modes
- **Island Knockout** (the main Play button): 1 player and 11 bots, three rounds.
  1. Bamboo Boardwalk: 12 start, the first 8 qualify. Spinning poles, swinging doors, moving docks, and a shortcut over bamboo posts.
  2. Volcano Switchback: 8 start, the first 4 qualify. Ramps, stone lifts and geysers that glow before they blow.
  3. Tidepool Tower: 4 start. Tiles flash and drop. Fall in the water and you are out; the last one standing wins.
- **More Modes**: Island Race (transform race), Trail Bikes (4 stages), Time Trial, Daily Challenge, Boss Race, and the Pirate Cove coaster from the Map.

## Controls in Knockout
- Desktop: W A S D or the arrow keys to move, Space to jump, Shift to dive, P to pause.
- Phone or tablet: left thumb on the joystick (it appears where you touch), right thumb on JUMP and DIVE.

## Build and run
```
npm install
./build.sh                          # writes dist/index.html, dist/game.js, dist/models-data.js
python -m http.server 8000 --directory dist
```
Then open http://localhost:8000. For CrazyGames, upload the three files in `dist/` (CREDITS.txt is optional).
The build packs `public/models/*.glb` into `dist/models-data.js`. If `public/models/` is missing, it copies the
prebuilt `models-data.js` in the project root instead, and still loads it before `game.js`.

## Checks
```
node tools/test-knockout.mjs        # whole bot-only matches, the timeout fill and the final tie rule
```
Debug links (add `?debug=1&...`): `ko=1` starts a match, `koauto=1` lets a bot drive you, `koround=1|2` starts at a later round, `kotimeout=12` shortens race rounds, `lowq=1` low graphics.

## Rules worth knowing
- Race rounds: falling respawns you at your last checkpoint. If time runs out, open places go to the best progress
  (checkpoint, then the furthest point reached on solid ground, then who reached it first, then entry order).
- Final: if the last racers hit the water in the same moment, the one who stood on solid ground most recently wins,
  then the one who stood highest, then entry order.

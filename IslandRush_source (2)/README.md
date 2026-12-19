# Island Rush

A 3D animal racing and party game for the browser (three.js, bundled with esbuild).

## Modes
- **Island Knockout** (the main Play button): 1 player and 11 bots, three rounds.
  1. Bamboo Boardwalk: 12 start, the first 8 qualify. Spinning poles, swinging doors, moving docks, and a shortcut over bamboo posts.
  2. Volcano Switchback: 8 start, the first 4 qualify. Ramps, stone lifts and geysers that glow before they blow.
  3. Tidepool Tower: 4 start. Tiles flash and drop. Fall in the water and you are out; the last one standing wins.
- **More Modes**: Island Race (transform race), Trail Bikes (4 stages), Time Trial, Daily Challenge, Boss Race, and the Pirate Cove coaster from the Map.
- **Play with friends** (private rooms): 1 to 4 friends in a room, bots fill Round 1 to 12 racers. The room stays together across rounds and rematches. See below to run the room server.

## Controls in Knockout
- Desktop: W A S D or the arrow keys to move, Space to jump, Shift to dive, P to pause.
- Phone or tablet: left thumb on the joystick (it appears where you touch), right thumb on JUMP and DIVE.

## Build and run
```
npm install
./build.sh                          # writes dist/index.html, dist/game.js, dist/models-data.js
python -m http.server 8000 --directory dist
```
Then open http://localhost:8000. For CrazyGames, upload `IslandRush_CrazyGames.zip` or the files in `dist/`
(`index.html`, `game.js`, `models-data.js`; `CREDITS.txt` is optional).
The build packs `public/models/*.glb` into `dist/models-data.js`. If `public/models/` is missing, it copies the
prebuilt `models-data.js` in the project root instead, and still loads it before `game.js`.

## CrazyGames
- The SDK v3 script is in `public/index.html`. `src/sdk.js` wraps it: loading and gameplay events, mute setting,
  Data module saves (localStorage fallback), username/avatar, and video ads with error handling.
- Turn on Progress Save in the Developer Portal so the Data module works. Ads run only at breaks; they are
  disabled automatically during Basic Launch, and the game continues normally.
- `CRAZYGAMES.md` has the full game flow, the requirement checklist, the fixes from this pass and the multiplayer plan.

## Play with friends (private rooms)
- Title screen → **Play with friends**: type a name, **Create room** (4-letter code) or **Join room** with a friend's code, then press **Ready**. Everyone ready starts the match.
- Private rooms hold 1 to 4 friends. Bots fill Round 1 up to 12 racers; 8 and 4 go through as usual. Race rounds show the **Qualified!** card with **Next round** (it starts when all qualified players vote, or after 6 seconds). The final shows the winner card with **Play Again** (starts when all connected players vote).
- A dropped player becomes a bot at once and the match goes on. In the lobby, a dropped player is removed. Online matches have a **Leave** button and no Pause button.
- The room server runs the match with the same simulation code as single player (`src/knockout/kosim.js`, `src/knockout/courses.js`). Clients send only input and draw the snapshots they get back.

Run it locally:
```
cd "IslandRush_source (2)"
npm install
node server/ko-server.mjs            # ws://127.0.0.1:8787
python -m http.server 8000 --directory dist
```
Open http://127.0.0.1:8000 and click **Play with friends**. To use another server address, add `?mp=ws://127.0.0.1:8787` to the link, or set `window.KO_MP_URL = 'wss://...'` before `game.js` loads.
Server settings: `PORT` (8787), `HOST` (127.0.0.1; use `HOST=0.0.0.0` for other computers on your network), `KO_FAST=1` (short timers for tests), `KO_SPEED` (simulation speed for tests, 1 to 50), `KO_FAST_TIMEOUT` (race time limit in seconds when `KO_FAST=1`). `GET /health` returns `{ ok, rooms }`.
CrazyGames does not host game servers. For the live game, run this server on a host with HTTPS/WSS and point the game to it.

## Checks
```
node tools/test-knockout.mjs        # whole bot-only matches, the timeout fill and the final tie rule
node tools/test-mp.mjs              # starts a room server in fast mode and plays full matches with test clients
```
Debug links (add `?debug=1&...`): `ko=1` starts a match, `koauto=1` lets a bot drive you, `koround=1|2` starts at a later round, `kotimeout=12` shortens race rounds, `lowq=1` low graphics. Add `mp=ws://127.0.0.1:8787` to point the game at another room server.

## Rules worth knowing
- Race rounds: falling respawns you at your last checkpoint. If time runs out, open places go to the best progress
  (checkpoint, then the furthest point reached on solid ground, then who reached it first, then entry order).
- Final: if the last racers hit the water in the same moment, the one who stood on solid ground most recently wins,
  then the one who stood highest, then entry order.

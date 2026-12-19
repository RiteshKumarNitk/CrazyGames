# Island Rush on CrazyGames

This file has four parts:

1. The complete game flow.
2. What CrazyGames needs, and what the game does now.
3. What was broken and fixed in this pass.
4. Multiplayer: the "Play with friends" prototype.

---

## 1. Complete game flow

### Start

1. The browser loads `index.html`. The page loads the CrazyGames SDK v3 first, then shows the loading screen.
2. The game waits for `SDK.init()` (up to 4 seconds). Then it calls `loadingStart()` and loads the 3D world and the 17 models.
3. When loading is done, the game calls `loadingStop()` and shows the title screen.
4. The title screen shows the wallet, the CrazyGames name and avatar (if the player is logged in), and Settings. It shows one main button: **Play Knockout**.
5. A new player needs one click to start play. This meets the Full Launch rule (maximum one click).

### Island Knockout match

1. **Click Play Knockout** → `gameplayStart()` → Round 1 card.
2. **Round 1: Bamboo Boardwalk.** 12 racers, 8 qualify.
   - Intro card (2.3 seconds) → 3-2-1-GO → race.
   - First 8 reach the finish or hold the best progress when time runs out.
3. **Result card.**
   - **Qualified:** `gameplayStop()`. The next round starts by itself after 6 seconds, or at once with **Next round**. The next round calls `gameplayStart()`.
   - **Eliminated:** `gameplayStop()`. The player can pick **Retry**, **Spectate** or **Home**. No ad is shown here.
4. **Round 2: Volcano Switchback.** 8 racers, 4 qualify. Same result flow.
5. **Round 3: Tidepool Tower.** 4 racers. Tiles fall. The last racer on the tower wins.
6. **Win card** (or "X wins!" card).
   - **Play Again:** the game stops gameplay, tries one `midgame` ad, then starts a new match. If the ad fails, is on cooldown, or is off, the match still starts.
   - **Home:** no ad. The game calls `gameplayStop()` and returns to the title screen.

### Pause and focus changes

- **P** or the pause button pauses the match. Pause calls `gameplayStop()`. Resume calls `gameplayStart()`.
- **Restart** from the pause card sends one stop (for the pause) and one start (for the new round).
- **Quit** from the pause card sends no start/stop pair. Leaving play calls `gameplayStop()` once.
- If the player changes tab or window focus, the game pauses itself. It does **not** call `gameplayStop()` or `gameplayStart()` for this. CrazyGames handles focus changes.
- Repeated `gameplayStart()` / `gameplayStop()` calls are ignored by the wrapper, so events never double up.

### Other modes (More Modes, Garage, Map, Missions, Gift, Album)

- **Island Race, Trail Bikes, Time Trial, Daily Challenge, Boss Race** and the **Coaster levels** work from the title screen and do not need the Knockout flow.
- Each start calls `gameplayStart()`. End, fail and quit call `gameplayStop()`.
- **Race again**, **Next stage**, **Next level** and **Ride again** are natural breaks. After the first game, they try one `midgame` ad, then continue.
- **Menu**, **Levels**, **Garage** and closing buttons never show an ad.
- The Coaster result card has an optional **Watch an ad: double gold** (`rewarded`) button. The reward is given only after `adFinished`. If ads are off or blocked, the button hides. It is never shown during play.

### Ad safety

- Ads only run after gameplay has stopped.
- From the ad request until `adFinished`, `adError` or a timeout, the game loop is frozen, sound is muted, and a "Loading ad..." layer blocks all clicks. The request has a 15-second timeout. When `adStarted` fires, that timer is replaced by a 180-second backstop. A long ad can play to the end and still give its reward.
- On `adsDisabled` (Basic Launch, kids mode, offline), the wrapper turns ads off for the session. On `adblock`, rewarded ads turn off. On `unfilled` or `adCooldown`, the game continues with no effect on the player.
- `muteAudio` from CrazyGames always wins over the in-game Sound button.

---

## 2. CrazyGames checklist

| Requirement | What the game does | Status |
| --- | --- | --- |
| File count ≤ 1500, total ≤ 250 MB | 4 files: `index.html`, `game.js`, `models-data.js`, `CREDITS.txt` | Done: 4 files, about 4.5 MB |
| First download ≤ 50 MB (≤ 20 MB for mobile home page) | All code and models are local; only the SDK comes from CrazyGames | Done: about 4.5 MB |
| Relative paths only | `game.js`, `models-data.js` | Done |
| Chrome and Edge | Standard WebGL, ES2019 bundle | Works in Chrome; Edge not run here |
| Keyboard and mouse on desktop | WASD / arrows, Space, Shift, P, mouse or keys to look | Done |
| Touch on phone and tablet | Joystick, JUMP, DIVE, safe-area CSS, large buttons | Done; tested at 800 × 450 (emulated) |
| Device detection with SDK system info | `SDK.user.systemInfo.device.type`; touch check is only the fallback when the SDK is off | Done |
| SDK script in `head` and `SDK.init()` awaited | `public/index.html` + `src/sdk.js` | Done |
| `loadingStart()` / `loadingStop()` | Called around world and model loading | Done |
| `gameplayStart()` / `gameplayStop()` | On start, round start, pause, resume, result, quit; no doubles, no focus events | Done |
| `muteAudio` setting and change listener | `Sound.setPlatformMuted()` from settings and listener | Done |
| Save progress with `data` module | `jungleExpress.save` through `SDK.data`; localStorage fallback | Done; **turn on Progress Save in the portal** |
| CrazyGames name and avatar | Small chip on the title screen when logged in; guests play as normal | Done |
| Ads only through SDK, at breaks, muted, blocked UI, errors handled | Midgame on continue buttons and Play Again; optional rewarded on Coaster results | Done |
| Works with AdBlock | All ad errors are ignored; game always continues | Done |
| Works while ads are disabled (Basic Launch) | `adsDisabled` turns ads off; rewarded button hides | Done |
| No custom fullscreen button | None | Done |
| No external ads, logins or cross-promotion | None | Done |
| PEGI 12 | Cartoon animals, no blood, no chat | Check the portal form |
| English only | All text is English | Done |
| Metadata and covers | Needed in the Developer Portal | **To do by you** |
| Real CrazyGames preview tool | Cannot be used from this machine | **To do by you** |

### Portal settings to select

- Engine: **HTML5**. Upload `IslandRush_CrazyGames.zip` (or the three files in `dist/`).
- **Progress Save:** select the option that enables the Data module. Without it, `SDK.data` throws and cloud saves do not work.
- **Devices:** desktop and mobile. **Orientation:** landscape is tested; portrait CSS also exists.
- **Covers:** prepare landscape cover, portrait cover and a short video as asked by the portal.
- **Multiplayer:** leave it off for now. Turn it on only after the multiplayer server is live (see part 4).
- **Basic Launch:** submit as Basic Launch first. Ads are off there and the game handles that. Full Launch adds ads and needs the same checks again.

### What was not checked here

- The real CrazyGames Preview tool and the real QA check.
- Real video ads on crazygames.com. Only the SDK local demo ad was tested.
- Edge, Safari, a real phone, and the CrazyGames mobile app.
- Cloud save sync between two devices.

---

## 3. Problems found and fixed

1. **Knockout did not send `gameplayStop()` when a round ended, when the player was eliminated, or when the match ended.** It also did not send `gameplayStart()` when the next round started by itself. These events now live in `src/knockout/ko.js`.
2. **Ads were switched off** with `const ADS = false`. Midgame ads now work with SDK error handling and SDK frequency limits.
3. **Midgame ads ran on Menu and Levels buttons.** Those buttons are navigation, not breaks. They no longer request ads.
4. **No UI block or mute covered the ad request time.** Added a blocking "Loading ad..." layer and mute from request to finish. Added a 15-second timeout so a stuck ad cannot freeze the game.
5. **Rewarded ads could stay clickable with no effect on Basic Launch or with AdBlock.** The button now hides when ads are disabled or blocked, and re-enables with a message after an unfilled ad.
6. **Pause → Quit and pause → Restart sent extra start/stop pairs** and caused SDK throttle warnings. Fixed. Focus loss no longer sends gameplay events.
7. **The favicon 404** added a console error. Added an empty data icon.
8. **The ad timeout could fire during a long ad (found in the fresh-eyes review).** The 15-second request timer kept running after `adStarted`. A real ad longer than 15 seconds would have closed the "Loading ad..." layer, unmuted the game and resumed play during the ad. Fixed: the request timer stops at `adStarted`, and a 180-second backstop takes over. `adError` now also accepts a plain string error code.

---

## 4. Multiplayer: the "Play with friends" prototype

### What works now

- Private rooms for **1 to 4 friends**. Bots fill Round 1 up to 12 racers, then 8 and 4 go through as before.
- Title screen → **Play with friends**: type a name, **Create room** (4-letter code) or **Join room** with a friend's code. Everyone presses **Ready** and the match starts.
- The room stays together for all three rounds. Race rounds show the **Qualified!** card with **Next round** (a vote; the next round starts when every qualified player votes, or after 6 seconds). Eliminated players can **Spectate** or leave.
- The final shows the winner card with **Play Again** (a rematch starts when every connected player votes) and **Home**. Online matches show a **Leave** button and no Pause button.
- If a player drops during a match, a bot takes over that racer at once and the match goes on. In the lobby, a dropped player is removed.
- Room checks: a wrong code, a full room (4 players) and a match that already started all refuse the player with a clear message. The server cleans names (16 letters, no control characters or `<` `>`), animals (known list only) and colours.
- No chat. Eliminated players stay in the room as spectators.

### How it works

- **The server runs the match (server-authoritative).** `server/ko-server.mjs` (Node.js + `ws`) reuses the pure-JS simulation from single player: `src/knockout/kosim.js` (`KORound`) and `src/knockout/courses.js` (`ROUNDS`). Clients send only input (sideways, forward, jump, dive; clamped to -1..1; zeroed after 600 ms without input). Clients never send positions.
- The server ticks at 60 Hz with fixed 1/120 s simulation steps and sends a snapshot 30 times a second: racer positions, velocities, facing, flags (out, finished, on ground, diving, ghost), falling/stun/recover, tile states and geyser states, plus one-shot events (jump, dive, land, knock, splash, blast, geyser blow, tile drop, qualify, survival out).
- **Client** (`src/net.js`, `src/mp.js`, and the online part of `src/knockout/ko.js`) builds the same course and racers locally for drawing. It blends between two snapshots about 90 ms in the past and turns input through the camera yaw like single player. The local simulation clock is the server clock.
- **Messages, client → server:** `create`, `join` (code), `ready`, `i` (input), `next` (vote next round), `rematch` (vote rematch), `leave`.
- **Messages, server → client:** `joined` (code, seat), `room` (lobby state), `round` (round number, seed, entrants, `you` = your racer id or -1), `phase` (`count`, `run`), `snap` (state), `roundEnd` (standings, qualified ids, winner, votes needed), `votes` (next/rematch votes), `error`.
- Limits: message size 512 bytes, JSON parse guard, 120 messages/second per connection, WebSocket ping/pong every 15 seconds, 4 seats per room, rooms removed when empty. `GET /health` returns `{ ok, rooms }`.
- CrazyGames SDK hooks: the lobby calls `sdk.game.updateRoom({ roomId, isJoinable, inviteParams })` in a room and `sdk.game.leftRoom()` on leave. `sdk.game.getInviteParam('room')` and the link parameter `?room=CODE` fill the join code. Every call is wrapped and never breaks the game outside CrazyGames.

### Run the server locally

```
cd "IslandRush_source (2)"
npm install
node server/ko-server.mjs
```

Then serve `dist/` (for example `python -m http.server 8000 --directory dist`) and open the game. By default the client connects to `ws(s)://<page host>:8787`. To point at another server, open the game with `?mp=ws://127.0.0.1:8787` or set `window.KO_MP_URL = 'wss://...'` before `game.js` loads. If the page is on `http://127.0.0.1:8000`, both `localhost` and `127.0.0.1` work. For a test across your local network, set `HOST=0.0.0.0` and open the game with `?mp=ws://<your-lan-ip>:8787`.

Server environment variables:

| Name | Default | Use |
| --- | --- | --- |
| `PORT` | 8787 | Port to listen on. |
| `HOST` | 127.0.0.1 | Address to bind. Use 0.0.0.0 to accept other computers. |
| `KO_FAST` | off | `1` gives short intro, count and result timers plus a short race time limit. For tests. |
| `KO_SPEED` | 1 | Simulation speed from 1 to 50. For tests. |
| `KO_FAST_TIMEOUT` | 6 | Race time limit in seconds when `KO_FAST=1`. |

Checks: `node tools/test-mp.mjs` starts the server on port 8899 in fast mode and plays full matches with test clients. It checks create/join, wrong code, full room, late join, 12 → 8 → 4 rounds, votes, rematch, a mid-match drop with bot takeover, input movement, name cleaning and room removal.

### Before release on CrazyGames

1. **Hosting:** CrazyGames does not run game servers. Put `server/ko-server.mjs` on a host with HTTPS/WSS (for example Fly.io, Render, Railway or a small VPS). Put the public `wss://` address into the game (`window.KO_MP_URL` in `index.html`, or a link parameter). Open `HOST` to the public interface behind the host's proxy and set `PORT` as the host asks.
2. **Portal settings:** in the Developer Portal, turn on Multiplayer and set the lobby size to 4. Check the CrazyGames QA list for multiplayer.
3. **SDK room features not wired yet:** instant multiplayer (`sdk.game.isInstantMultiplayer`), a Copy invite link button (`sdk.game.inviteLink`), joining from inside the running game (`sdk.game.addJoinRoomListener`) and avatars in the room list. The lobby already reports its room with `updateRoom` and clears it with `leftRoom`.
4. **Reconnect:** a dropped player becomes a bot and cannot take the seat back in this prototype. A short reconnect window would need a player token or a name check.
5. **Rewards:** online matches give no coins or mission progress yet. Add rewards only after the server can check the result, so players cannot fake wins.
6. **Test with real players:** 4 players on different networks for at least 30 minutes; slow phones; a 4-player match on the real CrazyGames site.

### Design choices

- **Server runs the match, not host relay.** The simulation code is already pure JS and runs in Node.js, so there is no host to migrate and no client can fake its position. The cost is one small server per active room; a 4-player room uses little CPU and bandwidth.
- **Simple `ws` protocol, not Colyseus or Socket.IO.** The state is small (12 racers and a few tiles), so plain JSON messages over WebSocket keep the code small and easy to host anywhere.
- **No public matchmaking.** Private rooms only, as asked. Public matchmaking, ranked play and cross-region servers are later steps.

### Other ways to add a social layer (smaller than real-time)

- **Daily ghost races:** save best runs for each course and race friends' ghosts. This needs a small backend but no real-time sync.
- **Leaderboards:** use the CrazyGames leaderboard SDK for best Island Knockout times or wins. This is a small add-on and does not need your own server.

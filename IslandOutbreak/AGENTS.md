# Handoff for coding agents: Island Outbreak

Read this before changing anything. It holds what the code and README do not: how the owner works, the rules
that must not break, the current state, and the traps already found. README.md describes every feature and file;
IOS.md covers the iOS app. Last updated 2027-01-02.

## The project in one paragraph

A wave-based zombie survival shooter in the browser (three.js 0.187, bundled with esbuild into `dist/`), made
for CrazyGames, and wrapped with Capacitor 8 for Android and iOS. The git repository root is the parent folder
`CrazyGames/` (it also holds the separate Island Rush game, which must not be changed). This game lives in
`IslandOutbreak/`; run every command below from there. Branch: `main`.

## Working with the owner

- **Language.** The owner writes in Hinglish (Hindi in Latin letters, mixed with English). Reply in Hinglish.
- **Suggestions after every task.** End every finished task with improvement ideas from a product developer's
  point of view: gameplay, retention, performance, release. Don't just report what was done.
- **Ask before you commit.** Never commit or push without the owner's yes. Ask at the end of the reply, as its
  own paragraph, naming the action and the branch in plain words. The owner sometimes commits on their own, so
  check `git status` and `git log` first. Commit messages end with
  `Co-Authored-By: <your model> <noreply@anthropic.com>` when the agent is Claude.
- **Never publish.** Don't upload to CrazyGames, and don't submit to the Play Store or App Store. Build and check
  the packages only. Playgama is the exception the owner asked for (see the Playgama section): drafts, the form and
  covers are fine; anything public needs the owner's yes each time.
- **Report honestly.** Say what was tested and how (Node tests, headless Chrome). Never claim phone
  performance or store compliance that was not tested on a device or checked against the store's rules.
- **Original games only.** Never recreate an existing game's name, characters, art or levels.
- **Privacy and config.** Keep personal details out of code, commits and outside requests. Never commit
  secrets. Don't overwrite the Android or Capacitor config blindly; read it first.

## Playgama rules the code already follows (keep them)

The Playgama build (`npm run playgama`) is the same game with the Bridge v2 script instead of the CrazyGames SDK;
`src/sdk.js` switches on `Platform.kind`. Rules from wiki.playgama.com/playgama/game-requirements:
- `game_ready` once the main page is up (`Platform.loadingStop`); saves only through Bridge storage (no localStorage).
- Sound off at start when `platform.isAudioEnabled` is false; follow `AUDIO_STATE_CHANGED` and `PAUSE_STATE_CHANGED`.
- A reward only on the `rewarded` state; no ad timer of our own (`Platform.ownAdTimer`, `midgameOk({ own })`).
- No Esc (`Platform.noEsc`); a mute button on the main page and the pause menu; no keyboard hints on phones (use
  `kOnly` / `tOnly` spans in static text, `touch ?` in code); no files from other sites (the player's picture too).
- Startup order (Bridge required step 2): the Playgama page is `<html class="pgWait">` and stays blank until
  `Platform.init()` is done (`boot()` removes the class); loading progress goes out through
  `Platform.loadingProgress` (`bridge.setGameLoadingProgress`), 100 just before `game_ready`.
- **Rule 3.3.2** (sound as ogg or mp3 files, "Sound synthesized in code ... is not accepted"): met by the branch
  `feat/recorded-sound-and-clean-zombies`, on `main` since 2026-12-25. The owner chose CC0 packs on 2026-12-24
  ("CC0 packs (Recommended)"). Every sound and the music are CC0 recordings in `public/audio/` (see "Recorded
  sounds" below); the 61 procedural recipes and the generative score stay only as the fallback when a file fails.
  Rendering the synthesized sounds to files would not have met the rule's intent, so that was never done.
- The Playgama MCP server (`playgama-developer-console`) was added for the owner. The owner asked to submit on
  2026-12-23: a draft "Island Outbreak" (id `cmy0ffy3t03xflh0hoxolo486`) exists with the form filled (category
  first-person-shooter: first person is the default camera) and three covers from the running game
  (`release/playgama-covers/`, git-ignored; remade by a headless Chrome script, not kept in the repo). The owner then
  said to upload and fix what comes up ("agar issue aaya toh hum ye issue thik karke upload kar denge"). Archives:
  `island-outbreak-1.0.0-b1` (`cmy0h7t1m081dlh0hdwv41a8t`, build check PASSED, Bridge 2.5.3) and, after its QA run,
  `island-outbreak-1.0.0-b1-qa-fixes` (`cmy0jpmbc00hwpq0h9j03lvym`), then after the second QA run
  `island-outbreak-1.0.0-b1-qa2-fixes` (`cmy0ynji1151ppq0htx7qqqrk`, PASSED; QA run three below), then from `main`
  after the merge `island-outbreak-1.0.0-b1-recorded-sound` (`cmy2ndj6318ngq30hyal8s3bl`, 2026-12-25, PASSED,
  Bridge 2.5.3; QA run four below). Moderation is not offered for this game
  (`get_submission_state`: MODERATION_UNAVAILABLE, "publish it to the sandbox instead"): the only way to review is
  `publish_for_qualification`, a public page, then review once the qualification targets are met.
- The first QA Tool run (agent mode, 53 of 53) failed on: sensitive content (blood is on by default; answered
  truthfully) and four layout checks plus one controls check at 640 x 640 and 844 x 390 (the landing banner under the
  tutorial card, the menu's last tile row cut with Continue shown, the results' buttons below the fold on a phone on
  its side). The layout ones are fixed and covered by the `smallScreens` e2e. It also caught `sfx.night()` throwing
  at every nightfall (a `night` field hid the method; now `nightK`, with a sim-test check). Pause, mute, storage,
  interstitial and all four rewarded scenarios passed.
- The second QA run (2026-12-24, on `-qa-fixes`, 53 of 53, owner's "haan QA dobara chalao") failed only on sensitive
  content (blood on by default); all eight scale checks, pause, both mutes, storage, interstitial and all four
  rewarded scenarios passed, with no page error. Two things it showed that no check failed on: the banner timer
  runs on the capped frame `dt`, so on a very slow device the landing banner (and the tutorial card behind it) lasts
  far longer than 4.5 s; and the game goes quiet only on the ad's `opened` state, so during the simulated early-close
  rewarded ad the game's sound kept playing, and an interstitial has a ~0.3 s tail. Both are fixed since (see "From
  the second Playgama QA run"), and Blood now starts off on Playgama. Run the QA browser with the GPU (software GL
  gives under 1 fps).
- The third QA run (2026-12-24, on `-qa2-fixes`, 53 of 53, owner's "yes") again failed only on sensitive content,
  answered Yes truthfully: Blood is off and hits throw dust, but the zombie models keep dark cloth stains and a red
  mark at the mouth, and Blood can be switched on. Everything else passed, no page error. The sound was 0 from each
  ad request (the interstitial's loading second too); under the QA Tool's early-close rewarded ad it still played,
  because that simulation sends `opened` and `closed` 19 ms apart while its ad window stays up (reported to Playgama
  with `report_feedback`; the game follows the states as documented). On the branch named below, Blood off now also
  repaints the zombie models without the stains and the red mouth (`setZombieGore`); whether the QA Tool still calls
  the game sensitive is the reviewer's call (shooting zombies may count as violence).
- The fourth QA run (2026-12-25, on `-recorded-sound` from `main`, 53 of 53, owner's "haan Playgama par upload karke
  QA chala do") failed only on sensitive content, answered Yes truthfully: with Blood off no blood was seen (hits throw
  dust; a close-up showed clean zombie models), but a player can switch Blood on in Settings. Everything else passed,
  with no page error and no automation issue: tutorial, sound (recorded files loading), game and platform mute, pause,
  storage with restore, interstitial, all four rewarded scenarios and all eight scale checks. Notes from it: no
  interstitial at Retry after a run with a rewarded revive (the CrazyGames rule kept in `midgameOk`, by design); the
  early-close simulation still lets the sound play under its dialog (already reported); the tutorial's step 3
  (Search) holds the wave 1 countdown until the player searches, skips or presses N; the QA bot died within seconds of
  each of its 3 revives at a wave 3 night (a bot that stands still, so not proof). The QA Tool's own game frame has
  `allow="autoplay"`, but the main-page sound try was not exercised (it skips under webdriver).
  **QA trap**: in a long run (about an hour) the puppeteer connection to the QA Chrome dropped; the Chrome kept running,
  and a second driver joined it with `puppeteer.connect` (the port is in the profile's `DevToolsActivePort`), added the
  sensors and the scene hook again for later reloads, and every answer was still there.
- **Published for qualification** on 2026-12-25 (the owner: "haan commit push kar do aur publish bhi kar do"): the
  `-recorded-sound` archive is live at `https://playgama.ai/play/jquq7atb6fozzv` (site `jquq7atb6fozzv`, anyone with
  the link can play). Playgama's content check was WAITING (usually within a business day). The game goes to review by
  itself once it meets its qualification targets; it is unpublished 30 days after the owner last acted on the page if
  it does not. A free share boost (3 days, about 50 plays; 3 free per organization, lifetime) was offered and not
  started: `start_qualification_traffic` needs the owner's yes. A later archive needs the QA and publish questions
  again, and its publish an `updateNote`.
- **Store media** (2026-12-25, the owner: "english version bna do and playgama par upload karo"): the form has the
  trailer `promo/island-outbreak-trailer-16x9.mp4` (media `cmy2uwk8c0768lq0hhkir77oh`) and the five
  `promo/screens/*.jpg`, besides the three covers; the media step is DONE. Screenshots reach the catalog with the next
  update or submit, the trailer only with a submit a moderator publishes. After the upload the console marks the
  qualification page CHANGED (the form differs from its live revision); publishing it again needs the owner's yes.
  The vertical `promo/island-outbreak-promo-9x16.mp4` is for the owner's Instagram and YouTube, not Playgama.
- **Telemetry** (2026-12-26, the owner: "Analyze the player sessions ... add custom events for the game's key
  steps"): Playgama's content check had PASSED. The live `-recorded-sound` build had only the Bridge's own events. In
  20-26 Dec: 15 sessions and 9 users (likely the owner, Playgama's reviewers and link sharers: no boost was ever
  started). Of them, 15 started loading, 12 reached `game_ready`, and 7 reached `gameplay_30s` and `gameplay_60s`,
  which the Bridge counts from `game_ready`, not from Play. So the biggest drops were 3 sessions before the main page
  and 5 within 30 s of it, and nothing showed whether a player pressed Play. Session durations came back as 0
  (unavailable), and session facts were empty with no custom events. The only error group was 1 session at 17:20 UTC
  on 25 Dec where WebGL could not be created (an Adreno 650 string with an NVIDIA driver, likely an emulator); the game
  then throws at `new THREE.WebGLRenderer` and the player is left on the loading screen. That is not handled yet: the
  idea of a "this device cannot run 3D" message is open. Reports of the live build carry an empty version.
  The branch `feat/playgama-telemetry` adds `src/telemetry.js` (README: Playgama build, the event table),
  `bridge.gameVersion` set before `initialize`, and the events in main.js. It reaches players only with a new archive,
  which needs the QA and publish questions. Read the data with `get_game_telemetry_analytics`, then
  `get_game_telemetry_event_analytics` per event (for example `progression_failed` by `step_index` and `reason`). Keep
  the event names and fields; add a field only for a concrete question, and only bounded values.
  Committed as `c5fa246` and pushed on 2026-12-27 (the owner: "Telemetry commit + push kar do"); not on `main` yet.
- **Report of 2026-12-27** (the owner asked for a data-backed report): 20-27 Dec had 24 sessions and 13 users;
  24 started loading, 20 reached `game_ready`, 12 `gameplay_30s`, 11 `gameplay_60s`; one interstitial. Not available
  through MCP: CTR, traffic sources, device split, retention, play time (durations 0) and genre benchmarks (sent to
  Playgama with `report_feedback`). Playgama measured the live archive's loading at 9967 ms (its guide: under about
  5 s, never over 10). The game is on the sandbox only (`catalogAvailable` false, no partner platforms). Playgama's
  partner list (the form's `excludedPlatforms` values) has no CrazyGames and no Poki, but has GOOGLE_PLAY: the owner
  said "Google Play exclude kar do", so the form now has `excludedPlatforms: ["GOOGLE_PLAY"]` (the Android app is the
  owner's own Play Store listing). `distributeEverywhere` is still unset: the owner's call.
- **The first zombie within 15 s** (2026-12-27, the owner: "pehla zombie 15s ke andar wala fix bhi kar do"), on the
  branch `feat/first-zombie-early` made from `feat/playgama-telemetry`: in a new save's first run one walker rises in
  front of the player 5 s into the run (`FIRST_ZOMBIE`, `firstZombieFor` in `src/gameplay.js`; `findAhead` and `AHEAD` in
  `src/zombies.js`; `firstZombie` in main.js), so the tutorial's Shoot step has a target while wave 1 still waits for
  the tutorial and its minute. It is an extra (not counted for a wave's end), on screen left of the gun, above the
  health box and on a phone right of the stick, with no wall or trunk in the way; it may rise 1.5 m from a wall
  (`AHEAD.house`; wave spawns keep 4 m) because Pine Hollow's landing faces buildings across most of the view.
  Measured in headless Chrome with the GPU off: 5.0 s on all six landings, 18 of 18 at 1280 x 720 and 12 of 12 at
  844 x 390, 12-22 m away; a walker reaches a player who stands still about 11-12 s after it rises. `run_started`
  carries `first_zombie`, so the next data can split runs with and without it. `__dbg.calm()` cancels it.
  **Release order**: the telemetry build first, a boost, then this build with `npm run version:patch` (1.0.1), so
  `game_version` separates the two in the data; whether the early zombie helps shows as `gameplay_30s` per
  `game_ready` and the tutorial steps of first runs.
- **The rest of the report's fixes** (2026-12-28, the owner: "implement them all and push the code"), on the same
  branch: a line as the first zombie rises ("A zombie is coming! Click to shoot it", on a phone "Tap Fire"); the first
  kill ever pays 50 coins once (`FIRST_KILL`, `save.firstKill`, the `first_kill` event with `sec`, `early`, `head`);
  a browser without WebGL gets a plain message on the loading screen (`noWebGL`; one of the first 24 sessions was such
  a device); loading is shorter: the minimap's picture is painted on the main page (`MiniMap.bake`) and only the
  island's shaders hold the loading screen. Measured against `c5fa246` in Chrome with the GPU, median of the loads:
  3.5 to 3.3 s on a fast computer, 14.3 to 12.7 s with the CPU 4x slower and 10 Mbit/s (the archive's own figure on
  Playgama was 9.97 s). In headless Chrome the title runs at about half a frame a second, so the map takes 40-45 s to
  finish there (the e2e `menu` scenario waits for it); on a device it is a few seconds. Not tested: real phones, and
  how long the menu stalls when the zombies' shaders compile after it shows.
- **Version 1.0.1 on `main`** (2026-12-28, the owner: "haan commit push karo, main mai merge karke upload karo"):
  `feat/realistic-zombies` (with telemetry, the first zombie, endless, the survivor, the zombies, Continue per mode and
  the sights; `5ffdf4e`) went to `main` as a fast-forward, then `f1f46ec` (`npm run version:patch`: 1.0.1, build 2).
  Uploaded as `island-outbreak-1.0.1-b2` (`cmy7ebq1e0a9cp60h8ctjwsll`, build check PASSED, Bridge 2.5.3). The live
  qualification page still runs `-recorded-sound` (1.0.0): launch steps show it OUTDATED (CHANGED). CI passed for `f1f46ec`
  (run 52319532826, no FAIL or FLAKY).
- The fifth QA run (2026-12-28, on `island-outbreak-1.0.1-b2`, 53 of 53, the owner: "QA zaroor chalao") failed only on
  sensitive content, answered Yes truthfully (Blood off by default, no blood seen; the zombies now show rotten skin,
  wounds and teeth; Blood can be switched on). No page error, no automation issue. Seen in it: the tutorial at 3.5 s, the
  first zombie and its line at 6 s; an interstitial at Retry (the QA Tool passed `ad:interstitial:implemented` by
  itself); none at Retry after a rewarded revive (by design); CONTINUE resumed the saved run at wave 2 after the
  platform's muted reload, and storage restore showed CONTINUE "Wave 2 next" with the same coins; the 640 x 640 and
  844 x 390 sweeps (eleven panels, Run setup and Unlocks too) found nothing off screen. The early-close rewarded
  simulation again let the game's sound play under its dialog (opened and closed 34 ms apart; reported before).
  **QA trap**: the old aim helper (top bone minus 0.35 m) missed the new hunched bodies (18% accuracy, a death in wave
  1); aiming at the middle of the upper half of the bones cleared wave 1 in 16 s. One local note is wrong: the muted
  reload's reason says wave 1, it was wave 2.
- **1.0.1 published for qualification** (2026-12-28, the owner: "haan publish kar do boost abhi nhi new year par hai"):
  publication `cmy7jkic007wxi70hi7hjvx4a` went PUBLISHED at 17:19 UTC; the live revision `cmy7jkmqu07qljf0h5zecnfqp` runs
  `island-outbreak-1.0.1-b2`, content check PASSED. The update note (Playgama wants 80-500 characters, so the owner's
  "Scarier zombies, endless waves, Continue in every mode, clearer sights" was written out): "The zombies look much
  scarier now, and the waves never end, so see how far you can push. Continue works in every mode, and gun sights are
  clear instead of black." The link `https://playgama.ai/play/jquq7atb6fozzv` now redirects to
  `playgama.com/sandbox/game/jquq7atb6fozzv`. **Boost**: the owner wants the first free boost on New Year, not now;
  `start_qualification_traffic` still needs their yes on the day. The 30-day unpublish clock counts from this publish.
- **Covers from the owner's own picture** (2026-12-28, the owner: "cover image ye rakhna playgama par", then, after
  covers made from the game were shown, "isi ko crop karo ... tumhare zombies joker lag rhe hai"). The owner made the
  picture with an AI tool and said its terms allow commercial use (asked for rule 4.2.1). It is 1260 x 1000, a painted,
  realistic, bloody zombie horde with "CAN YOU SURVIVE?" and an "ISLAND OUTBREAK" tag; it does not look like the game's
  low-poly zombies, and rule 4.1.1 (realistic violence) covers covers too: the reviewer's call. No AI picture was made by
  the agent (no such tool); the picture was only cut to the slots with ffmpeg into `release/playgama-covers-new/ai/`
  (git-ignored): square 800 x 800 (`crop=1000:1000:30:0`), landscape 1920 x 1080 (`crop=1260:709:0:190`, scaled up 1.5x,
  so a little soft), portrait 1080 x 1920 (the right part of the picture, a blurred top, and the text drawn again in
  Impact: "CAN YOU / SURVIVE / THE NIGHT?" and the tag). Confirmed in the form (square `cmy7jzhj709v5i70hacyalhnh`,
  landscape `cmy7jzhv509v8i70ha8nzg7gq`, portrait `cmy7jzi5i09vbi70hx45z0g0o`), replacing the game covers of 2026-12-23.
  The covers step is DONE; the qualification page is CHANGED (OUTDATED) again: the live page gets the new covers only
  with a new publish, which needs the owner's yes. The rejected covers made from the game are in
  `release/playgama-covers-new/b/`.
- **The owner's covers in the exact sizes** (2026-12-29, after asking which sizes are needed: "ye lo and ye cover image m
  lagana sabhi games m"): three pictures from the owner's AI tool, 800 x 800, 1080 x 1920 and 1920 x 1080 (WebP), kept in
  `release/covers-final/source/` and turned into JPG (Playgama takes PNG or JPEG only) without cropping or scaling. They
  replaced the crops above in the form: square `cmy8b92tp1dgujp0hvpfhtznq`, portrait `cmy8b93331ck0km0hmyqpvtx2`,
  landscape `cmy8b93d11ck3km0hwxxz7ee8`. Published with the same archive on 2026-12-29 (the owner: "haan commit push karo
  aur publish bhi kar do"), with no update note (nothing changed in the game): publication `cmy8bg7qw1d5jkm0h44fguigx`
  PUBLISHED at 06:19 UTC, live revision `cmy8bgbyn1d5xkm0hwq919ztl` on `island-outbreak-1.0.1-b2`, content check PASSED,
  the page UNCHANGED against the form. The 30-day unpublish clock counts from this publish.
  **CrazyGames** (docs.crazygames.com/requirements/game-covers, read 2026-12-29): landscape 1920 x 1080, portrait 2:3
  800 x 1200, square 800 x 800, consistent across the three, and "Don't write anything else other than your game's
  title": these covers carry "CAN YOU SURVIVE?", so CrazyGames needs versions with the title only. The owner sent them
  the same day (the same scene, "ISLAND OUTBREAK" only, no border, in the exact sizes), kept as WebP in
  `release/covers-crazygames/source/` and as JPG beside them. Uploading them to CrazyGames is the owner's, in its portal.
- **The new trailer on Playgama** (2026-12-29, the owner: "can i also upload our video on the playagama too"): the form's
  trailer was still the 25 Dec one with the old zombies; it is now `release/promo-new/island-outbreak-trailer-16x9.mp4`
  (filmed 2026-12-28 with the new zombies, 1920 x 1080, 23.9 s, 22.2 MB, moov first; media `cmy8d0ji21hyskm0hw7ijmuji`,
  replacing `cmy2uwk8c0768lq0hhkir77oh`). The trailer reaches the catalog only with a submit a moderator publishes; whether
  the qualification page shows it is not known. The page is CHANGED against the form again. The five screenshots in the
  form are still the 25 Dec ones (old zombies); a screenshot upload adds to the gallery and no tool removes one, so the old
  ones go in the console (the owner's) before the five in `release/promo-new/screens/` are uploaded. `promo/` still holds
  the 25 Dec videos.
- Ask before each QA run and, separately, before `publish_for_qualification`, again for every new archive; never in
  one question. Only the owner submits to moderation, in the console.

## CrazyGames rules the code already follows (keep them)

- A rewarded ad always has a non-ad alternative, and the skip button is the same size as the ad button.
- No reward on `adError`; the game mutes on `adStarted` and pauses until the ad ends (`src/sdk.js`).
- No midgame ad in the same break as a rewarded continue (the second chance).
- No ads on navigation buttons (Back, Menu, Settings).
- Phone or computer is detected through the SDK: `TOUCH = () => Platform.device !== 'desktop' || params.has('touch')`.
- The zip limits (1500 files, 20 MB, relative paths, SDK v3 script, no outside URLs) are checked by
  `tools/crazygames-zip.mjs`.

## Commands

```
npm install
npm start                  # build, then serve dist/ on http://localhost:8000
npm run build              # writes dist/index.html and dist/game.js (~1 MB)
npm test                   # tools/sim-test.mjs: ~370 Node checks of the real game modules; must say "all checks passed"
npm run e2e                # build, then tools/e2e.mjs: headless Chrome scenarios (needs Google Chrome or CHROME_PATH)
node tools/e2e.mjs controls newFeatures   # run only some scenarios (a free port is picked; E2E_PORT=8777 picks one)
E2E_RETRY=1 npm run e2e    # as CI runs it: a scenario that fails runs once more and is reported FLAKY if it passes then
npm run crazygames         # build, then check and write release/island-outbreak-crazygames.zip
npm run playgama           # build, then check and write release/island-outbreak-playgama.zip (exit 2: not ready to submit)
node tools/audio/fetch.mjs                                # the pinned CC0 sources (123 MB) into .audio-cache/
FFMPEG=/path/to/ffmpeg node tools/audio/build.mjs         # remake public/audio, recorded-list.js, SOUND_CREDITS.md
FFMPEG=/path/to/ffmpeg npm run promo        # build, then film both promo videos and the store screenshots into promo/
FFMPEG=/path/to/ffmpeg npm run promo:render # text or music changed in tools/promo/shots.mjs: render the last capture again
```
The promo videos are filmed from the game (README: "Promo video"); change them in `tools/promo/shots.mjs` only. Try
a change with `--out` somewhere outside `promo/`, so the committed files stay the published ones until the owner
has seen the new video.
The sound build is reproducible: a fresh `fetch.mjs` download built the same 191 files byte for byte (ffmpeg 7 with
libmp3lame; another ffmpeg version may encode slightly different bytes, which is harmless).

Versions and Android builds (any OS; the JDK is Android Studio's own when it is there):
```
npm run version:patch      # before a store upload: 1.0.0 -> 1.0.1, buildNumber + 1 (version:minor, version:major)
npm run android:debug      # release/island-outbreak-<version>-b<build>-debug.apk
npm run android:release    # release/island-outbreak-<version>-b<build>.aab and .apk, signed with the upload key
```
The version lives only in `package.json` (`version`, `buildNumber`); `tools/version.mjs` writes `src/version.js`, the
iOS project and the lock file, and `android/app/build.gradle` reads `package.json`. Never edit a version anywhere
else. The first release is 1.0.0, build 1.
**The upload key** is `~/.island-outbreak/upload-keystore.jks` on the owner's computer, and its passwords are in
`android/keystore.properties`; both are git-ignored (root and android `.gitignore`) and must never be committed,
printed or sent anywhere. `npm run android:keystore` refuses to replace a key. If the key is missing, ask the owner
to restore it from their backup; never make a new one for an app already on the Play Store.
`release/` is git-ignored. An iOS build needs a Mac with Xcode (see IOS.md); it has never been built.

CI: `.github/workflows/island-outbreak.yml` (at the repo root) runs the tests, the build, e2e and the zip check
on pushes and pull requests that touch `IslandOutbreak/`, with the Node 24 action versions. It passed for `44c0ff1`
and `88dd932`. For `7230b7d` the browser checks failed on CI while all 99 passed on Windows; which check failed is
unknown, because the job log needs an admin login. So CI now runs e2e with `E2E_RETRY=1`: a failed scenario runs
once more, and one that passes then is listed as FLAKY (with the checks that failed first) on the run's summary
page. The whole log is kept as the `e2e-log` artifact. A FLAKY line is a bug to fix in the test or the game, not
something to ignore. `e5d9ade` failed as well, even with the retry. A local run with the retry then caught
`newFeatures` (the subtitle check). A groan waits 0.6 s after any other, and the same subtitle waits 3.5 s, so a
wave 20 walker that groaned just before hid the test's walker. The test now keeps it groaning until it is heard,
and it passed 4 runs in 4. The summary page and the log artifact both need a GitHub login, so FAIL and FLAKY
lines are also written as annotations, which the public API serves without one:
`https://api.github.com/repos/RiteshKumarNitk/CrazyGames/check-runs/<job id>/annotations` (the job id is in
`.../actions/runs/<run id>/jobs`).

## Definition of done for a change

1. `npm test` passes, and new logic has a check in `tools/sim-test.mjs`. The style is `check(ok, 'message')`.
2. `npm run e2e` passes. Add a scenario to `tools/e2e.mjs` for anything the player sees or touches.
3. Look at the screen: open `http://localhost:8000/?debug` (add `&touch` for the phone controls) or take a
   puppeteer screenshot. Phone checks use an 844 x 390 viewport.
4. README.md describes the change; new files go in its Files list.
5. If the owner wants an APK: `npm run android:debug` (or `android:release` for the signed store bundle).

## Debug tools

`?debug` exposes `window.__dbg`: `calm()` (no spawns), `wave(n)`, `step(frames)`, `spawn(kind, dist, side)`,
`hit(z, dmg, head)`, `melee()`, `fire()`, `hold(on)`, `kill()`, `retry()`, `save`, `run`, `zombies`, `player`,
`arsenal`, `vm`, `camera`, `barrels`, `pickups`, `map`, `state`, `revive.*`, `houses`, `ground`, `sfx()`, `tips()`,
`frozen`, `slow(k, d)`, `headStop()`, `dts` (the last frame's world and player time) and `stepScaled(n)` (steps
with slow motion applied, as the real loop does). `touch` is a function: `__dbg.touch()`. Aim in e2e by
turning `player.yaw` / `player.pitch` toward a point from `camera.position` (see `__aim` in the `fire`
scenario); positive pitch looks up. A save can be seeded before load through
localStorage key `islandOutbreak.save`, as `open()` in `tools/e2e.mjs` does.

## Code conventions and traps

- **Line endings.** Most files are CRLF in the working tree; IOS.md and a few others are LF. `sed -i` in Git
  Bash can strip the CRs. Prefer the Edit tool, or a small Node script that normalises to LF, replaces text
  that must match exactly once, and writes the CRs back.
- **CSS class names are global.** `public/index.html` holds all CSS. Pick specific class names: a generic
  `.up` on the layout editor's toolbar picked up the shop card style `.up` and broke its layout.
- **Saves must stay backward compatible.** Every new save field gets a default in its `init*` function
  (`initShop`, `initKeys`, `initAlerts`, `initWeekly`, `cleanPos`...). The `oldSave` e2e scenario loads an old
  save and checks the defaults.
- **Keys.** Never hard-code a key in a prompt; use `K('action')` in `main.js`, which shows the player's own key
  (`src/controls.js`). Esc, Enter, Tab and Digit1-3 are reserved and cannot be bound.
- **Phone buttons.** Buttons are listed in `BUTTONS` in `src/touch.js`. Those in `SAFE` (grenade, flare,
  build) act when the finger lifts, and a slide over 22 px turns into a camera drag. Those in `NO_HIDE` (fire,
  pause, use, stick) cannot be hidden in the layout editor.
- **Performance.** Zombie rigs are pooled: 12 kinds x 12 looks = 144. Adding a zombie kind means updating
  `KINDS` in `src/zombieModel.js`, `TYPES` in `src/zombies.js`, the sound map in `src/sfx.js`, the wave mix in
  `src/waves.js` and the tests. A body that is not a person's shape brings its own joint layout (`lay`, as the
  hound's `HOUND`) and its own animate and death code (`T.quad`). A part that can be knocked off (the firefighter's helmet) is its own mesh on a bone
  (`rig.helmet`), kept out of the glow slot, and is restored when the rig goes back to the pool.
- **Shaders and lights.** `prewarm` in main.js compiles every material in the scene (hidden ones too) and the
  first-person hands while the loading screen is up. Every light is made at start (the flashes, fires, lamps and the
  flashlight at intensity 0) and only dimmed or brightened after: a light added or removed later changes the light count, and then every lit shader compiles
  again in the middle of play. A new zombie kind is staged by `zombieWarmer(KINDS).stage`.
- **Two clocks.** `update(dt, pdt)` in main.js: `dt` is world time (slowed by slow motion and the hit-stop),
  `pdt` is the player's (never below 80%, never stopped). The player, the gun, the first-person view and the
  camera use `pdt`; everything else uses `dt`.
- **Settings tabs.** Settings has tabs (`SETTING_TABS` in `src/menu.js`); an e2e check that clicks a setting must
  click its tab first (`[data-stab="controls"]`). Difficulty and class live in Run setup (`RunPanel`), not Settings.
- **Fire and drums.** `setBurning(z, t, dps, by)` lights a zombie; `z.burnBy` names the kill's cause. Drums are
  solid circles tagged `'barrel'` added before `NavField` is built; `Barrels.place` must run before it.
- **Headless Chrome is slow.** The e2e software renderer runs a few frames a second, so CSS animations and timers
  lag; drive time with `__dbg.step(n)` (each step is 1/30 s) instead of waiting, and give clean-up checks time.
- **Sound bank budget.** `npm test` keeps the decoded recordings under 12 MB (phones under 11) and the baked
  fallback recipes under 12 MB; a new sound may need fewer takes, a shorter length or a lower decoding rate
  (`QUALITY` and `play` in `tools/audio/build.mjs`).
- **Recorded sounds.** Never edit `public/audio/`, `src/audio/recorded-list.js` or `SOUND_CREDITS.md` by hand:
  change `tools/audio/build.mjs` and run it (sources only from CC0 packs, pinned in `sources.json`; the build
  prunes that file to the files it used). A new recipe in `synth.js` needs a recording of the same name (a sim-test
  check), and a recorded-only sound (`ui_*`, beds, music) needs a live fallback in `sfx.js` (`rec()` returns false
  until the file is in). Nobody has listened to the sounds in a test: the choices were made from descriptions,
  measurements and spectrograms, so the owner's ears decide (tell them which file to swap).
- **Loot cards run on page timers.** `Hud.loot` shows a card for 1.7 s and flies its icon after 0.35 s with
  `setTimeout` (real time, not `__dbg.step`), and every flying icon also has a timer that removes it, because a
  hidden tab or a slow test browser can hold a Web Animation back. An e2e check waits for them
  (`page.waitForFunction`), it never sleeps a fixed time (see the `loot` scenario).
- **Steps are ground.** `Ground.height` returns the tread under a point (`Houses.stepAt`, `stairY` in
  `src/buildings.js`), so the player and zombies walk on them. The flights are set again in `Houses.build` from the
  lowest ground in front of each door (`lowGround`): code that reads a flight before `build` gets a rougher one.
  `Ground.terrain` is the ground without them.
- **Capacitor plugins** must match core 8.x (for example `@capacitor/preferences` 8.0.1). The 9.x plugins need
  core 9.

## Where things are

- Game flow, input, HUD wiring: `src/main.js`. Menus and Settings: `src/menu.js`.
- Phone controls and the layout editor: `src/touch.js`. Keyboard actions and rebinding: `src/controls.js`.
- Zombies: `src/zombies.js` (AI), `src/zombieModel.js` (bodies), `src/waves.js` (the wave table, bosses at
  10/30 Abomination and 20/40 Howler; waves are endless).
- Guns: `src/weapons.js`, `src/armory.js`, `src/viewmodel.js`. Shop, gun mods, melee: `src/shop.js`.
- Modes, daily and weekly mutators: `src/modes.js`. Records, melee and rules: `src/gameplay.js`.
- Danger arrows and subtitles: `src/alerts.js`. SDK, ads, saves (CrazyGames Data, Capacitor Preferences,
  localStorage): `src/sdk.js`.
- Playgama analytics events and the performance sample: `src/telemetry.js` (sent through `Platform.track` in `src/sdk.js`).
- Promo videos and store screenshots: `tools/promo/` (the tool; `shots.mjs` is what they show), `promo/` (the
  finished files).

## State at handoff

**Branch `feat/island-zones`** (made from `feat/scary-zombies-v2` at `dddd258`; committed as `bad7944` and pushed on
2027-01-02, the owner: "sab mst chal rha hai / ise upload kar do", then "GitHub + Playgama (Recommended)"; `main` moved
forward to it, then `12dd712` is version 1.0.2, build 3. Uploaded to the Playgama draft as `island-outbreak-1.0.2-b3`
(`cmyema4pd0h31kb0hzw2u1404`, build check PASSED, Bridge 2.5.4); the live page still runs 1.0.1 until the QA and publish
questions are answered). The owner, 2027-01-01,
after the six visual phases: "baki k objects ka kya jese tree building and can we customize this city khi par jangal khi
par city khi par kuch or", then "make better plan / and also apply all that phases on all of them / we did before for
zombies", then "implement them all". The plan's steps (padaav): 0 commit and a baseline, 1 the zone map, 2 trees, 3 ground
and roads, 4 buildings (weathering and trims), 5 a city block sample, 6 the whole city, 7 props and the other zones, 8
water, polish and the Low check. Defaults the plan gave and the owner took: seven zones; Downtown's blocks closed from
outside with three open shops, zombies through the streets and doorways; no landing in the city; the terrain's shape
unchanged; cracked glass only as a mark. Budget: Low equal (fps and loading), Medium at most +1 ms a step (else the item
moves to High), High at most +2 ms, loading not above the baseline (`dddd258`).
- **What is where**: README, "The island's zones and Downtown" (zones, trees, road, walls, Downtown and its far version,
  the zones' own props, what a bullet hits on a prop, trunks under props, trunk spacing, the road on the trail, the sea's
  edge, loading).
- **Gameplay that changed with the looks** (the owner asked for looks; these follow from them): the trees stand
  elsewhere (zones), 394 of 7,200 are left out where they would stand under a body's width from another (`addTrunk`,
  `TREE_GAP`), Downtown's 30 blocks are solid and its shops searchable, the new props are solid like the old ones
  (crops are not), a trunk under a prop is no longer solid, and a bullet's impact follows the prop's material.
- **Checks**: sim-test (zones and their weights, tree kinds per zone, the road kinds, the city's blocks, streets and far
  version, props counts and each in its zone, jetties dry with water close, prop materials, clearTrees taking the trunk,
  the floorAt grid against a brute force, no two trunks closer than `TREE_GAP`; run again after the loading
  speed-ups, see below); the full e2e with the retry (below). Pictures: `release/screens-island-zones/` (git-ignored).
- **Measured** (README Performance, "The island's zones and Downtown"; on battery, noisy): loading equal (3.73 against
  3.71 s); Low +0.34 ms on average, Downtown +1.4 ms on Low; Medium +1.6 ms on average but +2 to +7 ms in Downtown
  (over the plan's budget), High +1.4. Downtown's Medium cost is not found: its shadows are under 1 ms.
- **Traps**:
  - Random order. Trees draw every random number before `I.block` and `onTree` may leave them out, and a left-out tree
    still counts (`count++`): the ground cover draws from the same stream after the trees, and every plant moves if the
    loop runs longer. `colored()` draws too. The zones' props use their own `rng(50505)` with `K.setKitRandom`, and
    restore the main one after: `place()` draws weeds and emitter seeds from the main `rnd`.
  - A narrow gap between trunks is not closed with a filler: that was tried, and made pockets that held hounds for a wave.
  - The road strip follows the trail (`getTrail`, `nearestCourse` in `island/course.js`), not the coaster track the
    `Track` still walks (its `p.y` is about 1.6 m above the carved road). The trail's bridges and water decks were never
    built; the strip stops before them (`ROAD_FIT`). `groundStrip` lifts a piece by the most the terrain rises in it (`PEN`).
  - The sea plane starts at z 650 and the water's edge is at z 649-677, about 11 m beyond `shoreZ` (where the sand is
    at SEA_Y + 1.4). The foam sits `SEA_CALM.lift` over SEA_Y; stronger waves near the beach would drown it again.
  - Trees use one Lambert material (`treeMaterial`), not the world's PBR one. Trunks stop bullets only with Cover On;
    houses and Downtown's blocks always (`Houses.rayHit`).
  - Downtown is a fixed site (`fixed`, `grid`, `noLand` in `SITES`): a part stands where the table puts it or is
    skipped. The NavField is 144 m across (`size`), centred on the goal; outside it `dir` gives nothing and a zombie walks
    straight at its goal, so a long row of blocks in the way holds it there.
  - Facade meshes: parts already in world space carry `userData.world`; city meshes `userData.city`, the glowing one
    `userData.glow`, near and far versions `userData.cityLod` (`cullVeg` in main.js switches them).
  - `part()` writes plain boxes straight into arrays (`boxPart`, `boxAt`; a helper named `bx` clashed) and stores its
    colour in `userData.hex`, which the colliders turn into a bullet's material (`impactOf`). A new prop colour that
    should read as glass, metal, wood or concrete goes in `IMPACT_BY_HEX` or `SURFACE` in `env/pbr.js`.
  - `zoneVec` returns a shared array: copy it to keep it. `polyDist` returns a smaller number than the truth past
    `POLY_FAR`: ask it only about the first 50 m.
  - Props: `moveY` only turns about Y and moves (the old `applyMatrix4` did anything, and cost 70 ms); add to `taken`
    through `addTaken` (a 16 m grid; `nearTaken` reads it); a `taken` entry in the water says `water` (the jetties);
    crops stay under `BAND[0]` (0.35 m) or they become solid.
  - `Houses.floorAt` reads a 16 m grid, rebuilt when the number of houses and buildings changes; `Ground.depth` asks it
    once. `clearTrees` takes the trunk away only when given the colliders (`Environment` does).
  - `fits()` allows 2.0 m of slope under a solid block (1.6 for others, 0.9 for containers).
  - A `//` comment inside a one-line statement hid the rest of the line once: keep comments at line ends.
  - Measuring: never profile in Node while a browser measurement runs; both numbers come out wrong. The owner's laptop
    was on battery for the 2027-01-02 numbers (about 2-4x slower and noisy): compare builds in turn, drop the first
    three loads.
  - Loading speed-ups (2027-01-02) that must give the same world, each proven with a hash of the geometry or millions of
    points against the old code: keep it so when changing them. `boxLite` (island/util.js) gives plain arrays, only for
    parts that go straight into `merge()` (facade.js `box()`); it draws no UUID, so Math.random's stream (and the
    colour jitter after it) differs from `boxPart`, while the shapes are the same. `getTrail` now keeps `T.flat` (8 m
    cells) and `T.sinBank` instead of `T.hash`; `Track` keeps `this.flat` for `nearest()`. `Houses.blocks` answers
    from `blockCell` (16 m) for a margin up to `BLOCK_M` (12 m), else from the lists. `finishCourse` reads a summed-area
    table and its rings stop once no nearer sample can be found. The foam's `waterZ` is cached per x.
  - The scratch copies used for measuring had node_modules as junctions to the game's own; never `rm -rf` a junction
    (it deletes the target's files): `(Get-Item path).Delete()` or `cmd /c rmdir path`.
- **Not done**: a real phone; anyone playing it but the agent; the Medium fake reflection (from the phases); Downtown's
  cost on Medium (measure on the charger first, then try its far version nearer on Medium, `CITY_LOD.medium` 120).

**Branch `feat/scary-zombies-v2`** (made from `main` at `95899d3`; committed by the owner as `ba2984f`, with the five
modules it imported added as `dddd258`, both pushed on 2027-01-01). The owner, 2026-12-29, asked for a plan
first ("Do NOT implement anything yet"), then approved it with "VISUALS ONLY": no spawn, attack telegraph, danger arrow,
difficulty, speed, health, damage or hitbox changes, animation mechanics as they are; zombies that look like real decayed
people ("not cartoon, not clay/toy-like"), the player like a real person; match six reference pictures (two came: the
cover and one with five zombies; the Runner is to be MALE with short hair, the Spitter MALE and BALD; no Boss picture);
route A (shading) first, then B (face and hands), no GLB models; no outside files; loading and phone fps equal or
better; a clean Blood off version of every new colour; **the Walker only, as a sample, then wait for the owner's
approval before the other types.**
- **The Walker sample** (only `walk` looks change; README: "The Walker's skin"): `src/zombieSkin.js` (new, LF):
  `fleshMaterial` (MeshPhong with `onBeforeCompile`: rest-pose noise for blotches, grain and veins; a normal "lean"
  from the same noise; wet specular from redness; `RE_Direct_Flesh`, a knee per light; a rim from the irradiance; the
  eye spill as emission), `setFleshQuality` (`FLESH_LOW` drops the noise; main.js calls it with `gfx.level`), and
  `bakeShade` (a voxel occlusion bake of the merged geometry). `soft()` and `shape()` write the `surf` attribute
  (x: 0 cloth, 1 skin, 2 teeth and claws; y: the eye glow on the skin round it) through the painters' `tag`. In
  `src/zombieModel.js`: `FLESH` (skin and the two flash materials; the rig's `skinMats`, which `updateFlash` in
  `src/zombies.js` reads), `EYE` with vertex colours (`pupil()`), `tooth()` rows for the walker, the gaunt head
  (`headOpts` `h`, `narrow`, `cheek`; head detail 6, jaw 3), bony 5-sided fingers (`hand(..., bony)`).
- **Checks**: a full e2e run with the retry (201 checks, no FAIL or FLAKY; then `desktop`, `fire`, `endless` and
  `playgama` again after the wisps came off); sim-test (the flesh material and `surf` on all 12 walker looks and on no other type, the 4,700-triangle
  budget, Blood off leaves no red on skin, teeth or claws, `setFleshQuality`); the other 11 types' triangle and vertex
  counts are the same as before (measured). Pictures: `release/screens-walker-v2/` (git-ignored), day, night,
  flashlight, face and Blood on, before and after.
- **Measured** (Chrome with the GPU on a fast computer, interleaved with the old build, 36 walkers in view): a walker
  look 4,120-4,590 triangles against 3,120-3,570 (vertices 4,350-4,660 against 2,570-2,770); a look builds in about
  20-28 ms against 12-17 in Node (the bake is about 5 ms of it); frame time medium 21.7 against 21.4 ms by day and 19.4
  against 18.2 at night (median of 9; single runs 15-36 ms, so a small cost cannot be ruled out); Graphics Low (phones by
  default) 11.4 against 11.7 and 11.1 against 11.4; loading to the main page 4.16 against 4.09 s (median of 12, 3.4-7.0
  s single loads). `game.js` +10 KB. Not measured: a real phone.
- **Traps**: new `r()` calls only inside walker branches (`gaze` too), or every other type's looks change. A derivative
  (dFdx) bump drew dotted seams along the low-poly triangles: use the rest-pose "lean". The flashlight is about 8 times the
  sun at 2 m: without the per-light knee the skin goes white clay. The hair lift with smooth shading lit faceted patches
  on the scalp (off for flesh). Hanging hair wisps were tried and taken off: strands that hang in the head's own
  space point back and up when the walker hunches, a black hook beside the head. The pupil is the corner of an icosahedron (detail 2) turned to the gaze; detail 1 lost it.
- **Phases 1 and 2** (2026-12-31; the owner after the walker sample: "make all the models detailed / next pbr marterials /
  then planar reflections / then rim lighting / then volumetric light / then impacts effects", then "complete phase 1 and
  2"; not committed, still on this branch):
  - Phase 1, every type's skin (README: "The zombies' skin"): `flesh = true` for all 12 types (hounds too); the walker's
    teeth (upper and lower, jaw scale `JS` per type), pupils, head detail 6 / jaw 3 and bony hands on the lean types;
    cloth folds in the shader; skin and cloth branch so each pays only for its own noise (the weave noise is gone); the
    Runner a man (BUILD without bust, `HOODIE` shirt, trousers, short hair); the Spitter a bald man (`dress = scream`
    only, no skirt, no sleeves, trousers torn at the knee, two fewer throat growths for the 5,000 budget); the Abomination
    one angular breastplate (two round pec plates read as a bra). `setZombieDetail('low')` (main.js, with
    `gfx.level`) builds head, jaw, eyes and hands lighter; `buildZombieLook` builds a look uncached (tests). `bakeShade`
    rewritten for speed (about 18 to 11 ms a bake; 12 directions kept).
  - Phase 2, PBR (README: "The world's materials", `env/pbr.js`): `makeMaterials(level)` in `island/util.js` gives
    `MAT.v`, `MAT.ground` (terrain, wet) and `MAT.prop` (props.js tiles, wet) a `worldMaterial` on Medium and High;
    Low keeps Lambert and `MAT.ground = MAT.prop = MAT.v`. `part()` puts a `pbr` attribute (Uint8, normalized:
    roughness, metalness) on parts whose colour is in `SURFACE`; `merge()` always writes one on Medium/High;
    `addPbr()` gives the terrain and `flush()` a zero one. main.js: `makeMaterials(gfx.level); setWorldEnvironment(renderer)`,
    and per frame `setWorldLight(1 - 0.85 * dayNight.k); setWorldWet(env.weather.rainLevel, dt)`.
  - Checks: sim-test (every type's flesh, the 5,000 / 6,000 budgets, Low lighter, Blood off; the world materials test);
    pictures in `scratchpad` (day, night, flashlight, storm; village, harbour, fuel stop; zombie line-ups and close-ups).
  - Measured: see README Performance ("Every type's skin and the world's materials"). Low equal, Medium about 10% slower
    in the 36-walker test (the bodies), PBR itself free, loading within noise.
  - Traps: a geometry drawn with a world material needs the `pbr` attribute even when all zeros: without it WebGL reads
    whatever generic value another program left at that slot (three only sets defaults on ShaderMaterials, and a VAO
    does not re-set it). 0x8a5a36 is the cabin log colour and a kit rust colour: it stays out of `SURFACE` (wood). In
    three r187 the specular lives in `specularColor`, `specularColorBlended` and `specularF90`: all three are scaled by
    the gloss, or rough grass turns milky. The sky reflection must not light the ambient (`worldIblDiffuse` 0), or the
    world brightens. `sed -i` in Git Bash strips CRLF: edit with a script that keeps it.
- **Phase 3, planar reflections** (2026-12-31, the owner: "next"; not committed): `src/env/reflect.js` (LF; README:
  "Planar reflections"), `mirror` in main.js made on High after the Environment (before `prewarm`, so its shader
  compiles while loading) and drawn before each frame's render, the frozen debug render too; `__dbg.mirror` and
  `__dbg.scene`. Checks: sim-test (`mirrorBody`: the lake from its shore in view, not behind, not inland, not under
  water, the sea from the beach) and `settingsMatrix` (High draws mirror views at the lake, Medium and Low have none).
  Measured: see README Performance. Traps: the mirror must skip a water body out of view (Pine Hollow is 94 m from the
  lake, and the first version paid 8.5 ms there for water nobody saw); a skipped frame keeps the last view's
  `mirrorMatrix`, so the old picture still lines up. Medium has no fake reflection yet (the plan said one): not done.
- **Phase 4, rim light** (2027-01-01, the owner: "next phase"; not committed): `src/env/rim.js` (LF; README: "Rim light").
  `addRim(material, k)` on the survivor's `MAT` (and the player's grime clone: `clone()` drops `onBeforeCompile`, so
  player.js patches the clone again), the first-person `handMat`, and the gun materials but not the glass, the dot or
  the bores; the flesh shader adds `rimLight(...) * fleshMoon` after its old irradiance rim (program key `flesh2`).
  main.js: `setRimQuality(gfx.level)` with the other quality calls, `setRimLight(dayNight.e, overcast, camera)` just
  before each render (the frozen debug render too), `__dbg.rim` (`RIM`, `RIM_U`). Only characters, hands and guns: a
  rim on the terrain and the houses read as glowing fog edges, so the world has none. Checks: sim-test (colours per
  phase, the shader once, gun metal yes and glass no, Low off) and `settingsMatrix` (on the survivor's clone, blue at
  night, off on Low). Pictures: `release/screens-phase4-rim/`. Measured: README Performance (equal within noise).
  Traps: the colour is set at render time, not in `update()`, so `__dbg.step` does not change it: an e2e check waits
  for real frames. A rim that does not favour up-facing surfaces outlined the whole body evenly and looked drawn on.
- **Phases 5 and 6, volumetric light and impacts** (2027-01-01, the owner: "next 2 phase"; not committed). Volumetric
  light: `src/env/beams.js` (LF; README: "Volumetric light"), `GFX.beams` (Low false), made in `Environment` from
  `lights.pooled` and `dayNight.camera` / `dayNight.torch`; the motes in weather.js light up in the beam. Impacts:
  `src/effects.js` (`IMPACT`, `decal`, `puff`, `sparks`, `updateImpacts`, `setView`; main.js calls `fx.setView` after
  `env.update`), `wallNormal` and the `surf` / `normal` passed to `fx.impact` in `src/weapons.js` (a drum is `metal`,
  its sound still the ground's as before). Checks: sim-test (impacts by surface and pools, Blood off mist not red, the
  wall's face from two rays, the beams per preset). Pictures: `release/screens-phase5-6/` (before and after). Measured:
  README Performance. Traps: the cones are a ShaderMaterial without tone mapping or the colour-space chunk, so their
  strengths (`BEAMS.lamp` 1.8) look high; tune by eye at night in mist. `smoothstep(a, b, x)` with a > b is undefined in
  GLSL (the dust clouds drew squares): write `1.0 - smoothstep(b, a, x)`. A debug step (`__dbg.step`) does not run
  `env.update`, so a cone's strength changes only with real frames. Dark mist on a dark zombie reads poorly: the mist is
  big and the chips small.
  The `telemetry` e2e was FLAKY in the full run: it slept a fixed 12 s, but `telemetry.frame` drops the first frame after
  each inactive stretch, so a slow test browser could count under the 10 s a sample needs. It now waits for
  `__dbg.telemetry.act` (a debug getter) to pass 10.5 s; 3 runs in 3 passed.
- **Not done**: a fake reflection on Medium;
  the player and first-person hands (route B); house and prop trims; a real phone.

**Branch `feat/realistic-zombies`** (made from `feat/realistic-survivor` at `7aad89b`; committed and pushed on 2026-12-28,
the owner: "haan commit push kar do"; not merged, not on Playgama). The owner, 2026-12-28: "yes commit and work on the zombies", then two pasted
briefs (redesign the five main bodies; make them "DANGEROUS and SCARY, not simple") and a reference picture with
"expected body of zombies / and check yours". The briefs' rules: keep the low-poly look, no heavy files or libraries,
the same gameplay, speed, health, hitbox, collision and animation names, and no change to levels, weapons, UI or
monetization.
- **Bodies**: `src/zombieFlesh.js` (new, LF) holds the shape tools: one trunk lofted from rings per type
  (`trunkRings` with `belly`, `round`, `sag`, `bust`, `flat`, `hump`; `trunkFront` and `trunkAt` for gear that sits on
  it), the skull (`headOpts`, `headGeo`, `eyeAt`), a horseshoe jaw, arms and legs with joint caps, clawed hands
  (`hand`: fingers fan, each with its tip and direction for the claw) and feet. `buildVariant` in `src/zombieModel.js`
  (CRLF) was rewritten on it: `BUILD` per kind (trunk shape, arm and leg thickness, head size `head`, `headAt`, claws),
  `CLAWS`, `DRESS`, `GOWN`, `DECAY`, wounds, holes in the clothes, torn sleeves and hems, teeth as spikes, the spitter's
  throat growths and veins, the bloater's blisters (`growthAt`, `vein`, `spike`). Glow materials now use vertex
  colours (`lit`), so every glow part must carry a colour attribute. The rig reads `G.headAt`, `G.jawAt`, `G.armUp`,
  `G.drop` and `rig.broken` (a walker's dislocated arm).
- **Posture** (`src/zombies.js`, visual only): `GAIT` crouch and lean per type, the runner's claws up, the brute's
  arms forward and out, the bloater's arms out and its belly shaking (`R.torso.scale`), a walker's broken arm hanging.
  The hit spheres follow the spine through `part()`, so headshots still line up with the lower heads.
- **Measured** (README, Performance): 3,100-4,100 triangles a look against 1,000-1,600 (the Abomination 4,900, its
  vertices up from 4,900 to 7,400 for its faceted plates; hounds 1,200 with fewer vertices), fewer vertices elsewhere; 144 looks in
  2.2 s against 1.5 s in Node; 36 zombies at 62-74 fps uncapped either way in Chrome with the GPU; loading not slower
  (8 loads each, noisy); `game.js` +19 KB (+8.8 KB gzipped). Pictures (git-ignored): `release/screens-zombies/`.
- **The other seven kinds** (the owner: "baki zombies ko bhi design kar do"): the Abomination's plates are rounded and
  grown on, its glow is a core in a cage of ribs with cracks (veins) spreading under the skin; the Howler is hunched and
  long-armed with a split, lit throat and cracks; the Screamer's throat is a swollen sac lit inside; the Climber has
  long arms, a spine ridge and blue veins down its back and torn trousers; the Firefighter's coat is burnt through in
  patches (`burns`) with embers in them (its eyes and glow are orange now, `KIND_EYE.firefighter`). Every flat glowing
  strip (the old "neon stickers") is gone. **Hounds** (`buildHound`): a lofted body nose to tail (rings along z, then
  `rotateX`), a tube neck and tail, a skull and a lofted snout with gums and teeth, a lofted jaw, muscled legs, paws
  with claws; the same `HOUND` joints, so `T.quad` animates them as before.
- **Not done**: a real phone; anyone but the agent looking at them in play.
- **Promo with the new zombies** (the owner, 2026-12-28: "ab video recreate karo and better thumnail bnao / or ek bar
  test karo"): the hook's horde now has every type, a new shot `s1b_pack` (a hound pack and its Alpha rushing the
  shotgun, "THEY HUNT / IN PACKS"), and thumbnails (`tools/promo/thumb.mjs`, `THUMBS` in `shots.mjs`): a YouTube
  thumbnail 1280 x 720 and a Reels cover 1080 x 1920, made from a still shot `thumb` that is filmed but not in the
  videos (`still: true`, the HUD hidden). Filmed into `release/promo-new/` first; `promo/` keeps the published files
  until the owner has seen the new ones. Found on the way: at the vertical spot a cabin (from `feat/endless-and-feel`)
  stands just right of the view, so the pack's aim swung onto its pink wall; the pack is filmed at the landscape's spot
  in both formats and aims only at hounds within 0.45 rad of ahead. The end card now plays only its `hits`: a page just
  loaded once fired 33 of the game's sounds at once there (5 dB louder). Shotgun hits close to the camera throw big
  dust chunks over the view (Blood off), so the shots fire at range.
- **Bugs fixed before the promo goes out** (the owner, 2026-12-28: "phle jo bugs h wo thik karo"): the big squares of
  a close hit are gone from the game itself: a particle near the camera is drawn smaller and not at all within 0.4 m
  (`NEAR` in `src/effects.js`, `fx.eye = camera.position` in main.js; the flame's jet is exempt, `P.near`); a sim-test
  check. Two flaky e2e checks waited a fixed time: `smallScreens` now waits for the results screen (CI had read it at
  0 px), and `dangers` waits for the board and records every toast (another toast could replace "Doorway boarded up"
  within its 200 ms), and its take-down check reads every toast since (in a full run the tutorial's countdown toast
  replaced "Barricade taken down", twice in a row). `fire`'s crossbow bolt check: the killed walker's ammo drop could lie
  by the bolt, and stepping there took both (11 rounds, not 1); the check now clears other pickups first. Each ran 3
  times in 3 after its change, and a full run with the retry passed (196 checks; `fire` FLAKY there, from before its
  fix). `packs` was FLAKY once on CI before; no failure text was kept, so it is not changed.
- **Continue per mode, and see-through sights** (the owner, 2026-12-28, after playing the LAN build on a phone: "game
  perfetct hai ... save karne k baad toh waves whi se start hogi for all 3 / wo work nhi kar rha hai starting se start
  kar rha hai / next smg ka scop bhi black dikh rha hai / and dusre guns bhi check karo ... fix kar do fir live karte
  hai"). The old Continue worked (a reproduction resumed at the right break), but the big PLAY button always started a
  new run from wave 1, Continue was a small row under it, and the three modes shared one slot (`save.cont`), so
  playing another mode lost the run. Now: one slot per mode (`save.runs`, `initRuns` migrates `save.cont`), the big
  button reads CONTINUE for a mode with a saved run (`playMode` in main.js: Play, Enter, Run setup and the daily
  card), the row under it is a two-press New run (`onNew`), the mode cards say "Saved, wave N", and dying clears only
  that mode's slot (`dropRun`). The sights: the red dot pane of the SMG and the crossbow (`glass` in
  `src/gunModels.js`) was opaque near-black, and the shotgun's ghost ring was a block with a dark square for a hole;
  the glass is now see-through (`SIGHT_GLASS`), the ring is open, the pistol's and the flamethrower's aim points sit on
  the tops of their sights, and the rifle shows its scope picture from `SCOPE_AT` (0.6) of the aim instead of 0.9 (the
  optic's dark back filled the view for a moment). Measured by casting rays from the aiming eye, the share of the view
  just above the aim point that the gun covered: shotgun 98%, SMG and crossbow 100% (with the old glass) before; 0% for
  every gun after (sim-test check). Screenshots of all six guns aimed before and after, and of the menu at 1280 x 720,
  844 x 390 and 640 x 640, were looked at. e2e: `sites` (CONTINUE, a reload, the two-press New run) and the new
  `continueModes` (each mode on from its own wave, the others kept, a death frees only its slot); `open()` seeds a
  save only once per tab now, so a reload keeps what the game saved. Not tested: a real phone.
- **Traps**: `flatShading` gives the faceted low-poly look on smooth (indexed) geometry; keep new parts indexed or
  painted per vertex with `soft()`. `mergeGeometries` needs the same attributes on every part (the skinned mesh fills
  a colour of 1 for parts without one). For the left arm (+X) a negative `rotation.z` moves the hand inward.

**Branch `feat/realistic-survivor`** (made from `feat/endless-and-feel` at `7df03d0`; pushed on 2026-12-28 as `a06f2c4`,
`d03496e` and `7aad89b`, not merged, not on Playgama). The owner, 2026-12-28: "next charector customization implement karo / it should
look like real person not just a simple person", and why the HUD said "Wave 1 in 16666666"; the plan (route A, built
in code; body types A/B, the first-person hands in this round, the zombies in a later round) was agreed with "haan
commit push karo aur character plan implement karo".
- **Survivor**: `src/survivorHead.js` (head, face, hair, beards), `src/meshKit.js` (shared shape tools), new avatar slots
  `frame`, `faceShape`, `eyeColor` (old saves get A, oval and eye colour 1), the Body and Hair and face tabs
  (`AVATAR_TABS` in `src/menu.js`), eyes and eyelids in the rig with a blink (`BLINK`, `eyesStep` in `src/player.js`),
  the editor's face close-up (`FACE_CAM`, `menuCam.face` in main.js, the camera flashlight dimmed by `torchK` there).
- **First-person hands** (`handGeo`, `handMats`, `buildHand` in `src/viewmodel.js`): palm, jointed fingers, knuckles,
  nails, thumb, wrist strap, sleeve hem, three vertex-coloured materials (glove, tips, sleeve); `outfitColors().tips`.
  The hands keep the old boxes' places on every gun.
- **"Wave 1 in 16666666"** was not a bug players see: `__dbg.calm()` holds the countdown at 1e9 s for screenshots. The
  HUD now says "held" for a countdown over `HELD` (1e6 s), and the two toasts that print the countdown skip it.
- **Checks**: sim-test (triangle budget for the default, the heaviest look, every option and 60 random looks; old
  saves; body types and face shapes build their own geometry; eyes and lids on the rig; blink, glance only on the
  main page, eyes shut when dead; fingertips by glove; the first-person hands' meshes and colours); the `survivor` e2e
  (old save, the new tabs and choices, preview without saving, the face close-up and back, Random, Save look in the
  save, the run with the saved look, the held label, third person with blinking eyes, the editor on a phone).
- **Cost** (Chrome with the GPU, fast computer): a new outfit builds in 30-40 ms (the head is cached apart:
  `cachedHead`, `HEADS` in `src/survivorModel.js`), a new face or skin in about 80 ms, the old survivor under 10 ms; the
  main page still at 60 fps; loading about 0.4 s slower (median of 13 loads each, noisy). A phone may be 3-4 times
  slower: if the editor stutters there, build the look on the next frame or in an idle callback.
- **Not done**: the zombies (next round, as agreed), the third-person fists (still the old simple fist inside the
  glove), a real phone, anyone looking at the faces but the agent. Headless Chrome runs the menu at about one frame a
  second, so the editor's camera eases in slowly there.
- **Traps**: `UNIT` in meshKit is an icosphere (detail 12): a UV sphere stepped the hairline. Keep a new look under
  `TRI_BUDGET`; the sim-test reports the heaviest option. `SKEL.grip` is 0.06 and the shoulder joint sits at
  `shoulderX * wk - 0.008`: the arm IK reads them. The survivor's material is `MeshStandardMaterial` (the player
  clones it for grime). main.js and viewmodel.js are CRLF; survivorHead.js, meshKit.js, survivorModel.js, player.js
  and menu.js are LF.

**Branch `feat/endless-and-feel`** (made from `feat/first-zombie-early` at `66e50c7`; six commits pushed on 2026-12-28,
`d249ba9` to `7df03d0`; not merged, not on Playgama).
The owner, 2026-12-28, after playing: "you have cleared all 10 levels ... puchna he nhi chaiye tha / this game is
unstopable", the pickups unclear ("pta hi chal paa rha hai ki wo kya utha raha hai"), stairs with no feel, "tree bhut
jyada ho gye hai / ghar bhut kam hai", and an air drop that should drop the current gun rather than take it. The plan
was agreed before the work ("implement them all"), in five parts, one commit each, and a sixth for the scope:
1. **Endless**: the extraction card is gone (`EXTRACT`, `showExtract`, `#extract`, the records rows); a boss wave goes
   to the cards like any wave. `RAMP` in `src/waves.js`: past wave 10, damage +2% a wave (`dmgMul`, used in
   `zombieAttack` and the acid burn), speed +0.5% a wave up to +15% (`speedMul` into `ZOMBIE_MODS.speed`), both
   bosses from wave 30 (`bossesFor`). The numbers are guesses nobody has played; tune them from `progression_failed`.
   Old saves keep `extractWave` and `metrics.extracted` (not shown).
2. **Gun swap**: `Arsenal.put`, `dropGun` and the `gun` pickup kind (a real model on a ring, a name tag from
   `tag()` in `src/pickups.js`, `away` so it is not taken back on the spot, 120 s). Crates carry a `label`.
3. **Loot cards**: `Hud.loot` (`LOOT`, `LOOT_SHOW` in `src/hud.js`), new icons in `ICON` (`coin`, `ammo`, `bolt`,
   `food`), `#lootFeed` CSS; a taken pickup flies to the player (`Pickups.taken`, `fly`, `FLY`; `calm` when the
   player asked for reduced motion). `takePickup` and `lootFound` show cards instead of toasts.
4. **Steps**: `STEP`, `stepCount`, `treadTop`, `stairs`, `stairY`, `lowGround` in `src/buildings.js`; `Houses.stepAt`
   (a 16 m grid); `Ground.onStairs`; in `src/player.js` `STAIRS` (slower, `stepped`, the first-person `eyeY`).
5. **Trees and houses**: `TREES` and `Houses.treeBlock` (7200 trees, clearings); three sites (`village`, `cross`,
   `lakeside` in `SITES`) and four more cabin `ANCHORS` (9 cabins). The five old sites and cabins did not move.
   Measured before and after in the README (Trees).
6. **Scope**: the rifle's aim was a black mask with a small circle; now the whole screen zooms with a thin lens
   ring, the world outside it only dimmed (35%, never black, so a zombie at the side still shows), four ticks (a light
   line on a dark one, seen by day and at night) and a red dot (`#scope` CSS in `public/index.html`; the owner: "zoom k
   sath ek red dot without black background", then "mujhe circle bhi chaiye ... tum suggest karo").
- **Checks**: sim-test (endless table to wave 150, ramp, gun swap, every flight of steps, a walk up a cabin's and a
  building's steps); e2e `endless`, `gunSwap`, `loot` (computer and phone), and `sites` and `gunSwap` reading the
  cards. Not checked: anyone playing it, a real phone, how the new sites play.

**Both branches below are on `main` since 2026-12-25** (the owner, after playing the LAN build: "abhi game ready lag
rha hai push karne k liye", "main mai marge kar dena"). `main` moved forward to them with no merge commit:
`fbbab16`, `6f8d934`, then `3417a28`. `3417a28` is the same tree as `eb2aaad` on `feat/wave-timer-doors-guide`, with
the right message (`eb2aaad` got `fbbab16`'s message by mistake; no branch was force-pushed). CI passed for `eb2aaad`
(run 51721129359, browser checks 7.5 min). The two feature branches are still on GitHub. `main` went to the Playgama draft as
`island-outbreak-1.0.0-b1-recorded-sound` (QA run four in the Playgama section) and is published for qualification.

From the branch `feat/wave-timer-doors-guide` (made from `feat/recorded-sound-and-clean-zombies` at `fbbab16`),
after the owner played the LAN build and asked (2026-12-24): fix the lag "khi khi", the sound gone in Endless, a guide
"kise kya banta hai", a wave timer instead of only N, a minute before a hard wave "room ko secure karne ka time do",
and zombies at the doorway "na ki diwaro par":
- **Countdown breaks** (`BREAK`, `breakFor` in `src/waves.js`; `startBreak`, `breakCues`, `breakLabel`, `clock` in
  main.js): 30 s, a minute before wave 1 and before a boss, a horde or a nightfall; held while the tutorial is on.
  Stragglers now come after 50 s of a break (`STRAGGLE.after`). **Trap**: an e2e check that steps a long break must
  hold the countdown (`D.run.breakT = 1e9`, or `__dbg.calm()`), or the wave starts under it.
- **Sound after Save and quit** (`soundBack` in `showTitle` and `startRun`): the pause menu's `sfx.suspend(true)` used
  to stay for the whole visit (the bug was on `main` too until this merge).
- **Zombies to the doorway, not the walls**: barricades cost `BARRICADE_COST` in the NavField instead of being solid
  (`blockedKind` in `src/collision.js`), and a zombie follows the field when a wall is in its way even close by
  (`viaField` in `src/zombies.js`). Sim-test checks both with a sealed bungalow (both failed on the old code).
- **Guide** (`src/guide.js`, `GuidePanel`): How to play has six tabs built from the game's tables.
- **Lag**: shaders compiled during loading (`prewarm`), the look warm-up on a time budget (`warmFrame`, `WARM`), a
  faster vertex key in `shape()` (`posKey`, the 144 looks hashed identical before and after), and a frame step that is
  never negative. Measured in headless Chrome with the GPU on a fast Windows computer: the 0.25-0.45 s shader stall at
  the start of play is gone from the profile. Not measured on a phone.
- **CI failure of `6f8d934`** (the owner's commit of the above, run 51645388684): the browser checks took 30.3 min
  instead of 7.9 and `controls` and `sound` timed out. That commit also made the audio context while loading
  (`Sfx.prepare`, to save the 0.3 s audio-device stall at the Play tap). In a Debian Chromium container (Docker,
  `--use-angle=swiftshader`, as CI) a page with that context loaded in 6.5 s on average against 3 s with no audio
  context (40 pages each), so it was taken out again; sim-test checks that no context exists while loading.
  **Trap**: never keep an AudioContext alive before the sound may start. Docker frame rates (0.3-5 fps) were too noisy
  to compare builds, and the old code fails `controls` there too (the HUD is not drawn within `play()`'s 1.2 s, now
  it waits for the HUD), so only CI can confirm the fix. CI now also posts every scenario's time as one notice.
- **Sound on the main page without a tap** (the owner, 2026-12-25: "jab tk maine screen par tap nhi kiya tab tk sound
  shuru hua he nhi home screen par ... fix it"): a plain browser tab cannot play sound before a gesture (Chrome and
  Safari rule; checked: a direct tab's context stays 'suspended', a cross-site frame with `allow="autoplay"` after a
  click on its parent runs). `soundEarly` / `Sfx.early` try once the main page shows: kept if it runs, closed at once if
  held, then a 5 s "Tap anywhere for sound" toast; a key now starts the sound too. **Traps**: every puppeteer
  `page.evaluate` counts as a gesture, so `soundEarly` skips the try under `navigator.webdriver` unless the URL has
  `autoplay`, and the `autoplay` e2e reads its pages only after the game logs `[sound] ...`. e2e pins Chrome's ordinary
  policy (`--autoplay-policy=document-user-activation-required`; Windows Chrome and Debian Chromium behave the same
  with or without it: a direct tab 'suspended', the frame 'running'). An earlier note that headless Linux let pages
  start sound freely was wrong: the probe had read the page with `evaluate` first. Whether CrazyGames' and Playgama's
  frames pass autoplay on was not checked.
- The Dawn and nightfall banners now say when a boss or a horde comes next (they used to hide its banner).
- The owner committed and pushed the work before the CI fix themselves as `6f8d934` ("asa"); the CI fix and the
  sound on the main page are `3417a28`.

From the branch `feat/recorded-sound-and-clean-zombies` (made from `main` at `4ce872a`; the owner asked for a new branch so
the game on `main` stays as it is: "but new branch mai karo", "exiting game khrab nhi hona chaiye"), after the owner's
"do these suggestions cahnges":
- **Recorded sound** (Playgama rule 3.3.2): 94 CC0 sounds and loops, 191 MP3 files (2.7 MB) in `public/audio/`, made by
  `tools/audio/build.mjs` from 163 pinned source files; `sfx.js` loads them after the first tap (`loadRecorded`,
  `REC_ORDER`, `REC_WAIT`), `Score` in `music.js` plays the recorded music. Every old sound stays as the fallback
  (recipe, tone, live noise, generative score). Menus now click with `sfx.click()` instead of `sfx.repair()` (the
  recorded repair is a hammer blow). The flamethrower's roar is a CC0 thruster recording (a "gas leak" upload was
  turned down: its spectrum is flat white noise, likely made in code).
- **Blood off without blood on the zombies** (`setZombieGore`, both paints per face in `shape()`).
- **Checks**: sim-test (recordings, budget, a failed file keeping its recipe, phones' two takes, the score's moods,
  Blood off repainting every look); the `sound` e2e (recordings and music load in Chrome; with every MP3 answered 404
  the game bakes its recipes and plays on); the zip tools check every recorded file is in the zip.
- Uploaded to Playgama with the rest of `main` on 2026-12-25 (see the archive list in the Playgama section).

On `main` before those: `e5d9ade`, the CI retry and flaky report. In `7230b7d`: version 1.0.0,
build 1 in one place and signed Android releases (details below). In `88dd932`: the first-run tutorial, the drum rim, the quiet-play missions, the fire spark
budget and CI on Node 24. Before it, `44c0ff1`: the clearer main page (mode cards, Run setup, Unlocks, Settings tabs, sliders
that work), smoother moving, the suppressors, the noise ring, fuel drums, fire spread, crossbow bolts and silent
kills. Before it: the Crossbow, the Flamethrower, gun noise, the hit-stop and Settings > Slow motion (`b603aff`); the sites with buildings, the random landing, the player-paced break and Continue
(`5c0fb0c`); sleepers, boarded doorways, search spots on the maps, stragglers, local analytics and Hounds
(`dd1d5c4`); the Alpha Hound, the Firefighter, sleeping dog packs, fewer sleepers at hard landings (`cdc44a3`); the
Screamer, the Alpha's warning howl, falling helmets, slow motion, the boss card and flying coins (`df7ad00`).
Sleepers and stragglers have `z.extra = true`: never counted for a wave's end.

On `main`, pushed: `7ea47d0`, `ad39e67` and `4ce872a` (the Playgama work and the QA fixes below), asked for by the
owner ("I put up a wooden wall in a room, how does it come down?", then the Playgama requests):
- **Taking a barricade down**: standing within `BARRICADE.reach` (0.9 m) of its planks, on either side, hold Use for
  `BARRICADE.takeDown` (1 s), in a break or a wave, so a doorway boarded from inside never shuts the player in.
  `barricadeRefund` gives back half of what it cost (`b.paid`, kept in the Continue save), less as it wears;
  `Barricades.nearest` and `takeDownBarricade` in main.js; the `unbuilt` counter shows in Records.
- **The phone prompt** now sits above the Use / Build row and below the crosshair (`body.touch #prompt`); the
  button size `--tk` is also set on `body` for it. Before, those buttons hid the middle of "hold Use to search".
- **Checks**: unit checks for reach, refund and the way opening; `dangers` e2e takes a boarded doorway down from inside.
- **CI**: the flaky subtitle check fixed; FAIL and FLAKY lines as annotations; the job may take 35 minutes.
- **Playgama build** ("implement the suggestions" after the owner connected the Playgama MCP server): the Bridge layer in
  `src/sdk.js`, `tools/playgama-zip.mjs`, `tools/zip-lib.mjs` (shared with the CrazyGames zip), the mute buttons
  (`toggleMute`, `muteIcons`, `data-mute`), phone-friendly How to play, first wave banner and battery setting. Checks: unit
  checks for the Bridge layer and the page; the `playgama` e2e (a stand-in Bridge); How to play on a phone in `menu`.
  Also run once with the real Bridge v2.5.3 from its CDN (its local "mock" platform): it started, game_ready went out,
  the save went to Bridge storage, no page errors. Ads were not tried for real (the mock platform has none).
- **From the Playgama QA run** ("Playgama par submit karo", then "issue thik karke upload kar denge"): the blank page
  until the Bridge is up and `setGameLoadingProgress`; `sfx.night()` no longer hidden by a field (`nightK`); the
  tutorial card waits while a banner is up (`tutFrame`); the banner's size follows the width and sits at 30vh on
  narrow screens; menu tiles drop their second line on a square-ish window under 700 px; the results hide the mission
  list under 520 px; Pause opens scrolled to the top; the second chance card names the ad only when one is offered and
  says when an ad was closed early (`Platform.lastAdStarted`). Checks: sim-test (field hiding a method, early close),
  the `smallScreens` e2e, the `tutorial` e2e waits for the landing banner.
- **From the second Playgama QA run** (owner: "sab fix kar do"): `Platform.ad(type, quiet)` takes one callback,
  `quiet(true)` at the request and `quiet(false)` when the ad is over, also when it fails (before, the sound went off
  only on `opened` / `adStarted`); a Playgama request also sets `adShowing` at once. `lastAdStarted` still means the
  ad really opened. The banner, boss card and toast timers count real seconds (`msgDt`, at most 0.5 s a frame), not
  the capped `dt`. Settings > Blood starts off on Playgama for a save that never chose (`Platform.bloodDefault`);
  CrazyGames and the apps keep it on. The zombies' own dark cloth stains are part of their models and stay. Checks:
  sim-test (quiet from the request on both SDKs, the Blood default), the `playgama` e2e (quiet before `loading`,
  sound back after `closed`, Blood off).

In `7230b7d` (the owner said "implement them all and push the code" and "it is the first version"):
- **Version 1.0.0, build 1** in one place (`package.json`; `tools/version.mjs`, `src/version.js`, Settings > Game shows
  it; Android reads it; the iOS project and the lock file follow it).
- **Signed Android releases** (`tools/android.mjs`: `debug`, `release`, `keystore`; the signing config in
  `android/app/build.gradle`; keystore patterns in both `.gitignore` files). The upload key was made on the owner's
  computer; its SHA-256 starts 7E:87:2D:36.
- **Checks**: unit checks for the version and the git-ignored key; Settings shows the version in the `menu` e2e.

In `88dd932`:
- **First-run tutorial** (`Tutorial`, `TUTORIAL`, `TUT_DONE` in `src/tips.js`; `save.tut`; `tutFrame` and `run.walked` in
  main.js; `#tut` in `public/index.html`, outside `#hud` at z-index 12 so Skip is above `#touchUI`). `tutFrame` also
  runs from the loop when the state is not `play`, because `update()` does not run then.
- **Drum rim** (`Barrels.aim`, `aimDrum` in main.js) and the `drum` tip.
- **Quiet-play missions**: `silent`, `quiet` (`run.breakShots`, `run.breakSearch`, `QUIET`), `drum`.
- **Fire spark budget** (`FIRE_FX`, `emberRate` in `src/gameplay.js`; `emberK` in main.js).
- **CI**: Node 24 action versions; failed browser checks listed on the run summary. The `dangers` e2e failures on
  CI before `44c0ff1` were most likely the flaky check fixed there (logs need a GitHub login to read).
- **Checks**: unit checks for all of it; the `tutorial` e2e scenario; a rim check in `fire`.

In `44c0ff1`:
- **Main page**: mode cards with lock text and bars (`modeCards`), Run setup (`RunPanel`), Unlocks (`UnlocksPanel`,
  `unlockList`, `nextUnlock`), six tiles, round buttons by the profile, Settings tabs, sliders with - and + and the
  right ranges (button size 80-130, opacity 30-100). CSS in `public/index.html` (`.modes`, `.mCard`, `.setup`,
  `.nextUp`, `.optGrid`, `.unl`, `.rng`); the short-screen rules are in `@media (max-height:520px)`.
- **Moving**: the stick recentres and follows (`STICK` in `src/touch.js`); the player keeps speed in slow motion
  (`PLAYER_SLOW`, `playerScale`); the hit-stop is for non-automatic guns, at most every 0.8 s.
- **Suppressor** (`p_supp`, `m_supp` in `GUN_MODS`, `noiseMul`), the Armory's **Stealth** bar, the minimap **noise
  ring** (`MiniMap.noise`), **fuel drums** (`src/barrels.js`, `barrelBlast` and `barrelBurn` in main.js),
  **fire spread** (`FIRE_SPREAD`), **crossbow bolts** (`dropBolt`, `BOLTS`, pickup kind `bolt`) and **silent kills**
  (`SILENT`, `z.diedAsleep`, the 3x knife stab on a sleeper).
- **Checks**: unit checks for all of it; the `menu` and `fire` e2e scenarios.

In `b603aff`:
- **Crossbow and Flamethrower** (`crossbow`, `flamer` in `GUNS` and `PRIMARIES`; `silent`, `flame`, `flameHits` in
  `src/weapons.js`; designs in `src/gunModels.js` with `noEject`; `FEEL` in `src/viewmodel.js`; `fx.flame`;
  `sfx.flame` is live, not baked; `shot_crossbow` recipe; `flameHit` and `burnStep` in main.js; shop, mods, Armory
  category Special, icons, missions). Adding a gun touches all of those plus `HAND_SCALE`, `GUN_SCALE`, `KICK`,
  `TRACER`, `FLASH`, `DRY`, `DRAW_PITCH` and `reloadCues`.
- **Noise**: `noise` per gun in `GUNS`; `NOISE.breakK` and `run.noiseS` in main.js.
- **Hit-stop** (`hitStop`, `HITSTOP`) and **Settings > Slow motion** (`save.slowmo`).
- **Checks**: unit tests for the guns and noise; the `arms` e2e scenario. The hit-stop has no automatic check.
- **Fix**: the metre in front of every searchable piece of furniture stays clear (`fronts` in `placeFurniture`).
  Before, a crate could stand in front of a cabinet (rooms overlap: a warehouse's store holds its office), and a
  sleeper put there lay inside the crate; that made the `desktop` e2e check fail about one run in ten.

Kept for later, from a reference picture the owner sent: a bigger container yard, ornate guns.

## Open ideas the owner has heard but not yet ordered

- New guns: Assault Rifle, Grenade Launcher, Revolver, a Minigun drop.
- Mobile controls: layout presets, a grenade aim arc (hold and drag), a first-run hint about the layout editor.
- A stealth mission like "5 silent kills in one wave" (sleepers are few, so the cumulative `silent` mission came first).
- Gamepad support on computers.
- Analytics on which buttons players move or hide.

## Needs the owner, not an agent

- Testing on real phones.
- The iPhone build (needs a Mac).
- The CrazyGames upload and its QA tool.
- Play Store and App Store submission.
- Price tuning from real player data.

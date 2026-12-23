# Handoff for coding agents: Island Outbreak

Read this before changing anything. It holds what the code and README do not: how the owner works, the rules
that must not break, the current state, and the traps already found. README.md describes every feature and file;
IOS.md covers the iOS app. Last updated 2026-12-23.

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
  the packages only.
- **Report honestly.** Say what was tested and how (Node tests, headless Chrome). Never claim phone
  performance or store compliance that was not tested on a device or checked against the store's rules.
- **Original games only.** Never recreate an existing game's name, characters, art or levels.
- **Privacy and config.** Keep personal details out of code, commits and outside requests. Never commit
  secrets. Don't overwrite the Android or Capacitor config blindly; read it first.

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
```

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
page, which anyone can read. The whole log is kept as the `e2e-log` artifact. A FLAKY line is a bug to fix in
the test or the game, not something to ignore.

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
`arsenal`, `vm`, `camera`, `barrels`, `pickups`, `map`, `state`, `revive.*`, `extract.*`, `sfx()`, `tips()`,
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
- **Two clocks.** `update(dt, pdt)` in main.js: `dt` is world time (slowed by slow motion and the hit-stop),
  `pdt` is the player's (never below 80%, never stopped). The player, the gun, the first-person view and the
  camera use `pdt`; everything else uses `dt`.
- **Settings tabs.** Settings has tabs (`SETTING_TABS` in `src/menu.js`); an e2e check that clicks a setting must
  click its tab first (`[data-stab="controls"]`). Difficulty and class live in Run setup (`RunPanel`), not Settings.
- **Fire and drums.** `setBurning(z, t, dps, by)` lights a zombie; `z.burnBy` names the kill's cause. Drums are
  solid circles tagged `'barrel'` added before `NavField` is built; `Barrels.place` must run before it.
- **Headless Chrome is slow.** The e2e software renderer runs a few frames a second, so CSS animations and timers
  lag; drive time with `__dbg.step(n)` (each step is 1/30 s) instead of waiting, and give clean-up checks time.
- **Sound bank budget.** `npm test` keeps all baked sounds under 12 MB; a new recipe may need fewer variations or
  a shorter length.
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

## State at handoff

Committed and pushed: the CI retry and flaky report (the commit after `7230b7d`). In `7230b7d`: version 1.0.0,
build 1 in one place and signed Android releases (details below). In `88dd932`: the first-run tutorial, the drum rim, the quiet-play missions, the fire spark
budget and CI on Node 24. Before it, `44c0ff1`: the clearer main page (mode cards, Run setup, Unlocks, Settings tabs, sliders
that work), smoother moving, the suppressors, the noise ring, fuel drums, fire spread, crossbow bolts and silent
kills. Before it: the Crossbow, the Flamethrower, gun noise, the hit-stop and Settings > Slow motion (`b603aff`); the sites with buildings, the random landing, the player-paced break and Continue
(`5c0fb0c`); sleepers, boarded doorways, search spots on the maps, stragglers, local analytics and Hounds
(`dd1d5c4`); the Alpha Hound, the Firefighter, sleeping dog packs, fewer sleepers at hard landings (`cdc44a3`); the
Screamer, the Alpha's warning howl, falling helmets, slow motion, the boss card and flying coins (`df7ad00`).
Sleepers and stragglers have `z.extra = true`: never counted for a wave's end.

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

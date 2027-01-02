# Island Outbreak

A wave-based zombie survival shooter on the Island Rush island (three.js, bundled with esbuild).
This is a separate game: it copies the island code and does not change Island Rush.

## Status: Milestone 4 of 5
Done:
- The Island Rush island: terrain, sky, sea, lake, river, trees, landmarks.
- The survivor: third-person over-the-shoulder camera, walk, sprint, jump, slower in shallow water,
  stops at deep water and at the island edge.
- Guns: pistol (always, endless ammo) plus one primary: shotgun (9 pellets, weak at range), SMG (automatic),
  rifle (aiming zooms the whole screen inside a lens ring, the world round it only dimmed, with four ticks and a red dot in the middle, from 60% of the way into the aim (`SCOPE_AT`); goes through 2 zombies), crossbow (silent, through 3) or flamethrower (a cone of fire). Unlock in the Shop's Guns tab and equip one; supply drops hand
  out any gun for the run. Switch with 1 / 2 / Q / mouse wheel. All guns: hitscan from the crosshair, headshots x2, reload, recoil, muzzle flash, tracers,
  hit marker and damage numbers. Hills block bullets.
- Walkers look like dead men: thin, hunched low-poly bodies in one piece (neck, shoulders, elbows, wrists, knees and
  ankles joined, no collar), skull faces with sunken glowing eyes, an open jaw with sharp teeth, torn cheeks on some,
  long clawed fingers, rotting skin, deep wounds, torn shirts and trousers with holes, bare ribs on some (12 looks).
  Some carry a dislocated arm that hangs while the other reaches. They limp hunched, twitch, and work their jaw. With
  Blood off hits throw up dry dust and the models carry no blood.
- Walkers: rise out of the ground out of view, chase, keep space from each other, step around water,
  bite, flinch when hit, fall and turn into green smoke (no blood).
- 5 zombie types, each with its own body and colour on the maps:
  Walker (the crowd), Runner (sprints, weak; a slim woman in a torn black dress, long hair over half her face, one red
  eye showing, leaning forward with her claws up), Brute (huge, 450 HP, roars and charges, smashes doors; broad
  shoulders under cracked shoulder plates, heavy arms with big claws, the head low between the shoulders), Spitter
  (holds at 7-17 m and lobs acid; puddles burn; sick green skin, a swollen throat with glowing growths and veins down
  the chest, acid dripping from the jaw, a torn light dress), Bloater (a huge hanging belly that shakes as it walks,
  thick arms held out, yellow blisters on the belly, arms and scalp; swells and explodes when close or when shot; the
  blast hurts zombies and doors too). The body shapes are in `src/zombieFlesh.js` (`BUILD`, `CLAWS` in
  `src/zombieModel.js`); the posture per type is in `GAIT` and `animate` in `src/zombies.js`. Speeds, health, hit
  spheres and animation names did not change with the new bodies.
- The zombies' skin (2026-12-29 for the Walker, 2026-12-31 for every type; only the look changed): rotten skin drawn by its own
  shader (`fleshMaterial` in `src/zombieSkin.js`): blotches, fine grain and dark veins from noise over the body's rest
  pose, so they stay put as it moves; a wet shine where the skin is raw or red; a faint rim of light round its edge, so
  it shows against the dark; and a knee on each light, so the flashlight no longer washes it white. The folds (under the
  jaw, the armpits, between the fingers) are darkened once when the look is built (`bakeShade`, a coarse occlusion
  bake). Each vertex says what it is (`surf`: cloth, skin or teeth and claws). The eyes glow yellow with a dark pupil
  and light their sockets, the mouth is a row of big uneven teeth stained at the root (bloody tips only with Blood on),
  the skull is gaunter with sunken cheeks and thin hair, the fingers bony. Graphics Low (the default on
  phones) drops the noise (`setFleshQuality`).
  All 12 types wear it now (the hounds too), with the Walker's teeth, pupils and finer head on every type, a jaw sized per
  type (swollen on the Spitter, long on the Howler and Screamer), cloth that hangs in dark folds, and bony fingers on
  the lean types. The Runner is a young man with short hair in a torn shirt and trousers; the Spitter a bald man in a
  torn, sleeveless hospital shirt and trousers torn at the knee; the Abomination has one broad, angular breastplate.
  Skin and cloth each pay only for their own noise in the shader. On Graphics Low the head, jaw, eyes and hands are
  built with fewer triangles (`setZombieDetail`; about 20% fewer for a look).
- The world's materials (2026-12-31, Graphics Medium and High; only the look changed): physically based instead of
  Lambert (`src/env/pbr.js`). Window glass and wet puddles mirror the sky, metal posts and trims shine and reflect,
  containers, warehouse walls and car paint have a sheen, rust is dull. Grass, earth, wood and stone get no sheen at
  all, so they look exactly as before (checked pixel for pixel). Rain soaks the ground over about a minute: it darkens,
  takes a soft sheen, and puddles form in the flat places; it dries over a few minutes. The reflections dim at night
  and under a storm sky. Graphics Low (phones) keeps the old Lambert material.
- Planar reflections (2026-12-31, Graphics High only; only the look changed): the lake, the lagoon and the sea mirror
  the island, the sky, the zombies and the stars at night (`src/env/reflect.js`). Medium and Low keep the plain water.
- Rim light (2027-01-01, only the look changed): a thin edge of sky light round the outline of the zombies, the survivor,
  the first-person hands and the guns, strongest on the parts that face up (shoulders, heads, raised arms), so a figure
  reads against the dark (`src/env/rim.js`). Its colour follows the time of day: a faint warm edge by day, orange at
  dusk, a cool moonlight blue at night, dimmer under cloud. Graphics Low keeps the zombies' rim only.
- Volumetric light (2027-01-01, Graphics Medium and High; only the look changed): soft cones of light through the haze
  under the street lamps and floodlights at night, the flashlight's beam, and the floating motes that light up inside
  it (`src/env/beams.js`). Fog, rain and dust make them stronger. Low has none.
- Bullet impacts (2027-01-01, only the look changed): a soft cloud of dust where a bullet hits the ground or a wall,
  a hole that stays on the wall (turned to the face it hit) and in the ground, sparks and a dent on a fuel drum, and a
  mist where a bullet goes into a zombie: red with Blood on, a grey-brown dust with it off, green on a Spitter, yellow
  on a Bloater. The chips are smaller, and the old square "mist" of cubes is gone (`src/effects.js`).
- Wave table (`src/waves.js`): new types one at a time (Runner wave 2, Spitter 4, Brute 5, Bloater 6),
  every 3rd wave is a night, every 5th a horde. Endless: more zombies, a harder mix and more health.
- Day and night: light, fog, sky, moon and stars blend over the break before a night wave.
  At night zombies are 15% faster, coins pay 50% more, the flashlight comes on and the minimap
  only shows zombies within 40 m.
- Pickups: zombies drop ammo boxes, medkits and grenades (brutes always drop a medkit). After every
  wave a supply crate parachutes in 20-38 m away with a beam, a HUD pointer and a map marker: a gun
  and 2 grenades, its name over it ("Shotgun + 2 grenades"). Grenades (G, up to 5) bounce off ground and walls
  and burst after 2 s.
- Gun swap: a new gun (from a crate, or a locker or rack) goes in your hand and the one it replaces lies on the
  ground where you stood, turning slowly over a blue ring with its name over it, rounds as they were. Walk away
  and back over it to swap again (standing on it does nothing). It stays 2 minutes and blinks in its last 10 s.
  With only the pistol nothing is left behind.
- Loot cards (`Hud.loot` in `src/hud.js`): every pickup and search shows a card right of the crosshair with an
  icon, a name and an amount ("Rifle ammo +10", "Medkit +35 health", "Coins +8, from the shelf"); a new gun gets
  a bigger card with its silhouette ("NEW GUN Shotgun"). Newest on top, at most 3, each gone after 1.7 s (3 s for
  a gun). The card's icon then flies to its place in the HUD (coins, ammo, grenades, health, the gun), which
  pulses, and the pickup itself flies to you and shrinks. On a phone the cards sit left of the crosshair, under
  Start wave and clear of the stick and buttons. With reduced motion only the card shows.
- Boss every 10th wave: The Abomination (4000 HP and up, a health bar at the top; hunched under chitin plates grown
  out of its chest, shoulders, back and limbs, bone spikes, horns and four eyes, a glowing core in a cage of ribs with
  cracks spreading from it under the skin). Phase 1 ground
  slams (arms up first; jump or run), phase 2 below 60% throws rocks and calls up more dead, phase 3
  below 30% is enraged and charges. It breaks cabin doors in one hit but is too big to come in.
- Upgrade cards after every wave (`src/cards.js`): pick 1 of 3 (click or 1/2/3). 15 cards, common,
  rare and epic: damage, fire rate, magazine, reload, health, heal, speed, doors, headshots, piercing
  rounds, heal on kill, coin bonus, Adrenaline, Shock Rounds, regeneration. They last for the run.
- Minimap that turns with the player (red dots are zombies) and the full island map on M
  with zombie counts per zone.
- Steps (`STEP` in `src/buildings.js`): the steps up to every cabin and building door are walked on, one tread at a
  time, every riser the same and never over 0.28 m, down to the lowest ground in front of the door. A little
  slower on them (x0.85), each tread is a footstep, and in first person the eyes glide up instead of jumping a
  tread at a time.
- Safehouses: 9 log cabins on flat ground around the island (shown on both maps). Walk in, E opens or
  closes the door, L locks or unlocks it. The roof hides while you are inside. Walls block players,
  zombies, bullets and the camera. Zombies push an unlocked door open; they bash a locked door
  (400 HP) until it breaks. Hold E at a broken door for 2.5 s to repair it.
- Avatar: a survivor built in code to look like a real person (a shaped face, eyes that blink, nose, lips, ears,
  hair and beards). Body type (A or B), build, skin, face shape, eye colour, hair, hair colour, face, top, camo,
  trousers, boots, gloves, vest, backpack, hat and extra, plus six ready-made outfits. Random button. Saved.
  See "Player character" below.
- Coins: 5 per kill (+2 for a headshot) and 10 x wave number for each cleared wave.
- Shop: 6 permanent upgrades (damage, magazine, reload, health, speed, door strength) and 23 outfit pieces.
  Outfits can be tried on in the avatar editor before buying.
- Main page: the menu on the left, your avatar standing at the first safehouse on the right
  (drag to turn the camera); mode cards, Run setup, Unlocks and tiles (see "The main page" below). Pause (Esc or P), game-over
  (coins earned, Shop shortcut) and retry screens. Best wave and total kills are saved.
- CrazyGames SDK: loading events, gameplay start/stop, mute setting, Data module save.

- Modes (`src/modes.js`): Play (the normal waves), Endless Nights (unlocks at best wave 6: every wave
  is a night, starts 2 waves harder, coins x2) and a Daily challenge (2 rules picked from today's date,
  the same for everyone: e.g. Marathon, Glass Cannon, shotgun only, more grenades). Reaching wave 5 pays
  200 coins once a day, plus 25 for each day of the streak (up to +250). Each mode keeps its own best.
- Missions (`src/missions.js`): 3 at a time on the main page (kill types, headshots, a gun, waves,
  nights, bosses, crates, turret kills, and quiet play: silent kills, quiet breaks (search 2 cupboards in a
  break without firing a shot) and zombies blown up with fuel drums). Finishing one pays coins and deals a
  harder one. A drum kill also counts as an explosion.
- Camp (`src/camp.js`): the first cabin is your base, upgraded with coins for good, and each piece stands
  on the island: Sentry Turret (shoots nearby zombies), Watchtower (wider night minimap),
  Med Station (heals inside the cabin), Workbench (more starting grenades), Radio (closer supply drops,
  more grenades in them).

Next: upload to CrazyGames (the zip is built and checked by `npm run crazygames`, see below). Phone controls and the iOS project are in (see below and IOS.md).

## Controls (desktop)
WASD move, mouse aim (click the game to lock the mouse), left-click shoot, right-click zoom,
R reload, Shift sprint, Space jump, M map, E door (hold to repair), L lock, 1 / 2 / Q / wheel switch gun,
G grenade, V knife, C or left Ctrl dodge roll, B barricade (between waves), X flare (at night),
F flashlight, N start the next wave, E (hold) search a cupboard, Esc or P pause.
Every key except Esc, 1 and 2 can be moved to another key in Settings > Keys (click an action, press the new
key; a key already in use swaps over; Esc cancels; Reset keys). The prompts and the HUD show the keys chosen.

## Controls (phones and tablets)
Landscape only (portrait shows a "turn your phone" card). Left thumb: the joystick (push to the rim to
sprint). Right thumb: drag anywhere to look; Fire (hold, and drag on it to aim while firing), Aim, Reload,
Jump; Grenade, Switch and a Sprint toggle beside them; Knife and Roll by the fire button; Use and Lock appear
at a door; Build (between waves), Flare and Light (at night) appear beside them when they can be used; Pause at the top;
tap the minimap for the map. Every finger works at once. Settings (on a touch device): look sensitivity,
button size and opacity, stick on the left or right, fixed or under-your-thumb joystick, Aim help (on),
Auto-fire (off) and Vibration (on). Grenade, Flare and Build act when the finger lifts, and a finger that
slides more than 22 px turns into a camera drag, so a look swipe that starts on one of them throws nothing.
Settings > Button layout > Customize shows the buttons over a dark screen: drag one to move it, Smaller and
Bigger (60% to 160%), Hide (not Fire, Pause, Use or the stick), Reset all, Done saves. `?touch` forces the
phone controls on a computer (for testing with a touch screen or DevTools).

## Build and run (PowerShell, CMD, Git Bash, macOS, Linux)
```
npm install
npm start          # builds dist/ and serves it on http://localhost:8000
```
Or step by step: `npm run build` (writes dist/index.html and dist/game.js), then `npm run serve`.
Another port: `npm run serve -- 8080`.

## Checks
```
npm test                    # runs the real game modules without drawing: ground and water, movement,
                            # spawning out of view, a full fight against 8 Walkers, headshots, reloads, bites,
                            # safehouse walls and doors, zombies opening and breaking doors, door repair,
                            # every avatar option, shop prices and upgrades, every zombie type's behaviour,
                            # acid, explosions, the wave table, cards and piercing, every gun, the arsenal,
                            # gun unlocks, pickups, supply crates, grenades, the boss's phases,
                            # modes and daily rules, the daily streak, missions, camp prices and the turret,
                            # graphics presets, the weather picker, lamp flicker, the prop kit, fog limits,
                            # and that props stay off safehouses, doorways and water; every sound recipe
                            # (checked against a stand-in for Web Audio), 3D placement, reload sounds lined
                            # up with the animation, voice caps in a crowd, the music, pooled tracers;
                            # the recordings (one for every recipe, every file there, the bank in budget,
                            # a failed file keeping its recipe, the recorded score following the mood);
                            # Blood off repainting every zombie look without blood;
                            # collision (trunks, turned boxes, narrow gaps without jitter, shapes from built
                            # props, the shore), the flow field round the real forest, spawns all over the
                            # island and their fallbacks, a full wave spawning in full and reaching the player,
                            # the arena checks, zombie pose updates by distance, and the phone controls
                            # (stick, look, three fingers at once, buttons that never turn the camera);
                            # the zombie rig pool and warm-up, far-tree stand-ins, the trail grid; difficulty,
                            # classes, flashlight battery, knife reach, the roll, cover rays, barricades (solid,
                            # nav detour, breaking), flare lure, the objective schedule, haptics; crawlers,
                            # lost arms, the 12 zombie looks, mission outfits, gun skins and the emotes;
                            # the second-chance rules and revive, and the one-time tips; the Playgama
                            # analytics (event names and fields, the performance sample's numbers, pauses
                            # and hidden tabs left out, the version set before the Bridge starts)
```
The same tests also cover the Climber, danger arrows and subtitles, the app save (Capacitor Preferences), the
Howler, weekly mutators, gun mods and melee weapons, the survivor records, key rebinding, the safe grenade
button and the button layout editor.

Browser checks (Google Chrome needed; `CHROME_PATH` points elsewhere): `npm run e2e` builds, serves `dist/` on its
own port and plays through a desktop wave, the phone controls (stick, no overlapping buttons in three layouts,
portrait), the second chance and Retry, endless waves (boss waves 10, 20 and 30 going straight on to the cards and
the next wave, both bosses at wave 30, a bite past wave 10 hitting harder), a supply drop's gun swap, the loot cards
(on a computer and a phone, clear of the buttons), four graphics, camera and screen-size combinations (a wave, and
the app going to the background), an old save, and the newer pieces (the weekly row on a phone main page, the Howler
at wave 20, a danger arrow and a subtitle for a zombie behind you), and the player's own controls (moving and
resizing a phone button, a swipe from Grenade that throws nothing, Grenade moved to T on a computer), the dangers (sleepers, a doorway
boarded up, stragglers, a hound pack) and the packs (a sleeping dog pack waking together, the Firefighter's helmet,
the Alpha's pack running when it dies) the arms (the Crossbow and the Flamethrower in the Armory, a crossbow shot that lets a sleeper sleep, a zombie that
burns to death, a rifle shot that brings stragglers sooner, Slow motion off), the feel (the Alpha's warning howl, the Screamer waking a sleeper, slow
motion and flying coins on the last kill of a wave, the boss name card), fire (a suppressed shot's ring on the map, a shot
fuel drum going up with its neighbour and setting zombies burning, fire walking from one zombie to the next, a crossbow
bolt picked up again, a knife killing a sleeper outright with the silent-kill bonus) and the menu on a phone (one screen,
a locked mode that says what opens it, Run setup, Unlocks that scroll by finger, Settings tabs and a slider dragged by
finger, the stick coming to a thumb, the player keeping speed in slow motion, the guide's six tabs) and the tutorial
(its three steps on a new save, the first zombie on screen within 15 s on a computer and a phone with the line that
says it is coming, the first kill's 50 coins paid once and kept, the island map painted by the time a run starts, Skip
tapped over the phone controls, none on a played save, a quiet break counted), the main page's island map (finished on
the title, the same picture as one painted at once), a browser without WebGL (the loading screen says so),
and the countdown (wave 1 starting by itself after a minute, a 30 s break, a minute before the boss with its banner,
N still starting it sooner, the sound back after a pause and Save and quit), and when the sound starts (none and
nothing loaded in a plain tab before a gesture, the "Click anywhere for sound" hint, a click or a key starting it, the
music with no tap in a portal-like frame with `allow="autoplay"`), and the Playgama analytics with a stand-in Bridge
(the version before `initialize`, run, wave, death and run-end events in `playgama`; the tutorial's step and Skip, Save
and quit, and a performance sample in `telemetry`), each in a fresh browser profile. Chrome runs with
`--autoplay-policy=document-user-activation-required`, as an ordinary tab.
`node tools/e2e.mjs secondChance endless` runs only those. It uses a software renderer, so it checks behaviour,
not frame rates.

GitHub Actions (`.github/workflows/island-outbreak.yml`, in the repository root): on every push or pull request
that touches `IslandOutbreak/` it runs `npm ci`, `npm test`, the build, the browser checks (Linux Chrome) and the
CrazyGames zip check, and keeps the zip as a download for 14 days. On CI the browser checks run with `E2E_RETRY=1`:
a scenario with a failed check runs once more, and if it passes then, the run passes but its summary page lists it
as flaky with the checks that failed the first time. A real failure is listed there too, and the whole browser log
is kept as the run's `e2e-log` download for 14 days (downloads need a GitHub login). The actions are the Node 24
versions (checkout v5, setup-node v5, upload-artifact v6).

CrazyGames build: `npm run crazygames` builds and writes `release/island-outbreak-crazygames.zip` (index.html at the
root, git-ignored) only after checking it against docs.crazygames.com/requirements/technical/: at most 1500 files,
under 20 MB (mobile home page; 50 MB initial and 250 MB total are the hard limits), relative paths only, every file
the page loads is inside, the SDK v3 script, text selection off, and no requests to other sites. Today: 2 files,
about 0.3 MB zipped. Uploading it in the Developer Portal and running their QA tool stays a manual step.

Playgama build: `npm run playgama` builds and writes `release/island-outbreak-playgama.zip` from the same `dist/`:
index.html gets the Playgama Bridge v2 script (`https://bridge.playgama.com/v2/stable/playgama-bridge.js`) as the first
thing in `<head>` in place of the CrazyGames SDK, and `playgama-bridge-config.json` goes next to it. The game finds
the Bridge by itself (`src/sdk.js`, `Platform.kind === 'playgama'`) and then:
- keeps to the Bridge's startup order for JS games: the Playgama page starts as `<html class="pgWait">` (a style in
  `<head>` hides the body), so no loading screen or canvas shows until `bridge.initialize()` is done; `boot()` then
  takes the class off and reports the loading progress with `bridge.setGameLoadingProgress` (0-100,
  `Platform.loadingProgress`), reaching 100 just before `game_ready`;
- sends `game_ready` once the main page is on screen, and reads the device type and the player's name from the Bridge
  (no picture: it would be a file from another site);
- saves only to Bridge storage, never localStorage (one write at a time; saves made meanwhile fold into one);
- starts muted when the platform says sound is off, follows its sound and pause events, and pauses the run when the
  platform pauses it;
- shows Bridge ads only: an interstitial on Retry (no minimum play time of its own there: the Bridge spaces them,
  60 s by default), a rewarded ad for the second chance that pays only on the `rewarded` state; the game's sound is
  off from the ad request until the ad is over (on CrazyGames too);
- starts with Settings > Blood off for a player who never chose (Playgama's QA files blood as sensitive content);
- does not use Esc (in the menus, and the key-change prompt is cancelled by clicking its button again);
- sets `bridge.gameVersion` (`1.0.0-b1`, `GAME_VERSION` in `src/sdk.js`) before `initialize`, so Playgama's error
  reports and events say which build sent them;
- sends its own analytics events (`src/telemetry.js`, through `bridge.analytics.send`; nothing off Playgama, nothing
  from the attract demo), following Playgama's telemetry guide for agents. The Bridge already records the session,
  `game_ready`, `gameplay_30s` and `gameplay_60s` (time after `game_ready`, not after Play), ads and purchases, so
  those are never sent twice. The game's events:

  | Event | When | Data |
  |---|---|---|
  | `tutorial_step` | a first-run tutorial step is done | `step_id` (move, shoot, search), `step_index` 1-3 |
  | `tutorial_completed` | the last step is done | - |
  | `tutorial_skipped` | Skip | the step it was on |
  | `run_started` | Play, Retry or Continue | `mode`, `difficulty`, `class`, `continued`, `first_run`, `first_zombie` (the early walker of a new save's first run) |
  | `first_kill` | the player's first kill ever (once a save) | `sec` (seconds of play in that run), `early` (it was the early walker), `head` |
  | `progression_started` | a wave starts (the wave is the game's level) | `step_id` wave, `step_index` (the wave), `mode`, `difficulty`, `wave_type` (normal, night, horde, boss) |
  | `progression_completed` | the wave is cleared | the same, and `duration_sec` |
  | `progression_failed` | the player goes down (a second chance may follow) | the same, `phase` (fight, or break before the wave), `reason` (the zombie kind that hit last, or acid), `revived` |
  | `run_ended` | the run is over | `result` (died, or quit from the pause menu; `extracted` came only from older builds), `wave`, `duration_sec`, `revived` |
  | `performance_sample` | every 30 s of active play, and at a run's end after 10 s of play | fps average and 10th percentile, frame-time p50/p95/p99/max, frames over 50/100/250/500/1000 ms, active and wall-clock ms, long tasks (Chrome), lost WebGL contexts, `game_version`, `gfx`, `device` |

  Every field is a number, a boolean or a word from the game's own tables (no names, free text or URLs; `clean()`
  drops anything else). The performance sample counts only frames of play on a visible page: pause, menus, the cards
  and a background tab are left out, and so is the first frame after them. The data is read with the Playgama
  console's telemetry tools (`get_game_telemetry_analytics` and the rest), which the owner's agent can call.
Everywhere, a mute button sits on the main page and in the pause menu, and on a phone How to play, the first wave's
banner and Settings name the buttons instead of keys.
The tool checks the rules from wiki.playgama.com/playgama/game-requirements that a build can show: index.html at the
root, Latin file names, under 300 MB, the Bridge script first and loaded normally, a valid config, no CrazyGames SDK,
relative paths, nothing from other sites, the blank page until the Bridge is up, and the Bridge calls in the bundle
(`game_ready`, `setGameLoadingProgress`, storage, sound and pause events, Bridge ads), every recorded sound file the
game loads, and rule 3.3.2 ("Sound synthesized in code ... is not accepted"; sound must ship as ogg or mp3 files):
the sounds and music are now CC0 recordings in `audio/` (see Sound below); the code-built sound is only the fallback
when a file fails. It notes the size before the first frame (the sounds load after the first tap). A draft "Island Outbreak" exists in the Playgama console with the form filled and three covers
(made from the running game, kept in `release/playgama-covers/`) and three uploaded test archives; the latest passed the
Bridge check. Playgama does not offer moderation for this game: review comes through qualification (a public sandbox
page), which is only started on the owner's yes. The Playgama QA Tool's first run led to the small-screen fixes (640 x
640 and 844 x 390, checked by the `smallScreens` e2e) and the nightfall sound fix; its second run passed every check
but sensitive content (blood), and led to the quiet-from-the-request ads, banners timed in real seconds and Blood off
by default there.

## Versions and Android releases (`tools/version.mjs`, `tools/android.mjs`)
The version lives in one place, `package.json`: `"version"` (what players see, major.minor.patch; the first is
1.0.0) and `"buildNumber"` (a whole number that only goes up: Android's versionCode, iOS's
CURRENT_PROJECT_VERSION; a store refuses an upload whose number is not higher than the last).
`tools/version.mjs` writes `src/version.js` (Settings > Game shows "Island Outbreak 1.0.0 (build 1)"), the iOS
project and `package-lock.json` from it; Android's `build.gradle` reads `package.json` itself.
```
npm run version:patch     # 1.0.0 -> 1.0.1 and build 1 -> 2 (also version:minor, version:major); before every store upload
npm run version:sync      # put src/version.js and the iOS project back in step with package.json
npm run android:debug     # release/island-outbreak-<version>-b<build>-debug.apk, to install by hand
npm run android:keystore  # once: makes the upload key (outside the repository) and android/keystore.properties
npm run android:release   # release/island-outbreak-<version>-b<build>.aab (Play Store) and .apk, both signed
```
The Android scripts build the game, run `cap sync` and Gradle with Android Studio's own JDK (or JAVA_HOME /
ANDROID_JAVA_HOME), and print who signed the release (apksigner for the APK). **The upload key**
(`~/.island-outbreak/upload-keystore.jks`) and `android/keystore.properties` (its passwords) are git-ignored and
must be backed up somewhere safe (a password manager or an encrypted drive): every Play Store update must be
signed with the same key. With Play App Signing (the default for new apps) Google keeps the app signing key and a
lost upload key can be reset through Play Console support, which takes days. `android:keystore` never replaces
a key that is there. Uploading to the Play Store stays a manual step.

Testing on an Android phone (not done yet; no frame rate in this README comes from a phone):
1. `npm run android:debug` (or the release APK from `npm run android:release`).
2. Phone: Developer options > USB debugging on; `adb install -r release/island-outbreak-1.0.0-b1-debug.apk`.
   A debug and a release build are signed with different keys, so uninstall one before installing the other.
3. In the game: Settings > Frame rate > Shown, Graphics on Auto. Play to wave 10 at night in a storm with the
   most zombies on screen, and note fps, draw calls and resolution; then the same on Low.
4. Optional: `chrome://inspect` on the computer shows the app's web view (console, performance recording).
Start with the oldest phone you want to support.

Debug links: `?debug=1` shows fps, zombie count and draw calls. `?debug=1&demo=1` lets a bot play.
Add `&prewarm=20` to fast-forward 20 seconds of play before the first frame, `&sim=4` to run 4 updates
per frame, and `&lowq=1` for low graphics. `?debug=1&lineup=1` lines up all 8 zombie models in front
of a close camera (`&near=2` and `&off=1.5` move the camera). `?debug=1&panel=avatar` (or `shop`, `how`)
opens a main page panel. `?debug=1&inside=2.2` starts inside the first safehouse, 2.2 m from the door;
add `&locked=1` or `&open=1`, `&z=3` for 3 zombies outside, `&t=5` to run 5 seconds first, and
`&outside=4` to stand 4 m outside the door instead. `&wave=6` starts a run at wave 6 (with `demo` too).
`?debug=1&cards=1` opens the card picker. `?debug=1&lineup=5&kind=all` lines up one of each zombie type
(`&kind=brute`, `&kind=boss`, `&kind=climber` or `&kind=howler` for one type). `?debug=1&panel=shop&tab=guns` opens a shop tab.
`&mode=nights` or `&mode=daily` starts that mode (with `demo`), `&coins=1500` sets coins, `&campall=3`
builds every camp piece at level 3, `&best=8` sets the best wave (unlocks Nights), `&spin=1.9` turns
the main page camera, and `&panel=camp` opens the Camp panel. `&dead=7` shows the game over screen,
`&pause=1` the pause screen. `&gun=rifle` starts a run with that gun, `&view=first` or `&view=third`
picks the camera (first person is the default; Settings > Camera changes it). Settings > Blood off turns
blood into dust and paints the zombies without blood: their cloth stains turn to grime, skin wounds to rot and
bruises, the bloody mouth and open wounds to shadow. Each look is painted both ways when it is built (one random
number per face for both, so no shape changes) and the switch swaps the colours in place, the zombies already out
there included (`setZombieGore` in `src/zombieModel.js`). With `?debug=1`, `window.__dbg` can place zombies (`spawn('brute', 6)`), hit them (`hit(z, 50, true)`),
stop the waves (`calm()`), step time by hand (`step(10)`) and hold a frame (`frozen = true`). For the
gameplay extras: `melee()`, `roll()`, `build()`, `flare()`, `torch()`, `objDone()`, `gp()` (barricades,
flares, objective, haptics), `blobs()`, `sfx()`, `tips()`, `state`, `kill()` (dies now) and
`revive.ad()`, `revive.coins()`, `revive.no()` (the second-chance card) and `retry()`. `&cls=medic` (or `engineer`, `scout`) starts a run as that class.
For the environment: `&weather=storm` (or `clear`, `mist`, `fog`, `rain`, `dust`) holds one weather for a
run, `&gfx=high` (or `low`, `medium`) overrides the graphics setting, and `window.__dbg` has
`weather('fog')`, `tod(0.5)` (time of day: 0 day, 0.5 sunset, 1 night), `cam([x, y, z], [x, y, z])` for a
fixed camera (`cam()` lets go) and `env.props.spots` (where each checkpoint, camp, campsite and cabin is).

## Promo video and store screenshots (`tools/promo/`, `promo/`)
The videos are filmed from the real game, not drawn: headless Chrome with the GPU plays scripted shots through the
`?debug` API, frame by frame in virtual time, and records every sound the game plays on the way.
```
FFMPEG=/path/to/ffmpeg npm run promo                 # build, then both videos and the screenshots into promo/
FFMPEG=/path/to/ffmpeg npm run promo -- landscape    # only one: vertical or landscape
FFMPEG=/path/to/ffmpeg npm run promo:render          # text or music changed: mix and render the last capture again
npm run promo -- --out somewhere/                    # anywhere but promo/, for a try
```
- `promo/island-outbreak-promo-9x16.mp4` (1080x1920) for Instagram Reels and YouTube Shorts; the call to action says
  "link in bio" and sits above a Reels caption.
- `promo/island-outbreak-trailer-16x9.mp4` (1920x1080) the store trailer; `promo/screens/*.jpg` (1920x1080, no text)
  the store screenshots, frames of the same capture.
- Both are about 24 s: a night horde of every type (runners, walkers, spitters, bloaters, brutes), a hound pack with
  its Alpha rushing the shotgun, scoped headshots, the flamethrower, a fuel drum blast, a wave 10 boss, and an end
  card on the main page's island with the logo. H.264 and AAC at -14 LUFS, the moov first (Playgama wants a
  non-fragmented MP4).
- **To change them, edit `tools/promo/shots.mjs` only**: the shots (where, which zombies, which gun, how the camera
  aims), the cut, the text of each format, the screenshots' frames and the music. Its header says how a shot works.
  A capture takes about 3 minutes a format on a computer with a GPU (both videos about 5 minutes); a change of text
  or music needs only `promo:render` (about 30 s).
- The sound is the game's own: `shim.js` logs every sound start with its gain, pan and rate, and `mix.mjs` plays them
  again at the same times, without the game's music, under a CC0 track from `public/audio` (`music_boss_1.mp3`, the
  boss loop) and a rain bed under the rainy shots.
- The capture plays a seeded save (tutorial done, Blood off, 2500 coins), keeps the player's health and ammo full, and
  sets waves, light and weather from the debug API. Zombie AI is random, so two captures differ a little; the drum
  shot finds its own blast frame for the "BOOM!".
- Needs Google Chrome (`CHROME_PATH`), ffmpeg (`FFMPEG` or on the PATH) and the Impact font (`PROMO_FONT`; Windows
  and macOS have it). The capture's frames and sound logs stay in `.promo-work/` (git-ignored, about 300 MB).
- A thumbnail for each (`thumb.mjs`, `THUMBS` in `shots.mjs`): `promo/thumb-youtube-1280x720.jpg` for the trailer on
  YouTube and `promo/cover-reels-1080x1920.jpg` for the Reel or Short. They come from a still that is filmed but not
  in the videos (`thumb`: every type walking in under the flashlight, the HUD hidden), cropped in, more contrast and
  colour, a dark edge, "CAN YOU SURVIVE?" in Impact and the game's name on an orange tag; the cover's words sit inside
  the 3:4 crop a profile grid shows. `promo:render` makes them again from the last capture.
- The end card plays only its own hits: a page just loaded once fired 33 of the game's sounds at once there.
- A new video adds about 20 MB to the repository each time it is committed: commit the ones that were published.

## Island environment (`src/env/`)
Scenery, light and weather on top of the Island Rush island. None of it touches gameplay: props have no
collision, nothing is added to walkable ground, zombie paths, bullet rays, waves, AI or damage, and the
weather only changes how things look and sound.
- `env/index.js` `Environment`: builds everything once after the island, then `update()` each frame
  (weather, wind, lamps, sun direction and shadow box, prop draw distance). `weatherForWave()` picks the
  weather when a wave starts.
- `env/props.js` places the abandoned island in small stories rather than at random: four military
  checkpoints on the road (booth with a red beacon, boom gate, jersey barriers, sandbag nest, signs,
  floodlight, hedgehogs, barbed wire, a parked jeep or truck, a burning barrel), wrecked and burned cars on
  the road shoulders, streetlights (working, flickering, dying, dark, bent, fallen), broken fences, two
  deserted army camps, campsites left in a hurry (some fires still burning), damaged cabins with smoking
  chimneys and "HELP" painted on, yard clutter and a door lamp by every safehouse, dead trees and dry bushes
  on open ground, weeds growing up around everything. Props keep clear of safehouses, doorways, the camp
  turret and lookout spots, water and steep ground; trees that stood where a big prop is are removed.
  Props are merged into one mesh per 80 m tile (plus one for small debris, drawn closer); dead trees and
  weeds are instanced and use the forest's near/far culling; all signs share one weathered texture.
- `env/kit.js` the prop models (low-poly, vertex-coloured, flat shaded like the island).
- `env/lights.js` lamp, beacon, floodlight, lantern and fire glows (one draw), pools of lamplight on the
  ground (one draw), flames and smoke as GPU particles (one draw each), and a fixed pool of real point
  lights handed to the nearest sources (so shaders never recompile). Lamps come on at dusk and in storms.
- `env/weather.js` clear, mist, fog, rain, storm (heavy rain, wind, lightning and thunder) and dust storm.
  Rain, dust and floating motes are GPU particles in a box around the camera; rain fades out indoors.
  Wave 1 is clear, boss waves bring a storm, no storms before wave 4. Settings > Weather off keeps it clear.
- `env/atmosphere.js` the sun disc and halo, and faint light shafts slanting through the haze by day and
  at sunset (Medium and High).
- `env/wind.js` shared wind uniforms; tree leaves and grass sway in the vertex shader, harder in storms.
- `env/pbr.js` the world's physically based material on Medium and High (`worldMaterial`). What a surface is comes
  from the colour of its part (`SURFACE`, `surfaceOf`: glass, metal, painted metal, rust, car paint, rubber, brass;
  everything else rough), carried as the `pbr` vertex attribute (roughness, metalness) through `merge()` in
  `island/util.js`. The reflections come from a sky gradient made once at start (PMREM, about 10 ms) and add only
  gloss: the ambient light stays the hemisphere light, and rough surfaces get no sheen at all. `setWorldWet` soaks
  the terrain and the props outdoors in rain (puddles from noise on the world position, no textures). Low keeps
  Lambert and writes no `pbr` attribute.
- `env/beams.js` volumetric light (`LightBeams`, `BEAMS`): one instanced draw of open cones, one under each lamp higher
  than 1.2 m, and one cone on the camera from the flashlight toward its target; additive, brightest through the middle
  of a cone (the view through the most lit air), fading at the sides, the far end, into the fog and near the camera.
  A lamp's cone follows its light (`cur`, flicker too); `Environment.update` passes the haze (fog, rain, dust) and the
  flashlight's strength, and sets the motes' beam uniforms (`uTorchP`, `uTorchD`, `uTorchK` in weather.js). Only when
  `GFX.beams` (Medium, High).
- `env/rim.js` the rim light (`RIM` colours per phase of the day, `RIM_U` shared uniforms, `setRimLight` each frame
  before the render, `addRim` patches a lit material's shader, `setRimQuality`: off on Low for all but the zombies).
  A fresnel edge times how much the surface faces the world's up (`rimUp`, in view space); no light is added, so no
  shader compiles again. The zombies' flesh shader calls the same `rimLight`.
- `env/reflect.js` planar reflections on High (`WaterMirror`, `mirrorBody`, `MIRROR`). The sea, the lake and the
  lagoon lie within 0.2 m of one height, so one mirror camera serves them: while the camera is within 140 m of one,
  above it and with it in view, the scene is drawn again from the camera mirrored in that water's plane (an oblique
  near plane cuts off what is under the water), at half resolution, every 2nd frame, without the shadow maps and the
  water; the water reads it through its projection, rippled, tinted blue and stronger at a grazing look. Inland, or
  with the water behind the player or a hill, nothing is drawn.
- `env/quality.js` the Low / Medium / High presets (trees, shadows, draw distances, prop density, lamp
  lights, rain density, smoke, corpses). Auto = Medium on desktop, Low on phones and tablets.
- `src/daynight.js` now blends day, a warm sunset and a cold blue night (sun, sky gradient, fog, clouds,
  water tint, sun/moon direction for the shadows); it changes at the same pace and at the same waves as
  before. Weather can tint and thicken the fog, but never closer than 75 m, so zombies stay visible.

| | Low | Medium | High |
|---|---|---|---|
| Shadows | off | 2048 map | 2048 map, softer, wider |
| Trees and ground cover | 50% | 80% | 100% |
| Optional props (debris, extra wrecks, dead trees) | 50% | 80% | 100% |
| Real lamp/fire lights | 0 (glows only) | 2 | 4 |
| Rain drops | 1200 | 3000 | 5000 |
| Light shafts | off | 5 | 8 |
| Fallen bodies kept | 4 | 10 | 10 |

## The island's zones and Downtown (`src/island/zones.js`, `src/island/city.js`, `src/facade.js`, `src/trim.js`)
The island is cut into zones, each with its own ground, trees, walls and dust, and the north-east has a town. Visual,
except where noted: the town's blocks are solid (like every building), and trunks stop bullets only with Cover On.
- `island/zones.js` the zones (`ZONES`): jungle, Downtown (`city`), farmland, pine woods, dry plains, ash fields
  round the volcano and the coast, with the old wild forest between them. Borders are soft ellipses with noise, so one
  zone grows into the next. The weights are read from an 8 m grid built once (`zoneVec`, `zoneWeights`, `zoneAt`,
  `zonePick`). Per zone: which trees grow and how thickly (`GROWTH`: kinds and weights, `keep`, the ground cover's
  amounts, the leaves' tint), how weathered walls get and the dust a bullet throws up (`LOOK`), and the ground's
  colours (`zoneGround`, `groundColor`; farmland in fields of one crop each, `FIELD`, `fieldKind`).
- The road (`buildRoad` in `island/world.js`): a strip of its own laid on the terrain (`groundStrip`), no longer a
  band of colour with saw-tooth edges. Worn asphalt with a gravel shoulder, a dashed centre line and edge lines in the
  open; a dirt track with two ruts and grass between them in the jungle, the pine woods and the farms (`ROAD`,
  `roadKind`). Each piece lifts by the most the 4 m terrain faces rise inside it (`PEN`), so the ground never shows
  through and the road never floats. The terrain's own surface is `terrain.userData.height` (`terrainSampler`).
  On Medium and High the jungle floor stays damp without rain (`DAMP`, the terrain's `pbr.y`).
- Trees (`island/trees.js`): sixteen kinds, among them kapok and fig with buttress roots and lianas, banana, tree fern,
  spruce, birch, plane, acacia and burnt trunks; each with a near, a lower and a far version (impostor). One Lambert
  material for all of them (`treeMaterial` in `env/pbr.js`): light through the leaves against the sun, the sky under
  the crowns, darker in rain. Trunks have their kind's radius (`TREE_R`); a shot into a trunk shakes leaves from the
  crown (`SURF.tree`), and ash flakes off a burnt one.
- Sun shafts slant through the canopy (`SHAFTS` in `env/atmosphere.js`): all of them under trees in the jungle and the
  pine woods, about half in the open.
- Walls (`trim.js`, used by `buildings.js` and `houses.js`): dirt at the foot of every wall and moss climbing it by
  the zone (`WEATHER`, `weather`, a wall cut in bands by `bandedBox`), roof tiles in rows, gutters and downpipes,
  rain streaks under sills, curtains in some homes, graffiti, air conditioners. A bullet knows what it hit
  (`Houses.hitMat`: wood for cabins and barns, metal for warehouses and containers, concrete for the rest), and its
  impact follows (`SURF`).
- **Downtown** (`island/city.js`, `facade.js`): five streets round Old Flats (`CITY.streets`: two avenues east to west,
  three cross streets), drawn by `buildStreets` in `island/world.js` with the road's strip: asphalt, a dashed middle,
  zebra crossings before each crossing, pavements of slabs with kerbs. Along them 27 closed blocks and 3 open shops
  (`CITY_BLOCKS`: template, place, facing), a fixed site (`fixed`, `grid` and `noLand` in `SITES`: every part stands
  where the table puts it or is skipped, and no run lands there). A block (`block12` to `block30`, 3 to 6 storeys) is one
  solid box to bodies and shots; its look is `blockGeometry`: a weathered core, cornices, a shop storey of glass,
  shutters, dark doorways or boards under a fascia and signs, windows on every face (some lit, broken or boarded; Low
  skips the back), sills and streaks, a fire escape, graffiti, a parapet, a stair hut, a water tank, AC units and a mast.
  All blocks of an 80 m tile are one mesh, and their glowing parts (lit windows, signs) one more (`GLOW`, brighter at
  night: `setCityGlow`). Boxes are written straight into arrays (`boxPart`, `boxAt` in `island/util.js`; `part()` uses
  the same path for plain boxes). In `env/props.js`: lamps every 24 m, traffic lights at the crossings, 18 wrecked cars
  and 2 buses in the lanes, bus stops, hydrants, bins and planters, a checkpoint at each end of the north avenue, and
  litter (not solid). No prop or tree stands in a street (`onStreet`, `Houses.treeBlock`).
  From farther than `CITY_LOD` (main.js: 80 m on Low, 120 on Medium, 170 on High) a tile draws its far version (`FAR`
  from `blockGeometry`: the core, cornice, fascia, one glass pane per storey and face, the parapet and the stair hut,
  about 7% of the near triangles). Before, Low drew the whole of Downtown's detail 250-300 m away from Pine Hollow.
- **The zones' own things** (`env/props.js`, after the rest, with their own random numbers, `rng(50505)`, so no
  other prop moves): fields on the farmland (rows of cabbages, wheat and potatoes on a ridge, or ploughed earth; a fence,
  bales, a tractor, a scarecrow), a windmill in every farm and dry region (a 9 m lattice with a tail vane and a tank, two
  blades missing), a logging camp in every pine region (a shed, log piles, a trailer, stumps, planks), jetties on the
  coast where the water is deep close by (a deck on posts, a bollard, a moored boat, an upturned boat on the beach),
  steam vents in the ash fields (a rock ring, a crack, smoke and sometimes fire) and billboards along the road
  (`boardOk`: both posts on the ground, the board facing the road). Counted in `props.stats.zones`; in Node: 4
  windmills, 6 fields with 323 rows, 9 bales, 5 tractors, 5 scarecrows, 2 camps, 3 jetties, 3 boats, 7 vents and 5
  billboards. Crops stand under 0.34 m (below `BAND`), so the fields are not solid; a jetty's deck and posts stand in
  the water (their `taken` entry says `water`).
- **What a bullet hits on a prop.** A part remembers its colour (`userData.hex`, `part()` in `island/util.js`), and
  every solid shape of a prop gets a material from it (`shape.mat`, `impactOf` in `env/pbr.js`): glass for a car's
  windows, metal for its body, wood for crates and planks, concrete for barriers; weapons.js throws that impact.
- **A trunk under a prop is gone too.** `clearTrees` hid the trees that stood where a prop went, but their trunks stayed
  solid and invisible; now it takes them away (`Colliders.removeTreeAt`).
- **Trunks never stand a body's width apart.** A trunk is added with `Colliders.addTrunk`: a tree that would leave a
  gap under `TREE_GAP` (0.75 m) to another trunk is left out (after its every random draw, and it still counts, so no
  other tree and no plant of the ground cover moves): 394 of the 7,200, so 6,806 stand, the most in the thick pine woods
  and jungle.
  A hound pushed into a 0.52 m gap between two spruces stayed wedged in one. Filling such gaps instead made pockets that
  trapped hounds for the rest of a wave.
- **The road is laid where the trail cut it** (`ROAD_FIT` in `island/world.js`). The old coaster's height decided
  before, so about half of the carved road had no strip and the strip broke into shards at the bridges' ends (over the
  marsh and the river the trail runs on decks that were never built). Now a 2 m piece is laid where the ground was
  carved to the trail (`getTrail`, `nearestCourse`), with no step of over 0.55 m across it and in runs of 3 or more:
  13,700 triangles against 6,900, and 99% of the strip within 0.10 m of the ground (0.33 before).
- **The sea's edge.** The foam was laid 1.5 m out from `shoreZ`, where the sand is still 1.4 m above the sea, so it was
  never seen. It now follows the water's real edge (`waterZ`, about 11 m further out), on the wet sand and just over
  the water, in two broken bands that wash in and out; the waves calm down near the beach (`SEA_CALM`), so the edge
  stays where the foam is (and the jetties' moored boats show). A splash throws rings on the water (`IMPACT.ripple`).
- **Loading.** The props are placed faster: a piece is turned and moved on its arrays (`moveY`), `taken` is a 16 m
  grid, solid shapes read the positions directly, `Ground.depth` asks `floorAt` once, and `Houses.floorAt` has a 16 m
  grid. In Node the props take about 240 ms with every new thing, against about 254 before them.
  The zones, Downtown and the rest first made loading about 12% longer in Chrome (4.54 s against 4.05 s). These came
  back without changing what is built (each checked with a hash of the geometry, or the answers at millions of points,
  against the code before): the zone weights are worked out on arrays (`rawWeights`, 49 to 19 ms in Node); the road and
  street pieces are laid without arrays (`groundStrip`); Downtown's boxes are plain arrays that go straight into the
  merge (`boxLite`, `boxArrays` with a flat table and each colour's linear value once); `Houses.blocks` answers from a
  16 m grid (`blockCell`, up to `BLOCK_M`) and `onStreet` says no at once outside the streets' box; the course's lookup
  grid skips the cells with no sample near (a summed-area table) and reads its buckets ring by ring (`finishCourse`);
  the track's `nearest` reads a flat table (2.3x faster); the trail's flyover search reads 16 m cells instead of every
  pair, and `trailCarve` a flat table and the bank's sine per sample (`getTrail` about 45% faster); the foam finds the
  water's edge in 2 m strides once per x, and each row's height once. Measured in Chrome with the GPU on battery, 12
  loads each in turn, the first 3 left out: 3.73 s against 3.71 s on the old build (`dddd258`), within the runs' noise.

## Player character (`src/survivorModel.js`, `src/player.js`)
Looks only: movement, aiming, shooting, health, damage, weapons, zombies and waves are unchanged
(`npm test` replays 600 frames of walking, strafing, sprinting, jumping and wading against the old
movement code and expects zero drift).

**Model.** About 1.8 m tall. Combat shirt with rolled sleeves, chest rig or plate carrier with magazine pouches,
shoulder straps, belt with utility pouches and a knife, drop-leg holster, knee pads, cargo pockets, laced boots with
soles and gloves. Each bone is one merged, vertex-coloured mesh (13 meshes, one shared `MeshStandardMaterial`), cached
per look, so dressing up and rebuilding the avatar is cheap.

**A real person's face and body** (`src/survivorHead.js`, `src/meshKit.js`). The head is one smooth shell shaped
from an even sphere (an icosphere, so the hairline and the beard's edge have no steps): cheekbones, a brow ridge, eye
sockets, a jaw and chin that follow the face shape (oval, round, square, long, angular). On it: eyes with an iris in
the chosen colour and eyelids, a nose from one lofted shape with wings and nostrils, lips that curve with the face,
ears with a rim, a lobe and a hollow, and brows. The hair is painted on the scalp under every style, so no skin shows
at the hairline; long hair falls to the shoulders, the ponytail curves and has a tie, beards and stubble follow the
jaw. The torso is lofted from rings (chest, shoulders, waist), the arms have a deltoid and the legs a thigh shape.
Body type A and B (B is narrower at the shoulders, with a softer face) work with every option. `TRI_BUDGET`
(19 000) is the most one survivor may have; the default look has about 13 200, the heaviest about 17 800 (checked
in `npm test`). The head has its own cache, keyed by what it is made from, so a new top, trousers, boots or camo
reuse it. Measured in Chrome with the GPU on a fast computer: a new outfit builds in 30-40 ms, a new face, skin or
hair colour in about 80 ms (the old survivor took under 10 ms); the main page still draws at 60 fps; the page loads
about 0.4 s slower (median of 13 loads, 3.7 to 4.1 s; the loads vary by 1-3 s). Not measured on a phone.

**Eyes.** The eyelids blink every 2.2 to 5.8 s (`BLINK` in `src/player.js`), shut when the survivor dies, and on the
main page the eyes glance about now and then. In first person nothing of this is drawn.

**The editor.** Body: body type, build, skin. Hair and face: face shape, eye colour, hair, hair colour, face. On the
Hair and face tab the camera comes close to the face (`FACE_CAM` in main.js) and the flashlight on the camera dims
so the face is not washed out; the other tabs take it back.

**Rig.** root (feet) > body > hips > legs > knees, and body > spine > head and arms > elbows > fists.
The gun sits on `gunMount` in front of the chest. Both arms reach it with two-bone IK: the firing hand
on the grip, the support hand on the foregrip, the pump or under the pistol, or wherever the reload
takes it (`GunAnimator.left`, shared with the first-person view). The test checks that both fists stay
within about 1 cm of the gun for every gun in the hip, aim, sprint and reload holds.

**Animation layers**, each a smoothed weight so poses blend instead of snapping:
| Layer | What it does |
|---|---|
| Breathing | chest rises, gun drifts a little; on the main page the head looks around |
| Walk / run / sprint | stride from the real velocity (forward, backward, sideways), knees fold on the swing, step bounce, lean into sprint and strafe, hips and chest counter-twist |
| Jump and landing | one knee up going up, legs reach coming down; a landing spring bends the knees |
| Holds | per gun: hip, aim (rifle and shotgun to the cheek, pistol in both hands), sprint (long guns across the chest, pistol down), reload (gun tilted up), lowered, relaxed (main page) |
| Recoil | a spring kicks the gun back and up, harder for the shotgun and rifle |
| Reload | the gun's moving parts plus the support hand's path (pouch, magazine, charging handle, shells into the shotgun) |
| Switching | the old gun goes down, the new one comes up (the new gun is live at once) |
| Hurt | a flinch to a random side |
| Death | knees buckle, then a fall onto the back; in first person the view drops to the ground and tips over, and the hands go |
Crouching is not part of the game's movement, so there is no crouch pose.

**Cameras.** Third person: same controls, distance and shoulder offset. The height follows smoothly
through jumps and steps (the aim stays exact). Hills behind the player now push the camera in like
walls do; it pulls in at once and eases back out. If it is squeezed closer than 1 m, the avatar is
hidden so the back of the head does not fill the screen. First person: the hands and gun, a small dip on landing,
no extra shake. The hands have a rounded palm, fingers in three joints, knuckles, nails, a thumb, a wrist strap and
the sleeve's hem; they take the outfit's colours: fingerless gloves leave the fingertips bare, tactical gloves cover
them, no gloves show the skin.

**Outfits.** New slots: camo (woodland, desert, urban, tiger stripe, night), vest (chest rig, plate
carrier), backpack (day pack, rucksack, radio pack), gloves (fingerless, tactical, none), vest colour,
plus new options: combat shirt, field jacket, combat trousers, boonie hat, headset, scar, face paint,
shemagh, goggles. Ready-made outfits: Island survivor, Scavenger, Hunter (survival); Ranger, Desert
patrol, Night ops (military). An outfit only dresses you; the pieces you do not own appear in the
editor's existing buy bar and are bought with coins through `buyOutfit` in `src/shop.js` like any other
outfit (no new currency). Saves from before keep their look; the old backpack extra becomes the day pack.

## Sound and combat feel (`src/sfx.js`, `src/audio/`)
Presentation only: gun damage, fire rate, recoil (the camera kick), ammo, reload times, zombie health, AI and
waves are untouched. `src/weapons.js` changed in one line (a bullet stopping in the ground or a wall calls
`fx.impact` instead of a plain burst; the same random roll decides when).

- **Sound after Save and quit**: the pause menu silences the game (`sfx.suspend(true)`); Save and quit from it now
  brings the sound back on the main page and at the next run (`soundBack` in main.js). Before, the sound stayed off
  for the rest of the visit, which showed as "Endless Nights has no sound" when the next run was in that mode.
- **Recorded sounds** (`public/audio/`, 191 MP3 files, 2.7 MB): every sound and the music are recordings
  dedicated to the public domain (CC0): Kenney's impact, interface, RPG, sci-fi and jingle packs, The Free Firearm
  Sound Library, and CC0 uploads on OpenGameArt; every file's author and page is in `SOUND_CREDITS.md`.
  `tools/audio/build.mjs` cuts, trims and mixes them (the guns and the explosion get the game's own outdoor reverb
  tail and echoes), makes the loops seamless, and writes the files, `src/audio/recorded-list.js` and the credits;
  `tools/audio/sources.json` pins each source file (mirror, path, SHA-256) and `tools/audio/fetch.mjs` downloads them
  (`node tools/audio/fetch.mjs`, then `FFMPEG=<ffmpeg> node tools/audio/build.mjs`; ffmpeg needs libmp3lame).
  Once the sound starts the game fetches and decodes them six at a time, the sounds of the first seconds of play first,
  at the rate each needs (16-32 kHz), into the bank: about 11.7 MB decoded on a computer, 10.1 MB on a phone (two
  takes each). This meets Playgama's rule 3.3.2 ("Sound synthesized in code ... is not accepted").
- **When the sound starts** (`soundEarly` in main.js, `Sfx.early`): as soon as the main page shows, the game tries to
  start the sound. Where the browser lets a page play sound by itself (a portal that opens the game in a frame with
  `allow="autoplay"` after the player's click on its page, an app's web view, a site the player often plays on), the
  main page's music starts with no tap. A plain browser tab plays no sound before the page gets a tap, click or key,
  whatever the page does (Chrome's and Safari's rule): there the try is closed again at once, a hint says "Tap
  anywhere for sound" ("Click" on a computer) for 5 s, and the first tap, click or key anywhere starts the sound (a key
  did not before). Not tried on an iPhone or iPad (older iOS starts only sound made in a tap) or with the sound off. A
  context made during an ad or the pause menu starts quiet. The `autoplay` e2e checks a plain tab (no sound and nothing
  loaded before a gesture, the hint, a click, a key) and a portal-like frame (the music with no tap in the game).
- **The fallback** (`src/audio/synth.js`): the original procedural recipes stay. A sound plays its recipe live until
  its recording is in; if a recording is not in within 4 s of the first tap its recipe is baked meanwhile and the file
  replaces it when it comes; and a sound whose files fail (a blocked download, a decoder that refuses them) keeps its
  recipe for good. The interface sounds keep their old tones the same way, the wind and the flamethrower their live
  noise, and the music its generative score (below), so the game never goes silent. The `sound` e2e checks both ways.
- **Procedural recipes**: made in `src/audio/synth.js` from oscillators, filtered noise, a soft clipper, generated
  reverb tails and echoes. 61 recipes, 2-5 variations each, rendered into buffers with an OfflineAudioContext
  (about 11 MB at 24 kHz) when a recording fails. Each gun has its own
  layers: pistol (sharp crack, slide), shotgun (deep boom, long tail, pump after every shot), SMG (tight high
  bark, short tail), rifle (supersonic snap, rolling echoes). Also: magazine out, drop, pouch, in and slap;
  slide pull and release, slide lock on the last round; charging handle; shotgun shells one by one and the
  pump; dry clicks per gun; holster and draw; low-ammo ping; impacts on flesh, heads, the boss's plates,
  dirt and wood; hit ticks, headshot ring, kill thump; zombie groans, runner screams, brute and boss
  growls, spitter and bloater gurgles, attack snarls, death groans, footsteps (heavy for the brute and the
  boss); boss roars; explosions; grenade pin, throw and bounce; the player's steps on grass, safehouse floors
  and water, jump, landing, hurt grunt, low-health heartbeat; rain, wind, surf, night crickets, thunder.
- **Foley timing** (`src/audio/foley.js`): reload sounds are cues on the reload's progress, the same
  progress the animation in `viewmodel.js` uses, so they stay in step when upgrades or cards speed the
  reload up, and stop when a switch cuts the reload short.
- **Spatial audio** (`src/audio/spatial.js`): world sounds take a position; each voice gets a gain, a
  low-pass (distance and behind-the-head) and a stereo pan. The ears sit at the player's head and face the
  camera's way, so first and third person sound the same. Zombie voices carry about 42 m (the boss 70 m),
  explosions 160 m.
- **Mix**: master (volume, mute) into a limiter, fed by effects, ambience and music buses. Voices are capped
  per sound (e.g. 5 zombie steps, 4 voices, 4 shots) and 32 overall; the oldest, least important one gives
  way. Indoors the weather is muffled.
- **Music** (`src/audio/music.js`): the recorded score (`Score`) has one CC0 loop per mood: "A Lurking Evil" by
  congusbongus on the main page and between waves, "Tension" by Tsorthan Grove in a wave (a little louder with
  zombies close), "Basilisk Boss Battle Loop" by beardalaxy for the boss, and quiet once you are killed. Loops
  cross-fade and come back where they left off; only the loops in use stay decoded (one on a phone, the file's bytes
  kept to decode it again), at 22 kHz (16 kHz on phones). A missing wave or boss loop falls back to a calmer one.
  Until the first loop plays, or for good if the calm loop cannot load, the original generative score plays: drone,
  pad and an A minor progression, a pulse in a wave (more with zombies close), a heavier beat and stabs for the
  boss. The levels of the recorded loops, wind and flame are matched by loudness (RMS) to what they replace.
- **Settings > Audio**: Sound on / Muted, Master volume, Music, Sound effects, Ambience. Saved in the save
  (`vol`, `musicVol`, `sfxVol`, `ambVol`); older saves get the defaults (100%, 60%, 100%, 80%).
- **Effects** (`src/effects.js`): tracers are glowing streaks that fly to where the bullet stopped (rifle
  long and bright, shotgun short, SMG every other round); the third-person muzzle flash is a star sprite
  sized per gun; bullets in the ground throw dirt chips and dust and leave a fading hole, in walls
  splinters. All pooled. A particle near the eye is drawn smaller and not at all within 0.4 m (`NEAR`): before, the chips of a
  close shotgun hit that flew at the camera showed as big squares over the crosshair. The flamethrower's jet keeps its size.
- **First-person feel** (`src/viewmodel.js`): the SMG shakes in the hands while it fires; rifle and
  shotgun twist a little on recoil. Looks only.
- **HUD** (`src/hud.js`): hit markers for body, headshot (orange, larger), kill (red, larger), boss
  (purple, and the boss bar flashes); a kill line under the crosshair with the coins it paid, "Headshot" and
  a streak counter; red arcs that point at what hurt you; a roll of under 2 degrees when hurt (off with
  Settings > Camera shake); the ammo counter ticks with each round, shakes on a dry fire, and the weapon
  panel slides in on a switch. Reduced motion is respected.
- **Big moments** (`src/main.js`, `SLOW`): the last kill of a wave slows the world to 30% for a moment and eases
  back over 1.3 s; a boss kill slows it to 25% for 1.8 s. When a boss rises, black bars slide in at the top and
  bottom and its name comes up large in its own colour with the wave and its tip ("The Abomination"), for 3 s, with
  a roar and the world at half speed for a beat; the wave's banner gives way to it. Coins from a kill fly from the
  zombie to the coin counter (1 to 3 coins, at most 9 in the air), which pops as they land. With reduced motion the
  coins do not fly and slow motion goes no lower than half speed. Nothing waits on these: the game never stops.
  A headshot kill with a gun that is not automatic stops the world for 45 ms (at most once every 0.8 s), so the
  shot lands hard; the player is never stopped or slowed below 80%.
  Settings > Slow motion: Off turns off the slow motion and the stop (the boss card still shows).

## Phones, collision, zombie paths, arena and performance
Gameplay numbers are unchanged (weapons, zombie stats and AI, waves, missions, economy, upgrades, saves).
- **Phone controls** (`src/touch.js`, touch HUD in `public/index.html`): Touch Events with one control per
  finger (iOS Safari, WKWebView and Android). Safe areas (notch, Dynamic Island, home bar) come from
  `env(safe-area-inset-*)`; the page cannot scroll or zoom. On phones the HUD moves: health at the bottom
  centre, the gun and ammo by the map. New settings are saved with defaults, so old saves load as they were.
- **Collision** (`src/collision.js`): solid shapes kept apart from the meshes in a 4 m grid: tree trunks
  (circles sized per tree type; leaves are never solid), and boxes or circles made from every part of a
  built prop or landmark that reaches between knee and head height (vehicles, checkpoint booths, barriers,
  sandbags, crates, tents, fences, rocks, ruins, lamp posts). Litter, roofs and lamp heads are not solid.
  The player and the zombies are pushed out of shapes in three passes (no jitter in corners) and never into
  deep water; houses keep their own walls and doors. There are no stairs or upper floors in the game.
  `window.__dbg.solidsView(x, z, r)` draws the shapes near a point.
- **Zombie paths** (`src/nav.js`): one flow field (1 m cells, 144 m across) round the player, or round the
  door of the house the player is in, rebuilt when the goal moves 1.5 m (at most 4 times a second, about
  2 ms). A zombie that sees its goal walks straight at it as before; one whose way is shut by a trunk, a
  vehicle, water or a wall follows the field, even right behind the wall (it used to push on a wall within
  2.5 m of the player). Barricades are not walls in the field but cost `BARRICADE_COST` (24 m) to pass, so a
  room boarded up from inside still has a way in: the dead come round to the boarded doorway and claw at the
  planks, not at the walls (before, a sealed room had no route at all, and they piled on the nearest wall). A
  zombie trying to walk but stuck in one place for 8 s more than 20 m away rises again at a fresh spawn point.
- **Spawns** (`findSpawn` in `src/zombies.js`): dry, out of houses and solid things, 1.6 m from other
  zombies, joined to the player by the field, preferably out of view. Fallbacks in order: a wider ring, the
  arena's checked spawn points, the nearest free spot. If all fail the zombie stays queued and is tried
  again, so a wave always spawns its full count.
- **Arena** (`src/arena.js`): the ground round the home safehouse is measured, not redrawn (open ground in
  the 5..25 m ring, a clear doorway, approach directions, cover, spawn points per compass sector), and the
  tests fail if it falls short of `ARENA_RULES`. The game logs the numbers as `[arena]` with `?debug`.
- **Performance**: zombies past 24 m work out their pose every 2nd frame, past 40 m every 3rd (never while
  attacking, flinching or as the boss), and skip the jaw mesh past 28 m. With Graphics on Auto the
  resolution follows the frame rate (down after 2 s under 26 fps, back up after 5 s over 50 fps, between the
  preset's own resolution and 0.75); a chosen preset (Low, Medium, High) keeps its resolution. Auto picks
  Low on phones and tablets. Measured in a software renderer: about 200 draw calls with no zombies and 12
  more per zombie in view (phones keep at most 20 zombies alive). Frame rates on real phones have not been
  measured: see IOS.md.
- **Zombie draw calls and pool** (`src/zombieModel.js`): each zombie is one skinned mesh (one draw call),
  built from a shared geometry per type and look. A zombie that is gone hands its rig back to a pool and the
  next one of that look reuses it. Every type and look (12 types, 12 looks) is built before play, as many as
  fit in 6 ms a frame on the main page and, if Play comes first, one every 8th frame between waves, never in a
  frame already slower than 1/24 s (it was one every 3rd frame, a stutter while walking about). A look takes 3-8 ms
  to build on a fast computer; its vertex key is a number now, not text (25% faster, the looks unchanged).
  The Walker's skin of 2026-12-29 (its own shader, the baked folds, finer head, teeth and eyes) brings a walker look to
  4,120-4,590 triangles from 3,120-3,570 and its build to about 20-28 ms from 12-17 in Node; measured in Chrome with the
  GPU against the old build, 36 walkers in view, the median frame was 21.7 against 21.4 ms by day and 19.4 against 18.2
  at night (medium), 11.4 against 11.7 and 11.1 against 11.4 on Graphics Low, and loading 4.16 against 4.09 s (all
  within the runs' noise; no phone measured).
  Every type's skin and the world's materials (2026-12-31): a look now has 4,150-4,960 triangles (the Abomination
  5,630, hounds unchanged) against 3,170-4,020 on main, and 3,340-4,240 on Graphics Low. All 144 looks build in about
  5 s in Node against 3.3 s (they are built on the main page, a few each frame). Measured in Chrome with the GPU against
  main, 36 walkers in view: Graphics Low 15.5 against 15.3 ms by day and 15.4 against 15.1 at night (within noise);
  Medium 22.9 against 20.7 ms (about 10% slower: the denser bodies; the skin's noise is 0.6 ms of it). The world's
  physically based material costs nothing measurable (23.2 against 23.3 ms by day with it off and on). Loading was
  5.2-5.8 s against 5.1-5.6 s (within noise). No phone measured.
  Planar reflections (High only), measured in Chrome with the GPU on the same page with the mirror drawn and not: at the
  lake's shore 15.1 against 11.8 ms, on the beach 14.7 against 12.3 ms, inland (Pine Hollow, the lake out of view) 15.9
  against 15.9 ms.
  Rim light (2027-01-01), the same build with the rim and without it, 36 walkers in view, interleaved, median of 3:
  Low 8.8 against 9.1 ms by day and 9.3 against 9.0 ms at night, Medium 18.4 against 17.9 ms by day and 18.4 against
  18.4 ms at night (within noise); loading 2.8 and 3.1 s either way. No phone measured.
  Volumetric light and impacts (2027-01-01), against the build before them, 36 walkers and 30 impacts in view, median
  of 3: Low 12.1 against 12.0 ms by day and 11.8 against 11.9 ms at night, Medium 18.8 against 18.6 ms by day and 18.9
  against 18.4 ms at night (the flashlight's beam); loading 4.9-5.3 s against 5.3-5.4 s. Facing a lamp in mist with the
  flashlight on, the cones and the beam shown and hidden on the same page: Medium 14.5 against 14.0 ms, High 16.7
  against 16.7 ms. No phone measured.
  The island's zones and Downtown (2027-01-02), against `dddd258` (the build before them), nine views (Pine Hollow,
  two in Downtown and its shops, the farms, the jungle, the pines, the coast, the road), day and night, each build in
  turn, median of 3, the pixel ratio 1 at 1280 x 720, no zombies; the laptop was on battery, so single runs spread by
  up to 4 ms. Average of the views: Low 8.29 against 7.95 ms (+0.34), Medium 15.51 against 13.88 (+1.6), High 19.22
  against 17.85 (+1.4). Outside Downtown Low is within about 1 ms either way (the coast 8.1 against 9.1-9.8, Pine
  Hollow 8.6 against 7.3). Downtown stands where the old build had open fields: there Low is 8.5 against 7.1-7.6 ms
  (its near version only within 40 m on Low, `CITY_LOD`), Medium 12.6-19.8 against 10.2-12.4, High 15.2-21.5 against
  13.2-16.6. Taking Downtown's shadows off on Medium changed it by under 1 ms, inside the noise; what costs there is not
  found yet. Loading: 3.73 against 3.71 s (12 loads each, the first 3 left out). No phone measured.
  The bodies of 2026-12-28 (smooth shapes, claws, teeth, growths) have about 3,100-4,100 triangles a look against
  1,000-1,600 before (the Abomination 4,900 against 1,600; a hound 1,200 against 1,000), but fewer vertices (smooth parts share them: a walker 2,611 against 3,348). All 144 looks build
  in 2.2 s in Node against 1.5 s before (about 15 ms a look against 10). Measured in Chrome with the GPU on a fast
  computer, 36 zombies in view: 62-74 fps uncapped either way (median frame 12.6-14.5 ms after, 13.2-14.8 ms before);
  loading to the main page 3.5-5.3 s after, 3.7-4.6 s before (8 loads each). With hounds, climbers, screamers,
  firefighters, the Abomination and the Howler (36 in view): 79-99 fps after, 68-108 before; the slowest 5% of frames
  18-28 ms after, 15-32 ms before (noisy; perhaps a little slower). `game.js` grew 19 KB (8.8 KB gzipped);
  no images or libraries were added. Not measured on a phone.
- **Shaders before the main page** (`prewarm` in main.js): while the loading screen is up, the island's shaders are
  compiled (`compileAsync`, at most 4 s); one zombie of each type and the hands with the pistol and the saved gun
  follow two frames after the main page shows (they used to hold the loading screen too). They used to compile in
  the first frames of play, 0.3-0.45 s stuck on a fast computer. No audio context is made while
  loading: one made at load ran from the start in headless Chrome on Linux, a page took twice as long to load there,
  and CI's browser checks timed out (the main page's try above comes after loading, and is closed at once where the
  browser holds the sound). A frame's time step is never negative (after a card or Resume the clock could run back a
  moment).
- **The minimap's island picture** (`MiniMap.bake` in `src/minimap.js`) is painted on the main page a few rows a
  frame (4 ms, or a quarter of a slow frame, at most 60 ms), not during loading, where it took 0.8-1.1 s on a slow
  device; Play paints what is left at once. With the shaders above, measured in Chrome with the GPU against the build
  before (median of the loads): 3.5 to 3.3 s on a fast computer, 14.3 to 12.7 s with the CPU 4x slower and
  10 Mbit/s. The zombies' and hands' shaders compile just after the main page shows: the menu may stall a moment
  there, and a Play before they are done meets the old first-frame stall at worst.
- **No WebGL**: when the browser cannot make a WebGL context (an old browser, hardware acceleration off, some
  emulators), the loading screen says so and what to try (`noWebGL` in main.js), in place of a bar that never fills.
- **Sound memory**: phones and tablets keep 2 takes of each sound instead of up to 5: 10.1 MB of decoded
  recordings against 11.7 MB on a computer (`npm test` keeps both under budget; the browser check measured 11.7 MB),
  plus one music loop (at most 4.8 MB at a phone's 16 kHz).
- **Blob shadows**: soft round shadows under zombies, corpses and (when the preset draws no real shadows)
  the player, all in one instanced draw call.
- **Far trees**: past 140 m each tree is drawn as a 30-42 triangle stand-in (canopy spindle and trunk, the
  same size and colours), saving 40 000-120 000 triangles a frame in wide views.
- **Start-up**: the trail is finished with an 8 m grid instead of a full scan (same result). Load stages are
  logged as `[load]` with `?debug`; in headless Chrome on a PC, loading went from about 1.4 s to 0.8 s.
- **Less garbage per frame**: house walls are tested with plain loops (no arrays or generators per box), every
  zombie gets all its fields at birth, and the zombie spacing loop is indexed, so a crowd makes far less work
  for the garbage collector.
- **Frame rate overlay**: Settings > Frame rate > Shown shows fps, draw calls, zombies and resolution while you
  play (on any device, without `?debug`).
- **Apps**: inside the iOS or Android app the CrazyGames SDK is not loaded (no network, no ads; saves stay
  in local storage); the run pauses and saves when the app goes to the background, and sound comes back on
  the next tap. iOS project, icons and the release checklist: [IOS.md](IOS.md).

## Gameplay and character extras (`src/gameplay.js`, `src/haptics.js`)
Everything that changes the balance is a setting, and the defaults keep the game as it was: Difficulty
Normal, Class None, Cover off, Flashlight battery off. Old saves load with these defaults.
- **The main page** (`src/menu.js`): three mode cards (Classic, Endless Nights, Daily) show the best wave or
  today's progress; a locked card shows what opens it ("Reach wave 6 in Classic") with a bar, and a tap on it
  says so instead of doing nothing. Under them a Run setup row shows the difficulty, class and weekly twist
  chosen for the next run and opens the Run setup sheet (difficulty cards with health, damage and coins; class
  cards; the weekly challenge On or Off, or what opens it). A "Next unlock" line names the nearest thing still
  to open, with its bar, and opens the Unlocks sheet: every mode, gun, gun skin and outfit with what opens it
  and how far along you are ("Buy now" when a gun is affordable). Six tiles (Loadout, Armory, Upgrades,
  Survivor, Camp, Missions; the Armory shows Buy when a gun is affordable) and three round buttons by the
  profile (Daily rewards with a dot when one is waiting, Settings, How to play). Arrow keys move between the
  mode cards. On a short phone screen everything fits on one screen; the menu column scrolls by finger when a
  screen is shorter still. In Daily, Difficulty is locked to Normal.
- **Settings** has four tabs: Game, Controls, Sound and Display. Every slider has - and + buttons beside it and
  a filled track that a finger can drag. Button size goes from 80% to 130% and opacity from 30% to 100% (the
  old sliders ran 0 to 100 against those values, so a drag could make the buttons tiny or invisible; old
  saves are clamped back into range).
- **Moving** (phones): a thumb that lands more than 1.5 stick widths from the stick moves the stick under it, and
  a thumb that slides past 1.25 widths drags the stick along, so the stick never "loses" a thumb that drifted.
  In slow motion the world slows but the player keeps 80% of full speed or more, and a hit-stop never stops the
  player: moving and aiming never feel stuck. The hit-stop is for guns that are not automatic only, at most
  once every 0.8 s.
- **Tips** (`src/tips.js`): short hints during play, each shown once per save and never two within 12 s or over
  another message: shooting (first run), the knife (a zombie at arm's length), the roll (below 60% health) and
  grenades (5 zombies within 10 m), and a fuel drum (the first time one is aimed at with the dead near it).
  After a run without a class, the results suggest one (once). Settings > Tips turns them off.
- **First-run tutorial** (`Tutorial` in `src/tips.js`): on a new save the first landing shows a card under the
  wave box with three steps, each done by doing it: walk 5 m (the player's own keys, or "drag the left stick"),
  fire a shot, search a cupboard (the yellow marks on the map). Then the first wave's minute starts: "The first
  wave comes in 1:00 ... or press N to bring it now" (or "tap Start wave"). A new save's first run also gets one walker
  rising in front of the player 5 s in (`FIRST_ZOMBIE` in `src/gameplay.js`, `findAhead` in `src/zombies.js`), on screen
  left of the gun and on a phone right of the stick, so the first zombie shows within 15 s of Play and the Shoot step
  has a target; it is not part of wave 1. As it rises a line says so: "A zombie is coming! Click to shoot it." (on a
  phone "Tap Fire to shoot it"). The player's first kill ever pays 50 coins more, with the coin sound, a buzz on a phone
  and "First kill! +50 coins" (`FIRST_KILL` in `src/gameplay.js`, once a save: `save.firstKill`, which an old save with
  a kill or a best wave already has). The card has Skip; only Skip takes a finger on a phone, so a look drag passes through the card. A save
  that has played (a run, a kill or a best wave) never sees it, Settings > Tips off skips it, and the other tips
  wait until it is over. `save.tut` counts the steps done.
- **Second chance** (`REVIVE` in `src/gameplay.js`): once per run, from wave 3, not in the daily challenge.
  On death a card offers: watch a rewarded ad (only shown when the CrazyGames SDK can play one), pay coins
  (60 + 15 x wave), or give up. All three buttons are the same size and style. The game waits behind the card,
  the sound is suspended while the ad plays, and nothing is given unless the ad finishes (`adFinished`); if no ad
  comes, the ad button goes and the coin choice stays. Revived: half health, 3 s where nothing hurts, and the
  zombies within 6 m are thrown back. Inside the iOS and Android apps there is no SDK, so only coins are offered.
- **Endless** (`RAMP` in `src/waves.js`): the game never ends and never asks. A boss wave (10, 20, ...) ends like
  any other: the upgrade cards, a break, the next wave. Past wave 10 every wave hits 2% harder (wave 30 x1.4, wave
  60 x2) and zombies move 0.5% faster a wave (at most +15%, from about wave 40); from wave 30 every boss wave brings
  both bosses (the Abomination and the Howler, the second a third of the way into the wave). Waves keep growing in
  number and health as before; at most 36 are out at once (fewer on phones). Older builds offered a helicopter out
  after a boss wave; an old save keeps its `extractWave` record and `extracted` count, shown nowhere.
- **Ads between runs**: Retry on the results plays a CrazyGames midgame ad first, only when the run lasted 90 s
  or more and no rewarded ad played in it (the two are never combined); the game waits and the sound is off
  while it plays, and the run starts whatever happens. Main menu and Armory never show an ad. The SDK spaces
  midgame ads out itself.
- **Results**: besides waves, kills, headshots and coins: waves past your best, the best kill streak (kills
  less than 2.2 s apart) and knife kills.
- **Local counters** (`save.metrics`): runs, second-chance offers, revives by ad and by coins, give-ups,
  and midgame ads, kept in the save for tuning prices; nothing is sent anywhere.
- **Difficulty** (Settings): Easy (zombie health x0.75, damage x0.7, speed x0.92, coins x0.8), Normal, Hard
  (x1.3, x1.3, x1.08, coins x1.35). The daily challenge always runs at Normal.
- **Classes** (Settings): Medic (medkits heal 50 more, slow healing after 4 s without a hit), Engineer
  (barricades cost half and are 1.5x tougher, door repair twice as fast), Scout (8% faster, the roll is ready
  sooner).
- **Knife** (V, or the knife button): a short swing in front (2.1 m, 55 damage, knock-back and a stagger),
  not through walls, every 0.7 s.
- **Dodge roll** (C or left Ctrl, or the roll button): a quick roll the way you are moving, with a short window
  where bites miss; every 1.2 s. A long fall while running ends in a landing roll.
- **Barricades** (B between waves, 25 coins, up to 3): a plank wall in front of you. It is solid, zombies path
  round it or claw through it, and blasts damage it. Standing next to one (either side), hold Use (E, or the Use
  button) for a second to take it down, at any time: half its price comes back, less if it is worn, and its slot is
  free again. So a doorway boarded up from inside never shuts you in.
- **Night**: one flare (X) per night wave, up to 3; a burning flare draws zombies near it away from you for
  12 s. With Flashlight battery on, the flashlight (F) runs down at night and charges in a house or between
  waves; it dims and flickers when low.
- **Wave objectives**: on waves 3, 7, 11 and every 4th after (not boss waves) a supply cache or a radio appears
  on the map: hold Use at a cache for 2.5 s, or stay within 5 m of a radio for 15 s, for bonus coins.
- **Cover** (Settings): when on, trunks, vehicles and barricades stop bullets.
- **Phones**: Aim help leans the view gently toward the zombie nearest the crosshair while you fire, aim or
  look; Auto-fire (off by default) fires while a zombie is under the crosshair; Vibration buzzes on hits taken,
  headshot kills, knife hits, blasts and barricade events (the native Haptics plugin in the apps,
  `navigator.vibrate` in a browser, at most one buzz per 70 ms).
- **Injuries**: below 35% health the survivor limps, breathes harder, leans and gets grimier; in first person the
  camera drops low through a roll.
- **Emotes**: Wave, Salute and Cheer buttons on the main page.
- **Customization**: Mohawk and Afro hair, Goatee and Bandage faces, a Beret; the Mohawk and Beret outfits
  are earned with 3 and 8 missions; gun skins Tan, Woodland and Gold are earned by reaching waves 5, 10 and 20.
- **Zombies**: a heavy leg hit can leave a walker or runner crawling (slower, never charges); a heavy body hit
  or a big killing blow can tear an arm off. Brutes and the boss never lose limbs. Walkers now have 12 looks,
  including hazmat suits and army fatigues.

## Zombies, bosses and modes added after Milestone 4
- **Climber** (from wave 8, cyan eyes, bare and bony with hooked claws, long arms, its spine through the skin of its
  back with cold blue veins beside it, trousers torn off below the knee): quick, and it vaults barricades,
  sandbags, fences and cars (anything up to 1.6 m: `CLIMB_TOP` in `src/collision.js`) instead of clawing at
  them. Cabin walls, doors, trees and rocks still stop it. Its mission is only dealt once you have reached wave 8.
- **Hound** (from wave 7, in packs of three, more at night; orange-red eyes): a dead dog on four legs with mangy
  fur (bald grey patches), bare ribs on one flank and its spine showing through, a long snout with bare gums and teeth,
  and black claws (since 2026-12-28 smooth shapes, not boxes). It has a rig of its own shape (`HOUND` in `src/zombieModel.js`):
  a gallop, a lunge with the jaws wide for the bite, and it falls on its side with its legs kicking. Fast (5.4 m/s)
  and weak (45 hp, 5 a bite). A pack rises together; each hound swings round to one side of you (3.4 m out) before
  it rushes in, so the danger arrows matter. Its head is low and out in front. Barks and snarls; "Snarling" in the
  subtitles; a mission (Put down 9 Hounds) once you have reached wave 7.
- **Alpha Hound** (first at wave 12 with its pack; later a hound pack has a 25% chance, rising to 50%, of coming
  with one): the pack leader, half again as big, near black, with a mane of bone spikes, long fangs and yellow
  eyes. 320 hp, 12 a bite, 4.9 m/s. Every 11 s or so, when it has a clear view of you within 28 m, it stops and
  howls: its pack (and itself) runs 30% faster for 5 s ("Howling" in the subtitles). Kill the Alpha and the hounds
  that follow it run away and are gone, and you are paid for them ("The Alpha is down. Its pack runs!"). A hound
  joins the living Alpha until the pack has three. A mission (Bring down 2 Alpha Hounds) once you have reached wave 12.
  It never takes you by surprise: 3.5 s before it comes you hear a deep howl far off ("An Alpha howls! Its pack is
  coming"; "An Alpha howls far off" in the subtitles), and a pulsing red ring marks the spot on both maps. It rises
  there. While it lives, the Alpha always shows on the mini map with a red ring round it, even at night.
- **Firefighter** (from wave 11; orange eyes): a dead firefighter in a turnout coat with reflective bands, burnt through
  in patches with embers still glowing in them, an air tank, rubber boots and a red or yellow helmet. 160 hp, slow (1.55 m/s), 13 a hit. While the helmet is on, a
  headshot only puts 20% of its damage through (`HELMET_PASS` in `src/zombies.js`); the helmet takes 70 damage, then
  flies off away from the shot ("Helmet off! Now go for the head", once a run), bounces, lies on the ground for 8 s
  and sinks away (`Drops` in `src/zombies.js`, at most 4 at once); from then on headshots land in full.
  Body shots are not slowed by the helmet. A mission (Stop 6 Firefighters) once you have reached wave 11.
- **Sleeping dog packs**: once you have reached wave 7, a run's sleepers sometimes (40%) include a pack of three
  hounds curled up on their sides in a barn or the warehouse, over 35 m away. Wake one and all three get up.
  A knife does not wake them, so you can thin a pack quietly.
- **Screamer** (from wave 9; magenta eyes and a throat swollen and lit magenta from inside, veins down it): gaunt and pale in a torn grey dress, with long
  stringy hair and a jaw that drops wide. Weak (70 hp, 6 a hit) and in no hurry (2.5 m/s): it closes to 15 m and
  stands and stares, and only fights if you come within 5 m. When it can see you within 34 m it screams (every 9 s,
  1.6 s long, a shrill high scream heard 75 m off): every sleeper within 30 m of it wakes, every other zombie there
  runs 30% faster for 4 s, and the next of the wave come sooner. The first scream of a run says so ("A Screamer
  woke 2! Shoot it first"). A mission (Silence 5 Screamers) once you have reached wave 9.
- **The Howler** (every 20th wave instead of the Abomination; 10 and 30 stay the Abomination): a tall, lean, hunched boss
  with long arms, spines down its back, a throat split open and lit inside, and green cracks spreading under the skin
  of its chest. It crouches, then leaps at where you stood and lands with a shockwave (roll or
  sidestep as it crouches); below 60% it stops to howl and runners and climbers come; below 30% it is frenzied and
  leaps more often. Boss bar, music, drops and missions work as for the Abomination.
- **Weekly mutator** (`WEEKLY` in `src/modes.js`): one twist a week (ISO weeks, the same for everyone; every one
  comes round once in six weeks and never two weeks running): Blackout, Vertigo, Headhunter, Bloodthirst, Quick
  Feet, Iron Skulls, each with more coins. A third row on the main page (Weekly: Off or the week's mutator) turns
  it on for Classic or Endless Nights once your best wave is 5; never in the daily challenge. Reaching wave 10
  with it on pays 400 coins once a week.
- **Crossbow** (Armory, Special, 750): silent. A shot makes no noise, so sleepers stay asleep and nothing is drawn
  in; it wakes only what it hits. 150 damage, headshots x2.2, the bolt goes through 3 zombies to a 4th, a slow visible
  bolt in flight, no flash or smoke. One bolt loaded (1.35 s to load the next: the old bolt's place is taken by a new
  one slid in from behind, the string cocked), 24 carried. Mods: Heavy Limbs (+20% damage), Cranequin (25% faster
  reloads), Side Quiver (2 bolts loaded). A mission once you own it (Defeat 20 zombies with the Crossbow).
- **Flamethrower** (Armory, Special, 1100): hold to spray fire 8.5 m ahead in a cone (20 degrees each side, plus the
  width of a body). Every zombie in it with no wall in between takes 5 damage 20 times a second and burns on for 3 s
  after the flame leaves it (12 a second); a death by burning is the flamethrower's kill. 120 fuel per canister (the
  canister drops out on a reload), 360 carried; no casings, no flash, a live roaring hiss with crackles (not baked:
  it costs nothing in the sound bank). Burning zombies throw off embers. Mods: Big Tank (+40 fuel), Wide Nozzle (30%
  wider cone), Napalm Mix (+25% fire damage and burning). A mission once you own it (Burn 30 zombies).
- **Noise**: every gun has a noise (`noise` in `GUNS`): a shot wakes the sleepers within it. Rifle 36 m, shotgun
  30, SMG 22, pistol 18, flamethrower 8, crossbow 0. In a break, each shot also adds its noise x 0.15 s to the wait
  before the stragglers drift in (a rifle shot: 5.4 s), so a noisy break brings them sooner ("Your gunfire carries:
  the dead heard it").
- **Gun mods** (Armory): three for each gun (e.g. Long Mag, Choke, Drum Mag, Match Barrel), bought once and always
  fitted to that gun only; the stat bars show them. The pistol (260) and the SMG (360) also have a **Suppressor**:
  the shot is heard half as far (pistol 9 m, SMG 11 m), so fewer sleepers wake and a break stays quiet longer.
  The Armory's sixth bar, Stealth, shows how far each gun is heard ("heard 36 m", or "Silent").
- **Noise ring**: every shot that makes a noise draws a ring on the minimap that grows to how far it was heard and
  fades in 0.7 s, so the player sees what a shot wakes.
- **Fuel drums** (`src/barrels.js`): 17 red drums against the outside walls of the site buildings (6 at the Fuel
  Stop, 4 at the harbour, 3 at the farm, 2 at the flats and 2 in the hollow), never in a doorway or within 7 m of a
  landing. They are solid. A bullet sets one off after 0.12 s; a flame lights it and it burns on its top for
  1.4 s first; a blast within 3.6 m sets it off after 0.28 s, so drums go up one after another. The blast is
  bigger than a grenade (5.5 m, 300 damage to zombies, 35 to you if you stand in it, doors and barricades hit),
  and every zombie within 7 m with no wall in between burns for 3.5 s (14 a second). What is left is a black,
  squat wreck, still solid; every run starts with them whole. All the drums are two instanced meshes (two draw
  calls). The drum under the crosshair (within 45 m, no wall in between) gets a pulsing red rim, so the player
  sees it can be shot.
- **Fire spreads**: a burning zombie lights the nearest zombie touching it (1.4 m) every 0.83 s while it still has
  0.8 s to burn; each step burns 80% as hot, and the fire dies out below 3 a second. A death by fire counts for
  whatever lit it (the flamethrower or a drum). Sparks share a budget (`FIRE_FX` in `src/gameplay.js`): each fire
  throws off 14 a second until all of them together would pass 70 a second (35 on Low graphics), then each
  throws off its share, so a crowd on fire never takes the particle pool from blasts and blood.
- **Crossbow bolts** lie where they ended (pulled out of a wall toward you) for 40 s, at most 8 at a time, and
  walking over one with the crossbow gives the bolt back.
- **Silent kills**: a sleeper killed in its sleep with the knife (or another melee weapon) or the crossbow pays 15
  coins more (x the run's coin rate) with "Silent kill". A knife in a sleeper hits 3 times as hard (not a boss), so
  a knife can put a walker down without waking it.
- **Melee weapons** (Armory): Knife (free), Machete (500: 50% more damage, a wider sweep) and Spiked Bat (700:
  30% more, longer reach, bigger knock-back and stagger). One is carried; each has its own first-person model.
- **Records** (Missions > Records): best waves per mode, kills, headshots, bosses beaten, knife kills, best kill
  streak, runs, longest run and second chances; the results card says when a run beat the best streak or the
  longest run. Exploring: cupboards searched, doorways boarded
  up and the average break. Landings: for each place a run started, its runs and best wave (`save.landings`;
  deaths are counted too, for tuning). Nothing leaves the device.
- **Danger arrows and subtitles** (Settings): arrows round the crosshair point at zombies within 8 m that are out
  of view (on by default); subtitles say what a sound is and where it came from ("Groaning behind you", "Acid
  spat to the left", "Ground slam", the bosses), never the same one twice within 3.5 s (off by default). Both
  work with the sound off.
- **App saves**: in the iOS and Android apps the save also goes to the Capacitor Preferences plugin
  (UserDefaults / SharedPreferences), which the system does not clear the way it may clear a web view's storage.
  An older app's localStorage save is copied over on the first start. Browsers and CrazyGames work as before.

## The island's sites, landings and the run between waves (`src/buildings.js`, `src/heli.js`)
- **Sites**: eight named places with buildings to walk through, placed by `planSites` on flat, dry ground clear of
  roads, the race course, landmarks and the cabins (the same island every time). Pine Hollow: a four-room house
  and three cottages. Old Flats: two blocks of four flats each off a corridor, with a second storey to look at
  (there is no way up). Harbour Yard: a warehouse with racks and an office, and shipping containers (closed,
  stacked, open at one end, open at both). Fuel Stop: a shop with a storeroom under a forecourt canopy with
  pumps. Miller Farm: a barn and a farmhouse. Birch Village: a street of four cottages. Old Crossroads: a shop
  between two houses. Lakeside Huts: three cottages by the long lake.
- **Trees** (`TREES` in `src/houses.js`): 7200 at High (the island had 12000, far more trees than houses), x0.8
  at Medium and x0.5 at Low, none within 6 m of a cabin or building, 4 m round a site or 14 m round where a run
  lands. Before and after (Chrome with a GPU, 1280x720, Medium, the view turning at six landings): about 519k
  triangles a frame down to 347k, 268 draw calls either way, 112-116 fps on average before and 116-121 after;
  loading the same (about 2 s to the main page).
- **Buildings**: walls turned in quarter turns, so each is a box. Doorways stand open, 2 m wide; there are no
  doors to lock, which the safehouse cabins still have. Windows stop bodies but not bullets. Walls and big
  furniture are solid for the player and zombies, and the flow field routes zombies through the doorways. Walls
  also stop bullets, grenades, acid, the camera, bites and melee. Roofs (and the flats' upper storey) hide while
  you are inside. Furniture is placed by a seeded routine along each room's walls, never in front of a doorway,
  never with a tall piece over a window, and never in the metre of floor in front of something you search.
- **Searching**: wardrobes, shelves, cupboards, fridges, lockers, racks and crates (127 on the island) show a small
  gold diamond when you are near and there is something in them. Hold Use (E) for 0.9 s. You get health (fridges
  mostly hold food), ammo for your gun, a grenade, a flare at night, sometimes a gun from a locker, rack or crate,
  and otherwise coins. Each spot is searched once; at every break about a third of the empty ones fill again.
- **Landing**: every new run starts somewhere else: one of the eight sites or the camp cabin, never the same place
  twice in a row. A helicopter comes in over the spot, hangs a moment and flies off (looks and sound only).
  `?debug&land=harbour` picks one.
- **The break counts down** (`BREAK` and `breakFor` in `src/waves.js`, `startBreak` in main.js): 30 s after the
  cards, and a full minute before the first wave and before a hard one (a boss, a horde, or the first wave of a
  night), so there is time to look round, search and board up a room. The HUD counts it ("BOSS wave in 0:42 ·
  press N"), a toast and a click come at 10 s, a click at 3, 2 and 1, and a banner names a boss or a horde coming
  (in the Dawn or nightfall banner when it is one of those breaks too). N (on a phone the orange Start wave pill
  under Pause) still starts the wave sooner; the pill can be moved but not hidden in the layout editor, and like
  Grenade it acts when the finger lifts. While the first-run tutorial is on, the first break waits for it ("Ready?
  press N"). The headless demo keeps its short count. (Before, the break waited for N.)
- **Continue**: at the start of every break the run is written to the save, one slot per mode (`save.runs.classic`,
  `.nights`, `.daily`; `initRuns` and `savedRun` in `src/modes.js`; an old save's single `save.cont` moves to its
  mode's slot). It holds the wave, the cards, guns and ammo, health, grenades, flares, battery, barricades and where you
  stand. Pause > Save and quit keeps it; so does closing the page; quitting mid-wave goes back to the break before that
  wave. On the main page a mode with a saved run says so on its card ("Saved, wave 7"), and its big button reads
  CONTINUE ("Wave 7 next. Your Classic run is saved."), as do Enter, Run setup and the daily card. The row under it is
  New run, which starts over only on a second press within 4 s ("Press again to start over"). A mode with no saved run
  shows Play, and the row offers the latest other mode's run ("Continue survival"). Playing one mode leaves the other
  modes' runs alone. Dying (before the second chance) clears only that mode's run. A daily run continues only on its
  own day. Quitting also keeps the best wave reached. (Before, there was one slot for all three modes, and the big
  button always started a new run from wave 1 while Continue was a small row under it.)
- **Sleepers**: the dead lie on the floors of the buildings, in front of the furniture you search: up to 8 at the
  start of a run (none within 16 m of where you land) and 3 more at every break, at sites over 40 m away (at most 10
  at once; 6 on phones). They get up when you come within 2.6 m, or within 6.5 m in plain sight (not through a
  wall), at a gunshot within 18 m, at a blast nearby, or when hurt; a knife does not wake the others. One killed
  in its sleep stays down. Sleepers are not part of a wave: they never hold up its end, and they are hidden on the
  maps. Landings that are hard on you get fewer: after 3 runs at a landing, if 60% or more of them ended in death
  there, a run starts with 5 sleepers, none within 24 m (`sleepersFor` in `src/gameplay.js`, from Records >
  Landings).
- **Boarding up a doorway**: in the break, stand at a doorway of a building and press B (or Build): the
  barricade (25 coins, counts towards the 3) fits across the opening, so any building can be your fort. The prompt
  shows "Doorway: B board it up". It works like any barricade: zombies claw it down, climbers vault it.
- **Stragglers**: 50 s into a break (so only in the minute-long ones) the dead start to drift in, one every 18 s
  (at most 4 at once), with a toast; a gunshot brings them sooner. They are not part of the next wave.
- **The maps**: search spots within 45 m show on the corner map, gold while full and grey once searched; the island
  map (M) says how many are left at each site ("9 of 18 to search", or Searched).

## Files
- `src/main.js` game flow, waves, HUD, input. `src/player.js` movement, the avatar's animation layers and IK, and the cameras.
- `src/zombies.js` zombie types, AI, spawning, spitter acid; per-type gaits, hit flinch and stagger, attack
  wind-up, death falls, and the corpses that sink away after (looks only, the AI is untouched). `src/waves.js` wave table. `src/cards.js` upgrade cards.
- `src/pickups.js` pickups, supply crates, grenades, crossbow bolts. `src/barrels.js` the fuel drums. `src/characters.js` the old box rig and hand gun (tests only).
- `src/gunModels.js` the detailed gun models (cached, merged geometry; slide, pump, magazine and charging
  handle as moving parts) and their shared metal and polymer materials. Sight glass is see-through (`SIGHT_GLASS`,
  a faint tint): the SMG's and the crossbow's red dot window used to be an opaque dark pane that filled the middle of
  the view when aiming, and the shotgun's ghost ring had a dark square where its hole should be. The pistol's and the
  flamethrower's aim points sit on top of their sights. A sim-test check casts rays from each gun's aiming eye and
  keeps the view just above the aim point open.
- `src/viewmodel.js` the first-person hands and gun (poses, sway, recoil, reload, switching, scope) and the
  part animator the third-person gun uses too.
- `src/hud.js` the in-run HUD (cached writes). `src/icons.js` SVG icons. `src/armory.js` armory stats.
  `src/profile.js` player level and rank.
- `src/daynight.js` day, sunset and night light, sky, fog, water tint, moon, stars, flashlight. `src/weapons.js` gun table and firing.
- `src/env/` the island environment: props, lamps and fires, weather, wind, sun and light shafts, the world's physically based material (`pbr.js`), planar reflections on High (`reflect.js`), graphics presets (see above).
- `src/minimap.js` minimap and full map. `src/effects.js` particles, tracers, muzzle flash and smoke, casings, bullet impacts and holes (`IMPACT`; `impact(pos,
  wood, p, { surf, normal, dir })` with surf ground, wall or metal; `decal`, `puff`, `sparks`; the hole texture is made in
  code; `setView` sizes the dust clouds). `wallNormal` in `src/weapons.js` finds the face a bullet hit with two more rays.
- `src/houses.js` safehouses: placement, models, doors, collision, bullet and camera rays, zombie paths.
- `src/survivorModel.js` avatar options, ready-made outfits and the survivor model and rig. `src/shop.js` upgrades, outfits, coins.
- `src/survivorHead.js` the survivor's head, face, hair and beards. `src/meshKit.js` the shape tools the survivor and the
  first-person hands share (shells over a sphere, lofted rings, capsules, colours).
- `src/menu.js` the main page and its panels (armory, loadout, upgrades, camp, missions, daily, settings).
- `src/modes.js` modes and daily challenge. `src/missions.js` missions. `src/camp.js` camp upgrades and models.
- `src/ground.js` ground height and water depth (cabin floors included).
  `src/zombieModel.js` zombie models (one look per type, cached per type and variant; knees and elbows).
  `src/zombieFlesh.js` the zombies' body-shape tools (trunk rings per type, skull and jaw, arms, clawed hands, legs, feet).
  `src/zombieSkin.js` the zombies' skin shader (`fleshMaterial`, `setFleshQuality`) and the baked folds (`bakeShade`).
- `src/sfx.js` the sound engine (recordings, the bank, voices, buses, ambience); `src/audio/` the procedural recipes, 3D placement, reload foley and both scores (see above); `src/audio/recorded-list.js` the recordings the game loads (generated).
- `public/audio/` the recorded sounds (copied to `dist/audio/` by the build); `SOUND_CREDITS.md` their sources, authors and licence (CC0).
  `tools/audio/build.mjs` makes them from the sources, `tools/audio/lib.mjs` its audio helpers (ffmpeg decoding and MP3 encoding, cuts, filters, the outdoor tail), `tools/audio/sources.json` the pinned source files, `tools/audio/fetch.mjs` downloads them into `.audio-cache/` (git-ignored).
- `src/island/` the island, from the Island Rush island code and grown since: `zones.js` (the zones), `city.js` (Downtown's
  streets and blocks), the road and the streets in `world.js`, sixteen tree kinds in `trees.js`, `boxPart` in `util.js`.
- `src/trim.js` weathering and small parts for walls and roofs; `src/facade.js` Downtown's closed blocks.
- `src/sdk.js` the portal SDK wrapper (CrazyGames v3 or the Playgama Bridge v2, whichever the page loaded; own save key).
- `src/telemetry.js` Playgama analytics: the funnel events (tutorial, run, wave started, cleared and failed, run end)
  and the performance sample, with the fields each may carry.
- `src/buildings.js` the sites, building templates, furniture and search spots. `src/heli.js` the drop-off helicopter.
- `src/alerts.js` danger arrows and subtitles. `src/controls.js` the key list, defaults and rebinding. `tools/crazygames-zip.mjs` the CrazyGames zip and its checks. `tools/playgama-zip.mjs` the Playgama zip and its checks. `tools/zip-lib.mjs` the zip writer both use.
- `src/gameplay.js` difficulty, classes, aim help, knife (and the melee weapons' numbers), records, flashlight battery, barricades, flares and wave
  objectives, second chance, midgame ad rules, local counters. `src/haptics.js` vibration. `src/tips.js` one-time tips.
- `src/guide.js` How to play: six tabs (Basics, Zombies, Guns, Build & hide, Items, Coins) drawn from the game's
  own tables (zombie types and the wave each first comes in, guns, camp, barricade, upgrades, the break), keys on a
  computer and button names on a phone.
- `tools/sim-test.mjs` the Node tests (`npm test`); `tools/e2e.mjs` the browser checks (`npm run e2e`).
- `tools/promo/` the promo videos (`npm run promo`, see above): `shots.mjs` what they show, `make.mjs` the command,
  `capture.mjs` the filming, `shim.js` virtual time and the sound log, `helpers.js` the shots' page helpers,
  `mix.mjs` the sound, `render.mjs` the text and the encode, `thumb.mjs` the thumbnails. `promo/` the finished videos,
  screenshots and thumbnails.
- `tools/version.mjs` the version in step everywhere; `src/version.js` written by it. `tools/android.mjs` the
  Android debug and signed release builds and the upload key.
- `src/touch.js` phone controls. `src/collision.js` solid shapes (trunks kept a body's width apart: `addTrunk`; a
  bullet's material on props: `mat`). `src/nav.js` zombie flow field. `src/arena.js` the play area checks.
- `ios/` the Capacitor iOS project, `android/` the Android one. `tools/app-art.html` draws the app icon and launch screen.

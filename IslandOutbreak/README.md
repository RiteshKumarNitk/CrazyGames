# Island Outbreak

A wave-based zombie survival shooter on the Island Rush island (three.js, bundled with esbuild).
This is a separate game: it copies the island code and does not change Island Rush.

## Status: Milestone 4 of 5
Done:
- The Island Rush island: terrain, sky, sea, lake, river, trees, landmarks.
- The survivor: third-person over-the-shoulder camera, walk, sprint, jump, slower in shallow water,
  stops at deep water and at the island edge.
- Guns: pistol (always, endless ammo) plus one primary: shotgun (9 pellets, weak at range), SMG (automatic),
  rifle (scope, goes through 2 zombies). Unlock in the Shop's Guns tab and equip one; supply drops hand
  out any gun for the run. Switch with 1 / 2 / Q / mouse wheel. All guns: hitscan from the crosshair, headshots x2, reload, recoil, muzzle flash, tracers,
  hit marker and damage numbers. Hills block bullets.
- Walkers look like dead men: gaunt low-poly bodies, skull faces with sunken glowing eyes, hanging jaw,
  broken teeth, rotting skin, torn dirty clothes, bare ribs on some (8 variants). They limp hunched,
  one arm reaching, twitch, and work their jaw. No blood: hits throw up dry dust.
- Walkers: rise out of the ground out of view, chase, keep space from each other, step around water,
  bite, flinch when hit, fall and turn into green smoke (no blood).
- 5 zombie types, each with its own body and colour on the maps:
  Walker (the crowd), Runner (sprints, weak, red eyes), Brute (huge, 450 HP, roars and charges,
  smashes doors), Spitter (holds at 7-17 m and lobs acid; puddles burn), Bloater (swollen and glowing;
  swells and explodes when close or when shot; the blast hurts zombies and doors too).
- Wave table (`src/waves.js`): new types one at a time (Runner wave 2, Spitter 4, Brute 5, Bloater 6),
  every 3rd wave is a night, every 5th a horde. Endless: more zombies, a harder mix and more health.
- Day and night: light, fog, sky, moon and stars blend over the break before a night wave.
  At night zombies are 15% faster, coins pay 50% more, the flashlight comes on and the minimap
  only shows zombies within 40 m.
- Pickups: zombies drop ammo boxes, medkits and grenades (brutes always drop a medkit). After every
  wave a supply crate parachutes in 20-38 m away with a beam, a HUD pointer and a map marker: a gun
  and 2 grenades. Grenades (G, up to 5) bounce off ground and walls and burst after 2 s.
- Boss every 10th wave: The Abomination (4000 HP and up, a health bar at the top). Phase 1 ground
  slams (arms up first; jump or run), phase 2 below 60% throws rocks and calls up more dead, phase 3
  below 30% is enraged and charges. It breaks cabin doors in one hit but is too big to come in.
- Upgrade cards after every wave (`src/cards.js`): pick 1 of 3 (click or 1/2/3). 15 cards, common,
  rare and epic: damage, fire rate, magazine, reload, health, heal, speed, doors, headshots, piercing
  rounds, heal on kill, coin bonus, Adrenaline, Shock Rounds, regeneration. They last for the run.
- Minimap that turns with the player (red dots are zombies) and the full island map on M
  with zombie counts per zone.
- Safehouses: 5 log cabins on flat ground around the island (shown on both maps). Walk in, E opens or
  closes the door, L locks or unlocks it. The roof hides while you are inside. Walls block players,
  zombies, bullets and the camera. Zombies push an unlocked door open; they bash a locked door
  (400 HP) until it breaks. Hold E at a broken door for 2.5 s to repair it.
- Avatar: a low-poly military survivor built from parts. Build, skin, hair, hair colour, face, top, camo,
  trousers, boots, gloves, vest, backpack, hat and extra, plus six ready-made outfits. Random button. Saved.
  See "Player character" below.
- Coins: 5 per kill (+2 for a headshot) and 10 x wave number for each cleared wave.
- Shop: 6 permanent upgrades (damage, magazine, reload, health, speed, door strength) and 23 outfit pieces.
  Outfits can be tried on in the avatar editor before buying.
- Main page: the menu on the left, your avatar standing at the first safehouse on the right
  (drag to turn the camera). Play, My Avatar, Shop, How to play. Pause (Esc or P), game-over
  (coins earned, Shop shortcut) and retry screens. Best wave and total kills are saved.
- CrazyGames SDK: loading events, gameplay start/stop, mute setting, Data module save.

- Modes (`src/modes.js`): Play (the normal waves), Endless Nights (unlocks at best wave 6: every wave
  is a night, starts 2 waves harder, coins x2) and a Daily challenge (2 rules picked from today's date,
  the same for everyone: e.g. Marathon, Glass Cannon, shotgun only, more grenades). Reaching wave 5 pays
  200 coins once a day, plus 25 for each day of the streak (up to +250). Each mode keeps its own best.
- Missions (`src/missions.js`): 3 at a time on the main page (kill types, headshots, a gun, waves,
  nights, bosses, crates, turret kills). Finishing one pays coins and deals a harder one.
- Camp (`src/camp.js`): the first cabin is your base, upgraded with coins for good, and each piece stands
  on the island: Sentry Turret (shoots nearby zombies), Watchtower (wider night minimap),
  Med Station (heals inside the cabin), Workbench (more starting grenades), Radio (closer supply drops,
  more grenades in them).

Next: phone controls, ads, build zip (5).

## Controls (desktop)
WASD move, mouse aim (click the game to lock the mouse), left-click shoot, right-click zoom,
R reload, Shift sprint, Space jump, M map, E door (hold to repair), L lock, 1 / 2 / Q / wheel switch gun,
G grenade, Esc or P pause.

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
                            # up with the animation, voice caps in a crowd, the music, pooled tracers
```
Debug links: `?debug=1` shows fps, zombie count and draw calls. `?debug=1&demo=1` lets a bot play.
Add `&prewarm=20` to fast-forward 20 seconds of play before the first frame, `&sim=4` to run 4 updates
per frame, and `&lowq=1` for low graphics. `?debug=1&lineup=1` lines up all 8 zombie models in front
of a close camera (`&near=2` and `&off=1.5` move the camera). `?debug=1&panel=avatar` (or `shop`, `how`)
opens a main page panel. `?debug=1&inside=2.2` starts inside the first safehouse, 2.2 m from the door;
add `&locked=1` or `&open=1`, `&z=3` for 3 zombies outside, `&t=5` to run 5 seconds first, and
`&outside=4` to stand 4 m outside the door instead. `&wave=6` starts a run at wave 6 (with `demo` too).
`?debug=1&cards=1` opens the card picker. `?debug=1&lineup=5&kind=all` lines up one of each zombie type
(`&kind=brute` or `&kind=boss` for one type). `?debug=1&panel=shop&tab=guns` opens a shop tab.
`&mode=nights` or `&mode=daily` starts that mode (with `demo`), `&coins=1500` sets coins, `&campall=3`
builds every camp piece at level 3, `&best=8` sets the best wave (unlocks Nights), `&spin=1.9` turns
the main page camera, and `&panel=camp` opens the Camp panel. `&dead=7` shows the game over screen,
`&pause=1` the pause screen. `&gun=rifle` starts a run with that gun, `&view=first` or `&view=third`
picks the camera (first person is the default; Settings > Camera changes it). Settings > Blood off turns
blood into dust. With `?debug=1`, `window.__dbg` can place zombies (`spawn('brute', 6)`), hit them (`hit(z, 50, true)`),
stop the waves (`calm()`), step time by hand (`step(10)`) and hold a frame (`frozen = true`).
For the environment: `&weather=storm` (or `clear`, `mist`, `fog`, `rain`, `dust`) holds one weather for a
run, `&gfx=high` (or `low`, `medium`) overrides the graphics setting, and `window.__dbg` has
`weather('fog')`, `tod(0.5)` (time of day: 0 day, 0.5 sunset, 1 night), `cam([x, y, z], [x, y, z])` for a
fixed camera (`cam()` lets go) and `env.props.spots` (where each checkpoint, camp, campsite and cabin is).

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

## Player character (`src/survivorModel.js`, `src/player.js`)
Looks only: movement, aiming, shooting, health, damage, weapons, zombies and waves are unchanged
(`npm test` replays 600 frames of walking, strafing, sprinting, jumping and wading against the old
movement code and expects zero drift).

**Model.** About 1.8 m tall, flat shaded like the island. Combat shirt with rolled sleeves, chest rig or
plate carrier with magazine pouches, shoulder straps, belt with utility pouches and a knife, drop-leg
holster, knee pads, cargo pockets, laced boots with soles, gloves, and a face with eyes, brows, nose,
ears and mouth. Each bone is one merged, vertex-coloured mesh (11 meshes, one shared material), cached
per look, so dressing up and rebuilding the avatar is cheap.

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
hidden so the back of the head does not fill the screen. First person: the existing hands and gun, a
small dip on landing, no extra shake. The sleeves and gloves take the outfit's colours.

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

- **Sounds**: every sound is original and procedural, made in `src/audio/synth.js` from oscillators,
  filtered noise, a soft clipper, generated reverb tails and echoes (no samples, nothing to license). 57
  recipes, 2-5 variations each. After the first tap they are rendered once into buffers with an
  OfflineAudioContext (about 11 MB at 24 kHz); a sound that is not baked yet runs live. Each gun has its own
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
- **Music** (`src/audio/music.js`): an original generative score (drone, pad, A minor progression) that
  is calm on the main page and between waves, adds a pulse in a wave (more with zombies close), a heavier
  beat and stabs for the boss, and goes quiet once you are killed.
- **Settings > Audio**: Sound on / Muted, Master volume, Music, Sound effects, Ambience. Saved in the save
  (`vol`, `musicVol`, `sfxVol`, `ambVol`); older saves get the defaults (100%, 60%, 100%, 80%).
- **Effects** (`src/effects.js`): tracers are glowing streaks that fly to where the bullet stopped (rifle
  long and bright, shotgun short, SMG every other round); the third-person muzzle flash is a star sprite
  sized per gun; bullets in the ground throw dirt chips and dust and leave a fading hole, in walls
  splinters. All pooled.
- **First-person feel** (`src/viewmodel.js`): the SMG shakes in the hands while it fires; rifle and
  shotgun twist a little on recoil. Looks only.
- **HUD** (`src/hud.js`): hit markers for body, headshot (orange, larger), kill (red, larger), boss
  (purple, and the boss bar flashes); a kill line under the crosshair with the coins it paid, "Headshot" and
  a streak counter; red arcs that point at what hurt you; a roll of under 2 degrees when hurt (off with
  Settings > Camera shake); the ammo counter ticks with each round, shakes on a dry fire, and the weapon
  panel slides in on a switch. Reduced motion is respected.

## Files
- `src/main.js` game flow, waves, HUD, input. `src/player.js` movement, the avatar's animation layers and IK, and the cameras.
- `src/zombies.js` zombie types, AI, spawning, spitter acid; per-type gaits, hit flinch and stagger, attack
  wind-up, death falls, and the corpses that sink away after (looks only, the AI is untouched). `src/waves.js` wave table. `src/cards.js` upgrade cards.
- `src/pickups.js` pickups, supply crates, grenades. `src/characters.js` the old box rig and hand gun (tests only).
- `src/gunModels.js` the detailed gun models (cached, merged geometry; slide, pump, magazine and charging
  handle as moving parts) and their shared metal and polymer materials.
- `src/viewmodel.js` the first-person hands and gun (poses, sway, recoil, reload, switching, scope) and the
  part animator the third-person gun uses too.
- `src/hud.js` the in-run HUD (cached writes). `src/icons.js` SVG icons. `src/armory.js` armory stats.
  `src/profile.js` player level and rank.
- `src/daynight.js` day, sunset and night light, sky, fog, water tint, moon, stars, flashlight. `src/weapons.js` gun table and firing.
- `src/env/` the island environment: props, lamps and fires, weather, wind, sun and light shafts, graphics presets (see above).
- `src/minimap.js` minimap and full map. `src/effects.js` particles, tracers, muzzle flash and smoke, casings, bullet impacts and holes.
- `src/houses.js` safehouses: placement, models, doors, collision, bullet and camera rays, zombie paths.
- `src/survivorModel.js` avatar options, ready-made outfits and the survivor model and rig. `src/shop.js` upgrades, outfits, coins.
- `src/menu.js` the main page and its panels (armory, loadout, upgrades, camp, missions, daily, settings).
- `src/modes.js` modes and daily challenge. `src/missions.js` missions. `src/camp.js` camp upgrades and models.
- `src/ground.js` ground height and water depth (cabin floors included).
  `src/zombieModel.js` zombie models (one look per type, cached per type and variant; knees and elbows).
- `src/sfx.js` the sound engine (bank, voices, buses, ambience); `src/audio/` sound recipes, 3D placement, reload foley and the music (see above).
- `src/island/` copies of the Island Rush island code (the only change: trees are kept clear of the cabins).
- `src/sdk.js` the CrazyGames SDK wrapper copied from Island Rush (own save key).

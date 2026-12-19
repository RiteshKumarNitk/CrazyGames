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
- Avatar: a low-poly survivor built from parts. Build, skin, hair, hair colour, face, top, colours,
  trousers, shoes, hat and extra (backpack, glasses, scarf). Random button. Saved.
- Coins: 5 per kill (+2 for a headshot) and 10 x wave number for each cleared wave.
- Shop: 6 permanent upgrades (damage, magazine, reload, health, speed, door strength) and 8 outfits.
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
                            # modes and daily rules, the daily streak, missions, camp prices and the turret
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
the main page camera, and `&panel=camp` opens the Camp panel.

## Files
- `src/main.js` game flow, waves, HUD, input. `src/player.js` survivor and camera.
- `src/zombies.js` zombie types, AI, spawning, spitter acid. `src/waves.js` wave table. `src/cards.js` upgrade cards.
- `src/pickups.js` pickups, supply crates, grenades. `src/characters.js` gun models.
- `src/daynight.js` day/night light, moon, stars, flashlight. `src/weapons.js` gun table and firing.
- `src/minimap.js` minimap and full map. `src/effects.js` particles, tracers, muzzle flash.
- `src/houses.js` safehouses: placement, models, doors, collision, bullet and camera rays, zombie paths.
- `src/survivorModel.js` avatar options and the survivor model. `src/shop.js` upgrades, outfits, coins.
- `src/menu.js` the avatar editor, shop and camp panels.
- `src/modes.js` modes and daily challenge. `src/missions.js` missions. `src/camp.js` camp upgrades and models.
- `src/ground.js` ground height and water depth (cabin floors included). `src/characters.js` pistol model.
  `src/zombieModel.js` zombie models. `src/sfx.js` sounds.
- `src/island/` copies of the Island Rush island code (the only change: trees are kept clear of the cabins).
- `src/sdk.js` the CrazyGames SDK wrapper copied from Island Rush (own save key).

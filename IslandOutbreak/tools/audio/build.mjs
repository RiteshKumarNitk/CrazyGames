// Builds the game's recorded sound from CC0 source recordings (tools/audio/sources.json, fetched by fetch.mjs):
// cuts, trims, gives the guns the game's outdoor tail, makes loops, and writes
//   public/audio/<name>_<n>.mp3   one file per take (the game picks a take at random)
//   src/audio/recorded-list.js     what the game loads (generated: do not edit)
//   SOUND_CREDITS.md               every file's source, author and licence
// Each name either replaces the procedural recipe of the same name in src/audio/synth.js (the recipe stays as the
// fallback while loading or if a file fails), or is a new recorded-only sound (ui_*, loops, music).
//   FFMPEG=/path/to/ffmpeg node tools/audio/build.mjs [--cache <dir>] [--only name,name]
import { mkdirSync, readFileSync, writeFileSync, existsSync, readdirSync, rmSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import * as A from './lib.mjs';

const here = dirname(fileURLToPath(import.meta.url)), root = join(here, '..', '..');
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const CACHE = arg('--cache') || join(root, '.audio-cache'), ONLY = arg('--only') ? arg('--only').split(',') : null;
const OUT = join(root, 'public', 'audio');

// ------------------------------------------------------------------ where the sources sit (cache-relative)
const PR = 'FreeFirearmsSFXLibrary/Prepared SFX/', MT = 'FreeFirearmsSFXLibrary/Master Tracks/';
const KI = (n) => `kenney-impact-sounds-for-godot/addons/kenney impact sounds/${n}.ogg`;
const KR = (n) => `kenney-rpg-audio-for-godot/addons/kenney rpg audio/${n}.ogg`;
const KS = (n) => `kenney-sci-fi-sounds-for-godot/addons/kenney sci-fi sounds/${n}.ogg`;
const KJ = (n) => `kenney-music-jingles-for-godot/addons/kenney music jingles/${n}.ogg`;
const KU = (n) => `kenney-interface-sounds/addons/kenney_interface_sounds/${n}.wav`;
const ZP = (n) => `opengameart-sound-effect-12/zombies-sound-pack/zombies/zombies/zombie-${n}.wav`;
const CR = (n) => `opengameart-sound-effect-10/80-cc0-creature-sfx/80-CC0-creature-SFX_0/${n}.ogg`;
const O = {
  moan1: 'opengameart-sound-effect-9/zombie-moans-01-by-emopreben/zombiemoans_-_wav/ZombieMoans - Track 5 - ZombieMoan1.wav',
  moans: 'opengameart-sound-effect-10/zombie-moans/darsycho__zombie-moans_0.ogg',
  fast: 'opengameart-sound-effect-9/zombie-noises-and-moans/zombienoises/fastzombie1.ogg',
  scream: 'opengameart-sound-effect-11/horror-scream1/scream_horror1_0.mp3',
  dogSnarl: 'opengameart-sound-effect-11/dog-snarl-grunt-grumble/dog_0/dog/dog-snarl.flac',
  dogGrowl: 'opengameart-sound-effect-11/dog-snarl-grunt-grumble/dog_0/dog/dog-growl.flac',
  roar: 'opengameart-sound-effect-9/cc0-deep-monster-roar/monster_roar.wav',
  snarls: 'opengameart-sound-effect-10/monster-snarls/monster-snarls_0.ogg',
  growl11: 'opengameart-sound-effect-9/16-monster-growls/monster_-_starninjas/monster.11.ogg',
  hurt: (n) => `opengameart-sound-effect-12/15-vocal-male-strainhurtpainjump-sounds/slightscreams/slightscream-${n}.flac`,
  heart: 'opengameart-sound-effect-12/heartbeat-single-sound/heartbeat.mp3_.flac',
  heli: 'opengameart-sound-effect-11/helicopter-sounds/helicopter_0.mp3',
  boom: 'opengameart-sound-effect-11/chunky-explosion/Chunky Explosion.mp3',
  thunder: 'opengameart-sound-effect-9/rain-long-thunder/rain-thunder.ogg',
  rain: 'opengameart-sound-effect-11/rain-loopable/Rain OGG/2.ogg',
  crickets: 'opengameart-sound-effect-9/crickets-ambient-noise-loopable/crickets_1.mp3',
  wave: (n) => `opengameart-sound-effect-11/beach-ocean-waves/wave_0${n}_cc0-18363__jasinski__alkaibeach.flac`,
  wind: 'opengameart-sound-effect-10/wind-whoosh-loop/wind woosh loop.ogg',
  fire: 'opengameart-sound-effect-11/fire-crackling/fire-1.wav',
  fireball: 'opengameart-sound-effect-11/fireball-1/105016__julien-matthey__jm-fx-fireball-01.wav',
  thruster: 'opengameart-sound-effect-9/thruster/space_ship_0.ogg',
  splash: (n) => `opengameart-sound-effect-12/6-short-water-splashes/ezwa-water_splash/ezwa-water_splash/water_splash-0${n}.flac`,
  swish: (n) => `opengameart-sound-effect-12/swishes-sound-pack/swishes/swishes/swish-${n}.wav`,
  crossbow: 'opengameart-sound-effect-8/medieval-sound-effects-weapon-textures/medieval_sfx_textures_1_of_2/Crossbow Shoot.wav',
  calm: 'opengameart-music-28/a-lurking-evil-horror-ambience/evil_0.ogg',
  tension: 'opengameart-music-25/tension-0/tension_loop.flac',
  boss: 'opengameart-music-12/basilisk-boss-battle-loop/basilisk_boss_battle_in_game.ogg',
};

// the outdoor tails of audio/synth.js (GUNFIRE[..].tail and .echo; explosion; boss roar)
const TAIL = {
  pistol: { secs: 1.1, decay: 3.4, wet: 0.3, lp: 3200, echo: [[0.22, 0.16, 1900]] },
  shotgun: { secs: 1.8, decay: 2.9, wet: 0.42, lp: 2100, echo: [[0.3, 0.24, 1300], [0.64, 0.12, 900]] },
  smg: { secs: 0.7, decay: 4, wet: 0.18, lp: 3600 },
  rifle: { secs: 2.2, decay: 2.6, wet: 0.44, lp: 2500, echo: [[0.36, 0.3, 1400], [0.76, 0.16, 1000], [1.2, 0.08, 800]] },
  turret: { secs: 0.6, decay: 4, wet: 0.15, lp: 3000 },
  explosion: { secs: 2.6, decay: 2.4, wet: 0.5, lp: 1500 },
  roar: { secs: 1.8, decay: 2.5, wet: 0.35, lp: 1800 },
  far: { secs: 1.8, decay: 2.5, wet: 0.5, lp: 1500 },
};

// ------------------------------------------------------------------ the sounds
// A take: { f: source, at/len (seconds) | ev: event index | trim, pre, post, fi, fo, rate, gain, hp, lp,
//   mix: [take + { delay }], tail, dur (final length), env (gain points) }
// A sound: { q: 'gun' | 'fx' | 'voice' | 'amb' | 'music' (encoding), peak (recorded-only names), loop: { fade, append } }
const q = (quality, extra) => ({ q: quality, ...extra });
const S = {
  // gunfire: the dry recorded shot + the game's outdoor tail
  shot_pistol: q('gun', { takes: [1.402, 6.44, 10.656].map((at) => ({ f: PR + 'Walther PPQ/X_39P.wav', at, len: 0.25, fo: 0.08, tail: TAIL.pistol, dur: 1.3 })) }),
  shot_smg: q('gun', { takes: [0.306, 3.496, 6.722].map((at) => ({ f: PR + 'Carl Gustav M45/G_31P.wav', at, len: 0.4, fo: 0.15, tail: TAIL.smg, dur: 0.85 })) }),
  shot_shotgun: q('gun', { play: 24000, takes: [[0.426, 1], [3.46, 1]].map(([at, r]) => ({ f: PR + 'Nova/O_21P.wav', at, len: 0.6, fo: 0.2, rate: r, tail: TAIL.shotgun, dur: 2.2 })) }),
  shot_rifle: q('gun', { play: 24000, takes: [[0.572, 1], [5.66, 1]].map(([at, r]) => ({ f: PR + 'Tikka/W_29P.wav', at, len: 0.8, fo: 0.25, rate: r, tail: TAIL.rifle, dur: 2.6 })) }),
  shot_turret: q('gun', { takes: [{ f: PR + 'AR-15/D_24P.wav', at: 0.544, len: 0.6 }, { f: PR + 'AR-15/D_32P.wav', at: 0.698, len: 0.45 }, { f: PR + 'AR-15/D_32P.wav', at: 5.642, len: 0.45 }].map((t) => ({ ...t, fo: 0.15, tail: TAIL.turret, dur: 0.75 })) }),
  shot_crossbow: q('gun', { takes: [1, 1.05].map((r) => ({ f: O.crossbow, ev: 0, evOpt: { gap: 0.1, floor: 0.03 }, rate: r, dur: 0.5, fo: 0.15 })) }),
  // handling (timed to the reload animation by audio/foley.js)
  mag_out: q('fx', { takes: [0, 1].map((ev) => ({ f: MT + 'Walther PPQ/X_5.wav', ev })) }),
  mag_in: q('fx', { takes: [0, 1].map((ev) => ({ f: MT + 'Walther PPQ/X_4.wav', ev })) }),
  mag_slap: q('fx', { takes: [1, 1.06].map((r) => ({ f: MT + 'AR-15/D_4.wav', ev: 0, rate: r })) }),
  mag_drop: q('fx', { takes: ['000', '003'].map((n) => ({ f: KI(`impact_metal_medium_${n}`), trim: true })) }),
  slide_pull: q('fx', { takes: [1, 0.95].map((r) => ({ f: MT + 'Walther PPQ/X_8.wav', ev: 0, rate: r })) }),
  slide_release: q('fx', { takes: [1, 1.05].map((r) => ({ f: MT + 'Walther PPQ/X_11.wav', trim: true, rate: r })) }),
  slide_lock: q('fx', { takes: [1, 1.05].map((r) => ({ f: MT + 'Walther PPQ/X_14.wav', ev: 0, rate: r })) }),
  charge_pull: q('fx', { takes: [1, 0.96].map((r) => ({ f: MT + 'AR-15/D_9.wav', ev: 0, rate: r })) }),
  charge_release: q('fx', { takes: [{ f: MT + 'AR-15/D_13.wav', trim: true }, { f: MT + 'AR-15/D_10.wav', trim: true }] }),
  shell_in: q('fx', { takes: [0, 1, 2].map((ev) => ({ f: MT + 'Nova/O_3.wav', ev })) }),
  pump_back: q('fx', { takes: [1, 1.04].map((r) => ({ f: MT + 'Nova/O_4.wav', ev: 0, rate: r })) }),
  pump_fwd: q('fx', { takes: [1, 1.04].map((r) => ({ f: MT + 'Nova/O_5.wav', ev: 0, rate: r })) }),
  dry_pistol: q('fx', { takes: [1, 1.05].map((r) => ({ f: MT + 'Walther PPQ/X_18.wav', trim: true, rate: r })) }),
  dry_smg: q('fx', { takes: [1.12, 1.18].map((r) => ({ f: MT + 'Walther PPQ/X_18.wav', trim: true, rate: r })) }),
  dry_heavy: q('fx', { takes: [{ f: MT + 'Nova/O_8.wav', trim: true }, { f: MT + 'Tikka/W_13.wav', trim: true }] }),
  low_ammo: q('fx', { takes: ['002', '003'].map((n) => ({ f: KU(`glass_${n}`), trim: true })) }),
  holster: q('fx', { takes: ['cloth_belt', 'cloth_belt_2'].map((n) => ({ f: KR(n), trim: true, dur: 0.4, fo: 0.15 })) }),
  draw: q('fx', { takes: [['cloth_2', 'AR-15/D_20.wav'], ['cloth_4', 'Tikka/W_18.wav']].map(([c, k]) => ({ f: KR(c), trim: true, dur: 0.25, fo: 0.1, gain: 0.6, mix: [{ f: MT + k, trim: true, delay: 0.2 }] })) }),
  cloth: q('fx', { takes: ['cloth_1', 'cloth_2', 'cloth_3'].map((n) => ({ f: KR(n), trim: true, dur: 0.35, fo: 0.12 })) }),
  pouch: q('fx', { takes: ['handle_small_leather', 'handle_small_leather_2'].map((n) => ({ f: KR(n), trim: true })) }),
  // impacts and hit feedback
  imp_flesh: q('fx', { takes: ['000', '001', '002', '003'].map((n) => ({ f: KI(`impact_punch_heavy_${n}`), trim: true, dur: 0.35, fo: 0.12 })) }),
  imp_head: q('fx', { takes: ['000', '001', '002'].map((n) => ({ f: KI(`impact_punch_medium_${n}`), trim: true, rate: 1.1, dur: 0.35, fo: 0.12 })) }),
  imp_boss: q('fx', { takes: ['000', '001', '002'].map((n) => ({ f: KI(`impact_plate_heavy_${n}`), trim: true })) }),
  imp_dirt: q('fx', { takes: ['000', '001', '002'].map((n) => ({ f: KI(`impact_soft_medium_${n}`), trim: true })) }),
  imp_wood: q('fx', { takes: ['000', '001', '002'].map((n) => ({ f: KI(`impact_wood_medium_${n}`), trim: true })) }),
  hit_tick: q('fx', { takes: ['001', '004'].map((n) => ({ f: KU(`tick_${n}`), trim: true })) }),
  head_tick: q('fx', { takes: ['005', '006'].map((n) => ({ f: KU(`glass_${n}`), trim: true })) }),
  kill_confirm: q('fx', { takes: ['002', '003'].map((n) => ({ f: KI('impact_soft_medium_003'), trim: true, mix: [{ f: KU(`glass_${n}`), trim: true, delay: 0.01, gain: 0.45 }] })) }),
  // zombies
  z_groan: q('voice', { play: 16000, takes: [{ f: ZP(17), trim: true }, { f: ZP(19), trim: true }, { f: O.moan1, trim: true, dur: 1.8, fo: 0.4 }, { f: O.moans, ev: 0, dur: 2, fo: 0.45 }] }),
  z_scream: q('voice', { takes: [{ f: CR('scream_01'), trim: true }, { f: CR('scream_02'), trim: true }, { f: O.fast, trim: true }, { f: O.scream, at: 0.56, len: 1.1, fo: 0.3 }] }),
  z_brute: q('voice', { play: 16000, takes: [{ f: ZP(16), trim: true }, { f: CR('roar_02'), trim: true }, { f: CR('troll_02'), trim: true }] }),
  z_gurgle: q('voice', { takes: ['burble_01', 'burble_02', 'spit_02'].map((n) => ({ f: CR(n), trim: true })) }),
  z_bark: q('voice', { takes: [{ f: CR('barking_01'), trim: true }, { f: CR('barking_02'), trim: true }, { f: CR('barking_01'), trim: true, rate: 0.9 }] }),
  z_snarl: q('voice', { takes: [O.dogSnarl, O.dogGrowl].map((f) => ({ f, trim: true })) }),
  z_attack: q('voice', { takes: [4, 5, 6, 10].map((n) => ({ f: ZP(n), trim: true })) }),
  z_die: q('voice', { play: 16000, takes: [1, 2, 3, 9].map((n) => ({ f: ZP(n), trim: true })) }),
  z_step: q('voice', { takes: ['001', '002', '003', '004'].map((n) => ({ f: KI(`footstep_grass_${n}`), trim: true, rate: 0.9, dur: 0.4, fo: 0.15 })) }),
  z_step_heavy: q('voice', { takes: ['000', '001', '002'].map((n) => ({ f: KI(`impact_soft_heavy_${n}`), trim: true })) }),
  boss_roar: q('voice', { play: 16000, takes: [{ f: O.roar, at: 0.15, len: 2.8, fo: 0.7 }, { f: O.snarls, ev: 1, dur: 2.8, fo: 0.7 }].map((t) => ({ ...t, tail: TAIL.roar, dur: 3.4 })) }),
  // explosions and grenades
  explosion: q('gun', { play: 24000, takes: [{ f: O.boom, trim: true, dur: 3.4, fo: 0.6 }, { f: KS('low_frequency_explosion_000'), trim: true, mix: [{ f: KS('explosion_crunch_004'), trim: true, gain: 0.6 }] }].map((t) => ({ ...t, tail: TAIL.explosion, dur: 3.5, fo: 0.8 })) }),
  nade_pin: q('fx', { takes: [{ f: KR('metal_latch'), trim: true }] }),
  nade_throw: q('fx', { takes: [3, 7].map((n) => ({ f: O.swish(n), trim: true })) }),
  nade_bounce: q('fx', { takes: ['000', '001', '002'].map((n) => ({ f: KI(`impact_metal_light_${n}`), trim: true })) }),
  // the player
  step_grass: q('voice', { takes: ['000', '001', '002', '003', '004'].map((n) => ({ f: KI(`footstep_grass_${n}`), trim: true, dur: 0.45, fo: 0.15 })) }),
  step_wood: q('voice', { takes: ['000', '001', '002', '003'].map((n) => ({ f: KI(`footstep_wood_${n}`), trim: true })) }),
  step_water: q('voice', { takes: [2, 5, 3].map((n) => ({ f: O.splash(n), trim: true, dur: 0.5, fo: 0.15 })) }),
  land: q('voice', { takes: ['003', '004'].map((n) => ({ f: KI(`impact_soft_heavy_${n}`), trim: true })) }),
  jump: q('voice', { takes: ['cloth_4', 'cloth_3'].map((n) => ({ f: KR(n), trim: true, dur: 0.3, fo: 0.12 })) }),
  hurt: q('voice', { takes: ['01', '02', '08', '11'].map((n) => ({ f: O.hurt(n), trim: true })) }),
  heartbeat: q('voice', { takes: [{ f: O.heart, trim: true, dur: 0.85, fo: 0.15 }] }),
  heli: q('amb', { takes: [{ f: O.heli, at: 10, len: 7.4, env: [[0, 0.15], [2.6, 1], [3.8, 1], [7.2, 0], [7.4, 0]] }] }),
  // weather
  // one long strike at 21.3 s in a rain recording: the close crack and the roll, and a later stretch as a far one
  thunder: q('amb', { takes: [{ f: O.thunder, at: 21.2, len: 4.2, fo: 1.2 }, { f: O.thunder, at: 25.3, len: 4.2, rate: 0.9, fi: 0.3, fo: 1.2 }] }),
  rain_loop: q('amb', { play: 22050, loop: { fade: 1 }, takes: [{ f: O.rain, at: 2, len: 7, fi: 0, fo: 0 }] }),
  crickets_loop: q('amb', { loop: { fade: 1 }, takes: [{ f: O.crickets, at: 0, len: 7, fi: 0, fo: 0 }] }),
  surf_loop: q('amb', { loop: { fade: 1.25 }, takes: [{ f: O.wave(1), trim: true, fi: 0.3, fo: 0.4, mix: [{ f: O.wave(4), trim: true, delay: 3.4, fi: 0.3, fo: 0.4 }, { f: O.wave(3), trim: true, delay: 6.4, fi: 0.3, fo: 0.4 }], dur: 8.65, fo2: 0 }] }),
  // recorded-only: the beds behind the live wind and flamethrower (sfx.ambience, sfx.flame), and the flame's whoomp
  wind_loop: q('amb', { peak: 0.5, loop: { fade: 1, append: true }, takes: [{ f: O.wind, at: 0, len: 60, fi: 0, fo: 0 }] }),
  // the flamethrower's roar: the steady middle of a thruster recording (the game low-passes it)
  flame_loop: q('amb', { peak: 0.5, loop: { fade: 0.6 }, takes: [{ f: O.thruster, at: 0.45, len: 4.2, fi: 0, fo: 0 }] }),
  flame_start: q('fx', { peak: 0.5, takes: [{ f: O.fireball, trim: true, dur: 1.2, fo: 0.5 }] }),
  // recorded-only: interface and world sounds that used to be live tones and noise bursts (sfx.js falls back to those)
  ui_click: q('fx', { peak: 0.45, takes: ['click_001', 'select_001'].map((n) => ({ f: KU(n), trim: true })) }),
  ui_pickup: q('fx', { peak: 0.45, takes: ['pluck_001', 'pluck_002'].map((n) => ({ f: KU(n), trim: true })) }),
  ui_heal: q('fx', { peak: 0.4, takes: [{ f: KU('maximize_001'), trim: true }] }),
  ui_coin: q('fx', { peak: 0.35, takes: [{ f: KR('handle_coins_2'), trim: true }, { f: KR('handle_coins'), trim: true, dur: 0.5, fo: 0.2 }] }),
  ui_buy: q('fx', { peak: 0.45, takes: [{ f: KU('confirmation_001'), trim: true }] }),
  ui_deny: q('fx', { peak: 0.4, takes: ['error_001', 'error_004'].map((n) => ({ f: KU(n), trim: true })) }),
  ui_card: q('fx', { peak: 0.45, takes: [{ f: KU('select_003'), trim: true }] }),
  ui_mission: q('fx', { peak: 0.45, takes: [{ f: KJ('Steel jingles/jingles_steel_0'), trim: true }] }),
  ui_wave: q('fx', { peak: 0.45, takes: [{ f: KJ('Hit jingles/jingles_hit_4'), trim: true }] }),
  ui_night: q('fx', { play: 16000, peak: 0.45, takes: [{ f: CR('howl'), trim: true, rate: 0.7, tail: TAIL.far, dur: 2.6, fo: 0.8 }] }),
  ui_dawn: q('fx', { peak: 0.4, takes: [{ f: KJ('Steel jingles/jingles_steel_4'), trim: true }] }),
  ui_bossdown: q('fx', { peak: 0.45, takes: [{ f: KJ('Hit jingles/jingles_hit_0'), trim: true }] }),
  ui_door_open: q('fx', { peak: 0.5, takes: [{ f: KR('door_open_1'), trim: true }] }),
  ui_door_close: q('fx', { peak: 0.55, takes: ['door_close_1', 'door_close_2'].map((n) => ({ f: KR(n), trim: true })) }),
  ui_lock: q('fx', { peak: 0.4, takes: [{ f: KR('metal_latch'), trim: true }] }),
  ui_unlock: q('fx', { peak: 0.4, takes: [{ f: KR('metal_click'), trim: true }] }),
  ui_crate: q('fx', { peak: 0.6, takes: [{ f: KI('impact_wood_heavy_000'), trim: true, mix: [{ f: KR('creak_3'), trim: true, delay: 0.05, gain: 0.5 }] }] }),
  ui_break: q('fx', { peak: 0.9, takes: [{ f: KI('impact_wood_heavy_001'), trim: true, mix: [{ f: KI('impact_plank_medium_000'), trim: true, gain: 0.7 }] }] }),
  ui_repair: q('fx', { peak: 0.3, takes: ['001', '002'].map((n) => ({ f: KI(`impact_plank_medium_${n}`), trim: true, dur: 0.35, fo: 0.15 })) }),
  ui_thud: q('fx', { peak: 0.6, takes: [{ f: KI('impact_soft_heavy_001'), trim: true }] }),
  ui_splash: q('fx', { play: 22050, peak: 0.5, takes: [1, 4].map((n) => ({ f: O.splash(n), trim: true, dur: 0.9, fo: 0.3 })) }),
  ui_spit: q('fx', { peak: 0.45, takes: ['spit_01', 'spit_03'].map((n) => ({ f: CR(n), trim: true })) }),
  ui_rock: q('fx', { peak: 0.6, takes: [{ f: KI('impact_mining_000'), trim: true, rate: 0.8 }] }),
  ui_fuse: q('fx', { peak: 0.3, takes: [{ f: KU('tick_002'), trim: true }] }),
  ui_windup: q('voice', { play: 16000, peak: 0.45, takes: [{ f: O.growl11, trim: true, rate: 0.8 }] }),
  ui_sizzle: q('fx', { peak: 0.2, takes: [{ f: O.fire, at: 0.5, len: 0.3, hp: 2000, fo: 0.1 }] }),
  ui_flare: q('fx', { peak: 0.3, takes: [{ f: O.fireball, trim: true, rate: 1.3, dur: 1.1, fo: 0.4 }] }),
  // music: one loop per mood (audio/music.js crossfades them)
  music_calm: q('music', { peak: 0.7, loop: { fade: 3 }, takes: [{ f: O.calm, at: 0, len: 600, fi: 0, fo: 0 }] }),
  music_wave: q('music', { peak: 0.7, loop: { fade: 2, append: true }, takes: [{ f: O.tension, at: 0, len: 600, fi: 0, fo: 0 }] }),
  music_boss: q('music', { peak: 0.7, loop: { fade: 2, append: true }, takes: [{ f: O.boss, at: 0, len: 600, fi: 0, fo: 0 }] }),
};
// file encoding, and the rate the game decodes at (memory: 4 bytes a sample)
const QUALITY = { gun: { sr: 44100, kbps: 96, play: 32000 }, fx: { sr: 44100, kbps: 80, play: 24000 }, voice: { sr: 32000, kbps: 64, play: 24000 }, amb: { sr: 32000, kbps: 64, play: 16000 }, music: { sr: 24000, kbps: 56, play: 22050 } };

// ------------------------------------------------------------------ build one take
const cache = new Map();
const used = new Set();
function src(f) {
  if (!cache.has(f)) { const p = join(CACHE, f); if (!existsSync(p)) throw new Error(`missing source: ${f} (run tools/audio/fetch.mjs)`); cache.set(f, A.decode(p)); used.add(f); }
  return cache.get(f);
}
function take(t) {
  const d = src(t.f);
  let x;
  if (t.ev != null) {
    const ev = A.events(d, t.evOpt || {})[t.ev]; if (!ev) throw new Error(`no event ${t.ev} in ${t.f}`);
    const pre = t.pre ?? 0.005; x = A.slice(d, ev.t0 - pre, t.len ?? ev.len + pre + (t.post ?? 0.04));
  } else if (t.trim) {
    const [a, b] = A.bounds(d, 0.02), pre = Math.round((t.pre ?? 0.004) * A.WR), post = Math.round((t.post ?? 0.04) * A.WR);
    x = d.slice(Math.max(0, a - pre), Math.min(d.length, b + post));
  } else x = A.slice(d, t.at ?? 0, t.len ?? d.length / A.WR);
  if (t.hp) A.biquad(x, A.WR, 'highpass', t.hp);
  if (t.lp) A.biquad(x, A.WR, 'lowpass', t.lp);
  x = A.rate(x, t.rate || 1);
  A.fades(x, t.fi ?? 0.002, t.fo ?? Math.min(0.03, (x.length / A.WR) * 0.2));
  if (t.gain) A.scale(x, t.gain);
  for (const m of t.mix || []) x = A.mixInto(x, take({ ...m, mix: null }), m.delay || 0, 1);
  if (t.tail) x = A.outdoorTail(x, t.tail);
  if (t.env) x = A.envelope(x, t.env);
  if (t.dur) { x = A.fit(x, t.dur); if (t.fo2 !== 0 && (t.tail || t.fo)) A.fades(x, 0, Math.min(t.dur * 0.4, t.fo ?? 0.3)); }
  return x;
}

// ------------------------------------------------------------------ run
mkdirSync(OUT, { recursive: true });
if (!ONLY) for (const f of readdirSync(OUT)) if (/\.mp3$/.test(f)) rmSync(join(OUT, f));
const list = {}, report = [];
const prev = existsSync(join(root, 'src/audio/recorded-list.js')) ? readFileSync(join(root, 'src/audio/recorded-list.js'), 'utf8') : '';
for (const [name, s] of Object.entries(S)) {
  if (ONLY && !ONLY.includes(name)) continue;
  const Q = QUALITY[s.q], durs = [], bytes = [];
  s.takes.forEach((t, i) => {
    let x = take(t);
    if (s.loop) x = A.loopFile(x, s.loop.fade, s.loop.append);
    A.normalise(x, 0.95);
    const file = join(OUT, `${name}_${i + 1}.mp3`);
    A.encodeMp3(x, file, Q.sr, Q.kbps);
    durs.push(+(x.length / A.WR).toFixed(3)); bytes.push(statSync(file).size);
  });
  list[name] = { n: s.takes.length, sr: s.play || Q.play, d: durs, ...(s.peak ? { peak: s.peak } : {}), ...(s.loop ? { loop: s.loop.fade } : {}) };
  report.push(`${name.padEnd(16)} ${s.takes.length} x ${durs.map((d) => d.toFixed(2)).join('/')} s  ${(bytes.reduce((a, b) => a + b, 0) / 1024).toFixed(0)} KB`);
}
if (ONLY) { console.log(report.join('\n')); console.log('(--only: recorded-list.js and credits not rewritten)'); process.exit(0); }

const js = `// Generated by tools/audio/build.mjs from CC0 recordings (sources and licences: SOUND_CREDITS.md). Do not edit.
// name: { n: takes (public/audio/<name>_<1..n>.mp3), sr: the rate the game decodes at, d: each take's length (s),
//   peak: loudness for a name with no recipe in synth.js, loop: seconds at the end folded over the start }
export const REC = ${JSON.stringify(list, null, 0).replace(/\},"/g, '},\n  "').replace(/^\{/, '{\n  ').replace(/\}\}$/, '},\n}')};
`;
writeFileSync(join(root, 'src/audio/recorded-list.js'), js);

// credits: every source file used, grouped by pack
const sources = JSON.parse(readFileSync(join(here, 'sources.json'), 'utf8'));
const byPath = new Map(sources.files.map((x) => [`${x.repo}/${x.path}`, x]));
const packs = new Map();
for (const f of [...used].sort()) {
  const x = byPath.get(f); if (!x) throw new Error(`not in sources.json: ${f}`);
  const p = sources.packs[x.pack]; if (!packs.has(x.pack)) packs.set(x.pack, { ...p, files: [] }); packs.get(x.pack).files.push(x.path.split('/').pop());
}
const md = [`# Sound credits

Every recorded sound and piece of music in Island Outbreak comes from the recordings below. All of them are
dedicated to the public domain under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/): no credit is
required, it is given here anyway. The files in \`public/audio/\` are cut, trimmed, mixed and re-encoded from them by
\`tools/audio/build.mjs\` (the guns and the explosion also get the game's own outdoor reverb tail).
\`tools/audio/sources.json\` pins every source file (mirror, path, SHA-256); \`tools/audio/fetch.mjs\` downloads them.
`];
for (const [, p] of [...packs].sort((a, b) => a[1].title.localeCompare(b[1].title))) {
  md.push(`## ${p.title}\n\nBy ${p.author}. Licence: CC0 1.0. Original page: ${p.page}. Taken from the mirror ${p.mirror}.\n\nFiles used: ${p.files.map((f) => `\`${f}\``).join(', ')}.\n`);
}
writeFileSync(join(root, 'SOUND_CREDITS.md'), md.join('\n'));
// sources.json keeps only the files the sounds use: fetch.mjs downloads exactly these
const keep = sources.files.filter((x) => used.has(`${x.repo}/${x.path}`)), keepPacks = Object.fromEntries([...new Set(keep.map((x) => x.pack))].sort().map((k) => [k, sources.packs[k]]));
if (keep.length !== sources.files.length) writeFileSync(join(here, 'sources.json'), JSON.stringify({ licence: sources.licence, packs: keepPacks, files: keep }, null, 1) + '\n');

const total = readdirSync(OUT).filter((f) => f.endsWith('.mp3')).reduce((s, f) => s + statSync(join(OUT, f)).size, 0);
// sound effects stay decoded; of the music only the playing loop (two while they cross-fade)
const fx = Object.entries(list).filter(([k]) => !k.startsWith('music_')), music = Object.entries(list).filter(([k]) => k.startsWith('music_'));
// in the game's bank a loop is its length less the seconds folded over its start (sfx.js, loopify)
const mem = (lite) => fx.reduce((s, [, r]) => s + r.d.slice(0, lite ? 2 : r.n).reduce((a, d) => a + (d - (r.loop || 0)) * r.sr * 4, 0), 0) / 1048576;
const musicMem = music.reduce((m, [, r]) => Math.max(m, r.d[0] * r.sr * 4), 0) / 1048576;
console.log(report.join('\n'));
console.log(`\n${Object.keys(list).length} sounds, ${readdirSync(OUT).filter((f) => f.endsWith('.mp3')).length} files, ${(total / 1048576).toFixed(2)} MB; decoded effects ${mem(false).toFixed(1)} MB (phones, two takes each: ${mem(true).toFixed(1)} MB), music up to ${musicMem.toFixed(1)} MB a loop`);
console.log(`${used.size} source files from ${packs.size} packs; wrote src/audio/recorded-list.js and SOUND_CREDITS.md${prev && prev !== js ? ' (list changed)' : ''}`);

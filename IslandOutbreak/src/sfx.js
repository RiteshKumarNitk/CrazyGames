// The sound engine. Every sound is original and procedural (see audio/synth.js): after the first tap the recipes
// are rendered once into a bank of buffers (several variations each) with an OfflineAudioContext, so a shot or
// a footstep is just one buffer source. Until a sound is baked its recipe runs live instead.
//
// Mix: master (volume, mute) -> a limiter -> speakers, fed by three buses: effects, ambience and music, each with
// its own volume from Settings. World sounds take a position and are placed around the listener (audio/spatial.js).
// Voices are capped per sound and overall, the oldest giving way, so a big wave never piles up hundreds of nodes.
import { RECIPES, LOOPS, SR, setSeed, hash, normalise, loopify } from './audio/synth.js';
import { spatial, makeListener, setListener } from './audio/spatial.js';
import { shotCues } from './audio/foley.js';
import { Music } from './audio/music.js';

const MAX_VOICES = 32;
// what bakes first: the sounds of the first seconds of play
const FIRST = ['shot_crossbow', 'shot_pistol', 'shot_smg', 'shot_shotgun', 'shot_rifle', 'hit_tick', 'head_tick', 'kill_confirm', 'imp_flesh', 'imp_head', 'imp_dirt', 'imp_wood', 'dry_pistol', 'dry_smg', 'dry_heavy', 'holster', 'draw', 'step_grass', 'z_groan', 'z_step'];
export const BAKE_ORDER = [...FIRST, ...Object.keys(RECIPES).filter((n) => !FIRST.includes(n))];
// each zombie type's voice and footstep
export const ZVOX = { screamer: 'z_scream', alpha: 'z_bark', firefighter: 'z_groan', hound: 'z_bark', howler: 'z_scream', climber: 'z_scream', walker: 'z_groan', runner: 'z_scream', brute: 'z_brute', boss: 'z_brute', spitter: 'z_gurgle', bloater: 'z_gurgle' };
const DRY = { crossbow: 'dry_heavy', flamer: 'dry_heavy', pistol: 'dry_pistol', smg: 'dry_smg', shotgun: 'dry_heavy', rifle: 'dry_heavy' };
const DRAW_PITCH = { crossbow: 0.98, flamer: 0.88, pistol: 1.12, smg: 1.04, shotgun: 0.9, rifle: 0.95 };
// the mixer's default levels (Settings > Audio)
export const LEVELS = { vol: 1, musicVol: 0.6, sfxVol: 1, ambVol: 0.8 };

export class Sfx {
  constructor() {
    this.ctx = null; this.master = null; this.muted = false; this.platformMuted = false; this.vol = 1; this.noiseBuf = null;
    this.levels = { music: LEVELS.musicVol, sfx: LEVELS.sfxVol, amb: LEVELS.ambVol };
    this.bus = {}; this.bank = new Map(); this.last = new Map(); this.voices = []; this.baked = 0; this.baking = false;
    this.L = makeListener(); this._s = {}; this.music = null; this.amb = null; this.beatT = 0; this.weatherLv = [0, 0]; this.nightK = 0; this.indoor = false; // nightK, not night: night() is the nightfall sound
  }
  init() {
    if (this.ctx) { if (this.ctx.state !== 'running' && this.ctx.state !== 'closed' && !this.paused) this.ctx.resume(); return; } // iOS: 'suspended' or 'interrupted' (a call, the app in the background) until a tap
    try {
      const c = this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.limiter = c.createDynamicsCompressor(); // keeps a grenade in a crowd from clipping
      const L = this.limiter; L.threshold.value = -8; L.knee.value = 6; L.ratio.value = 10; L.attack.value = 0.003; L.release.value = 0.25;
      this.master = c.createGain(); this.master.connect(L); L.connect(c.destination);
      for (const b of ['sfx', 'amb', 'music']) { this.bus[b] = c.createGain(); }
      this.ambLp = c.createBiquadFilter(); this.ambLp.type = 'lowpass'; this.ambLp.frequency.value = 20000; // indoors: the weather is muffled
      this.bus.sfx.connect(this.master); this.bus.amb.connect(this.ambLp); this.ambLp.connect(this.master); this.bus.music.connect(this.master);
      this.canPan = typeof c.createStereoPanner === 'function';
      const n = c.sampleRate * 0.5, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
      this.noiseBuf = b;
      this.music = new Music(c, this.bus.music);
      this.apply();
      this.bake();
    } catch (e) { this.ctx = null; }
  }
  // ------------------------------------------------------------------ levels
  setMuted(m) { this.muted = m; this.apply(); }
  setVolume(v) { this.vol = Math.max(0, Math.min(1, v)); this.apply(); }
  setPlatformMuted(m) { this.platformMuted = m; this.apply(); }
  // from the save: { musicVol, sfxVol, ambVol } (0..1)
  setLevels(S) { const k = (v, d) => (Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : d); this.levels = { music: k(S.musicVol, LEVELS.musicVol), sfx: k(S.sfxVol, LEVELS.sfxVol), amb: k(S.ambVol, LEVELS.ambVol) }; this.apply(); }
  apply() {
    if (!this.master) return;
    const t = this.ctx.currentTime, set = (p, v) => p.setTargetAtTime(v, t, 0.03);
    set(this.master.gain, this.muted || this.platformMuted ? 0 : 0.85 * this.vol);
    set(this.bus.sfx.gain, this.levels.sfx); set(this.bus.amb.gain, this.levels.amb); set(this.bus.music.gain, this.levels.music * 0.8);
  }
  suspend(on) { if (!this.ctx) return; this.paused = on; if (on) this.ctx.suspend(); else this.ctx.resume(); }
  // ------------------------------------------------------------------ the bank
  async bake() {
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OAC || this.baking) return;
    this.baking = true;
    for (const name of BAKE_ORDER) {
      const D = RECIPES[name], list = [];
      const n = this.lite ? Math.min(D.n, 2) : D.n; // phones and tablets: two takes of each sound (11 MB of sound becomes about 8)
      for (let i = 0; i < n; i++) {
        try { list.push(await this.render(OAC, name, D, i)); } catch (e) { /* this variation stays live */ }
      }
      if (list.length) { this.bank.set(name, list); this.baked++; }
    }
    this.baking = false;
  }
  async render(OAC, name, D, i) {
    const extra = D.loop || 0, len = Math.ceil((D.dur + extra) * SR), c = new OAC(1, len, SR);
    setSeed(hash(name) + i * 7919);
    const out = c.createGain(); out.connect(c.destination);
    D.fn(c, out, 0, i);
    const buf = await new Promise((res, rej) => { c.oncomplete = (e) => res(e.renderedBuffer); const p = c.startRendering(); if (p && p.then) p.then(res, rej); });
    let data = buf.getChannelData(0);
    normalise(data, D.peak);
    if (!extra) return buf;
    data = loopify(data, Math.ceil(D.dur * SR));
    const b = this.ctx.createBuffer(1, data.length, SR); b.getChannelData(0).set(data); return b;
  }
  // decoded sound in memory, in bytes (32-bit samples)
  bankBytes() { let b = 0; for (const l of this.bank.values()) for (const x of l) b += x.length * 4; return b; }
  pick(name, list) { if (list.length === 1) return list[0]; let i = Math.floor(Math.random() * list.length); if (i === this.last.get(name)) i = (i + 1) % list.length; this.last.set(name, i); return list[i]; }
  // ------------------------------------------------------------------ voices
  // o: { vol, pos ({x,y,z}: placed in the world), range, ref, rate, jit (random pitch), delay, bus, key (voice group), max (per group), pri }
  play(name, o = {}) {
    const c = this.ctx, D = RECIPES[name];
    if (!c || !D || c.state === 'closed') return null;
    let vol = o.vol ?? 1, pan = 0, lp = 0;
    if (o.pos) { const s = spatial(this.L, o.pos, o.range || 40, o.ref || 3, this._s); if (!s) return null; vol *= s.gain; pan = s.pan; lp = s.lp; }
    if (vol < 0.004) return null;
    const now = c.currentTime, at = now + (o.delay || 0), key = o.key || name, pri = o.pri || 1;
    this.prune(now);
    let n = 0, old = null; for (const v of this.voices) if (v.key === key) { n++; if (!old || v.t0 < old.t0) old = v; }
    if (n >= (o.max || 3)) this.stop(old);
    if (this.voices.length >= MAX_VOICES) { // the least important and oldest gives way; nothing gives way to a less important sound
      let w = null; for (const v of this.voices) if (!w || v.pri < w.pri || (v.pri === w.pri && v.t0 < w.t0)) w = v;
      if (w.pri > pri) return null; this.stop(w);
    }
    const g = c.createGain(); g.gain.value = vol;
    let tail = g;
    if (lp && lp < 15000) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; tail.connect(f); tail = f; }
    if (pan && this.canPan) { const p = c.createStereoPanner(); p.pan.value = pan; tail.connect(p); tail = p; }
    tail.connect(this.bus[o.bus || 'sfx']);
    const list = this.bank.get(name), rate = (o.rate || 1) * (1 + (Math.random() - 0.5) * 2 * (o.jit ?? 0.03));
    let src = null, dur = D.dur;
    if (list) { src = c.createBufferSource(); src.buffer = this.pick(name, list); src.playbackRate.value = rate; src.connect(g); src.start(at); dur = src.buffer.duration / rate; }
    else { if (D.loop) return null; setSeed(Math.random() * 1e9); D.fn(c, g, at, Math.floor(Math.random() * D.n)); } // not baked yet: run it live
    const v = { key, src, g, t0: at, end: at + dur, pri };
    this.voices.push(v);
    return v;
  }
  prune(now) { let j = 0; for (const v of this.voices) if (v.end > now) this.voices[j++] = v; this.voices.length = j; }
  stop(v) {
    if (!v) return; const t = this.ctx.currentTime;
    v.g.gain.setTargetAtTime(0, t, 0.012); if (v.src) try { v.src.stop(t + 0.06); } catch (e) { /* already stopped */ }
    const i = this.voices.indexOf(v); if (i >= 0) this.voices.splice(i, 1);
  }
  // every frame: where the listener is, the music's mood, the heartbeat, the ambience
  // st: { m (camera matrixWorld elements), x, y, z (head), mood, near (zombies close), lowHp, night (0..1), indoor }
  update(dt, st) {
    if (!this.ctx) return;
    setListener(this.L, st.m, st.x, st.y, st.z);
    if (this.music) { this.music.setMood(st.mood, st.near); this.music.update(dt); }
    if (st.lowHp) { this.beatT -= dt; if (this.beatT <= 0) { this.beatT = 0.95; this.play('heartbeat', { vol: 0.75, jit: 0, pri: 2 }); } } else this.beatT = 0;
    this.nightK = st.night; this.indoor = st.indoor;
    this.flameOff(this.ctx.currentTime);
    this.ambience();
  }
  // ------------------------------------------------------------------ the player's gun
  shot(kind = 'pistol') {
    this.play(`shot_${kind}`, { vol: 1, jit: 0.025, key: 'shot', max: kind === 'smg' ? 4 : 3, pri: 3 });
    for (const [d, s, v] of shotCues(kind)) this.play(s, { vol: v, delay: d, pri: 2 });
  }
  // the flamethrower: a roaring hiss (live, from the noise buffer) that holds while the ticks keep coming, with crackles
  flame() {
    const c = this.ctx; if (!c || c.state !== 'running' || !this.noiseBuf) return;
    if (!this.fl) {
      const s = c.createBufferSource(), f = c.createBiquadFilter(), lo = c.createBiquadFilter(), g = c.createGain();
      s.buffer = this.noiseBuf; s.loop = true; s.playbackRate.value = 0.8; f.type = 'lowpass'; f.frequency.value = 1700; lo.type = 'peaking'; lo.frequency.value = 160; lo.gain.value = 9; g.gain.value = 0;
      s.connect(f); f.connect(lo); lo.connect(g); g.connect(this.bus.sfx); s.start(); this.fl = { g, until: 0, on: false };
    }
    const t = c.currentTime; this.fl.until = t + 0.12;
    if (!this.fl.on) { this.fl.on = true; this.fl.g.gain.setTargetAtTime(0.5, t, 0.03); this.noise(0.12, 600, 1, 0.3, 'lowpass'); } // the whoomp as it lights
    if (Math.random() < 0.3) this.noise(0.025, 2500 + Math.random() * 2500, 3, 0.1, 'bandpass');
  }
  flameOff(t) { if (this.fl && this.fl.on && t > this.fl.until) { this.fl.on = false; this.fl.g.gain.setTargetAtTime(0, t, 0.07); } }
  // after a shot: the pistol's slide locks back on the last round; a ping when the magazine runs low
  afterShot(w) {
    if (w.id === 'pistol' && w.ammo === 0) this.play('slide_lock', { vol: 0.8, delay: 0.04, pri: 2 });
    else if (w.ammo > 0 && w.ammo <= Math.max(1, Math.floor(w.G.mag * 0.25)) && w.G.mag > 2) this.play('low_ammo', { vol: 0.7, delay: 0.03, jit: 0 });
  }
  setGun(id) { this.gun = id; }
  empty() { this.play(DRY[this.gun] || 'dry_pistol', { vol: 0.9, pri: 2 }); }
  reload() { this.play('cloth', { vol: 0.4 }); } // the rest is timed to the animation (foley)
  foley(name, vol) { this.play(name, { vol, jit: 0.04, key: 'foley', max: 3, pri: 2 }); }
  // id: the gun being raised (none: a menu click)
  swap(id) {
    if (!id) { this.noise(0.06, 2500, 2, 0.25, 'bandpass'); this.tone('square', 400, 600, 0.04, 0.1, 0.05); return; }
    this.play('holster', { vol: 0.7, pri: 2 }); this.play('draw', { vol: 0.85, delay: 0.14, rate: DRAW_PITCH[id] || 1, jit: 0.02, pri: 2 });
  }
  // ------------------------------------------------------------------ hits and kills
  // a bullet hit on a zombie at pos: the impact out there, plus a dry tick (a crisp ring for a headshot) on the player's ears
  hit(head, pos, kind) {
    if (pos) this.play(kind === 'boss' ? 'imp_boss' : head ? 'imp_head' : 'imp_flesh', { vol: 0.9, pos, range: 60, ref: 6, key: 'imp', max: 4, jit: 0.06 });
    this.play(head ? 'head_tick' : 'hit_tick', { vol: head ? 0.85 : 0.6, key: 'tick', max: 2, jit: 0.02, pri: 2 });
  }
  kill(head, pos, kind) {
    if (pos) { this.play(head ? 'imp_head' : 'imp_flesh', { vol: 1, pos, range: 60, ref: 6, key: 'imp', max: 4 }); this.play('z_die', { vol: 0.8, pos, range: 40, key: 'zvox', max: 4, delay: 0.05 }); }
    this.play('kill_confirm', { vol: 0.8, key: 'tick', max: 2, jit: 0.02, pri: 2 });
    if (head) this.play('head_tick', { vol: 0.6, delay: 0.02, key: 'tick', max: 2, jit: 0.02 });
  }
  // a bullet hitting the ground or a wall
  impact(pos, wood) { this.play(wood ? 'imp_wood' : 'imp_dirt', { vol: 0.7, pos, range: 45, ref: 4, key: 'impw', max: 3, jit: 0.08 }); }
  splat() { this.play('imp_flesh', { vol: 0.8 }); }
  // ------------------------------------------------------------------ zombies
  howlFar(pos) { this.play('z_bark', { vol: 1, pos, range: 120, ref: 16, key: 'howl', max: 1, jit: 0.03, rate: 0.5 }); } // an Alpha far off, before it comes
  zombie(type, pos) { const big = type === 'boss' || type === 'howler'; this.play(ZVOX[type] || 'z_groan', { vol: big ? 1 : 0.85, pos, range: big ? 70 : 42, ref: big ? 8 : 3, key: 'zvox', max: 4, jit: 0.06, rate: type === 'boss' ? 0.8 : type === 'alpha' ? 0.68 : type === 'firefighter' ? 0.9 : type === 'screamer' ? 1.2 : 1 }); }
  shriek(pos) { this.play('z_scream', { vol: 1, pos, range: 75, ref: 10, key: 'scream', max: 2, jit: 0.04, rate: 1.3 }); } // a Screamer's scream
  zStep(type, pos) { if (type === 'howler') type = 'boss'; const heavy = type === 'boss' || type === 'brute'; this.play(heavy ? 'z_step_heavy' : 'z_step', { vol: heavy ? (type === 'boss' ? 1 : 0.7) : 0.55, pos, range: heavy ? (type === 'boss' ? 55 : 30) : 18, ref: 2, key: 'zstep', max: 5, jit: 0.1, rate: type === 'boss' ? 0.75 : 1 }); }
  zAttack(type, pos) { if (type === 'hound' || type === 'alpha') { this.play('z_snarl', { vol: 0.85, pos, range: 25, key: 'zatk', max: 2, jit: 0.1, pri: 2 }); return; } this.play('z_attack', { vol: 0.9, pos, range: 25, key: 'zatk', max: 2, jit: 0.08, rate: type === 'brute' || type === 'boss' ? 0.7 : type === 'runner' ? 1.15 : 1, pri: 2 }); }
  groan(vol = 0.12, pos) { this.play('z_groan', { vol: pos ? 0.85 : vol * 6, pos, key: 'zvox', max: 4 }); }
  scream(vol = 0.2, pos) { this.play('z_scream', { vol: pos ? 0.85 : vol * 4, pos, key: 'zvox', max: 4 }); }
  // big: the boss (a brute charging uses its own growl)
  roar(vol = 0.4, pos, big = true) { this.play(big ? 'boss_roar' : 'z_brute', { vol: pos ? 1 : Math.min(1, vol * 2), pos, range: big ? 90 : 50, ref: big ? 10 : 4, key: 'roar', max: 2, pri: 3 }); }
  spit(vol = 0.3, pos) { if (pos) this.play('z_gurgle', { vol: 0.5, pos, range: 35, key: 'zvox', max: 4, rate: 1.4 }); this.noise(0.25, 1400, 2, pos ? 0.2 : vol, 'bandpass'); }
  slam(vol = 1, pos) { this.play('explosion', { vol: pos ? 0.8 : vol * 0.8, pos, range: 90, ref: 8, rate: 0.6, key: 'boom', max: 3, pri: 3 }); this.play('z_step_heavy', { vol: 1, pos, range: 90, ref: 8, rate: 0.6 }); }
  windup(vol = 0.4) { this.tone('sawtooth', 60, 140, 0.8, vol * 0.4); }
  rock(vol = 0.5, pos) { this.play('z_step_heavy', { vol: pos ? 0.9 : vol * 1.6, pos, range: 50, ref: 4, rate: 0.85 }); this.noise(0.4, 300, 1, vol * 0.5); }
  bossDown() { this.explode(1); [0, 0.25, 0.5, 0.75].forEach((d, i) => this.tone('triangle', 330 + i * 110, 330 + i * 110, 0.3, 0.2, 0.6 + d)); }
  fuse() { this.tone('square', 1800, 1800, 0.05, 0.12); }
  // ------------------------------------------------------------------ explosions and grenades
  explode(vol = 1, pos) { this.play('explosion', { vol: pos ? 1 : vol, pos, range: 160, ref: 10, key: 'boom', max: 3, jit: 0.06, pri: 3 }); }
  pin() { this.play('nade_pin', { vol: 0.8, pri: 2 }); this.play('nade_throw', { vol: 0.7, delay: 0.18 }); }
  bounce(vol = 0.3, pos) { this.play('nade_bounce', { vol: pos ? 0.7 : Math.min(1, vol * 2.5), pos, range: 30, key: 'nade', max: 2, jit: 0.1 }); }
  // ------------------------------------------------------------------ the player
  step(surface, vol, sprint) { this.play(`step_${surface}`, { vol, jit: 0.08, rate: sprint ? 1.06 : 1, key: 'pstep', max: 2 }); }
  land(hard) { this.play('land', { vol: hard ? 0.9 : 0.6 }); }
  jump() { this.play('jump', { vol: 0.6 }); }
  hurt() { this.play('hurt', { vol: 0.8, key: 'hurt', max: 1, jit: 0.05, pri: 3 }); }
  // ------------------------------------------------------------------ the world
  turret(vol = 0.2, pos) { this.play('shot_turret', { vol: pos ? 0.8 : vol * 3, pos, range: 60, ref: 4, key: 'turret', max: 2, jit: 0.04 }); }
  // the weather's levels (every frame); the loops start once they are baked
  weather(rain, wind) { this.weatherLv[0] = rain; this.weatherLv[1] = wind; }
  ambience() {
    const c = this.ctx; if (!c || c.state !== 'running') return;
    if (!this.amb) { // wind is live (its colour moves with the gusts); rain, surf and crickets are baked loops
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = this.noiseBuf; s.loop = true; s.playbackRate.value = 0.5; f.type = 'lowpass'; f.frequency.value = 420; f.Q.value = 0.8; g.gain.value = 0;
      s.connect(f); f.connect(g); g.connect(this.bus.amb); s.start();
      this.amb = { wind: { g, f }, lvl: {} };
    }
    const A = this.amb, t = c.currentTime;
    for (const name of LOOPS) if (!A[name] && this.bank.has(name)) { const s = c.createBufferSource(), g = c.createGain(); s.buffer = this.bank.get(name)[0]; s.loop = true; g.gain.value = 0; s.connect(g); g.connect(this.bus.amb); s.start(); A[name] = { g }; }
    const [rain, wind] = this.weatherLv, inside = this.indoor ? 1 : 0;
    const set = (k, node, v, tc = 0.8) => { if (!node || Math.abs((A.lvl[k] ?? -1) - v) < 0.004) return; A.lvl[k] = v; node.g.gain.setTargetAtTime(v, t, tc); };
    set('rain', A.rain_loop, Math.min(1, rain) * 0.55, 0.6);
    set('wind', A.wind, Math.max(0, wind - 0.3) * 0.16 + 0.015);
    set('surf', A.surf_loop, 0.3 * (1 - 0.6 * inside), 1.5);
    set('crickets', A.crickets_loop, this.nightK * (1 - Math.min(1, rain * 1.5)) * 0.5, 2);
    const wf = Math.round((300 + wind * 300) / 10) * 10; if (A.lvl.wf !== wf) { A.lvl.wf = wf; A.wind.f.frequency.setTargetAtTime(wf, t, 1); }
    const lp = inside ? 900 : 20000; if (A.lvl.lp !== lp) { A.lvl.lp = lp; this.ambLp.frequency.setTargetAtTime(lp, t, 0.25); }
  }
  // distant thunder: after the flash, a crack when it is close, then the long roll
  heli() { this.play('heli', { vol: 0.7, key: 'heli', max: 1 }); }
  thunder(vol = 0.6, delay = 0.5) { this.play('thunder', { vol: Math.min(1, vol * 1.3), delay, bus: 'amb', key: 'thunder', max: 2, jit: 0.08, rate: vol > 0.6 ? 1 : 0.85 }); }
  // ------------------------------------------------------------------ small interface sounds (live, simple)
  noise(dur, freq, q, vol, type = 'lowpass', t0 = 0) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime + t0, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noiseBuf; f.type = type; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f); f.connect(g); g.connect(this.bus.sfx); s.start(t); s.stop(t + dur + 0.02);
  }
  tone(type, f0, f1, dur, vol, t0 = 0) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime + t0, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(this.bus.sfx); o.start(t); o.stop(t + dur + 0.02);
  }
  pickup() { this.tone('triangle', 700, 1100, 0.09, 0.2); this.tone('triangle', 1100, 1400, 0.08, 0.15, 0.07); }
  heal() { [0, 0.06, 0.12].forEach((d, i) => this.tone('sine', 500 + i * 160, 520 + i * 160, 0.12, 0.2, d)); }
  crate() { this.noise(0.3, 400, 1, 0.5); this.tone('sine', 100, 50, 0.2, 0.4); }
  flare() { this.noise(1.2, 4000, 0.6, 0.12, 'highpass'); }
  door(open) { this.noise(0.35, open ? 700 : 500, 3, 0.25, 'bandpass'); this.tone('sawtooth', open ? 180 : 140, open ? 260 : 90, 0.3, 0.06); if (!open) this.tone('sine', 120, 50, 0.15, 0.4, 0.25); }
  lock(on) { this.tone('square', on ? 1200 : 900, on ? 800 : 1300, 0.05, 0.2); this.tone('square', on ? 600 : 1500, on ? 400 : 1700, 0.05, 0.18, 0.07); }
  thud(vol = 0.5) { this.tone('sine', 110, 45, 0.22, vol); this.noise(0.12, 400, 1, vol * 0.6); }
  breakDoor() { this.noise(0.6, 900, 0.8, 0.9); this.tone('sawtooth', 160, 40, 0.5, 0.35); }
  repair() { this.tone('square', 700, 650, 0.04, 0.12); }
  coin() { this.tone('square', 990, 990, 0.06, 0.12); this.tone('square', 1320, 1320, 0.1, 0.12, 0.06); }
  buy() { [0, 0.08, 0.16].forEach((d, i) => this.tone('triangle', 660 + i * 220, 660 + i * 220, 0.12, 0.2, d)); }
  deny() { this.tone('square', 220, 160, 0.18, 0.18); }
  splash(vol = 0.2) { this.noise(0.3, 900, 1, vol); }
  sizzle() { this.noise(0.15, 5000, 1, 0.08, 'highpass'); }
  night() { [0, 0.3, 0.6].forEach((d, i) => this.tone('triangle', 220 - i * 30, 200 - i * 30, 0.5, 0.18, d)); }
  dawn() { [0, 0.15, 0.3].forEach((d, i) => this.tone('triangle', 440 + i * 110, 440 + i * 110, 0.25, 0.15, d)); }
  card(r = 0) { [0, 0.07, 0.14, 0.21].slice(0, 2 + r).forEach((d, i) => this.tone('triangle', 520 + i * 180, 520 + i * 180, 0.12, 0.2, d)); }
  mission() { [0, 0.1, 0.2, 0.32].forEach((d, i) => this.tone('triangle', [523, 659, 784, 1047][i], [523, 659, 784, 1047][i], 0.18, 0.2, d)); }
  wave() { [0, 0.18, 0.36].forEach((d, i) => this.tone('square', 330 + i * 110, 330 + i * 110, 0.16, 0.18, d)); }
}

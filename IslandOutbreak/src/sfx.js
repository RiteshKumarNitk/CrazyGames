// The sound engine. The sounds are recordings (public/audio: CC0, cut and mixed by tools/audio/build.mjs, sources in
// SOUND_CREDITS.md, list in audio/recorded-list.js), fetched and decoded once the sound starts (the first tap, or the
// main page itself where the browser lets sound start without one: early()), the most needed first,
// into a bank of buffers (several takes each), so a shot or a footstep is just one buffer source.
// Every sound the game had before keeps its original procedural recipe (audio/synth.js) as the fallback: it runs
// live until the recording is in, and is baked into the bank for good if the file is missing or will not decode,
// so a failed download never leaves the game silent. The same goes for the interface sounds (live tones) and the
// music (the generative score in audio/music.js until the recorded one plays).
//
// Mix: master (volume, mute) -> a limiter -> speakers, fed by three buses: effects, ambience and music, each with
// its own volume from Settings. World sounds take a position and are placed around the listener (audio/spatial.js).
// Voices are capped per sound and overall, the oldest giving way, so a big wave never piles up hundreds of nodes.
import { RECIPES, LOOPS, SR, setSeed, hash, normalise, loopify } from './audio/synth.js';
import { REC } from './audio/recorded-list.js';
import { spatial, makeListener, setListener } from './audio/spatial.js';
import { shotCues } from './audio/foley.js';
import { Music, Score } from './audio/music.js';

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
// the recordings, in the order they load: the bank's sounds as they bake, then the recorded-only ones (interface,
// the wind and flame beds); the music loads on its own when the score asks (Score in audio/music.js)
export const REC_ORDER = [...BAKE_ORDER.filter((n) => REC[n]), ...Object.keys(REC).filter((n) => !RECIPES[n] && !n.startsWith('music_'))];
// a recorded-only sound as play() sees it: no recipe, so nothing plays until its file is in
const ONLY = Object.fromEntries(Object.entries(REC).filter(([n]) => !RECIPES[n]).map(([n, r]) => [n, { n: r.n, dur: Math.max(...r.d), peak: r.peak }]));
export const REC_WAIT = 4; // seconds the bake waits for a sound's recording before it bakes the recipe (the file still replaces it later)
const REC_JOBS = 6; // files fetched at once
const WIND_REC = 0.8, FLAME_REC = 1.15; // the recorded wind and flame beds, matched by loudness (RMS) to the live noise they replace
// MP3 decoding can leave the encoder's few milliseconds of silence before the sound: how many samples of it to skip (at most 60 ms)
export function leadIn(data, sr) {
  let m = 0; for (let i = 0; i < data.length; i++) { const a = Math.abs(data[i]); if (a > m) m = a; }
  const thr = m * 1e-3, lim = Math.min(data.length - 1, Math.round(sr * 0.06));
  let k = 0; while (k < lim && Math.abs(data[k]) <= thr) k++;
  return k;
}
// p, or false once ms have passed
const within = (p, ms) => { let id; return Promise.race([p, new Promise((r) => { id = setTimeout(() => r(false), Math.max(0, ms)); })]).finally(() => clearTimeout(id)); };
// decodeAudioData with callbacks too (older Safari has no promise form)
const decodeWith = (c, ab) => new Promise((res, rej) => { const p = c.decodeAudioData(ab, res, rej); if (p && p.then) p.then(res, rej); });

export class Sfx {
  constructor() {
    this.ctx = null; this.master = null; this.muted = false; this.platformMuted = false; this.vol = 1; this.noiseBuf = null;
    this.levels = { music: LEVELS.musicVol, sfx: LEVELS.sfxVol, amb: LEVELS.ambVol };
    this.bus = {}; this.bank = new Map(); this.last = new Map(); this.voices = []; this.baked = 0; this.baking = false;
    this.recorded = new Set(); this.recP = null; this.recFirst = null; this.musicBytes = new Map(); this.score = null; // recordings: in the bank, loading, the music files
    this.L = makeListener(); this._s = {}; this.music = null; this.amb = null; this.beatT = 0; this.weatherLv = [0, 0]; this.nightK = 0; this.indoor = false; // nightK, not night: night() is the nightfall sound
  }
  // The main page is up: start the sound without waiting for a tap where the browser allows it (a portal whose frame
  // passes on the player's click, an app's web view, a site the player often plays on). The context is made, and
  // if it runs within `wait` ms the sound starts; if the browser holds it for a gesture it is closed again at once
  // (nothing is left running or loading: a context kept from the start made CI's browser checks time out) and the
  // first tap, click or key starts the sound as before. Resolves true when the sound runs. Not on an iPhone or iPad
  // (older iOS starts only a context made in a gesture), and not while the sound is off.
  async early(wait = 400) {
    const on = () => !!(this.ctx && this.ctx.state === 'running');
    if (this.ctx || typeof window === 'undefined') return on();
    const N = typeof navigator === 'object' ? navigator : {}, AC = window.AudioContext || window.webkitAudioContext;
    const apple = /iP(hone|ad|od)/.test(N.userAgent || '') || (/Mac/.test(N.platform || '') && N.maxTouchPoints > 1);
    if (!AC || apple || this.muted || this.platformMuted) return false;
    try { if (N.getAutoplayPolicy && N.getAutoplayPolicy('audiocontext') === 'disallowed') return false; } catch (e) { /* the browser has no answer */ }
    let c; try { c = new AC(); } catch (e) { return false; }
    if (c.state !== 'running') await new Promise((r) => { const t = setTimeout(r, wait); c.onstatechange = () => { if (c.state === 'running') { clearTimeout(t); r(); } }; });
    c.onstatechange = null;
    if (this.ctx || c.state !== 'running') { try { c.close().catch(() => {}); } catch (e) { /* gone already */ } return on(); } // a tap came first, or the browser waits for one
    this.init(c);
    return on();
  }
  init(pre = null) {
    if (this.ctx) { if (this.ctx.state !== 'running' && this.ctx.state !== 'closed' && !this.paused) this.ctx.resume(); return; } // iOS: 'suspended' or 'interrupted' (a call, the app in the background) until a tap
    try {
      const c = this.ctx = pre || new (window.AudioContext || window.webkitAudioContext)();
      if (this.paused) c.suspend(); // an ad or the pause menu came before the sound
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
      this.score = new Score(c, this.bus.music, (n) => this.loadMusic(n), this.lite ? 1 : 3); // phones keep one music loop decoded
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
  suspend(on) { this.paused = on; if (!this.ctx) return; if (on) this.ctx.suspend(); else this.ctx.resume(); } // kept with no context yet too, so a context made during an ad stays quiet
  // ------------------------------------------------------------------ the bank
  // The recordings load in the background; each recipe waits for its sound's recording (up to REC_WAIT seconds from
  // the start) and is baked only if the recording is not in by then.
  async bake() {
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OAC || this.baking) return;
    this.baking = true;
    this.loadRecorded(OAC);
    const t0 = Date.now();
    for (const name of BAKE_ORDER) {
      const p = this.recP.get(name);
      if (p && await within(p, REC_WAIT * 1000 - (Date.now() - t0))) continue; // its recording is in
      if (this.recorded.has(name)) continue;
      const D = RECIPES[name], list = [];
      const n = this.lite ? Math.min(D.n, 2) : D.n; // phones and tablets: two takes of each sound
      for (let i = 0; i < n; i++) {
        try { list.push(await this.render(OAC, name, D, i)); } catch (e) { /* this variation stays live */ }
      }
      if (list.length && !this.recorded.has(name)) { this.bank.set(name, list); this.baked = this.bank.size; }
    }
    this.baking = false;
  }
  // fetch and decode the recordings, REC_JOBS files at a time in REC_ORDER; recP: name -> a promise of whether it got in
  loadRecorded(OAC) {
    if (this.recP) return;
    this.recP = new Map(); const jobs = [];
    for (const name of REC_ORDER) { let done; this.recP.set(name, new Promise((r) => { done = r; })); jobs.push([name, done]); }
    let next = 0;
    const worker = async () => { while (next < jobs.length) { const [name, done] = jobs[next++]; let ok = false; try { ok = await this.loadRec(OAC, name); } catch (e) { /* it keeps its recipe */ } done(ok); } };
    for (let i = 0; i < REC_JOBS; i++) worker();
    // the music waits for the sounds of the first seconds of play (or 3 s)
    this.recFirst = within(Promise.all(FIRST.filter((n) => this.recP.has(n)).map((n) => this.recP.get(n))), 3000);
  }
  async loadRec(OAC, name) {
    const R = REC[name], peak = RECIPES[name] ? RECIPES[name].peak : R.peak, list = [];
    const n = this.lite ? Math.min(R.n, 2) : R.n;
    for (let i = 1; i <= n; i++) {
      try { list.push(await this.decodeRec(OAC, await this.fetchRec(`${name}_${i}`), R, peak)); } catch (e) { /* a missing take: the others still play */ }
    }
    if (!list.length) return false;
    this.bank.set(name, list); this.last.delete(name); this.recorded.add(name); this.baked = this.bank.size;
    return true;
  }
  async fetchRec(file) {
    const r = await fetch(`audio/${file}.mp3`);
    if (!r.ok) throw new Error(`${file}: HTTP ${r.status}`);
    return r.arrayBuffer();
  }
  // a take as a bank buffer: decoded at the list's rate (most sounds need no more than 24 kHz), the lead-in skipped,
  // a loop folded, at its recipe's loudness
  async decodeRec(OAC, ab, R, peak) {
    const buf = await this.decode(OAC, ab, R.sr), sr = buf.sampleRate, all = buf.getChannelData(0);
    let data = all.subarray(leadIn(all, sr));
    if (R.loop) data = loopify(data, Math.max(1, data.length - Math.round(R.loop * sr)));
    normalise(data, peak);
    const b = this.ctx.createBuffer(1, data.length, sr); b.getChannelData(0).set(data); return b;
  }
  async decode(OAC, ab, sr) {
    for (const r of new Set([sr, Math.max(sr, 22050)])) { // older Safari has no offline context under 22 kHz
      let c; try { c = new OAC(1, 1, r); } catch (e) { continue; }
      try { return await decodeWith(c, ab.slice(0)); } catch (e) { /* the next rate, then the main context */ }
    }
    return decodeWith(this.ctx, ab);
  }
  // a music loop for the score, decoded in place: { buf, a, b } plays from a to b seconds, the end folded over the
  // start. The file's bytes are kept: a loop the score dropped is decoded again when it comes back.
  async loadMusic(name) {
    const R = REC[name], OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!R || !OAC) return null;
    try {
      await this.recFirst;
      if (!this.musicBytes.has(name)) this.musicBytes.set(name, await this.fetchRec(`${name}_1`));
      const buf = await this.decode(OAC, this.musicBytes.get(name).slice(0), this.lite ? Math.min(R.sr, 16000) : R.sr);
      const sr = buf.sampleRate, d = buf.getChannelData(0), k = leadIn(d, sr), F = Math.round((R.loop || 0) * sr), len = d.length - k - F;
      if (len < sr) return null;
      for (let i = 0; i < F; i++) { const x = (i / F) * Math.PI / 2; d[k + i] = d[k + i] * Math.sin(x) + d[k + len + i] * Math.cos(x); }
      normalise(d.subarray(k, k + len), R.peak);
      return { buf, a: k / sr, b: (k + len) / sr };
    } catch (e) { return null; }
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
    const c = this.ctx, D = RECIPES[name] || ONLY[name];
    if (!c || !D || c.state === 'closed') return null;
    const list = this.bank.get(name);
    if (!list && (D.loop || !D.fn)) return null; // a loop, or a recorded-only sound, not in yet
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
    const rate = (o.rate || 1) * (1 + (Math.random() - 0.5) * 2 * (o.jit ?? 0.03));
    let src = null, dur = D.dur;
    if (list) { src = c.createBufferSource(); src.buffer = this.pick(name, list); src.playbackRate.value = rate; src.connect(g); src.start(at); dur = src.buffer.duration / rate; }
    else { setSeed(Math.random() * 1e9); D.fn(c, g, at, Math.floor(Math.random() * D.n)); } // neither recorded nor baked yet: the recipe runs live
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
    if (this.score) { this.score.setMood(st.mood, st.near); this.score.update(dt); }
    if (this.score && this.score.on && !this.score.dead) { if (this.music) { this.music.stop(); this.music = null; } } // the recorded score has taken over
    else {
      if (!this.music && !this.noMusic) try { this.music = new Music(this.ctx, this.bus.music); } catch (e) { this.noMusic = true; } // back to the generative score if the recorded one gave up
      if (this.music) { this.music.setMood(st.mood, st.near); this.music.update(dt); }
    }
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
  // the flamethrower: a roar that holds while the ticks keep coming: the recorded bed (flame_loop) once it is in,
  // live noise with crackles until then
  flame() {
    const c = this.ctx; if (!c || c.state !== 'running' || !this.noiseBuf) return;
    const fb = this.bank.get('flame_loop');
    if (!this.fl || (fb && !this.fl.rec)) {
      if (this.fl) { this.fl.g.gain.setTargetAtTime(0, c.currentTime, 0.03); try { this.fl.s.stop(c.currentTime + 0.2); } catch (e) { /* already stopped */ } }
      const f = c.createBiquadFilter(), lo = c.createBiquadFilter(), g = c.createGain();
      f.type = 'lowpass'; f.frequency.value = fb ? 2400 : 1700; lo.type = 'peaking'; lo.frequency.value = 160; lo.gain.value = fb ? 0 : 9; g.gain.value = 0;
      f.connect(lo); lo.connect(g); g.connect(this.bus.sfx);
      this.fl = { s: this.loopSrc(fb ? fb[0] : this.noiseBuf, f, fb ? 1 : 0.8), g, until: 0, on: false, rec: !!fb };
    }
    const t = c.currentTime; this.fl.until = t + 0.12;
    if (!this.fl.on) { // it lights: the whoomp
      this.fl.on = true; this.fl.g.gain.setTargetAtTime(this.fl.rec ? FLAME_REC : 0.5, t, 0.03);
      if (!this.rec('flame_start', { vol: 0.7, key: 'flame', max: 1 })) this.noise(0.12, 600, 1, 0.3, 'lowpass');
    }
    if (!this.fl.rec && Math.random() < 0.3) this.noise(0.025, 2500 + Math.random() * 2500, 3, 0.1, 'bandpass');
  }
  loopSrc(buf, to, rate = 1) { const s = this.ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.playbackRate.value = rate; s.connect(to); s.start(); return s; }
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
    if (!id) { if (!this.rec('ui_click')) { this.noise(0.06, 2500, 2, 0.25, 'bandpass'); this.tone('square', 400, 600, 0.04, 0.1, 0.05); } return; }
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
  spit(vol = 0.3, pos) {
    if (pos) this.play('z_gurgle', { vol: 0.5, pos, range: 35, key: 'zvox', max: 4, rate: 1.4 });
    if (!this.rec('ui_spit', pos ? { vol: 0.7, pos, range: 35 } : { vol: Math.min(1, vol * 2.5) })) this.noise(0.25, 1400, 2, pos ? 0.2 : vol, 'bandpass');
  }
  slam(vol = 1, pos) { this.play('explosion', { vol: pos ? 0.8 : vol * 0.8, pos, range: 90, ref: 8, rate: 0.6, key: 'boom', max: 3, pri: 3 }); this.play('z_step_heavy', { vol: 1, pos, range: 90, ref: 8, rate: 0.6 }); }
  windup(vol = 0.4) { if (!this.rec('ui_windup', { vol: Math.min(1, vol * 2) })) this.tone('sawtooth', 60, 140, 0.8, vol * 0.4); }
  rock(vol = 0.5, pos) {
    this.play('z_step_heavy', { vol: pos ? 0.9 : vol * 1.6, pos, range: 50, ref: 4, rate: 0.85 });
    if (!this.rec('ui_rock', pos ? { vol: 0.8, pos, range: 50, ref: 4 } : { vol: Math.min(1, vol * 1.6) })) this.noise(0.4, 300, 1, vol * 0.5);
  }
  bossDown() { this.explode(1); if (!this.rec('ui_bossdown', { delay: 0.6 })) [0, 0.25, 0.5, 0.75].forEach((d, i) => this.tone('triangle', 330 + i * 110, 330 + i * 110, 0.3, 0.2, 0.6 + d)); }
  fuse() { if (!this.rec('ui_fuse', { key: 'fuse', max: 2, jit: 0 })) this.tone('square', 1800, 1800, 0.05, 0.12); }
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
  // the weather's levels (every frame); the loops start once they are in the bank
  weather(rain, wind) { this.weatherLv[0] = rain; this.weatherLv[1] = wind; }
  ambience() {
    const c = this.ctx; if (!c || c.state !== 'running') return;
    if (!this.amb) { // the wind goes through a filter that opens with the gusts: live noise until its recording is in; rain, surf and crickets are loops from the bank
      const f = c.createBiquadFilter(), g = c.createGain();
      f.type = 'lowpass'; f.frequency.value = 420; f.Q.value = 0.8; g.gain.value = 0;
      f.connect(g); g.connect(this.bus.amb);
      this.amb = { wind: { g, f, s: this.loopSrc(this.noiseBuf, f, 0.5), rec: false }, lvl: {} };
    }
    const A = this.amb, t = c.currentTime, wb = this.bank.get('wind_loop');
    if (wb && !A.wind.rec) { const old = A.wind.s; A.wind.s = this.loopSrc(wb[0], A.wind.f); A.wind.rec = true; A.lvl.wind = A.lvl.wf = -1; try { old.stop(t + 0.1); } catch (e) { /* already stopped */ } }
    for (const name of LOOPS) {
      const b = this.bank.get(name), L = A[name]; if (!b) continue;
      if (!L) { const g = c.createGain(); g.gain.value = 0; g.connect(this.bus.amb); A[name] = { g, s: this.loopSrc(b[0], g), buf: b[0] }; }
      else if (L.buf !== b[0]) { const old = L.s; L.s = this.loopSrc(b[0], L.g); L.buf = b[0]; try { old.stop(t + 0.1); } catch (e) { /* already stopped */ } } // the recording came after the recipe was baked
    }
    const [rain, wind] = this.weatherLv, inside = this.indoor ? 1 : 0;
    const set = (k, node, v, tc = 0.8) => { if (!node || Math.abs((A.lvl[k] ?? -1) - v) < 0.004) return; A.lvl[k] = v; node.g.gain.setTargetAtTime(v, t, tc); };
    set('rain', A.rain_loop, Math.min(1, rain) * 0.55, 0.6);
    set('wind', A.wind, (Math.max(0, wind - 0.3) * 0.16 + 0.015) * (A.wind.rec ? WIND_REC : 1));
    set('surf', A.surf_loop, 0.3 * (1 - 0.6 * inside), 1.5);
    set('crickets', A.crickets_loop, this.nightK * (1 - Math.min(1, rain * 1.5)) * 0.5, 2);
    const wf = Math.round((A.wind.rec ? 700 + wind * 2500 : 300 + wind * 300) / 10) * 10; if (A.lvl.wf !== wf) { A.lvl.wf = wf; A.wind.f.frequency.setTargetAtTime(wf, t, 1); }
    const lp = inside ? 900 : 20000; if (A.lvl.lp !== lp) { A.lvl.lp = lp; this.ambLp.frequency.setTargetAtTime(lp, t, 0.25); }
  }
  // distant thunder: after the flash, a crack when it is close, then the long roll
  heli() { this.play('heli', { vol: 0.7, key: 'heli', max: 1 }); }
  thunder(vol = 0.6, delay = 0.5) { this.play('thunder', { vol: Math.min(1, vol * 1.3), delay, bus: 'amb', key: 'thunder', max: 2, jit: 0.08, rate: vol > 0.6 ? 1 : 0.85 }); }
  // ------------------------------------------------------------------ small interface and world sounds
  // Recorded (ui_*) once they are in; until then, or if a file failed, the old live tones and noise bursts.
  // rec(): true if the recording took the sound (even out of earshot), false if the caller plays its fallback
  rec(name, o = {}) { if (!this.bank.has(name)) return false; this.play(name, { pri: 2, ...o }); return true; }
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
  pickup() { if (this.rec('ui_pickup')) return; this.tone('triangle', 700, 1100, 0.09, 0.2); this.tone('triangle', 1100, 1400, 0.08, 0.15, 0.07); }
  heal() { if (this.rec('ui_heal')) return; [0, 0.06, 0.12].forEach((d, i) => this.tone('sine', 500 + i * 160, 520 + i * 160, 0.12, 0.2, d)); }
  crate() { if (this.rec('ui_crate')) return; this.noise(0.3, 400, 1, 0.5); this.tone('sine', 100, 50, 0.2, 0.4); }
  flare() { if (this.rec('ui_flare')) return; this.noise(1.2, 4000, 0.6, 0.12, 'highpass'); }
  door(open) { if (this.rec(open ? 'ui_door_open' : 'ui_door_close')) return; this.noise(0.35, open ? 700 : 500, 3, 0.25, 'bandpass'); this.tone('sawtooth', open ? 180 : 140, open ? 260 : 90, 0.3, 0.06); if (!open) this.tone('sine', 120, 50, 0.15, 0.4, 0.25); }
  lock(on) { if (this.rec(on ? 'ui_lock' : 'ui_unlock')) return; this.tone('square', on ? 1200 : 900, on ? 800 : 1300, 0.05, 0.2); this.tone('square', on ? 600 : 1500, on ? 400 : 1700, 0.05, 0.18, 0.07); }
  thud(vol = 0.5) { if (this.rec('ui_thud', { vol: Math.min(1, vol * 1.6) })) return; this.tone('sine', 110, 45, 0.22, vol); this.noise(0.12, 400, 1, vol * 0.6); }
  breakDoor() { if (this.rec('ui_break')) return; this.noise(0.6, 900, 0.8, 0.9); this.tone('sawtooth', 160, 40, 0.5, 0.35); }
  repair() { if (this.rec('ui_repair', { jit: 0.06 })) return; this.tone('square', 700, 650, 0.04, 0.12); } // a hammer blow (barricades, doors)
  click() { if (this.rec('ui_click', { vol: 0.8 })) return; this.tone('square', 700, 650, 0.04, 0.12); } // menus: a tab, a choice, a setting
  coin() { if (this.rec('ui_coin')) return; this.tone('square', 990, 990, 0.06, 0.12); this.tone('square', 1320, 1320, 0.1, 0.12, 0.06); }
  buy() { if (this.rec('ui_buy')) return; [0, 0.08, 0.16].forEach((d, i) => this.tone('triangle', 660 + i * 220, 660 + i * 220, 0.12, 0.2, d)); }
  deny() { if (this.rec('ui_deny')) return; this.tone('square', 220, 160, 0.18, 0.18); }
  splash(vol = 0.2) { if (this.rec('ui_splash', { vol: Math.min(1, vol * 2.5) })) return; this.noise(0.3, 900, 1, vol); }
  sizzle() { if (this.rec('ui_sizzle', { key: 'sizzle', max: 1 })) return; this.noise(0.15, 5000, 1, 0.08, 'highpass'); }
  night() { if (this.rec('ui_night')) return; [0, 0.3, 0.6].forEach((d, i) => this.tone('triangle', 220 - i * 30, 200 - i * 30, 0.5, 0.18, d)); }
  dawn() { if (this.rec('ui_dawn')) return; [0, 0.15, 0.3].forEach((d, i) => this.tone('triangle', 440 + i * 110, 440 + i * 110, 0.25, 0.15, d)); }
  card(r = 0) { if (this.rec('ui_card', { rate: 1 + 0.06 * r, jit: 0 })) return; [0, 0.07, 0.14, 0.21].slice(0, 2 + r).forEach((d, i) => this.tone('triangle', 520 + i * 180, 520 + i * 180, 0.12, 0.2, d)); }
  mission() { if (this.rec('ui_mission')) return; [0, 0.1, 0.2, 0.32].forEach((d, i) => this.tone('triangle', [523, 659, 784, 1047][i], [523, 659, 784, 1047][i], 0.18, 0.2, d)); }
  wave() { if (this.rec('ui_wave')) return; [0, 0.18, 0.36].forEach((d, i) => this.tone('square', 330 + i * 110, 330 + i * 110, 0.16, 0.18, d)); }
}

// Two scores. Score: the recorded music (public/audio/music_*.mp3, CC0, see SOUND_CREDITS.md), one loop per mood.
// Music: an original generative score, played live (a handful of nodes): a dark drone and a pad that follow a slow
// minor progression, and a pulse that comes in as the fight heats up. It plays until the recorded score starts,
// and for good if the recorded one cannot load (sfx.js). setMood() picks the intensity:
// calm on the main page and between waves, tense in a wave (more with zombies close), heavy for the boss.

// the recorded loop for each mood; a loop whose file fails falls back to a calmer one
export const TRACKS = { title: 'music_calm', calm: 'music_calm', wave: 'music_wave', boss: 'music_boss', dead: null };
const CALMER = { music_boss: 'music_wave', music_wave: 'music_calm' };
// levels matched by loudness (RMS) to the generative score: calm under the wave under the boss
export const TRACK_GAIN = { music_calm: 0.65, music_wave: 0.78, music_boss: 1 };

// load(name) resolves to { buf, a, b } (the loop runs from a to b seconds) or null. A loop comes back where it
// left off. Only `keep` loops stay decoded, the least recently played go first (never the one playing).
// on: a recorded loop has played. dead: the calm loop cannot be had, so the generative score plays instead.
export class Score {
  constructor(ctx, out, load, keep = 3) {
    this.c = ctx; this.out = out; this.load = load; this.keep = keep;
    this.loops = new Map(); this.pending = new Set(); this.failed = new Set(); this.pos = {};
    this.cur = null; this.mood = 'title'; this.near = 0; this.on = false; this.dead = false; this.calmOk = false;
  }
  setMood(m, near = 0) { this.mood = m; this.near = near; }
  track(m) { let n = m in TRACKS ? TRACKS[m] : 'music_calm'; while (n && this.failed.has(n)) n = CALMER[n] || null; return n; }
  get(name) {
    if (this.loops.has(name) || this.pending.has(name) || this.failed.has(name)) return;
    this.pending.add(name);
    const fail = () => { this.pending.delete(name); this.failed.add(name); if (name === 'music_calm') { this.dead = true; this.fade(this.c.currentTime); } };
    Promise.resolve().then(() => this.load(name)).then((L) => {
      if (!L) { fail(); return; }
      this.pending.delete(name); this.loops.set(name, L); if (name === 'music_calm') this.calmOk = true;
      this.trim(name === this.track(this.mood) ? name : null); // kept if the mood still wants it
    }, fail);
  }
  trim(also) { for (const n of [...this.loops.keys()]) { if (this.loops.size <= this.keep) break; if (n !== also && (!this.cur || n !== this.cur.name)) this.loops.delete(n); } }
  update() {
    const c = this.c; if (this.dead || c.state !== 'running') return;
    if (!this.calmOk) this.get('music_calm'); // first, whatever the mood: without it the score gives up
    const name = this.track(this.mood), t = c.currentTime;
    if (name) this.get(name);
    if ((this.cur ? this.cur.name : null) !== name && (!name || this.loops.has(name))) { this.fade(t); if (name) this.start(name, t); this.trim(); }
    const C = this.cur; if (!C) return;
    const lv = TRACK_GAIN[C.name] * (this.mood === 'wave' ? 0.85 + 0.15 * Math.min(1, this.near / 10) : this.mood === 'title' ? 0.85 : 1);
    if (Math.abs(lv - C.lv) > 0.01) { C.g.gain.setTargetAtTime(lv, t, C.lv ? 0.6 : 1.2); C.lv = lv; }
  }
  start(name, t) {
    const L = this.loops.get(name), c = this.c, s = c.createBufferSource(), g = c.createGain(), span = L.b - L.a, at = L.a + ((this.pos[name] || 0) % span);
    s.buffer = L.buf; s.loop = true; s.loopStart = L.a; s.loopEnd = L.b; g.gain.value = 0;
    s.connect(g); g.connect(this.out); s.start(t, at);
    this.loops.delete(name); this.loops.set(name, L); // most recently played last
    this.cur = { name, s, g, lv: 0, t0: t - (at - L.a) }; this.on = true;
  }
  // fade the playing loop out and remember where it was
  fade(t) {
    const C = this.cur; if (!C) return;
    this.pos[C.name] = t - C.t0; C.g.gain.setTargetAtTime(0, t, 0.8); try { C.s.stop(t + 5); } catch (e) { /* already stopped */ }
    this.cur = null;
  }
}

// A minor: Am, F, Dm, E (root, third, fifth in Hz)
const CHORDS = [[110, 130.81, 164.81], [87.31, 110, 130.81], [73.42, 87.31, 110], [82.41, 103.83, 123.47]];
export const MOODS = { calm: 0.15, wave: 0.45, boss: 1, dead: 0, title: 0.12 };

export class Music {
  constructor(ctx, out) {
    this.c = ctx; this.k = 0; this.target = 0.12; this.beat = 0; this.next = 0; this.chord = 0; this.boss = false;
    const c = ctx, t = c.currentTime;
    this.out = c.createGain(); this.out.gain.value = 0; this.out.connect(out);
    this.out.gain.setTargetAtTime(1, t, 2); // fade in
    // drone: two detuned saws, root and fifth, through a low-pass that opens with intensity
    this.lp = c.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = 220; this.lp.Q.value = 0.9;
    this.droneG = c.createGain(); this.droneG.gain.value = 0.11; this.lp.connect(this.droneG); this.droneG.connect(this.out);
    this.drone = [-7, 6, 0].map((cents, i) => { const o = c.createOscillator(); o.type = 'sawtooth'; o.detune.value = cents; o.frequency.value = i < 2 ? 55 : 82.4; o.connect(this.lp); o.start(t); return o; });
    // pad: soft triangles an octave up, with a slow swell
    this.padLp = c.createBiquadFilter(); this.padLp.type = 'lowpass'; this.padLp.frequency.value = 900;
    this.padG = c.createGain(); this.padG.gain.value = 0.035; this.padLp.connect(this.padG); this.padG.connect(this.out);
    const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 0.13; lg.gain.value = 0.015; lfo.connect(lg); lg.connect(this.padG.gain); lfo.start(t);
    this.pad = CHORDS[0].map((f) => { const o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = f * 2; o.connect(this.padLp); o.start(t); return o; });
    this.nodes = [...this.drone, ...this.pad, lfo];
    this.noise = null;
  }
  setMood(m, near = 0) { this.target = (MOODS[m] ?? 0.15) + (m === 'wave' ? 0.3 * Math.min(1, near / 10) : 0); this.boss = m === 'boss'; }
  // the recorded score took over: fade out and let the oscillators go
  stop() { const t = this.c.currentTime; this.out.gain.setTargetAtTime(0, t, 0.6); for (const o of this.nodes) try { o.stop(t + 4); } catch (e) { /* already stopped */ } }
  // schedule ahead of the audio clock: chord changes every 2 bars, a pulse every beat once it is tense
  update(dt) {
    const c = this.c; if (c.state !== 'running') return;
    this.k += (this.target - this.k) * Math.min(1, dt * 0.5);
    const k = this.k, t = c.currentTime;
    this.lp.frequency.setTargetAtTime(180 + 900 * k, t, 0.5);
    this.droneG.gain.setTargetAtTime(0.07 + 0.08 * k, t, 0.5);
    this.padG.gain.setTargetAtTime(0.045 * (1 - 0.4 * k), t, 0.8);
    const bpm = 64 + 46 * k, spb = 60 / bpm;
    if (this.next < t) this.next = t + 0.05;
    while (this.next < t + 0.25) {
      const at = this.next, b = this.beat++;
      if (b % 8 === 0) this.change(at, (b / 8) % CHORDS.length);
      if (k > 0.32) this.thump(at, (b % 2 === 0 ? 0.3 : 0.18) * Math.min(1, (k - 0.3) * 2.2));
      if (k > 0.65 && b % 2 === 1) this.tick(at + spb * 0.5, 0.035 * k);
      if (this.boss && b % 8 === 0) this.stab(at);
      this.next += spb;
    }
  }
  change(at, i) {
    const C = CHORDS[i];
    this.pad.forEach((o, j) => o.frequency.setTargetAtTime(C[j] * 2, at, 0.6));
    this.drone[0].frequency.setTargetAtTime(C[0] / 2, at, 0.8); this.drone[1].frequency.setTargetAtTime(C[0] / 2, at, 0.8); this.drone[2].frequency.setTargetAtTime(C[2] / 2, at, 0.8);
  }
  // a low heartbeat-like drum
  thump(at, vol) {
    const c = this.c, o = c.createOscillator(), g = c.createGain();
    o.frequency.setValueAtTime(64, at); o.frequency.exponentialRampToValueAtTime(34, at + 0.22);
    g.gain.setValueAtTime(0.0001, at); g.gain.linearRampToValueAtTime(vol, at + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, at + 0.3);
    o.connect(g); g.connect(this.out); o.start(at); o.stop(at + 0.32);
  }
  // a dry tick on the off-beat
  tick(at, vol) {
    const c = this.c; if (!this.noise) { const n = c.sampleRate * 0.2, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; this.noise = b; }
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; f.type = 'highpass'; f.frequency.value = 6500;
    g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(0.0001, at + 0.05);
    s.connect(f); f.connect(g); g.connect(this.out); s.start(at); s.stop(at + 0.06);
  }
  // a low brass-like stab for the boss
  stab(at) {
    const c = this.c, f = c.createBiquadFilter(), g = c.createGain();
    f.type = 'lowpass'; f.frequency.setValueAtTime(1400, at); f.frequency.exponentialRampToValueAtTime(200, at + 1.2);
    g.gain.setValueAtTime(0.0001, at); g.gain.linearRampToValueAtTime(0.09, at + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, at + 1.4);
    f.connect(g); g.connect(this.out);
    for (const fr of [55, 82.4, 110.5]) { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = fr; o.connect(f); o.start(at); o.stop(at + 1.45); }
  }
}

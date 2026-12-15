// All sounds are synthesised, so the game ships with no audio files.
export class Sound {
  constructor() {
    this.ctx = null;
    this.userMuted = false;
    this.platformMuted = false;
    this.clackDist = 0;
    this.liftT = 0;
  }
  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = (this.ctx = new AC());
    this.master = ctx.createGain(); this.master.connect(ctx.destination);
    this.sfx = ctx.createGain(); this.sfx.gain.value = 0.9; this.sfx.connect(this.master);
    this.music = ctx.createGain(); this.music.gain.value = 0.22 * (this.mv ?? 1); this.music.connect(this.master);
    this.sfx.gain.value = 0.9 * (this.sv ?? 1);
    const len = ctx.sampleRate * 2;
    this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const loop = (filterType, freq, q) => {
      const src = ctx.createBufferSource(); src.buffer = this.noise; src.loop = true;
      const f = ctx.createBiquadFilter(); f.type = filterType; f.frequency.value = freq; f.Q.value = q;
      const g = ctx.createGain(); g.gain.value = 0;
      src.connect(f); f.connect(g); g.connect(this.sfx); src.start();
      return { f, g };
    };
    this.rumble = loop('lowpass', 260, 0.7);
    this.wind = loop('bandpass', 700, 0.6);
    this.buildPlucks();
    this.applyMute();
    this.startMusic();
  }
  setAdMuted(m) { this.adMuted = m; this.applyMute(); }
  resume() { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); }
  applyMute() {
    if (!this.ctx) return;
    const on = !(this.userMuted || this.platformMuted || this.adMuted);
    this.master.gain.setTargetAtTime(on ? 1 : 0, this.ctx.currentTime, 0.05);
  }
  setUserMuted(m) { this.userMuted = m; this.applyMute(); }
  setPlatformMuted(m) { this.platformMuted = m; this.applyMute(); }

  update(dt, v, opts) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const sp = Math.min(v / 18, 1.2);
    this.rumble.g.gain.setTargetAtTime(opts.riding ? 0.05 + sp * 0.2 * (opts.tunnel ? 1.6 : 1) : 0, t, 0.1);
    this.rumble.f.frequency.setTargetAtTime(160 + v * 18, t, 0.1);
    this.wind.g.gain.setTargetAtTime(opts.riding ? Math.min(sp * sp * 0.32, 0.45) : 0, t, 0.15);
    this.wind.f.frequency.setTargetAtTime(500 + v * 70, t, 0.15);
    if (opts.riding) {
      this.clackDist += v * dt;
      if (this.clackDist > 2.4) { this.clackDist = 0; this.click(0.05 + sp * 0.05, 2400); }
      if (opts.lift) { this.liftT += dt; if (this.liftT > 0.11) { this.liftT = 0; this.click(0.06, 3800); } }
    }
  }
  click(vol, freq) {
    const ctx = this.ctx, t = ctx.currentTime;
    const src = ctx.createBufferSource(); src.buffer = this.noise;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 3;
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    src.connect(f); f.connect(g); g.connect(this.sfx);
    src.start(t, Math.random()); src.stop(t + 0.06);
  }
  tone(type, f0, f1, dur, vol, delay = 0) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime + delay;
    const o = ctx.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.sfx); o.start(t); o.stop(t + dur + 0.02);
  }
  coin(streak) {
    const base = 880 * Math.pow(2, Math.min(streak, 12) / 12);
    this.tone('triangle', base, base, 0.09, 0.18);
    this.tone('triangle', base * 1.5, base * 1.5, 0.16, 0.15, 0.06);
  }
  gem() { [1320, 1760, 2093, 2637].forEach((f, i) => this.tone('triangle', f, f, 0.12, 0.14, i * 0.05)); }
  whee() {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    for (const [f0, d, v] of [[520, 0, 0.07], [640, 0.12, 0.05]]) {
      const o = ctx.createOscillator(); o.type = 'sawtooth';
      o.frequency.setValueAtTime(f0, t + d); o.frequency.linearRampToValueAtTime(f0 * 1.9, t + d + 0.45); o.frequency.linearRampToValueAtTime(f0 * 1.2, t + d + 1.1);
      const vib = ctx.createOscillator(); vib.frequency.value = 7; const vg = ctx.createGain(); vg.gain.value = 18; vib.connect(vg); vg.connect(o.frequency);
      const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1400; f.Q.value = 1.5;
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(v, t + d + 0.08); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 1.15);
      o.connect(f); f.connect(g); g.connect(this.sfx); o.start(t + d); o.stop(t + d + 1.2); vib.start(t + d); vib.stop(t + d + 1.2);
    }
  }
  chirp() { for (let k = 0; k < 3; k++) this.tone('sine', 2600 + Math.random() * 900, 4200, 0.08, 0.06, k * 0.1 + Math.random() * 0.05); }
  hoot() { this.tone('sine', 150, 95, 0.9, 0.22); this.tone('sine', 300, 190, 0.9, 0.05); }
  screech() { this.tone('sawtooth', 1100, 600, 0.35, 0.05); }
  whoosh() {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const src = ctx.createBufferSource(); src.buffer = this.noise;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1;
    f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(2400, t + 1.2);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25, t + 0.4); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
    src.connect(f); f.connect(g); g.connect(this.sfx); src.start(t); src.stop(t + 1.5);
  }
  roar() {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const src = ctx.createBufferSource(); src.buffer = this.noise;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 6;
    f.frequency.setValueAtTime(180, t); f.frequency.linearRampToValueAtTime(520, t + 0.5); f.frequency.exponentialRampToValueAtTime(120, t + 2.0);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.9, t + 0.25); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.1);
    src.connect(f); f.connect(g); g.connect(this.sfx); src.start(t); src.stop(t + 2.2);
    this.tone('sawtooth', 95, 60, 1.8, 0.12); this.tone('square', 70, 45, 1.6, 0.06, 0.1);
  }
  boom(dist = 100) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime, vol = Math.max(0.15, 1 - dist / 450);
    const src = ctx.createBufferSource(); src.buffer = this.noise;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(60, t + 2.5);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.8);
    src.connect(f); f.connect(g); g.connect(this.sfx); src.start(t); src.stop(t + 3);
    this.tone('sine', 70, 35, 2.2, 0.3 * vol);
  }
  fire() {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const src = ctx.createBufferSource(); src.buffer = this.noise;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 0.8; f.frequency.setValueAtTime(600, t); f.frequency.linearRampToValueAtTime(1500, t + 1.2);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.45, t + 0.15); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
    src.connect(f); f.connect(g); g.connect(this.sfx); src.start(t, Math.random()); src.stop(t + 1.7);
  }
  bonk() {
    if (!this.ctx) return;
    this.tone('square', 220, 80, 0.25, 0.2); this.tone('triangle', 140, 60, 0.35, 0.25, 0.02);
  }
  splash() {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const src = ctx.createBufferSource(); src.buffer = this.noise;
    const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 900;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.25, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    src.connect(f); f.connect(g); g.connect(this.sfx); src.start(t, Math.random()); src.stop(t + 0.55);
  }
  bell() { this.tone('sine', 1320, 1320, 0.6, 0.12); this.tone('sine', 1760, 1760, 0.8, 0.08, 0.05); }
  fanfare() { [523, 659, 784, 1047].forEach((f, i) => this.tone('triangle', f, f, 0.35, 0.16, i * 0.14)); }
  tap() { this.tone('sine', 660, 880, 0.06, 0.1); }
  // ---- race sounds
  transform(perfect) {
    this.tone('square', 220, 880, 0.16, 0.06); this.tone('sine', 440, 1320, 0.2, 0.1, 0.03);
    if (perfect) [1047, 1319, 1568].forEach((f, i) => this.tone('triangle', f, f, 0.12, 0.12, 0.08 + i * 0.06));
  }
  countdown(go) { if (go) { this.tone('square', 880, 880, 0.45, 0.12); this.tone('sine', 1760, 1760, 0.45, 0.08); } else this.tone('square', 440, 440, 0.18, 0.1); }
  engine(v, form, on, terrain) {
    if (!this.ctx) return;
    if (!this.eng) {
      const ctx = this.ctx;
      const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      o1.type = 'sawtooth'; o2.type = 'square'; f.type = 'lowpass'; f.frequency.value = 500; f.Q.value = 3; g.gain.value = 0;
      o1.connect(f); o2.connect(f); f.connect(g); g.connect(this.sfx); o1.start(); o2.start();
      this.eng = { o1, o2, f, g };
    }
    const e = this.eng, t = this.ctx.currentTime;
    const base = form === 'boat' ? 70 : form === 'cart' ? 46 : 58;
    const fr = base + v * (form === 'cart' ? 2.2 : 4.2);
    e.o1.frequency.setTargetAtTime(fr, t, 0.08); e.o2.frequency.setTargetAtTime(fr * 0.502, t, 0.08);
    e.f.frequency.setTargetAtTime(form === 'boat' ? 380 + v * 18 : 260 + v * 22, t, 0.1);
    e.g.gain.setTargetAtTime(on ? (form === 'cart' ? 0.025 : 0.05) : 0, t, 0.12);
    // rails clatter and water rush ride on the existing noise loops
    if (this.rumble) this.rumble.g.gain.setTargetAtTime(on && terrain === 1 && form === 'cart' ? Math.min(0.3, v * 0.015) : 0, t, 0.1);
    if (this.wind) { this.wind.g.gain.setTargetAtTime(on ? Math.min(0.22, v * 0.009) + (terrain === 2 ? 0.08 : 0) : 0, t, 0.15); this.wind.f.frequency.setTargetAtTime(terrain === 2 ? 1400 : 700, t, 0.2); }
  }

  // ---- banjo-style plucked music (Karplus-Strong) ----
  buildPlucks() {
    const ctx = this.ctx, sr = ctx.sampleRate;
    this.plucks = new Map();
    const make = (freq) => {
      const len = Math.floor(sr * 0.7), N = Math.max(2, Math.round(sr / freq));
      const buf = ctx.createBuffer(1, len, sr), d = buf.getChannelData(0);
      for (let i = 0; i < N; i++) d[i] = Math.random() * 2 - 1;
      for (let i = N; i < len; i++) d[i] = 0.5 * (d[i - N] + d[i - N + 1]) * 0.993;
      return buf;
    };
    const midi = [48, 50, 52, 53, 55, 57, 59, 60, 62, 64, 65, 67, 69, 71, 72, 74, 76];
    for (const m of midi) this.plucks.set(m, make(440 * Math.pow(2, (m - 69) / 12)));
  }
  pluck(m, t, vol) {
    const buf = this.plucks.get(m);
    if (!buf) return;
    const s = this.ctx.createBufferSource(); s.buffer = buf;
    const g = this.ctx.createGain(); g.gain.value = vol;
    s.connect(g); g.connect(this.music); s.start(t);
  }
  startMusic() {
    const chords = [[48, 64, 67, 72], [55, 62, 67, 71], [57, 64, 69, 72], [53, 65, 69, 72]]; // C G Am F
    const roll = [1, 2, 3, 1, 2, 3, 1, 3];
    const step = 60 / 116 / 2;
    let next = this.ctx.currentTime + 0.1, n = 0;
    const tick = () => {
      if (!this.ctx) return;
      if (this.style === 'race') { next = this.raceTick(next); return; }
      while (next < this.ctx.currentTime + 0.25) {
        const bar = Math.floor(n / 8) % 4, k = n % 8;
        const ch = chords[bar];
        if (k === 0 || k === 4) this.pluck(ch[0], next, 0.55);
        this.pluck(ch[roll[k]], next, k % 2 ? 0.28 : 0.38);
        next += step; n++;
      }
    };
    this.musicTimer = setInterval(tick, 90);
  }
  // ---- volumes and the race track (a driving beat: kick, hats, bass and a bright arpeggio) ----
  setVolumes(mv, sv) {
    this.mv = mv; this.sv = sv;
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.music.gain.setTargetAtTime(0.22 * mv, t, 0.05); this.sfx.gain.setTargetAtTime(0.9 * sv, t, 0.05);
  }
  setStyle(st) { if (this.style === st) return; this.style = st; this.rn = 0; this.rnext = this.ctx ? this.ctx.currentTime + 0.1 : 0; }
  raceTick(next) {
    const ctx = this.ctx, step = 60 / 132 / 4;
    if (!this.rnext || this.rnext < ctx.currentTime) this.rnext = ctx.currentTime + 0.05;
    if (!this.noiseBuf) { const len = ctx.sampleRate * 0.3; this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate); const d = this.noiseBuf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1; }
    const roots = [45, 41, 48, 43]; // Am F C G
    const arp = [0, 7, 12, 15, 12, 7, 3, 7];
    while (this.rnext < ctx.currentTime + 0.25) {
      const t = this.rnext, k = this.rn % 16, bar = Math.floor(this.rn / 16) % 4, root = roots[bar];
      const out = this.music;
      if (k % 4 === 0) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.12); g.gain.setValueAtTime(1.1, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.18); o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.2); }
      if (k % 2 === 1) { const sN = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); sN.buffer = this.noiseBuf; f.type = 'highpass'; f.frequency.value = 7000; g.gain.setValueAtTime(k % 4 === 3 ? 0.28 : 0.16, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.05); sN.connect(f); f.connect(g); g.connect(out); sN.start(t); sN.stop(t + 0.06); }
      if (k === 4 || k === 12) { const sN = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); sN.buffer = this.noiseBuf; f.type = 'bandpass'; f.frequency.value = 1800; g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.14); sN.connect(f); f.connect(g); g.connect(out); sN.start(t); sN.stop(t + 0.15); }
      if (k % 2 === 0) { const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = 'sawtooth'; o.frequency.value = 440 * Math.pow(2, (root - 12 - 69) / 12) * (k % 8 === 6 ? 2 : 1); f.type = 'lowpass'; f.frequency.value = 520; g.gain.setValueAtTime(0.32, t); g.gain.exponentialRampToValueAtTime(0.001, t + step * 1.8); o.connect(f); f.connect(g); g.connect(out); o.start(t); o.stop(t + step * 2); }
      { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = 440 * Math.pow(2, (root + 12 + arp[k % 8] - 69) / 12); g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + step * 0.9); o.connect(g); g.connect(out); o.start(t); o.stop(t + step); }
      this.rnext += step; this.rn++;
    }
    return ctx.currentTime;
  }
  land() { this.tone('sine', 140, 50, 0.18, 0.35); }
  whooshUp() { this.tone('sawtooth', 300, 900, 0.25, 0.05); }
}

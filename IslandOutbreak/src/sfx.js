// Small synthesized sounds (no audio files): shots, hits, zombie groans.
export class Sfx {
  constructor() { this.ctx = null; this.master = null; this.muted = false; this.platformMuted = false; this.vol = 1; this.noiseBuf = null; }
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.master = this.ctx.createGain(); this.master.connect(this.ctx.destination);
      const n = this.ctx.sampleRate * 0.5, b = this.ctx.createBuffer(1, n, this.ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
      this.noiseBuf = b;
      this.apply();
    } catch (e) { this.ctx = null; }
  }
  setMuted(m) { this.muted = m; this.apply(); }
  setVolume(v) { this.vol = Math.max(0, Math.min(1, v)); this.apply(); }
  setPlatformMuted(m) { this.platformMuted = m; this.apply(); }
  apply() { if (this.master) this.master.gain.value = this.muted || this.platformMuted ? 0 : 0.6 * this.vol; }
  suspend(on) { if (!this.ctx) return; if (on) this.ctx.suspend(); else this.ctx.resume(); }
  noise(dur, freq, q, vol, type = 'lowpass', t0 = 0) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime + t0, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noiseBuf; f.type = type; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f); f.connect(g); g.connect(this.master); s.start(t); s.stop(t + dur + 0.02);
  }
  tone(type, f0, f1, dur, vol, t0 = 0) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime + t0, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.02);
  }
  shot(kind = 'pistol') {
    if (kind === 'shotgun') { this.noise(0.35, 1200, 0.6, 1); this.tone('square', 110, 40, 0.2, 0.45); this.tone('square', 700, 500, 0.04, 0.1, 0.45); this.noise(0.05, 3000, 2, 0.25, 'bandpass', 0.5); }
    else if (kind === 'smg') { this.noise(0.08, 3200, 0.8, 0.55); this.tone('square', 220, 90, 0.06, 0.2); }
    else if (kind === 'rifle') { this.noise(0.5, 1800, 0.5, 1); this.tone('sawtooth', 140, 35, 0.3, 0.45); this.noise(0.08, 2500, 2, 0.2, 'bandpass', 0.6); }
    else { this.noise(0.18, 2600, 0.7, 0.9); this.tone('square', 160, 50, 0.12, 0.35); }
  }
  swap() { this.noise(0.06, 2500, 2, 0.25, 'bandpass'); this.tone('square', 400, 600, 0.04, 0.1, 0.05); }
  pin() { this.tone('square', 1500, 1300, 0.04, 0.15); this.noise(0.12, 1500, 1, 0.2, 'bandpass', 0.05); }
  bounce(vol = 0.3) { this.tone('triangle', 500, 300, 0.05, vol * 0.4); }
  pickup() { this.tone('triangle', 700, 1100, 0.09, 0.2); this.tone('triangle', 1100, 1400, 0.08, 0.15, 0.07); }
  heal() { [0, 0.06, 0.12].forEach((d, i) => this.tone('sine', 500 + i * 160, 520 + i * 160, 0.12, 0.2, d)); }
  crate() { this.noise(0.3, 400, 1, 0.5); this.tone('sine', 100, 50, 0.2, 0.4); }
  flare() { this.noise(1.2, 4000, 0.6, 0.12, 'highpass'); }
  slam(vol = 1) { this.tone('sine', 70, 25, 0.8, vol); this.noise(0.7, 250, 0.8, vol * 0.9); }
  windup(vol = 0.4) { this.tone('sawtooth', 60, 140, 0.8, vol * 0.4); }
  rock(vol = 0.5) { this.noise(0.4, 300, 1, vol); this.tone('sine', 90, 40, 0.3, vol * 0.5); }
  bossDown() { this.explode(1); [0, 0.25, 0.5, 0.75].forEach((d, i) => this.tone('triangle', 330 + i * 110, 330 + i * 110, 0.3, 0.2, 0.6 + d)); }
  empty() { this.tone('square', 900, 700, 0.04, 0.15); }
  reload() { this.tone('square', 500, 300, 0.05, 0.15); this.tone('square', 700, 900, 0.05, 0.15, 0.35); this.noise(0.06, 3000, 2, 0.3, 'bandpass', 0.7); }
  hit(head) { this.tone('triangle', head ? 1400 : 900, head ? 1800 : 700, 0.07, 0.3); }
  splat() { this.noise(0.25, 600, 1, 0.6); this.tone('sine', 220, 60, 0.25, 0.3); }
  hurt() { this.tone('sawtooth', 200, 90, 0.25, 0.3); }
  groan(vol = 0.12) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
    const base = 70 + Math.random() * 40;
    o.type = 'sawtooth'; o.frequency.value = base; f.type = 'lowpass'; f.frequency.value = 500;
    lfo.frequency.value = 5 + Math.random() * 3; lg.gain.value = 12; lfo.connect(lg); lg.connect(o.frequency);
    g.gain.setValueAtTime(0.001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.2); g.gain.exponentialRampToValueAtTime(0.001, t + 1.1);
    o.connect(f); f.connect(g); g.connect(this.master); o.start(t); lfo.start(t); o.stop(t + 1.2); lfo.stop(t + 1.2);
  }
  door(open) { this.noise(0.35, open ? 700 : 500, 3, 0.25, 'bandpass'); this.tone('sawtooth', open ? 180 : 140, open ? 260 : 90, 0.3, 0.06); if (!open) this.tone('sine', 120, 50, 0.15, 0.4, 0.25); }
  lock(on) { this.tone('square', on ? 1200 : 900, on ? 800 : 1300, 0.05, 0.2); this.tone('square', on ? 600 : 1500, on ? 400 : 1700, 0.05, 0.18, 0.07); }
  thud(vol = 0.5) { this.tone('sine', 110, 45, 0.22, vol); this.noise(0.12, 400, 1, vol * 0.6); }
  breakDoor() { this.noise(0.6, 900, 0.8, 0.9); this.tone('sawtooth', 160, 40, 0.5, 0.35); }
  repair() { this.tone('square', 700, 650, 0.04, 0.12); }
  coin() { this.tone('square', 990, 990, 0.06, 0.12); this.tone('square', 1320, 1320, 0.1, 0.12, 0.06); }
  buy() { [0, 0.08, 0.16].forEach((d, i) => this.tone('triangle', 660 + i * 220, 660 + i * 220, 0.12, 0.2, d)); }
  deny() { this.tone('square', 220, 160, 0.18, 0.18); }
  spit(vol = 0.3) { this.noise(0.25, 1400, 2, vol, 'bandpass'); this.tone('sine', 300, 120, 0.2, vol * 0.5); }
  splash(vol = 0.2) { this.noise(0.3, 900, 1, vol); }
  sizzle() { this.noise(0.15, 5000, 1, 0.08, 'highpass'); }
  explode(vol = 1) { this.noise(0.9, 380, 0.7, vol); this.tone('sine', 90, 30, 0.7, vol * 0.8); this.noise(0.4, 2400, 0.5, vol * 0.4); }
  roar(vol = 0.4) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(70, t); o.frequency.linearRampToValueAtTime(110, t + 0.3); o.frequency.linearRampToValueAtTime(50, t + 1.1);
    f.type = 'lowpass'; f.frequency.value = 700; g.gain.setValueAtTime(0.001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.15); g.gain.exponentialRampToValueAtTime(0.001, t + 1.2);
    o.connect(f); f.connect(g); g.connect(this.master); o.start(t); o.stop(t + 1.25);
    this.noise(1, 300, 1, vol * 0.5);
  }
  scream(vol = 0.2) { this.tone('sawtooth', 600, 300, 0.4, vol); this.tone('square', 900, 450, 0.35, vol * 0.4); }
  fuse() { this.tone('square', 1800, 1800, 0.05, 0.12); }
  night() { [0, 0.3, 0.6].forEach((d, i) => this.tone('triangle', 220 - i * 30, 200 - i * 30, 0.5, 0.18, d)); }
  dawn() { [0, 0.15, 0.3].forEach((d, i) => this.tone('triangle', 440 + i * 110, 440 + i * 110, 0.25, 0.15, d)); }
  card(r = 0) { [0, 0.07, 0.14, 0.21].slice(0, 2 + r).forEach((d, i) => this.tone('triangle', 520 + i * 180, 520 + i * 180, 0.12, 0.2, d)); }
  turret(vol = 0.2) { this.noise(0.07, 3600, 1, vol); this.tone('square', 300, 120, 0.05, vol * 0.5); }
  mission() { [0, 0.1, 0.2, 0.32].forEach((d, i) => this.tone('triangle', [523, 659, 784, 1047][i], [523, 659, 784, 1047][i], 0.18, 0.2, d)); }
  wave() { [0, 0.18, 0.36].forEach((d, i) => this.tone('square', 330 + i * 110, 330 + i * 110, 0.16, 0.18, d)); }
  // weather ambience: one looping noise for rain hiss and one for wind, faded to the weather's levels
  weather(rain, wind) {
    if (!this.ctx) return;
    if (!this.amb) {
      const c = this.ctx, mk = (type, freq, q) => {
        const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
        s.buffer = this.noiseBuf; s.loop = true; s.playbackRate.value = 0.5 + Math.random() * 0.1; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = 0;
        s.connect(f); f.connect(g); g.connect(this.master); s.start();
        return { g, f };
      };
      this.amb = { rain: mk('bandpass', 2600, 0.5), wind: mk('lowpass', 420, 0.8), lvl: [0, 0] };
    }
    const A = this.amb, t = this.ctx.currentTime;
    const r = Math.min(1, rain) * 0.16, w = Math.max(0, wind - 0.4) * 0.12;
    if (Math.abs(r - A.lvl[0]) > 0.004) { A.lvl[0] = r; A.rain.g.gain.setTargetAtTime(r, t, 0.6); }
    if (Math.abs(w - A.lvl[1]) > 0.004) { A.lvl[1] = w; A.wind.g.gain.setTargetAtTime(w, t, 0.8); A.wind.f.frequency.setTargetAtTime(300 + wind * 300, t, 1); }
  }
  // distant thunder: a crack (when close) and a long low rumble, after the flash
  thunder(vol = 0.6, delay = 0.5) {
    if (vol > 0.6) this.noise(0.25, 1800, 0.6, vol * 0.5, 'lowpass', delay);
    this.noise(2.6, 160, 0.7, vol * 0.9, 'lowpass', delay + 0.05);
    this.noise(1.8, 90, 1, vol * 0.7, 'lowpass', delay + 0.4);
  }
}

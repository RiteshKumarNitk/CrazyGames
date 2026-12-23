// Original procedural sound design: every sound in the game is built here from oscillators, filtered noise,
// a soft clipper and a generated room/outdoor reverb. No recorded samples, so nothing to license.
// A recipe is a function (ctx, out, t, i) that schedules nodes on any BaseAudioContext: the engine renders
// each recipe once into a buffer with an OfflineAudioContext (cheap to play back, one node per voice), and
// can also run it live on the real context while the bank is still baking.
//
// RECIPES[name] = { n: variants, dur: seconds, peak: loudness after normalising (0..1), fn, loop?: crossfade s }

export const SR = 24000; // bake rate: enough for gunfire cracks (up to 12 kHz), half the memory of 48 kHz

// ------------------------------------------------------------------ seeded randomness (variants are repeatable)
let seed = 1;
export function setSeed(s) { seed = (Math.abs(Math.floor(s)) % 2147483646) + 1; }
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const jit = (k) => 1 + (rnd() - 0.5) * 2 * k; // 1 +- k
export function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

// ------------------------------------------------------------------ shared buffers (an AudioBuffer works in any context)
const NOISE = new Map(), IRS = new Map(), CURVES = new Map();
function noiseBuffer(c) {
  let b = NOISE.get(c.sampleRate);
  if (!b) {
    const n = Math.floor(c.sampleRate * 2); b = c.createBuffer(1, n, c.sampleRate); const d = b.getChannelData(0);
    let s = 22695477; for (let i = 0; i < n; i++) { s = (s * 16807) % 2147483647; d[i] = s / 1073741823.5 - 1; }
    NOISE.set(c.sampleRate, b);
  }
  return b;
}
// an outdoor tail: decaying noise that gets darker as it fades (trees and houses soak up the highs)
function impulse(c, secs, decay) {
  const key = `${c.sampleRate}|${secs}|${decay}`;
  let b = IRS.get(key);
  if (!b) {
    const n = Math.floor(c.sampleRate * secs); b = c.createBuffer(1, n, c.sampleRate); const d = b.getChannelData(0);
    let s = 1013904223, y = 0;
    for (let i = 0; i < n; i++) {
      s = (s * 16807) % 2147483647; const x = s / 1073741823.5 - 1, k = i / n;
      y += (0.9 - 0.85 * k) * (x - y); // one-pole low-pass closing over time
      d[i] = y * Math.pow(1 - k, decay) * (i < c.sampleRate * 0.012 ? i / (c.sampleRate * 0.012) : 1);
    }
    IRS.set(key, b);
  }
  return b;
}
function curve(k) {
  let C = CURVES.get(k);
  if (!C) { C = new Float32Array(1024); for (let i = 0; i < 1024; i++) { const x = (i / 1023) * 2 - 1; C[i] = ((1 + k) * x) / (1 + k * Math.abs(x)); } CURVES.set(k, C); }
  return C;
}

// ------------------------------------------------------------------ building blocks
const gain = (c, v, out) => { const g = c.createGain(); g.gain.value = v; if (out) g.connect(out); return g; };
// a fast attack and an exponential fade
function env(p, t, peak, atk, dur) { p.setValueAtTime(0.0001, t); p.linearRampToValueAtTime(Math.max(0.0002, peak), t + atk); p.exponentialRampToValueAtTime(0.0001, t + atk + dur); }
// filtered noise: { dur, f, f1 (sweep), type, q, vol, atk }
export function noise(c, out, t, o) {
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), atk = o.atk ?? 0.001;
  s.buffer = noiseBuffer(c); s.playbackRate.value = o.rate || 1;
  f.type = o.type || 'bandpass'; f.frequency.setValueAtTime(o.f || 1000, t); if (o.f1) f.frequency.exponentialRampToValueAtTime(o.f1, t + atk + o.dur); f.Q.value = o.q ?? 1;
  env(g.gain, t, o.vol ?? 1, atk, o.dur);
  s.connect(f); f.connect(g); g.connect(out);
  s.start(t, rnd() * 1.4); s.stop(t + atk + o.dur + 0.03);
}
// an oscillator: { type, f0, f1, glide, dur, vol, atk, vib (Hz deep), vibRate }
export function tone(c, out, t, o) {
  const osc = c.createOscillator(), g = c.createGain(), atk = o.atk ?? 0.002, end = t + atk + o.dur + 0.03;
  osc.type = o.type || 'sine'; osc.frequency.setValueAtTime(o.f0, t);
  if (o.f1 && o.f1 !== o.f0) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.f1), t + (o.glide || atk + o.dur));
  if (o.vib) { const l = c.createOscillator(), lg = gain(c, o.vib); l.frequency.value = o.vibRate || 6; l.connect(lg); lg.connect(osc.frequency); l.start(t); l.stop(end); }
  env(g.gain, t, o.vol ?? 0.5, atk, o.dur);
  osc.connect(g); g.connect(out); osc.start(t); osc.stop(end);
}
// a small hard click: metal on metal, a latch, a pin
function click(c, out, t, f, vol = 0.5, dur = 0.012) {
  noise(c, out, t, { type: 'bandpass', f, q: 3.5, dur, vol });
  tone(c, out, t, { type: 'triangle', f0: f * 0.42, f1: f * 0.3, dur: dur * 1.4, vol: vol * 0.45 });
}
// a struck piece of metal: inharmonic partials that ring out
function ring(c, out, t, f, vol, dur, parts = [1, 2.76, 5.4, 8.9]) { parts.forEach((m, i) => tone(c, out, t, { f0: f * m, dur: dur / (1 + i * 0.7), vol: vol / (1 + i), atk: 0.001 })); }
// a scrape: metal sliding on metal
function scrape(c, out, t, f0, f1, dur, vol) { noise(c, out, t, { type: 'bandpass', f: f0, f1, q: 2.2, dur, vol, atk: dur * 0.3 }); }
// soft clipping for punch
function drive(c, out, k) { const w = c.createWaveShaper(); w.curve = curve(k); w.oversample = 'none'; w.connect(out); return w; }
// a reverb send: returns the input; the tail is low-passed and mixed in at `wet`
function reverb(c, out, secs, decay, wet, lp) {
  const cv = c.createConvolver(); cv.normalize = true; cv.buffer = impulse(c, secs, decay);
  const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp;
  cv.connect(f); f.connect(gain(c, wet, out)); return cv;
}
// a discrete echo off a hillside or a wall
function echo(c, from, out, at, vol, lp) {
  const d = c.createDelay(Math.max(1, at + 0.1)); d.delayTime.value = at;
  const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp;
  from.connect(d); d.connect(f); f.connect(gain(c, vol, out));
}
// a constant bed of filtered noise (for loops)
function bed(c, out, t, dur, type, f, q, vol) {
  const s = c.createBufferSource(), fl = c.createBiquadFilter(); s.buffer = noiseBuffer(c); s.loop = true;
  fl.type = type; fl.frequency.value = f; fl.Q.value = q; s.connect(fl); fl.connect(gain(c, vol, out)); s.start(t, rnd()); s.stop(t + dur);
  return fl;
}

// ------------------------------------------------------------------ gunfire: crack, body, thump, mechanism, outdoor tail
function gun(c, out, t, P) {
  const bus = gain(c, 1), v = jit(0.05);
  bus.connect(drive(c, out, P.drive));
  bus.connect(reverb(c, out, P.tail[0], P.tail[1], P.tail[2], P.tail[3]));
  for (const e of P.echo || []) echo(c, bus, out, e[0] * jit(0.08), e[1], e[2]);
  if (P.snap) noise(c, bus, t, { type: 'highpass', f: P.snap[0], q: 0.7, dur: P.snap[1], vol: P.snap[2] }); // the supersonic crack
  noise(c, bus, t, { type: 'bandpass', f: P.crack[0] * v, q: P.crack[1], dur: P.crack[2], vol: P.crack[3] });
  noise(c, bus, t, { type: 'lowpass', f: P.body[0] * v, f1: P.body[1], q: 0.6, dur: P.body[2] * jit(0.08), vol: P.body[3], atk: 0.002 });
  tone(c, bus, t, { f0: P.thump[0] * v, f1: P.thump[1], dur: P.thump[2], vol: P.thump[3] });
  for (const m of P.mech || []) click(c, bus, t + m[0], m[1] * jit(0.06), m[2], m[3]);
}
const GUNFIRE = {
  // a sharp 9 mm crack, the slide cycling, a short slap back off the trees
  pistol: { drive: 2, snap: null, crack: [3300, 0.9, 0.035, 1], body: [2300, 480, 0.15, 0.85], thump: [175, 55, 0.11, 0.8], mech: [[0.045, 3900, 0.22, 0.012], [0.085, 2700, 0.16, 0.014]], tail: [1.1, 3.4, 0.3, 3200], echo: [[0.22, 0.16, 1900]] },
  // a 12 gauge: a deep wide boom with a heavy rolling tail
  shotgun: { drive: 3, snap: null, crack: [1800, 0.5, 0.06, 1], body: [1500, 200, 0.42, 1], thump: [96, 30, 0.34, 1], mech: [], tail: [1.8, 2.9, 0.42, 2100], echo: [[0.3, 0.24, 1300], [0.64, 0.12, 900]] },
  // a fast, tight, high bark with a short tail (it fires 13 rounds a second)
  smg: { drive: 2.6, snap: null, crack: [4300, 1.1, 0.022, 1], body: [3100, 900, 0.065, 0.7], thump: [215, 90, 0.05, 0.62], mech: [[0.02, 4600, 0.2, 0.008]], tail: [0.7, 4, 0.18, 3600], echo: [] },
  // a high-velocity rifle: supersonic snap, a big body and an echo rolling off the hills
  rifle: { drive: 2.6, snap: [5200, 0.012, 0.9], crack: [2600, 0.7, 0.045, 1], body: [1950, 300, 0.3, 0.95], thump: [122, 34, 0.26, 0.9], mech: [[0.06, 3100, 0.14, 0.014]], tail: [2.2, 2.6, 0.44, 2500], echo: [[0.36, 0.3, 1400], [0.76, 0.16, 1000], [1.2, 0.08, 800]] },
  // the camp's turret: a light, dry, smaller gun
  turret: { drive: 2, snap: null, crack: [3800, 1, 0.025, 1], body: [2600, 800, 0.06, 0.6], thump: [240, 110, 0.04, 0.5], mech: [], tail: [0.6, 4, 0.15, 3000], echo: [] },
};

// ------------------------------------------------------------------ voices: a buzzing source through moving formant filters
const VOWEL = { oo: [[300, 6, 1], [870, 8, 0.5], [2240, 10, 0.25]], uh: [[520, 6, 1], [1190, 8, 0.55], [2390, 10, 0.3]], ah: [[730, 5, 1], [1090, 7, 0.6], [2440, 10, 0.3]], eh: [[530, 6, 1], [1840, 8, 0.5], [2480, 10, 0.35]] };
// o: { path: [[frac, Hz]...], dur, atk, vowels: [from, to], fk (formant scale), vib, vibRate, sub, breath, drive, vol, flutter (Hz of a wet AM) }
function vocal(c, out, t, o) {
  const dur = o.dur, end = t + dur + 0.05, fk = o.fk || 1;
  const src = c.createOscillator(); src.type = 'sawtooth';
  o.path.forEach(([k, f], i) => (i === 0 ? src.frequency.setValueAtTime(f, t) : src.frequency.linearRampToValueAtTime(f, t + k * dur)));
  if (o.vib) { const l = c.createOscillator(), lg = gain(c, o.vib); l.type = 'triangle'; l.frequency.value = o.vibRate || 6; l.connect(lg); lg.connect(src.frequency); l.start(t); l.stop(end); }
  const mix = gain(c, 1), sh = c.createWaveShaper(); sh.curve = curve(o.drive || 4); mix.connect(sh);
  src.connect(mix);
  if (o.sub) { const s2 = c.createOscillator(); s2.type = 'square'; o.path.forEach(([k, f], i) => (i === 0 ? s2.frequency.setValueAtTime(f / 2, t) : s2.frequency.linearRampToValueAtTime(f / 2, t + k * dur))); s2.connect(gain(c, o.sub, mix)); s2.start(t); s2.stop(end); }
  if (o.breath) { const nb = c.createBufferSource(), bf = c.createBiquadFilter(); nb.buffer = noiseBuffer(c); bf.type = 'bandpass'; bf.frequency.value = 1400 * fk; bf.Q.value = 0.6; nb.connect(bf); bf.connect(gain(c, o.breath * 2, mix)); nb.start(t, rnd()); nb.stop(end); }
  const amp = c.createGain(); amp.connect(out);
  const p = amp.gain; p.setValueAtTime(0.0001, t); p.linearRampToValueAtTime(o.vol ?? 1, t + (o.atk || 0.08)); p.linearRampToValueAtTime((o.vol ?? 1) * 0.7, t + dur * 0.6); p.exponentialRampToValueAtTime(0.0001, t + dur);
  let dest = amp;
  if (o.flutter) { const fl = c.createGain(), l = c.createOscillator(), lg = gain(c, 0.5); fl.gain.value = 0.5; l.frequency.value = o.flutter; l.connect(lg); lg.connect(fl.gain); fl.connect(amp); l.start(t); l.stop(end); dest = fl; }
  const A = VOWEL[o.vowels[0]], B = VOWEL[o.vowels[1]];
  A.forEach(([f, q, g], i) => {
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = q;
    bp.frequency.setValueAtTime(f * fk, t); bp.frequency.linearRampToValueAtTime(B[i][0] * fk, t + dur * 0.8);
    sh.connect(bp); bp.connect(gain(c, g, dest));
  });
  src.start(t); src.stop(end);
}
const whoosh = (c, out, t, dur, vol, f0 = 400, f1 = 1600) => noise(c, out, t, { type: 'bandpass', f: f0, f1, q: 1.2, dur, vol, atk: dur * 0.45 });

// ------------------------------------------------------------------ the recipes
const R = {};
const def = (name, n, dur, peak, fn, extra) => { R[name] = { n, dur, peak, fn, ...extra }; };

// gunfire
// the crossbow: a string's thrum and a dry snap, a knock in the stock, almost no tail (it is meant to be quiet)
def('shot_crossbow', 2, 0.45, 0.6, (c, o, t) => {
  noise(c, o, t, { type: 'highpass', f: 2600, dur: 0.03, vol: 0.5 });
  tone(c, o, t, { type: 'triangle', f0: 170 * jit(0.04), f1: 95, dur: 0.22, vol: 0.55, vib: 6, vibRate: 38 });
  tone(c, o, t + 0.004, { f0: 420 * jit(0.05), f1: 300, dur: 0.05, vol: 0.35 });
  noise(c, o, t + 0.01, { type: 'bandpass', f: 900, q: 1.5, dur: 0.12, vol: 0.18 });
});
for (const id of ['pistol', 'shotgun', 'smg', 'rifle', 'turret']) def(`shot_${id}`, id === 'smg' ? 4 : 3, { pistol: 1.3, shotgun: 2.2, smg: 0.85, rifle: 2.6, turret: 0.7 }[id], id === 'turret' ? 0.5 : 0.95, (c, o, t) => gun(c, o, t, GUNFIRE[id]));
// handling: magazines, slides, pumps, charging handles, shells (timed to the reload animation by foley.js)
def('cloth', 3, 0.35, 0.22, (c, o, t) => { noise(c, o, t, { type: 'bandpass', f: 2600 * jit(0.2), q: 0.5, dur: 0.22, vol: 0.6, atk: 0.06 }); noise(c, o, t + 0.08, { type: 'highpass', f: 4000, q: 0.5, dur: 0.15, vol: 0.3, atk: 0.04 }); });
def('pouch', 2, 0.35, 0.3, (c, o, t) => { noise(c, o, t, { type: 'bandpass', f: 1800, q: 0.7, dur: 0.12, vol: 0.5, atk: 0.03 }); click(c, o, t + 0.12, 1500, 0.3, 0.02); });
def('mag_out', 2, 0.35, 0.55, (c, o, t) => { click(c, o, t, 3600, 0.8, 0.01); scrape(c, o, t + 0.015, 2400, 1300, 0.12, 0.5); });
def('mag_drop', 2, 0.45, 0.32, (c, o, t) => { noise(c, o, t, { type: 'bandpass', f: 1300 * jit(0.15), q: 3, dur: 0.05, vol: 0.8 }); tone(c, o, t, { type: 'triangle', f0: 420, f1: 300, dur: 0.05, vol: 0.4 }); noise(c, o, t + 0.11, { type: 'bandpass', f: 1600, q: 3, dur: 0.04, vol: 0.35 }); noise(c, o, t + 0.19, { type: 'bandpass', f: 1500, q: 3, dur: 0.03, vol: 0.15 }); });
def('mag_in', 2, 0.3, 0.55, (c, o, t) => { scrape(c, o, t, 1500, 2600, 0.1, 0.5); click(c, o, t + 0.11, 2700, 0.6, 0.012); });
def('mag_slap', 2, 0.3, 0.75, (c, o, t) => { tone(c, o, t, { f0: 170, f1: 80, dur: 0.07, vol: 0.9 }); click(c, o, t + 0.004, 3500, 1, 0.012); noise(c, o, t, { type: 'lowpass', f: 900, dur: 0.05, vol: 0.5 }); });
def('slide_pull', 2, 0.25, 0.6, (c, o, t) => { scrape(c, o, t, 2600, 1800, 0.06, 0.5); click(c, o, t + 0.06, 3000, 0.7, 0.01); });
def('slide_release', 2, 0.35, 0.85, (c, o, t) => { click(c, o, t, 3400, 1, 0.012); ring(c, o, t, 1900, 0.18, 0.18); tone(c, o, t, { f0: 210, f1: 100, dur: 0.05, vol: 0.5 }); });
def('slide_lock', 2, 0.25, 0.45, (c, o, t) => { click(c, o, t, 2900, 0.8, 0.01); ring(c, o, t, 2300, 0.1, 0.1); });
def('charge_pull', 2, 0.3, 0.6, (c, o, t) => { click(c, o, t, 1900, 0.5, 0.012); scrape(c, o, t + 0.01, 2200, 1400, 0.11, 0.55); click(c, o, t + 0.12, 2400, 0.6, 0.01); });
def('charge_release', 2, 0.45, 0.9, (c, o, t) => { scrape(c, o, t, 1400, 2400, 0.04, 0.4); click(c, o, t + 0.04, 2800, 1, 0.014); ring(c, o, t + 0.04, 1250, 0.22, 0.3); tone(c, o, t + 0.04, { f0: 160, f1: 70, dur: 0.07, vol: 0.6 }); });
def('shell_in', 3, 0.3, 0.6, (c, o, t) => { scrape(c, o, t, 1100, 1700, 0.06, 0.35); click(c, o, t + 0.06, 1500 * jit(0.08), 0.7, 0.016); tone(c, o, t + 0.06, { type: 'triangle', f0: 640, f1: 480, dur: 0.04, vol: 0.25 }); });
def('pump_back', 2, 0.3, 0.8, (c, o, t) => { scrape(c, o, t, 900, 1400, 0.08, 0.6); click(c, o, t + 0.08, 1300, 1, 0.02); tone(c, o, t + 0.08, { f0: 150, f1: 90, dur: 0.06, vol: 0.5 }); });
def('pump_fwd', 2, 0.3, 0.85, (c, o, t) => { scrape(c, o, t, 1400, 900, 0.06, 0.5); click(c, o, t + 0.06, 1700, 1, 0.018); ring(c, o, t + 0.06, 900, 0.12, 0.12); tone(c, o, t + 0.06, { f0: 190, f1: 100, dur: 0.06, vol: 0.6 }); });
def('low_ammo', 2, 0.2, 0.16, (c, o, t) => { ring(c, o, t, 3100, 0.5, 0.09, [1, 2.4]); });
def('dry_pistol', 2, 0.15, 0.45, (c, o, t) => click(c, o, t, 3200, 0.8, 0.008));
def('dry_smg', 2, 0.15, 0.45, (c, o, t) => { click(c, o, t, 2500, 0.8, 0.01); });
def('dry_heavy', 2, 0.25, 0.5, (c, o, t) => { click(c, o, t, 1800, 0.8, 0.012); ring(c, o, t, 1400, 0.1, 0.12); });
def('holster', 2, 0.3, 0.3, (c, o, t) => { noise(c, o, t, { type: 'bandpass', f: 2200, q: 0.6, dur: 0.18, vol: 0.6, atk: 0.05 }); click(c, o, t + 0.15, 1800, 0.25, 0.012); });
def('draw', 3, 0.4, 0.55, (c, o, t) => { noise(c, o, t, { type: 'bandpass', f: 2800, q: 0.6, dur: 0.12, vol: 0.4, atk: 0.04 }); [0.08, 0.12, 0.15].forEach((d) => click(c, o, t + d, 2400 * jit(0.2), 0.25, 0.008)); click(c, o, t + 0.24, 2900, 0.85, 0.012); ring(c, o, t + 0.24, 2100, 0.08, 0.1); });
// impacts
def('imp_dirt', 3, 0.3, 0.42, (c, o, t) => { noise(c, o, t, { type: 'lowpass', f: 1600 * jit(0.2), dur: 0.07, vol: 1 }); tone(c, o, t, { f0: 130, f1: 60, dur: 0.06, vol: 0.6 }); noise(c, o, t + 0.03, { type: 'highpass', f: 3500, dur: 0.08, vol: 0.25, atk: 0.01 }); });
def('imp_wood', 3, 0.3, 0.5, (c, o, t) => { noise(c, o, t, { type: 'bandpass', f: 950 * jit(0.15), q: 4, dur: 0.06, vol: 1 }); tone(c, o, t, { type: 'triangle', f0: 320, f1: 210, dur: 0.07, vol: 0.6 }); noise(c, o, t + 0.01, { type: 'highpass', f: 4000, dur: 0.05, vol: 0.3 }); });
def('imp_flesh', 4, 0.3, 0.55, (c, o, t) => { noise(c, o, t, { type: 'lowpass', f: 950 * jit(0.2), dur: 0.09, vol: 1 }); tone(c, o, t, { f0: 190, f1: 70, dur: 0.08, vol: 0.7 }); noise(c, o, t + 0.01, { type: 'bandpass', f: 420, f1: 260, q: 2, dur: 0.12, vol: 0.5 }); });
def('imp_head', 3, 0.4, 0.75, (c, o, t) => { noise(c, o, t, { type: 'bandpass', f: 2400, q: 1, dur: 0.05, vol: 1 }); noise(c, o, t, { type: 'lowpass', f: 1100, dur: 0.1, vol: 0.9 }); tone(c, o, t, { f0: 210, f1: 80, dur: 0.08, vol: 0.7 }); tone(c, o, t + 0.005, { type: 'triangle', f0: 1850, f1: 1500, dur: 0.09, vol: 0.35 }); });
def('imp_boss', 3, 0.5, 0.6, (c, o, t) => { ring(c, o, t, 420 * jit(0.08), 0.6, 0.35); noise(c, o, t, { type: 'bandpass', f: 1600, q: 1.5, dur: 0.05, vol: 0.8 }); tone(c, o, t, { f0: 140, f1: 60, dur: 0.1, vol: 0.7 }); });
def('hit_tick', 2, 0.1, 0.3, (c, o, t) => { noise(c, o, t, { type: 'bandpass', f: 3600, q: 3, dur: 0.018, vol: 1 }); tone(c, o, t, { type: 'triangle', f0: 1500, f1: 1300, dur: 0.03, vol: 0.4 }); });
def('head_tick', 2, 0.25, 0.42, (c, o, t) => { noise(c, o, t, { type: 'bandpass', f: 4200, q: 3, dur: 0.02, vol: 1 }); ring(c, o, t, 2350, 0.55, 0.16, [1, 2.01, 3.03]); });
def('kill_confirm', 2, 0.3, 0.45, (c, o, t) => { tone(c, o, t, { f0: 230, f1: 110, dur: 0.1, vol: 1 }); noise(c, o, t, { type: 'bandpass', f: 1300, q: 2, dur: 0.03, vol: 0.6 }); tone(c, o, t + 0.01, { type: 'triangle', f0: 880, f1: 860, dur: 0.12, vol: 0.18 }); });
// zombies
def('z_groan', 4, 1.6, 0.6, (c, o, t) => { const f = 78 * jit(0.15); vocal(c, o, t, { path: [[0, f], [0.35, f * 1.12], [1, f * 0.82]], dur: 1.3 * jit(0.15), atk: 0.2, vowels: [rnd() < 0.5 ? 'uh' : 'ah', 'oo'], fk: 0.85, vib: 6, vibRate: 5 + rnd() * 3, sub: 0.35, breath: 0.35, drive: 6 }); });
def('z_scream', 4, 1, 0.6, (c, o, t) => { const f = 380 * jit(0.12); vocal(c, o, t, { path: [[0, f * 0.8], [0.15, f * 1.15], [1, f * 0.65]], dur: 0.75 * jit(0.15), atk: 0.04, vowels: ['ah', 'eh'], fk: 1, vib: 24, vibRate: 9, sub: 0.2, breath: 0.55, drive: 9 }); });
def('z_brute', 3, 1.8, 0.65, (c, o, t) => { const f = 52 * jit(0.1); vocal(c, o, t, { path: [[0, f], [0.3, f * 1.25], [1, f * 0.8]], dur: 1.5 * jit(0.1), atk: 0.15, vowels: ['ah', 'oo'], fk: 0.68, vib: 4, vibRate: 4, sub: 0.6, breath: 0.4, drive: 7 }); });
def('z_gurgle', 3, 1.3, 0.55, (c, o, t) => { const f = 105 * jit(0.15); vocal(c, o, t, { path: [[0, f], [1, f * 0.8]], dur: 1.1 * jit(0.1), atk: 0.1, vowels: ['oo', 'uh'], fk: 0.9, vib: 14, vibRate: 12, sub: 0.3, breath: 0.65, drive: 5, flutter: 16 }); });
// a dead dog: two rough barks; and the snarl as it bites
def('z_bark', 3, 0.6, 0.6, (c, o, t) => { const f = 430 * jit(0.14); for (const [d, k] of [[0, 1], [0.26 * jit(0.2), 0.9]]) vocal(c, o, t + d, { path: [[0, f * k * 0.85], [0.25, f * k * 1.1], [1, f * k * 0.55]], dur: 0.17 * jit(0.15), atk: 0.012, vowels: ['ah', 'uh'], fk: 1.05, vib: 30, vibRate: 22, sub: 0.35, breath: 0.6, drive: 14 }); });
def('z_snarl', 2, 0.6, 0.6, (c, o, t) => { const f = 120 * jit(0.12); vocal(c, o, t, { path: [[0, f], [0.4, f * 1.35], [1, f * 0.9]], dur: 0.55, atk: 0.02, vowels: ['eh', 'ah'], fk: 1.2, vib: 26, vibRate: 31, sub: 0.25, breath: 0.8, drive: 12, flutter: 24 }); });
def('z_attack', 4, 0.7, 0.62, (c, o, t) => { const f = 170 * jit(0.15); vocal(c, o, t, { path: [[0, f], [0.3, f * 1.2], [1, f * 0.7]], dur: 0.45, atk: 0.03, vowels: ['ah', 'eh'], fk: 0.9, vib: 18, vibRate: 11, sub: 0.3, breath: 0.6, drive: 10 }); whoosh(c, o, t + 0.12, 0.26, 0.7); });
def('z_die', 4, 1.1, 0.5, (c, o, t) => { const f = 120 * jit(0.15); vocal(c, o, t, { path: [[0, f], [0.2, f * 1.1], [1, f * 0.45]], dur: 0.9, atk: 0.03, vowels: ['uh', 'oo'], fk: 0.85, vib: 10, vibRate: 13, sub: 0.3, breath: 0.6, drive: 6, flutter: 11 }); });
def('z_step', 4, 0.3, 0.3, (c, o, t) => { noise(c, o, t, { type: 'lowpass', f: 650 * jit(0.2), dur: 0.16, vol: 0.8, atk: 0.025 }); tone(c, o, t + 0.02, { f0: 95, f1: 55, dur: 0.06, vol: 0.5 }); noise(c, o, t, { type: 'highpass', f: 2800, dur: 0.1, vol: 0.15, atk: 0.03 }); });
def('z_step_heavy', 3, 0.5, 0.6, (c, o, t) => { tone(c, o, t, { f0: 62, f1: 30, dur: 0.3, vol: 1 }); noise(c, o, t, { type: 'lowpass', f: 260, dur: 0.25, vol: 0.9 }); noise(c, o, t + 0.04, { type: 'bandpass', f: 1200, q: 1, dur: 0.12, vol: 0.2 }); });
def('boss_roar', 2, 2.6, 0.95, (c, o, t) => {
  const f = 58 * jit(0.08), rv = reverb(c, o, 1.8, 2.5, 0.35, 1800), b = gain(c, 1, o); b.connect(rv);
  vocal(c, b, t, { path: [[0, f], [0.25, f * 1.6], [0.55, f * 1.3], [1, f * 0.75]], dur: 2.1, atk: 0.12, vowels: ['ah', 'oo'], fk: 0.6, vib: 7, vibRate: 5, sub: 0.8, breath: 0.6, drive: 9 });
  noise(c, b, t, { type: 'lowpass', f: 600, f1: 250, dur: 2, vol: 0.5, atk: 0.2 }); tone(c, b, t, { f0: 42, f1: 30, dur: 2, vol: 0.6, atk: 0.2 });
});
// explosions and grenades
def('explosion', 2, 3, 1, (c, o, t) => {
  const b = gain(c, 1); b.connect(drive(c, o, 3)); b.connect(reverb(c, o, 2.6, 2.4, 0.5, 1500));
  noise(c, b, t, { type: 'highpass', f: 1500, dur: 0.05, vol: 0.9 });
  noise(c, b, t, { type: 'lowpass', f: 3200, f1: 140, dur: 1.9 * jit(0.1), vol: 1, atk: 0.004 });
  tone(c, b, t, { f0: 72, f1: 24, dur: 1.3, vol: 1, atk: 0.004 });
  for (let i = 0; i < 14; i++) noise(c, b, t + 0.15 + rnd() * 1.6, { type: 'bandpass', f: 1800 + rnd() * 3500, q: 4, dur: 0.02 + rnd() * 0.03, vol: 0.08 + rnd() * 0.18 }); // debris
});
def('nade_pin', 1, 0.4, 0.4, (c, o, t) => { click(c, o, t, 2600, 0.7, 0.01); ring(c, o, t, 2400, 0.3, 0.25, [1, 2.3, 4.1]); click(c, o, t + 0.12, 1700, 0.4, 0.015); });
def('nade_throw', 2, 0.5, 0.35, (c, o, t) => { whoosh(c, o, t, 0.35, 1, 380, 1400); noise(c, o, t, { type: 'bandpass', f: 2400, q: 0.6, dur: 0.12, vol: 0.3, atk: 0.03 }); });
def('nade_bounce', 3, 0.3, 0.4, (c, o, t) => { ring(c, o, t, 1500 * jit(0.12), 0.5, 0.14); noise(c, o, t, { type: 'lowpass', f: 900, dur: 0.04, vol: 0.5 }); });
// the player
def('step_grass', 5, 0.25, 0.28, (c, o, t) => { noise(c, o, t, { type: 'bandpass', f: 700 * jit(0.25), q: 0.8, dur: 0.07, vol: 0.9, atk: 0.006 }); noise(c, o, t + 0.01, { type: 'highpass', f: 3200 * jit(0.2), dur: 0.09, vol: 0.35, atk: 0.01 }); tone(c, o, t, { f0: 100, f1: 55, dur: 0.05, vol: 0.45 }); });
def('step_wood', 4, 0.3, 0.34, (c, o, t) => { tone(c, o, t, { f0: 150 * jit(0.1), f1: 85, dur: 0.08, vol: 0.9 }); noise(c, o, t, { type: 'bandpass', f: 750 * jit(0.15), q: 2.5, dur: 0.06, vol: 0.6 }); if (rnd() < 0.4) tone(c, o, t + 0.04, { type: 'triangle', f0: 520 * jit(0.2), f1: 470, dur: 0.12, vol: 0.06, atk: 0.04 }); });
def('step_water', 4, 0.4, 0.32, (c, o, t) => { noise(c, o, t, { type: 'bandpass', f: 800, f1: 2200, q: 1, dur: 0.18, vol: 0.9, atk: 0.01 }); tone(c, o, t + 0.03, { f0: 700 * jit(0.3), f1: 1100, dur: 0.04, vol: 0.15 }); tone(c, o, t + 0.07, { f0: 900 * jit(0.3), f1: 1300, dur: 0.03, vol: 0.1 }); });
def('land', 2, 0.35, 0.45, (c, o, t) => { tone(c, o, t, { f0: 110, f1: 50, dur: 0.1, vol: 1 }); noise(c, o, t, { type: 'lowpass', f: 900, dur: 0.08, vol: 0.7 }); noise(c, o, t + 0.02, { type: 'bandpass', f: 2500, q: 0.6, dur: 0.15, vol: 0.3, atk: 0.03 }); });
def('jump', 2, 0.3, 0.2, (c, o, t) => { noise(c, o, t, { type: 'bandpass', f: 2400, q: 0.6, dur: 0.15, vol: 0.7, atk: 0.03 }); noise(c, o, t, { type: 'bandpass', f: 900, q: 0.8, dur: 0.12, vol: 0.4, atk: 0.04 }); });
def('hurt', 4, 0.5, 0.55, (c, o, t) => { const f = 135 * jit(0.12); vocal(c, o, t, { path: [[0, f * 1.1], [1, f * 0.8]], dur: 0.24, atk: 0.015, vowels: ['uh', 'uh'], fk: 1, vib: 0, sub: 0, breath: 0.45, drive: 2.5 }); tone(c, o, t, { f0: 120, f1: 50, dur: 0.12, vol: 0.6 }); noise(c, o, t, { type: 'lowpass', f: 700, dur: 0.08, vol: 0.5 }); });
def('heartbeat', 1, 0.7, 0.4, (c, o, t) => { tone(c, o, t, { f0: 62, f1: 38, dur: 0.12, vol: 1, atk: 0.008 }); tone(c, o, t + 0.22, { f0: 55, f1: 35, dur: 0.14, vol: 0.7, atk: 0.008 }); });
// the drop-off helicopter: rotor chops that swell in, hang, and fade away, over a turbine whine (7 s)
def('heli', 1, 7.4, 0.6, (c, o, t) => {
  const env = (s) => (s < 2.6 ? 0.15 + 0.85 * (s / 2.6) : s < 3.8 ? 1 : Math.max(0, 1 - (s - 3.8) / 3.4));
  for (let s = 0; s < 7.2; s += 1 / 11) { const v = env(s); if (v > 0.02) { noise(c, o, t + s, { type: 'lowpass', f: 260 + 120 * v, dur: 0.07, vol: 0.85 * v, atk: 0.008 }); tone(c, o, t + s, { f0: 70, f1: 48, dur: 0.06, vol: 0.35 * v }); } }
  tone(c, o, t, { type: 'sawtooth', f0: 900, f1: 1150, dur: 2.6, vol: 0.025, atk: 1.6 }); tone(c, o, t + 2.6, { type: 'sawtooth', f0: 1150, f1: 820, dur: 4.4, vol: 0.025, atk: 0.1 });
});
// weather: thunder and the loops
def('thunder', 2, 4.0, 0.9, (c, o, t, i) => {
  const b = gain(c, 1); b.connect(reverb(c, o, 2.4, 2, 0.45, 900)); b.connect(o);
  if (i === 0) noise(c, b, t, { type: 'highpass', f: 1200, dur: 0.18, vol: 0.7 }); // a close strike cracks first
  const n = 4 + Math.floor(rnd() * 3);
  for (let k = 0; k < n; k++) noise(c, b, t + 0.05 + k * (0.35 + rnd() * 0.35), { type: 'lowpass', f: 180 + rnd() * 120, dur: 1.2 + rnd() * 1.4, vol: (1 - k / n) * (0.7 + rnd() * 0.3), atk: 0.06 + rnd() * 0.1 });
  tone(c, b, t, { f0: 45, f1: 28, dur: 2.6, vol: 0.4, atk: 0.2 });
});
const LOOP_FADE = 0.6;
def('rain_loop', 1, 4, 0.5, (c, o, t) => {
  bed(c, o, t, 4 + LOOP_FADE, 'bandpass', 2700, 0.45, 0.7); bed(c, o, t, 4 + LOOP_FADE, 'highpass', 6500, 0.5, 0.25); bed(c, o, t, 4 + LOOP_FADE, 'lowpass', 280, 0.6, 0.25);
  for (let i = 0; i < 160; i++) noise(c, o, t + rnd() * (4 + LOOP_FADE - 0.05), { type: 'bandpass', f: 2800 + rnd() * 4000, q: 7, dur: 0.006 + rnd() * 0.01, vol: 0.05 + rnd() * 0.25 });
}, { loop: LOOP_FADE });
def('crickets_loop', 1, 4, 0.22, (c, o, t) => {
  for (const base of [4300, 4800]) {
    let x = rnd() * 0.4;
    while (x < 4 + LOOP_FADE - 0.2) { for (let k = 0; k < 3; k++) tone(c, o, t + x + k * 0.034, { f0: base * jit(0.01), dur: 0.018, vol: 0.5, atk: 0.003 }); x += 0.45 + rnd() * 0.5; }
  }
}, { loop: LOOP_FADE });
def('surf_loop', 1, 6, 0.4, (c, o, t) => {
  const L = 6 + LOOP_FADE, swell = c.createGain(); swell.connect(o);
  const C = new Float32Array(256); for (let i = 0; i < 256; i++) { const k = ((i / 255) * L) / 6; C[i] = 0.25 + 0.75 * Math.pow(Math.sin(Math.PI * k), 2); }
  swell.gain.setValueCurveAtTime(C, t, L);
  bed(c, swell, t, L, 'lowpass', 520, 0.5, 0.8); bed(c, swell, t, L, 'bandpass', 1500, 0.4, 0.3);
}, { loop: LOOP_FADE });

export const RECIPES = R;
export const LOOPS = ['rain_loop', 'crickets_loop', 'surf_loop'];

// ------------------------------------------------------------------ bake helpers (pure: they only touch Float32Arrays)
// scale so the loudest sample reaches `peak`
export function normalise(data, peak) {
  let m = 0; for (let i = 0; i < data.length; i++) { const a = Math.abs(data[i]); if (a > m) m = a; }
  if (m > 1e-6) { const k = peak / m; for (let i = 0; i < data.length; i++) data[i] *= k; }
  return m;
}
// fold the extra `fade` seconds at the end over the start (equal power), so the first `len` samples loop seamlessly
export function loopify(data, len) {
  const F = data.length - len, out = new Float32Array(len);
  for (let i = 0; i < len; i++) {
    if (i < F) { const k = i / F; out[i] = data[i] * Math.sin(k * Math.PI / 2) + data[len + i] * Math.cos(k * Math.PI / 2); } else out[i] = data[i];
  }
  return out;
}

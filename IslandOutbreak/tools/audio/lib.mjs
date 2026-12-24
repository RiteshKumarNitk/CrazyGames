// Helpers for the recorded-sound pipeline (tools/audio/build.mjs): decode with ffmpeg, cut, filter, mix, add the
// game's outdoor tail, encode MP3. Every buffer is mono Float32 at the working rate WR.
// ffmpeg: the FFMPEG environment variable, or ffmpeg on the PATH.
import { spawnSync } from 'node:child_process';

export const FF = process.env.FFMPEG || 'ffmpeg';
export const WR = 48000; // working rate

export function decode(file, sr = WR) {
  const r = spawnSync(FF, ['-v', 'error', '-i', file, '-ac', '1', '-ar', String(sr), '-f', 'f32le', '-'], { maxBuffer: 1 << 30 });
  if (r.error) throw new Error(`ffmpeg not found (${FF}): set FFMPEG to its path`);
  if (r.status !== 0) throw new Error(`decode failed: ${file}: ${r.stderr}`);
  return new Float32Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.length / 4).slice();
}
export function encodeMp3(data, file, sr, kbps) {
  const args = ['-v', 'error', '-y', '-f', 'f32le', '-ar', String(WR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', `${kbps}k`, '-ar', String(sr), '-map_metadata', '-1', '-id3v2_version', '0', file];
  const r = spawnSync(FF, args, { input: Buffer.from(data.buffer, data.byteOffset, data.byteLength), maxBuffer: 1 << 28 });
  if (r.status !== 0) throw new Error(`encode failed: ${file}: ${r.stderr}`);
}

export const db = (x) => (x > 1e-9 ? 20 * Math.log10(x) : -180);
export function peak(d, a = 0, b = d.length) { let m = 0; for (let i = a; i < b; i++) { const v = Math.abs(d[i]); if (v > m) m = v; } return m; }
export function rms(d, a = 0, b = d.length) { let s = 0; for (let i = a; i < b; i++) s += d[i] * d[i]; return Math.sqrt(s / Math.max(1, b - a)); }
export function scale(d, k) { for (let i = 0; i < d.length; i++) d[i] *= k; return d; }
export function normalise(d, pk = 0.95) { const m = peak(d); if (m > 1e-6) scale(d, pk / m); return d; }

// the loud part of a file: from the first sample over `thr` x peak to the last
export function bounds(d, thr = 0.02) {
  const t = peak(d) * thr; let a = 0, b = d.length - 1;
  while (a < d.length && Math.abs(d[a]) < t) a++;
  while (b > a && Math.abs(d[b]) < t) b--;
  return [a, b + 1];
}
// separate events, split at `gap` seconds under `floor` x peak (start and length in seconds)
export function events(d, { gap = 0.25, floor = 0.05, min = 0.03 } = {}) {
  const w = Math.round(0.01 * WR), P = peak(d), out = []; let start = -1, quiet = 0;
  for (let i = 0; i < d.length; i += w) {
    const loud = peak(d, i, Math.min(d.length, i + w)) > floor * P;
    if (loud) { if (start < 0) start = i; quiet = 0; } else if (start >= 0) {
      quiet += w;
      if (quiet >= gap * WR) { const end = i - quiet + w; if ((end - start) / WR >= min) out.push({ t0: start / WR, len: (end - start) / WR }); start = -1; quiet = 0; }
    }
  }
  if (start >= 0) out.push({ t0: start / WR, len: (d.length - start) / WR });
  return out;
}
export function slice(d, t0, len) { const a = Math.max(0, Math.round(t0 * WR)); return d.slice(a, Math.min(d.length, a + Math.round(len * WR))); }
// fade in over `fi` s and out over `fo` s (linear in, equal-power-ish out)
export function fades(d, fi, fo) {
  const F = Math.min(d.length, Math.round(fi * WR)), G = Math.min(d.length, Math.round(fo * WR));
  for (let i = 0; i < F; i++) d[i] *= i / F;
  for (let i = 0; i < G; i++) { const k = i / G; d[d.length - 1 - i] *= Math.sin((k * Math.PI) / 2); }
  return d;
}
// change pitch and length together (playback rate `r`), linear interpolation
export function rate(d, r) {
  if (r === 1) return d;
  const n = Math.floor(d.length / r), o = new Float32Array(n);
  for (let i = 0; i < n; i++) { const x = i * r, j = Math.floor(x), f = x - j; o[i] = (d[j] || 0) * (1 - f) + (d[j + 1] || 0) * f; }
  return o;
}
export function resample(d, from, to) { return rate(d, from / to); }
// RBJ biquad, applied in place
export function biquad(d, sr, type, f, q = 0.707) {
  const w = (2 * Math.PI * Math.min(f, sr * 0.45)) / sr, c = Math.cos(w), s = Math.sin(w), al = s / (2 * q);
  let b0, b1, b2; const a0 = 1 + al, a1 = -2 * c, a2 = 1 - al;
  if (type === 'lowpass') { b0 = (1 - c) / 2; b1 = 1 - c; b2 = (1 - c) / 2; } else { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = (1 + c) / 2; }
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < d.length; i++) { const x = d[i], y = (b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; d[i] = y; }
  return d;
}
// add `src` x gain into `dst` starting at `at` seconds (grows dst when needed)
export function mixInto(dst, src, at = 0, g = 1) {
  const a = Math.round(at * WR), n = Math.max(dst.length, a + src.length), o = dst.length >= n ? dst : (() => { const x = new Float32Array(n); x.set(dst); return x; })();
  for (let i = 0; i < src.length; i++) o[a + i] += src[i] * g;
  return o;
}
export function fit(d, len) { const n = Math.round(len * WR); if (d.length === n) return d; const o = new Float32Array(n); o.set(d.subarray(0, Math.min(n, d.length))); return o; }
// a piecewise-linear gain envelope [[seconds, gain], ...]
export function envelope(d, pts) {
  for (let i = 0; i < d.length; i++) {
    const t = i / WR; let g = pts[pts.length - 1][1];
    for (let k = 1; k < pts.length; k++) if (t <= pts[k][0]) { const [t0, g0] = pts[k - 1], [t1, g1] = pts[k]; g = g0 + ((g1 - g0) * (t - t0)) / Math.max(1e-6, t1 - t0); break; }
    d[i] *= g;
  }
  return d;
}

// The game's outdoor tail, as audio/synth.js builds it for its gunfire (reverb + echoes off the hills): the same
// impulse (decaying noise that darkens as it fades) and the same ConvolverNode normalisation, at its 24 kHz bake rate.
// T: { secs, decay, wet, lp, echo: [[delay s, gain, low-pass Hz], ...] }
const TR = 24000;
function impulse(secs, decay) {
  const n = Math.floor(TR * secs), d = new Float32Array(n); let s = 1013904223, y = 0;
  for (let i = 0; i < n; i++) {
    s = (s * 16807) % 2147483647; const x = s / 1073741823.5 - 1, k = i / n;
    y += (0.9 - 0.85 * k) * (x - y);
    d[i] = y * Math.pow(1 - k, decay) * (i < TR * 0.012 ? i / (TR * 0.012) : 1);
  }
  return d;
}
export function outdoorTail(dry, T) {
  const x = resample(biquad(dry.slice(), WR, 'lowpass', 11000), WR, TR), ir = impulse(T.secs, T.decay);
  const power = Math.sqrt(ir.reduce((s, v) => s + v * v, 0) / ir.length), k = (1 / power) * 0.00125 * (44100 / TR) * T.wet; // WebAudio's normalize = true
  const y = new Float32Array(x.length + ir.length - 1);
  for (let i = 0; i < x.length; i++) { const v = x[i] * k; if (v === 0) continue; for (let j = 0; j < ir.length; j++) y[i + j] += v * ir[j]; }
  biquad(y, TR, 'lowpass', T.lp);
  let out = mixInto(dry.slice(), resample(y, TR, WR));
  for (const [at, g, lp] of T.echo || []) out = mixInto(out, biquad(dry.slice(), WR, 'lowpass', lp), at, g);
  return out;
}
// a loop file: the loop's body followed by `fade` s that the game folds over its start (loopify in audio/synth.js).
// `append`: the source is already a seamless loop, so its own start is what follows its end.
export function loopFile(d, fade, append) { if (!append) return d; return mixInto(d.slice(), d.subarray(0, Math.round(fade * WR)), d.length / WR); }

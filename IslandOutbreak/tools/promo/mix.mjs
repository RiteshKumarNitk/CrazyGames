// tools/promo: mixes a video's sound into work/mix.wav: the game's own sounds as the capture logged them (per shot,
// cut like the picture), a rain bed under the night shots, the shots' hits, and the music (shots.mjs) under it all.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { FPS, MUSIC, RAIN } from './shots.mjs';

const SR = 48000;

export function mix({ work, cut, audioDir, ff }) {
  const total = cut.reduce((s, g) => s + (g.to - g.from), 0) / FPS;
  const N = Math.ceil(total * SR) + SR;
  const L = new Float32Array(N), R = new Float32Array(N);

  const pcmCache = new Map();
  const pcm = (h) => {
    if (!pcmCache.has(h)) {
      const m = JSON.parse(readFileSync(join(work, 'pcm', `${h}.json`), 'utf8')), b = readFileSync(join(work, 'pcm', `${h}.f32`));
      pcmCache.set(h, { sr: m.sr, d: new Float32Array(b.buffer, b.byteOffset, b.byteLength / 4) });
    }
    return pcmCache.get(h);
  };
  const decode = (file, ch = 1) => {
    const raw = execFileSync(ff, ['-v', 'error', '-i', join(audioDir, file), '-f', 'f32le', '-ac', String(ch), '-ar', String(SR), '-'], { maxBuffer: 1 << 30 });
    return new Float32Array(raw.buffer, raw.byteOffset, raw.byteLength / 4);
  };

  // one voice into the mix: d at rate sr, played at `rate`, from output time t0 (s) for at most len s, from source
  // offset off (s); loops wrap within [ls, le]; a short fade at both ends
  function voice(d, sr, { t0, len, off = 0, rate = 1, gain = 1, pan = 0, loop = false, ls = 0, le = 0, fadeIn = 0.004, fadeOut = 0.02 }) {
    const a = (pan + 1) * Math.PI / 4, gl = Math.cos(a) * gain, gr = Math.sin(a) * gain;
    const s0 = Math.max(0, Math.round(t0 * SR)), n = Math.round(len * SR), step = (sr * rate) / SR;
    const lsS = ls * sr, leS = le > ls ? le * sr : d.length;
    let pos = off * sr + Math.max(0, -t0) * sr * rate;
    for (let i = 0; i < n && s0 + i < N; i++) {
      let p = pos;
      if (loop && p >= leS) p = lsS + ((p - lsS) % (leS - lsS));
      const k = Math.floor(p); if (k + 1 >= d.length && !loop) break;
      const x = d[k] + (d[Math.min(k + 1, d.length - 1)] - d[k]) * (p - k);
      const t = i / SR, e = Math.min(1, t / fadeIn, (len - t) / fadeOut);
      L[s0 + i] += x * gl * e; R[s0 + i] += x * gr * e;
      pos += step;
    }
  }

  // the game's sounds, shot by shot
  let G = 0; // the shot's start in the video, s
  const voices = {}, at = {};
  for (const s of cut) {
    const dur = (s.to - s.from) / FPS, f0 = s.from / FPS;
    const file = join(work, 'audio', `${s.tag}.json`);
    // the end card plays only its hits: a page just loaded can fire a burst of the game's own sounds at once
    const events = !s.title && existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')).events : [];
    let n = 0;
    for (const e of events) {
      if (!e.h || !(e.g > 1e-4)) continue;
      const P = pcm(e.h), bufLen = P.d.length / P.sr;
      if (e.loop && bufLen > 20) continue; // the game's music: our own track plays instead
      const start = e.t - f0; // on the cut shot
      const natural = e.loop ? 1e9 : (bufLen - (e.off || 0)) / (e.rate || 1);
      let end = start + natural; if (e.stopT != null) end = Math.min(end, e.stopT - f0); end = Math.min(end, dur);
      if (end <= 0 || start >= dur) continue;
      const t0 = Math.max(0, start), skip = Math.max(0, -start);
      voice(P.d, P.sr, { t0: G + t0, len: end - t0, off: (e.off || 0) + skip * (e.rate || 1), rate: e.rate || 1, gain: e.g, pan: e.pan || 0, loop: e.loop, ls: e.ls || 0, le: e.le || 0 });
      n++;
    }
    voices[s.tag] = n; at[s.tag] = G; G += dur;
  }

  // their peak to -4 dBFS, so the music sits the same under any capture
  let pk = 0; for (let i = 0; i < N; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
  const k = pk ? 0.63 / pk : 1; for (let i = 0; i < N; i++) { L[i] *= k; R[i] *= k; }

  const rain = decode(RAIN);
  for (const s of cut) if (s.rain) voice(rain, SR, { t0: at[s.tag], len: (s.to - s.from) / FPS, gain: s.rain, loop: true, fadeIn: 0.15, fadeOut: 0.15 });
  for (const s of cut) for (const [file, dt, g] of s.hits || []) { const d = decode(file); voice(d, SR, { t0: at[s.tag] + dt, len: d.length / SR, gain: g }); }

  // the music, out over the last 1.2 s
  const mus = decode(MUSIC, 2), mG = 0.42;
  for (let i = 0; i < N && i * 2 + 1 < mus.length; i++) {
    const t = i / SR, g = mG * Math.min(1, t / 0.08) * Math.max(0, Math.min(1, (total - t) / 1.2));
    L[i] += mus[i * 2] * g; R[i] += mus[i * 2 + 1] * g;
  }

  // a soft limit, then a 16-bit WAV
  const len = Math.ceil(total * SR);
  const wav = Buffer.alloc(44 + len * 4);
  wav.write('RIFF', 0); wav.writeUInt32LE(36 + len * 4, 4); wav.write('WAVEfmt ', 8); wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(2, 22);
  wav.writeUInt32LE(SR, 24); wav.writeUInt32LE(SR * 4, 28); wav.writeUInt16LE(4, 32); wav.writeUInt16LE(16, 34); wav.write('data', 36); wav.writeUInt32LE(len * 4, 40);
  const sat = (x) => Math.max(-1, Math.min(1, Math.tanh(x * 1.1) / Math.tanh(1.1)));
  for (let i = 0; i < len; i++) { wav.writeInt16LE(Math.round(sat(L[i]) * 32767), 44 + i * 4); wav.writeInt16LE(Math.round(sat(R[i]) * 32767), 46 + i * 4); }
  writeFileSync(join(work, 'mix.wav'), wav);
  return { total, voices, stemPeak: pk };
}

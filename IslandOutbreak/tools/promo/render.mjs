// tools/promo: puts a video together with ffmpeg: the shots' frames in order (cut), the format's text (shots.mjs
// TEXT), the mixed sound (work/mix.wav). H.264 + AAC, 30 fps, -14 LUFS (what Reels, Shorts and YouTube play at),
// moov first so it starts before it has downloaded (Playgama asks for a non-fragmented MP4).
import { writeFileSync, mkdirSync, rmSync, copyFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { FPS, TEXT } from './shots.mjs';

export const FONT = process.env.PROMO_FONT || {
  win32: 'C:/Windows/Fonts/impact.ttf',
  darwin: '/System/Library/Fonts/Supplemental/Impact.ttf',
}[process.platform] || '/usr/share/fonts/truetype/msttcorefonts/Impact.ttf';
const ORANGE = '0xFF8A1E';

export function render({ work, cut, format, meta, ff, dest }) {
  if (!existsSync(FONT)) throw new Error(`font not found at ${FONT}. Set PROMO_FONT to a bold .ttf (the videos use Impact).`);
  const font = FONT.replace(/\\/g, '/').replace(/:/g, '\\:');
  // the cut frames as one numbered sequence
  const seq = join(work, 'seq'); rmSync(seq, { recursive: true, force: true }); mkdirSync(seq, { recursive: true });
  let n = 0; const at = {};
  for (const s of cut) {
    at[s.tag] = n / FPS;
    for (let f = s.from; f < s.to; f++) copyFileSync(join(work, 'frames', s.tag, `f${String(f).padStart(5, '0')}.jpg`), join(seq, `f${String(n++).padStart(5, '0')}.jpg`));
  }
  const total = n / FPS;

  // a line of text from a to b seconds: fades in over 0.12 s while sliding up 18 px, out over 0.15 s
  const esc = (t) => t.replace(/\\/g, '\\\\').replace(/'/g, '\u2019').replace(/%/g, '\\%');
  const line = (txt, a, b, y, size, color = 'white', x = '(w-text_w)/2', border = true) => {
    const al = `if(lt(t\\,${a})\\,0\\,if(lt(t\\,${a + 0.12})\\,(t-${a})/0.12\\,if(lt(t\\,${b - 0.15})\\,1\\,max(0\\,(${b}-t)/0.15))))`;
    const yy = `${y}+18*max(0\\,1-(t-${a})/0.12)`;
    const edge = border ? `borderw=${Math.round(size / 16)}:bordercolor=black@0.9:shadowx=0:shadowy=${Math.round(size / 22)}:shadowcolor=black@0.6` : 'borderw=0';
    return `drawtext=fontfile='${font}':text='${esc(txt)}':fontsize=${size}:fontcolor=${color}:${edge}:x=${x}:y=${yy}:alpha='${al}'`;
  };
  // black text on an orange box, both from a: the call to action
  const button = (txt, a, b, y, size, w, h) => [
    `drawbox=x=(iw-${w})/2:y=${y}:w=${w}:h=${h}:color=${ORANGE}@1:t=fill:enable='gte(t\\,${a})'`,
    line(txt, a, b, y + Math.round((h - size) / 2), size, 'black', '(w-text_w)/2', false),
  ].join(',');
  const s4 = cut.find((s) => s.tag === 's4_boom');
  const blast = s4 ? at.s4_boom + (((meta.s4_boom && meta.s4_boom.blast) ?? 29) - s4.from) / FPS : 0;
  const parts = TEXT[format]({ line, button, at, end: at.end ?? total, total, blast, ORANGE });

  const filt = `[0:v]${parts.join(',')},fade=t=in:st=0:d=0.12,format=yuv420p[v]`;
  writeFileSync(join(work, 'filter.txt'), filt);
  execFileSync(ff, ['-hide_banner', '-loglevel', 'error', '-y', '-framerate', String(FPS), '-i', join(seq, 'f%05d.jpg'), '-i', join(work, 'mix.wav'),
    '-filter_complex_script', join(work, 'filter.txt'), '-map', '[v]', '-map', '1:a',
    '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', '-shortest', dest], { stdio: 'inherit' });
  return { frames: n, total, at, blast };
}

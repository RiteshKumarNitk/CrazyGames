// tools/promo: a thumbnail or cover from one filmed frame (THUMBS in shots.mjs): cropped in toward the action,
// more contrast and colour, a dark edge, a few big words and the game's name on an orange tag. A JPEG under 2 MB
// (YouTube's limit for a thumbnail).
import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { THUMBS } from './shots.mjs';
import { FONT } from './render.mjs';

const ORANGE = '0xFF8A1E';

export function thumb({ work, format, meta, ff, dest }) {
  const T = THUMBS[format];
  if (!T) return null;
  const f = typeof T.frame === 'function' ? T.frame(meta[T.shot] || {}) : T.frame;
  const src = join(work, 'frames', T.shot, `f${String(f).padStart(5, '0')}.jpg`);
  if (!existsSync(src)) throw new Error(`thumbnail: no frame ${f} of ${T.shot} in the capture`);
  const font = FONT.replace(/\\/g, '/').replace(/:/g, '\\:');
  const esc = (t) => t.replace(/\\/g, '\\\\').replace(/'/g, '\u2019').replace(/%/g, '\\%').replace(/:/g, '\\:');
  const [fx, fy] = T.focus || [0.5, 0.5];
  const text = (txt, color, y, size, x = '(w-text_w)/2') =>
    `drawtext=fontfile='${font}':text='${esc(txt)}':fontsize=${size}:fontcolor=${color}:borderw=${Math.round(size / 11)}:bordercolor=black:` +
    `shadowx=0:shadowy=${Math.round(size / 14)}:shadowcolor=black@0.7:x=${x}:y=${y}`;
  const parts = [
    // fill the frame at the zoom, then cut it to the size around the focus point
    `scale=w='max(${T.w}/iw\\,${T.h}/ih)*iw*${T.zoom || 1}':h=-2:flags=lanczos`,
    `crop=${T.w}:${T.h}:'(iw-${T.w})*${fx}':'(ih-${T.h})*${fy}'`,
    'eq=contrast=1.12:saturation=1.3:brightness=-0.01:gamma=1.05',
    'unsharp=5:5:0.6',
    'vignette=angle=PI/4.2',
    ...T.lines.map(([t, c, y, s, x]) => text(t, c, y, s, x)),
  ];
  if (T.tag) {
    const [t, size, y, x = '(w-text_w)/2'] = T.tag;
    parts.push(`drawtext=fontfile='${font}':text='${esc(t)}':fontsize=${size}:fontcolor=black:box=1:boxcolor=${ORANGE}:boxborderw=${Math.round(size * 0.4)}:x=${x}:y=${y}`);
  }
  execFileSync(ff, ['-hide_banner', '-loglevel', 'error', '-y', '-i', src, '-vf', parts.join(','), '-frames:v', '1', '-q:v', '2', dest], { stdio: 'inherit' });
  return { frame: f, bytes: statSync(dest).size };
}

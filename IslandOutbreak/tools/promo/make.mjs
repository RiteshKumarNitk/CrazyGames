// Makes the promo videos and store screenshots from the real game: npm run promo (README: "Promo video").
// Films the shots in shots.mjs (capture.mjs), mixes the sound (mix.mjs), draws the text and encodes (render.mjs).
//   node tools/promo/make.mjs [vertical|landscape|all] [--render-only] [--out <dir>]
//   vertical   island-outbreak-promo-9x16.mp4, for Reels and Shorts, plus its cover (THUMBS in shots.mjs)
//   landscape  island-outbreak-trailer-16x9.mp4, the store trailer, plus screens/*.jpg and a YouTube thumbnail
//   --render-only  keeps the last capture (.promo-work/) and only mixes and renders again: for a change of text or music
//   --out          where the videos go (default promo/)
// Needs dist/ (npm run build), Google Chrome (CHROME_PATH), ffmpeg (FFMPEG, or on the PATH) and Impact (PROMO_FONT).
// A capture takes about 3 minutes a format with a GPU: every frame is a 1080p screenshot.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync, mkdirSync, rmSync, copyFileSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, normalize, extname, sep, relative } from 'node:path';
import { execFileSync } from 'node:child_process';
import { FORMATS, SHOTS, SCREENS, THUMBS } from './shots.mjs';
import { capture } from './capture.mjs';
import { mix } from './mix.mjs';
import { render } from './render.mjs';
import { thumb } from './thumb.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; };
const renderOnly = args.includes('--render-only');
const which = args.find((a) => FORMATS[a] || a === 'all') || 'all';
const formats = which === 'all' ? Object.keys(FORMATS) : [which];
const out = opt('--out') ? normalize(opt('--out')) : join(root, 'promo');
const ff = process.env.FFMPEG || 'ffmpeg';
const fail = (m) => { console.error(m); process.exit(1); };

try { execFileSync(ff, ['-version'], { stdio: 'ignore' }); } catch { fail(`ffmpeg not found (${ff}). Set FFMPEG to your ffmpeg.`); }
if (!renderOnly && !existsSync(join(root, 'dist', 'game.js'))) fail('dist/ is missing: run npm run build first (npm run promo does).');
mkdirSync(out, { recursive: true });

// dist/ on a port the system picks, only for this run
const dist = join(root, 'dist');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.glb': 'model/gltf-binary' };
let server = null, url = null;
if (!renderOnly) {
  server = createServer(async (req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
    const file = normalize(join(dist, p));
    if (!file.startsWith(dist + sep)) { res.writeHead(403).end(); return; }
    try { const body = await readFile(file); res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(body); } catch { res.writeHead(404).end(); }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  // ?debug for the shots' controls; autoplay lets the menu's sound start in a driven browser, as for a player
  url = `http://127.0.0.1:${server.address().port}/?debug&autoplay`;
}

// a still (the thumbnails' frame) is filmed but not in the videos
const cut = SHOTS.filter((s) => !s.still).map(({ tag, from, to, rain, hits, title }) => ({ tag, from, to, rain, hits, title }));
const made = [];
try {
  for (const format of formats) {
    const F = FORMATS[format], work = join(root, '.promo-work', format), t0 = Date.now();
    let meta = {};
    if (renderOnly) {
      if (!existsSync(join(work, 'meta.json'))) fail(`no capture for ${format} in ${relative(root, work)}: run without --render-only first.`);
      meta = JSON.parse(readFileSync(join(work, 'meta.json'), 'utf8'));
    } else {
      console.log(`${format}: filming ${SHOTS.length} shots at ${F.w}x${F.h}`);
      rmSync(work, { recursive: true, force: true });
      const r = await capture({ root, url, format, work });
      meta = r.meta;
      for (const p of r.problems) console.log(`  warning: ${p}`);
    }
    const m = mix({ work, cut, audioDir: join(root, 'public', 'audio'), ff });
    const dest = join(out, F.file);
    const v = render({ work, cut, format, meta, ff, dest });
    made.push(`${relative(root, dest)}  ${v.total.toFixed(1)} s, ${(statSync(dest).size / 1048576).toFixed(1)} MB`);
    console.log(`  ${format}: ${JSON.stringify({ sounds: m.voices, blast: +v.blast.toFixed(2) })}, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    if (THUMBS[format]) {
      const tp = join(out, THUMBS[format].file), r = thumb({ work, format, meta, ff, dest: tp });
      made.push(`${relative(root, tp)}  (${THUMBS[format].shot} frame ${r.frame}, ${(r.bytes / 1024).toFixed(0)} KB)`);
    }
    if (format === 'landscape') {
      const dir = join(out, 'screens'); mkdirSync(dir, { recursive: true });
      for (const [tag, frame, name] of SCREENS) {
        const f = typeof frame === 'function' ? frame(meta[tag] || {}) : frame;
        copyFileSync(join(work, 'frames', tag, `f${String(f).padStart(5, '0')}.jpg`), join(dir, `${name}.jpg`));
        made.push(`${relative(root, join(dir, `${name}.jpg`))}  (${tag} frame ${f})`);
      }
    }
  }
} finally {
  if (server) server.close();
}
console.log('\nmade:\n  ' + made.join('\n  '));

// Packs dist/ for Playgama (developer.playgama.com) into release/island-outbreak-playgama.zip: index.html with the
// Playgama Bridge v2 script first in <head> in place of the CrazyGames SDK, and playgama-bridge-config.json next to
// it, after checking the build against wiki.playgama.com/playgama/game-requirements (technical requirements and
// the Bridge's required steps). The game finds the Bridge on the page by itself (src/sdk.js). dist/ is not changed.
// It only builds and checks the zip; uploading stays a manual step in the portal.
//   npm run playgama
// Exit code: 0 ready, 1 a broken build (no zip written), 2 the zip is written but a store rule is not met yet.
import { readdirSync, readFileSync, statSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative, sep } from 'node:path';
import { makeZip } from './zip-lib.mjs';
import { REC } from '../src/audio/recorded-list.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist'), outDir = join(root, 'release'), out = join(outDir, 'island-outbreak-playgama.zip');
const MB = 1024 * 1024, LIMIT = { total: 300 * MB, initial: 5 * MB };
export const BRIDGE = 'https://bridge.playgama.com/v2/stable/playgama-bridge.js';
// every key is optional (wiki: bridge-sdk/config); this one is the documented default, kept as it is on purpose
export const CONFIG = { advertisement: { minimumDelayBetweenInterstitial: 60 } };
const URL_OK = [BRIDGE, 'http://www.w3.org/']; // the Bridge script, and XML namespace names (strings, never loaded)

// index.html for Playgama: the CrazyGames SDK lines out, the Bridge script in as the first thing in <head>
// (loaded normally: not async, not added from code). The page shows nothing (no loading screen, no canvas) until
// the Bridge is initialised: <html class="pgWait"> hides the body, and boot() in src/main.js takes the class off
// once Platform.init() is done (the Bridge's required startup order for JS games).
export const WAIT_CSS = 'html.pgWait body{visibility:hidden}';
export function playgamaHtml(html) {
  const lines = html.split('\n'), keep = [];
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('crazygames-sdk-v3.js')) continue;
    if (/^\s*<!--.*CrazyGames SDK.*-->\s*$/.test(lines[i])) continue;
    keep.push(lines[i]);
  }
  return keep.join('\n')
    .replace(/<html\b([^>]*)>/, (m, attrs) => `<html${attrs} class="pgWait">`)
    .replace(/<head>(\r?\n)?/, (m, nl) => `<head>${nl || '\n'}<script src="${BRIDGE}"></script>${nl || '\n'}<style>${WAIT_CSS}</style>${nl || '\n'}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const files = [];
  const walk = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) walk(p); else files.push(p); } };
  walk(dist);
  const rel = (p) => relative(dist, p).split(sep).join('/');
  const entries = files.sort().map((f) => ({ name: rel(f), data: readFileSync(f), mtime: statSync(f).mtime }));
  const html = playgamaHtml(readFileSync(join(dist, 'index.html'), 'utf8'));
  entries.find((e) => e.name === 'index.html').data = Buffer.from(html);
  entries.push({ name: 'playgama-bridge-config.json', data: Buffer.from(JSON.stringify(CONFIG, null, 2) + '\n'), mtime: new Date() });

  const fails = [], blocks = [];
  const check = (ok, msg) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`); if (!ok) fails.push(msg); };
  const rule = (ok, msg) => { console.log(`${ok ? 'ok  ' : 'NOT '} ${msg}`); if (!ok) blocks.push(msg); };
  const mb = (n) => `${(n / MB).toFixed(2)} MB`, total = entries.reduce((s, e) => s + e.data.length, 0);
  const has = (name) => entries.some((e) => e.name === name), text = (name) => entries.find((e) => e.name === name).data.toString('utf8');

  check(has('index.html'), 'index.html sits at the root of the archive (1.3.2)');
  const odd = entries.filter((e) => !/^[A-Za-z0-9._\-/]+$/.test(e.name)).map((e) => e.name);
  check(!odd.length, `file and folder names use Latin letters only (1.3.2)${odd.length ? `: ${odd.join(', ')}` : ''}`);
  check(total <= LIMIT.total, `${mb(total)} in all, under the 300 MB limit (1.3.1)`);
  const head = (html.match(/<head>([\s\S]*?)<\/head>/) || [])[1] || '', first = (head.match(/<script\b[^>]*>/) || [''])[0];
  check(first.includes(`src="${BRIDGE}"`) && !/\b(async|defer)\b/.test(first), 'the Bridge v2 script is the first script in <head>, loaded normally (not async or deferred)');
  check(!/crazygames-sdk|sdk\.crazygames/i.test(html), 'no CrazyGames SDK on the Playgama page (no other ad SDKs, 2.1.1)');
  check(/<html\b[^>]*class="pgWait"/.test(html) && head.includes(WAIT_CSS), 'the page stays blank until the Bridge is initialised (Bridge required step 2)');
  let cfg = null; try { cfg = JSON.parse(text('playgama-bridge-config.json')); } catch (e) { cfg = null; }
  check(cfg && typeof cfg === 'object' && !Array.isArray(cfg), 'playgama-bridge-config.json sits next to index.html and is valid JSON');
  const refs = [...html.matchAll(/\b(?:src|href)\s*=\s*"([^"]+)"/g)].map((m) => m[1]);
  const bad = refs.filter((r) => !r.startsWith('data:') && r !== BRIDGE && (r.startsWith('/') || /^[a-z]+:/i.test(r)));
  check(!bad.length, `index.html uses relative paths only${bad.length ? `: ${bad.join(', ')}` : ''}`);
  const missing = refs.filter((r) => !r.startsWith('data:') && !/^[a-z]+:/i.test(r) && !has(r.replace(/^\.\//, '').split(/[?#]/)[0]));
  check(!missing.length, `every file index.html loads is in the archive${missing.length ? ` (missing: ${missing.join(', ')})` : ''}`);
  const urls = new Set();
  for (const e of entries) if (/\.(js|html|css|json)$/.test(e.name)) for (const m of e.data.toString('utf8').matchAll(/https?:\/\/[^\s"'`)]+/g)) urls.add(m[0]);
  const ext = [...urls].filter((u) => !URL_OK.some((ok) => u.startsWith(ok)));
  check(!ext.length, `nothing loads from other sites (1.2.5)${ext.length ? `: ${ext.join(', ')}` : ''}`);
  // the game's side of the Bridge (src/sdk.js) made it into the bundle
  const js = has('game.js') ? text('game.js') : '';
  for (const [needle, what] of [['game_ready', 'sends game_ready'], ['setGameLoadingProgress', 'reports its loading progress to the Bridge (Bridge required step 2)'], ['pgWait', 'shows itself only after the Bridge is initialised'],['isAudioEnabled', 'reads the platform\'s sound state at start (3.3.4)'], ['AUDIO_STATE_CHANGED', 'follows the platform muting it (3.3.4)'], ['PAUSE_STATE_CHANGED', 'pauses when the platform pauses it'], ['showRewarded', 'shows Bridge ads only (2.1.1)'], ['storage.set', 'saves through Bridge storage (3.2.1)']]) check(js.includes(needle), `the game ${what}`);
  check(!entries.some((e) => /\.(map|ts|mjs)$/.test(e.name) || e.name.startsWith('.')), 'no source maps, sources or hidden files shipped');
  // store rules the build itself shows are not met yet: the zip is still written, for testing
  const audio = entries.filter((e) => /\.(ogg|mp3)$/i.test(e.name)), audioBytes = audio.reduce((s, e) => s + e.data.length, 0);
  const want = Object.entries(REC).flatMap(([n, r]) => Array.from({ length: r.n }, (_, i) => `audio/${n}_${i + 1}.mp3`)), lost = want.filter((f) => !has(f));
  check(!lost.length, `every recorded sound the game loads is in the archive (${want.length} files)${lost.length ? `; missing: ${lost.slice(0, 5).join(', ')}` : ''}`);
  rule(audio.length > 0, `sound ships as ogg or mp3 files (3.3.2: "Sound synthesized in code ... is not accepted"); ${audio.length ? `${audio.length} recorded files (CC0, SOUND_CREDITS.md); the code-built sound is only the fallback if a file fails` : 'this game builds all of its sound in code (src/audio/synth.js, src/audio/music.js)'}`);
  console.log(`note ${mb(total - audioBytes)} to download before the first frame (the Playgama guide suggests under about ${LIMIT.initial / MB} MB), then ${mb(audioBytes)} of sound after the first tap`);

  if (fails.length) { console.log(`\n${fails.length} check(s) failed: no zip written`); process.exit(1); }
  mkdirSync(outDir, { recursive: true });
  const zip = makeZip(entries); writeFileSync(out, zip);
  console.log(`\nwrote ${relative(root, out)}: ${entries.length} files, ${mb(zip.length)} zipped (${mb(total)} unzipped)`);
  if (blocks.length) {
    console.log(`NOT READY TO SUBMIT: ${blocks.length} Playgama rule(s) not met yet (above). The zip is for testing only.`);
    process.exit(2);
  }
  console.log('upload it at developer.playgama.com (by hand) and use their Test Game step before submitting.');
}

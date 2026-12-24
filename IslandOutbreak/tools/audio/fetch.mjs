// Downloads the CC0 source recordings that tools/audio/sources.json pins (GitHub mirrors of Kenney's packs, The Free
// Firearm Sound Library and OpenGameArt CC0 uploads) into a cache folder, checking each file's size and SHA-256.
// Files already there and intact are kept. Then tools/audio/build.mjs rebuilds public/audio from them.
//   node tools/audio/fetch.mjs [--cache <dir>]        (default: IslandOutbreak/.audio-cache, git-ignored)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)), root = join(here, '..', '..');
const at = process.argv.indexOf('--cache'), CACHE = at > 0 ? process.argv[at + 1] : join(root, '.audio-cache');
const { files } = JSON.parse(readFileSync(join(here, 'sources.json'), 'utf8'));
const sha = (b) => createHash('sha256').update(b).digest('hex');
const enc = (p) => p.split('/').map(encodeURIComponent).join('/');

let got = 0, kept = 0, bad = 0;
const queue = files.slice();
async function worker() {
  while (queue.length) {
    const f = queue.shift(), dest = join(CACHE, f.repo, ...f.path.split('/'));
    if (existsSync(dest)) { const b = readFileSync(dest); if (b.length === f.bytes && sha(b) === f.sha256) { kept++; continue; } }
    try {
      const r = await fetch(`https://raw.githubusercontent.com/${f.owner}/${f.repo}/${f.branch}/${enc(f.path)}`);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const b = Buffer.from(await r.arrayBuffer());
      if (b.length !== f.bytes || sha(b) !== f.sha256) throw new Error('size or SHA-256 is not the one sources.json pins');
      mkdirSync(dirname(dest), { recursive: true }); writeFileSync(dest, b); got++;
    } catch (e) { bad++; console.log(`FAIL ${f.repo}/${f.path}: ${e.message}`); }
  }
}
await Promise.all(Array.from({ length: 6 }, worker));
console.log(`${files.length} source files: ${got} downloaded, ${kept} already there${bad ? `, ${bad} failed` : ''} (${CACHE})`);
process.exit(bad ? 1 : 0);

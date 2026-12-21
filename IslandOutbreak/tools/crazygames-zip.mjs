// Packs dist/ into release/island-outbreak-crazygames.zip for the CrazyGames Developer Portal, after checking the
// build against their technical requirements (docs.crazygames.com/requirements/technical/):
//   total size <= 250 MB, initial download <= 50 MB (<= 20 MB for the mobile home page), at most 1500 files,
//   relative paths only (absolute paths fail to load there), selection turned off on mobile.
// It only builds and checks the zip; uploading stays a manual step in the portal.
//   npm run crazygames
import { readdirSync, readFileSync, statSync, mkdirSync, writeFileSync } from 'node:fs';
import { deflateRawSync, crc32 } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative, sep } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist'), outDir = join(root, 'release'), out = join(outDir, 'island-outbreak-crazygames.zip');
const MB = 1024 * 1024, LIMIT = { total: 250 * MB, initial: 50 * MB, mobile: 20 * MB, files: 1500 };
const SDK = 'https://sdk.crazygames.com/crazygames-sdk-v3.js';
const URL_OK = [SDK, 'http://www.w3.org/']; // the SDK script, and XML namespace names (strings, never loaded)

const files = [];
const walk = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) walk(p); else files.push(p); } };
walk(dist);
const rel = (p) => relative(dist, p).split(sep).join('/');
const fails = [], notes = [];
const check = (ok, msg) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`); if (!ok) fails.push(msg); };

const total = files.reduce((s, f) => s + statSync(f).size, 0), mb = (n) => `${(n / MB).toFixed(2)} MB`;
const html = readFileSync(join(dist, 'index.html'), 'utf8');
check(files.some((f) => rel(f) === 'index.html'), 'index.html sits at the root of the zip');
check(files.length <= LIMIT.files, `${files.length} files (limit ${LIMIT.files})`);
check(total <= LIMIT.mobile, `${mb(total)} in all: under the 20 MB mobile home page limit (50 MB initial, 250 MB total)`);
// every file the page loads is in the bundle, by a relative path
const refs = [...html.matchAll(/\b(?:src|href)\s*=\s*"([^"]+)"/g)].map((m) => m[1]);
const bad = refs.filter((r) => !r.startsWith('data:') && r !== SDK && (r.startsWith('/') || /^[a-z]+:/i.test(r)));
check(!bad.length, `index.html uses relative paths only${bad.length ? `: ${bad.join(', ')}` : ''}`);
const missing = refs.filter((r) => !r.startsWith('data:') && !/^[a-z]+:/i.test(r) && !files.some((f) => rel(f) === r.replace(/^\.\//, '').split(/[?#]/)[0]));
check(!missing.length, `every file index.html loads is in the zip${missing.length ? ` (missing: ${missing.join(', ')})` : ''}`);
check(html.includes(`src="${SDK}"`), 'the CrazyGames HTML5 SDK v3 script is included');
check(/user-select:\s*none/.test(html) && /-webkit-user-select:\s*none/.test(html), 'text selection is off (mobile requirement)');
// nothing in the code loads from another site
const urls = new Set();
for (const f of files) if (/\.(js|html|css|json)$/.test(f)) for (const m of readFileSync(f, 'utf8').matchAll(/https?:\/\/[^\s"'`)]+/g)) urls.add(m[0]);
const ext = [...urls].filter((u) => !URL_OK.some((ok) => u.startsWith(ok)));
check(!ext.length, `no requests to other sites${ext.length ? `: ${ext.join(', ')}` : ''}`);
check(!files.some((f) => /\.(map|ts|mjs)$/.test(f) || rel(f).startsWith('.')), 'no source maps, sources or hidden files shipped');

if (fails.length) { console.log(`\n${fails.length} check(s) failed: no zip written`); process.exit(1); }

// a plain zip (deflate), written by hand so it needs no extra package
const local = [], central = []; let offset = 0;
const dosTime = (d) => [((d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1)) & 0xffff, (((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()) & 0xffff];
for (const f of files.sort()) {
  const name = Buffer.from(rel(f)), data = readFileSync(f), z = deflateRawSync(data, { level: 9 }), crc = crc32(data), [t, d] = dosTime(statSync(f).mtime);
  const h = Buffer.alloc(30); h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(0x0800, 6); h.writeUInt16LE(8, 8); h.writeUInt16LE(t, 10); h.writeUInt16LE(d, 12);
  h.writeUInt32LE(crc, 14); h.writeUInt32LE(z.length, 18); h.writeUInt32LE(data.length, 22); h.writeUInt16LE(name.length, 26); h.writeUInt16LE(0, 28);
  const c = Buffer.alloc(46); c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt16LE(0x0800, 8); c.writeUInt16LE(8, 10); c.writeUInt16LE(t, 12); c.writeUInt16LE(d, 14);
  c.writeUInt32LE(crc, 16); c.writeUInt32LE(z.length, 20); c.writeUInt32LE(data.length, 24); c.writeUInt16LE(name.length, 28); c.writeUInt32LE(offset, 42);
  local.push(h, name, z); central.push(c, name); offset += h.length + name.length + z.length;
}
const cd = Buffer.concat(central), end = Buffer.alloc(22);
end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10); end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(offset, 16);
mkdirSync(outDir, { recursive: true });
const zip = Buffer.concat([...local, cd, end]); writeFileSync(out, zip);
console.log(`\nwrote ${relative(root, out)}: ${files.length} files, ${mb(zip.length)} zipped (${mb(total)} unzipped)`);
console.log('upload it in the CrazyGames Developer Portal (by hand), then run their QA tool on the preview.');
notes.forEach((n) => console.log(n));

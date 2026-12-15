// Packs every dist/models/*.glb into dist/models-data.js (window.__GLB) and loads it before game.js,
// so the build is three flat files: index.html, game.js, models-data.js.
// If the source has no public/models/, build.sh copies a prebuilt models-data.js into dist instead.
import fs from 'node:fs';
import path from 'node:path';
const dist = process.argv[2] || 'dist';
const dir = path.join(dist, 'models');
const out = {};
const packed = fs.existsSync(dir);
if (packed) {
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.glb')).sort()) out[f.replace(/\.glb$/, '')] = fs.readFileSync(path.join(dir, f)).toString('base64');
  fs.writeFileSync(path.join(dist, 'models-data.js'), `window.__GLB=${JSON.stringify(out)};\n`);
} else if (!fs.existsSync(path.join(dist, 'models-data.js'))) {
  throw new Error('no dist/models/*.glb and no prebuilt models-data.js');
}
const htmlPath = path.join(dist, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');
if (!html.includes('models-data.js')) html = html.replace('<script src="game.js"></script>', '<script src="models-data.js"></script>\n<script src="game.js"></script>');
if (!html.includes('models-data.js')) throw new Error('could not find the game.js script tag in index.html');
fs.writeFileSync(htmlPath, html);
if (packed) fs.rmSync(dir, { recursive: true });
console.log(packed ? `packed ${Object.keys(out).length} models into ${path.join(dist, 'models-data.js')}` : 'using the prebuilt models-data.js');

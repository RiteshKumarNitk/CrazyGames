// Builds dist/: index.html and game.js (three.js and the game in one bundle).
// Works on Windows PowerShell, CMD, macOS and Linux: npm run build
import { build } from 'esbuild';
import { rmSync, mkdirSync, copyFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
await build({
  entryPoints: [join(root, 'src/main.js')],
  bundle: true, minify: true, format: 'iife', target: 'es2019',
  outfile: join(dist, 'game.js'), logLevel: 'warning',
});
copyFileSync(join(root, 'public/index.html'), join(dist, 'index.html'));
const kb = (f) => `${Math.round(statSync(join(dist, f)).size / 1024)} KB`;
console.log(`built dist/: index.html ${kb('index.html')}, game.js ${kb('game.js')}`);

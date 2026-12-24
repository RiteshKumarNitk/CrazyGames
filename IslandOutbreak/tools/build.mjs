// Builds dist/: index.html, game.js (three.js and the game in one bundle) and audio/ (the recorded sounds, copied
// from public/audio; tools/audio/build.mjs makes them).
// Works on Windows PowerShell, CMD, macOS and Linux: npm run build
import { build } from 'esbuild';
import { rmSync, mkdirSync, copyFileSync, statSync, readdirSync, existsSync } from 'node:fs';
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
const audio = join(root, 'public/audio'), sounds = existsSync(audio) ? readdirSync(audio).filter((f) => f.endsWith('.mp3')) : [];
if (sounds.length) { mkdirSync(join(dist, 'audio')); for (const f of sounds) copyFileSync(join(audio, f), join(dist, 'audio', f)); }
const kb = (f) => `${Math.round(statSync(join(dist, f)).size / 1024)} KB`;
const audioKb = Math.round(sounds.reduce((s, f) => s + statSync(join(audio, f)).size, 0) / 1024);
console.log(`built dist/: index.html ${kb('index.html')}, game.js ${kb('game.js')}, audio/ ${sounds.length} files ${audioKb} KB`);

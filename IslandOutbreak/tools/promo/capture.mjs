// tools/promo: films the shots of one format (shots.mjs) in headless Chrome with the GPU, frame by frame in virtual
// time (shim.js), so every frame is exactly 1/30 s of game time however slow the screenshot is.
// Writes into work/: frames/<tag>/f00000.jpg..., audio/<tag>.json (the shot's sound log), pcm/<hash>.f32 and .json
// (the samples of every sound it played) and meta.json (what the shots' meta() returned).
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { FORMATS, SHOTS, YAW } from './shots.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const CHROME = process.env.CHROME_PATH || {
  win32: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  darwin: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
}[process.platform] || '/usr/bin/google-chrome';

// the end card's page: the main page with only its logo, the logo moved down into the frame
const titleCss = ({ top, scale }) => `#fps,#toast,#prompt{display:none!important}
#title > *:not(.topbar):not(.scrim){visibility:hidden!important}
#title .tbRight{display:none!important}
#title .topbar{position:static!important;background:none!important}
#title .logo{position:fixed!important;left:50%!important;top:${top}vh!important;margin:0!important;transform:translateX(-50%) scale(${scale})!important;transform-origin:top center!important;align-items:center!important}
#title .logo .l1{padding-left:.62em!important}`;

export async function capture({ root, url, format, work, log = console.log }) {
  const F = FORMATS[format];
  if (!F) throw new Error(`unknown format ${format}`);
  if (!existsSync(CHROME)) throw new Error(`Chrome not found at ${CHROME}. Set CHROME_PATH to your Chrome or Chromium.`);
  const puppeteer = createRequire(join(root, 'package.json'))('puppeteer-core');
  for (const d of ['frames', 'audio', 'pcm']) mkdirSync(join(work, d), { recursive: true });
  const problems = [];
  const browser = await puppeteer.launch({
    executablePath: CHROME, headless: 'new', defaultViewport: null,
    // the real GPU: the software renderer is far too slow for 1080p frames (and draws the fog differently)
    args: [...(process.platform === 'win32' ? ['--use-angle=d3d11'] : []), '--enable-gpu', '--ignore-gpu-blocklist', '--enable-gpu-rasterization',
      '--hide-scrollbars', '--autoplay-policy=no-user-gesture-required', '--mute-audio', ...(process.env.CI ? ['--no-sandbox'] : [])],
  });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: F.w, height: F.h, deviceScaleFactor: 1 });
    page.on('console', (m) => { const t = m.text(); if (/\[V\]/.test(t)) problems.push(t.slice(0, 300)); });
    page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
    await page.evaluateOnNewDocument(readFileSync(join(here, 'shim.js'), 'utf8'));
    // a seasoned save: tutorial done, sound on, Blood off (as a new Playgama player has it), coins for the shop
    await page.evaluateOnNewDocument(() => { if (!localStorage.getItem('islandOutbreak.save')) localStorage.setItem('islandOutbreak.save', JSON.stringify({ tut: 9, best: 12, coins: 2500, sound: true, vol: 1, blood: false })); });
    const ev = (fn, ...a) => page.evaluate(fn, ...a);
    const loaded = () => page.waitForFunction(() => document.getElementById('loading')?.classList.contains('hidden'), { timeout: 120000 });

    // the samples of a sound are saved once per page load (a reload makes new buffers)
    let pcmIds = new Map();
    page.on('framenavigated', (f) => { if (f === page.mainFrame()) pcmIds = new Map(); });
    // one shot: n frames into frames/<tag>/, its sound log (times from the shot's start) into audio/<tag>.json
    const rec = async (n, act, tag) => {
      const dir = join(work, 'frames', tag); mkdirSync(dir, { recursive: true });
      await ev(() => { window.__V.events.length = 0; window.__V.rec = true; });
      for (let i = 0; i < n; i++) {
        await ev((src, i) => {
          window.__V.cap = i;
          if (src) { try { (0, eval)(`(${src})`)(i); } catch (e) { console.error('[V] act error', e.message); } }
          window.__V.tick(1000 / 30);
          return new Promise((r) => window.__V.raf(() => window.__V.raf(r)));
        }, act, i);
        await page.screenshot({ path: join(dir, `f${String(i).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 93 });
      }
      const evs = await ev(() => { window.__V.rec = false; return window.__V.events.splice(0); });
      for (const e of evs) {
        if (!pcmIds.has(e.id)) {
          const p = await ev((id) => window.__V.pcm(id), e.id);
          if (!p) continue;
          const h = createHash('sha1').update(p.b64).digest('hex').slice(0, 16);
          writeFileSync(join(work, 'pcm', `${h}.f32`), Buffer.from(p.b64, 'base64'));
          writeFileSync(join(work, 'pcm', `${h}.json`), JSON.stringify({ sr: p.sr, n: p.n }));
          pcmIds.set(e.id, h);
        }
        e.h = pcmIds.get(e.id);
      }
      writeFileSync(join(work, 'audio', `${tag}.json`), JSON.stringify({ frames: n, events: evs }));
      return evs.length;
    };

    // into a run: Play pressed with a real click (the sound starts on it), every recording loaded, helpers installed,
    // virtual time from here on
    await page.goto(url, { waitUntil: 'load' });
    await loaded(); await sleep(800);
    const b = await ev(() => { const r = document.getElementById('btnPlay').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    await page.mouse.click(b[0], b[1]);
    await page.waitForFunction(() => window.__dbg && window.__dbg.state === 'play' && window.__dbg.sfx().recorded.size >= 90, { timeout: 60000 });
    await sleep(500);
    await ev((s) => { (0, eval)(s); }, readFileSync(join(here, 'helpers.js'), 'utf8'));
    await ev((o) => {
      const D = window.__dbg, P = window.__P; P.style();
      if (o.vmFov) { D.vm.cam.fov = o.vmFov; D.vm.cam.updateProjectionMatrix(); }
      window.__V.start(); P.idle(30); P.goto(o.base); P.idle(5);
    }, { vmFov: F.vmFov, base: F.base });

    // between shots: everyone gone, the floor cleared, and past whatever the cleared wave brings up
    const clear = async () => {
      await ev(() => { const D = window.__dbg, P = window.__P; P.clearAll(); P.idle(120); D.pickups.clear(); D.corpses().clear(); D.aim(false); D.hold(false); P.idle(20); });
      for (let k = 0; k < 6; k++) {
        const s = await ev(() => window.__dbg.state);
        if (s === 'extract') { await ev(() => { window.__dbg.extract.fight(); window.__P.idle(15); }); continue; } // after the boss
        if (s !== 'cards') break;
        await page.keyboard.press('Digit1'); await ev(() => window.__P.idle(15)); // the upgrade cards
      }
    };

    const meta = {};
    let first = true;
    for (const shot of SHOTS) {
      const t0 = Date.now();
      let sounds;
      if (shot.title) {
        await page.goto(url, { waitUntil: 'load' });
        await loaded(); await sleep(1500);
        await ev((css) => {
          const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
          window.__V.start(); for (let i = 0; i < 10; i++) window.__V.tick(1000 / 30);
        }, titleCss(F.logo));
        await sleep(300);
        sounds = await rec(shot.frames, null, shot.tag);
      } else {
        if (!first) await clear();
        first = false;
        const o = { ...F, yaw: YAW, ...(shot.opts?.[format] || {}) };
        const info = await ev((src, o) => (0, eval)(`(${src})`)(o), shot.setup.toString(), o);
        sounds = await rec(shot.frames, shot.act ? shot.act.toString() : null, shot.tag);
        if (shot.meta) meta[shot.tag] = await ev((src) => (0, eval)(`(${src})`)(), shot.meta.toString());
        if (info !== undefined) meta[shot.tag] = { ...(meta[shot.tag] || {}), setup: info };
      }
      log(`  ${format} ${shot.tag}: ${shot.frames} frames, ${sounds} sounds, ${((Date.now() - t0) / 1000).toFixed(0)} s${meta[shot.tag] ? ' ' + JSON.stringify(meta[shot.tag]) : ''}`);
    }
    writeFileSync(join(work, 'meta.json'), JSON.stringify(meta, null, 1));
    return { meta, problems };
  } finally {
    await browser.close();
  }
}

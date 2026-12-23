// Browser checks of the built game (npm run e2e): starts its own server for dist/, opens Chrome headless with a
// software renderer, and plays through what the Node tests cannot see: a desktop wave, the phone controls, the
// second chance, extraction, graphics and screen sizes, an old save, and the newer pieces (weekly row, the Howler,
// danger arrows and subtitles), and the player's own controls (phone layout editor, key rebinding). Needs Google Chrome; set CHROME_PATH if it is somewhere else.
// Exit code 0 when everything passes. Frame times here come from a software renderer and mean nothing for phones.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import puppeteer from 'puppeteer-core';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = +process.env.E2E_PORT || 8765, URL = `http://localhost:${PORT}/`;
const CHROME = process.env.CHROME_PATH || {
  win32: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  darwin: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
}[process.platform] || '/usr/bin/google-chrome';
if (!existsSync(CHROME)) { console.error(`Chrome not found at ${CHROME}. Set CHROME_PATH to your Chrome or Chromium.`); process.exit(1); }
if (!existsSync(join(root, 'dist', 'game.js'))) { console.error('dist/ is missing: run npm run build first.'); process.exit(1); }

let fails = 0;
const check = (ok, name) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}`); if (!ok) fails++; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// the server
const server = spawn(process.execPath, [join(root, 'tools', 'serve.mjs'), String(PORT)], { stdio: ['ignore', 'pipe', 'inherit'] });
await new Promise((res, rej) => { server.stdout.on('data', (d) => { if (String(d).includes('http://')) res(); }); server.on('exit', () => rej(new Error('the server stopped'))); setTimeout(() => rej(new Error('the server did not start')), 10000); });
const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio', '--hide-scrollbars', ...(process.env.CI ? ['--no-sandbox'] : [])] }); // CI runners (Linux) block Chrome's sandbox

// a fresh page in its own browser context (its own storage, so no save leaks from one scenario to the next):
// viewport, optional save, ?debug (and ?touch); waits for the main page. page.close() closes the context too.
async function open({ w = 1280, h = 720, touch = false, save = null, q = '' } = {}) {
  const ctx = await browser.createBrowserContext(), page = await ctx.newPage();
  const close = page.close.bind(page); page.close = async () => { await close(); await ctx.close(); };
  await page.setViewport({ width: w, height: h, isMobile: touch, hasTouch: touch, deviceScaleFactor: 1 });
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  if (save) await page.evaluateOnNewDocument((s) => localStorage.setItem('islandOutbreak.save', s), JSON.stringify(save));
  await page.goto(`${URL}?debug${touch ? '&touch' : ''}${q}`, { waitUntil: 'load' });
  await page.waitForFunction(() => document.getElementById('loading')?.classList.contains('hidden'), { timeout: 180000 });
  return { page, errs };
}
const play = async (page) => { await page.evaluate(() => document.getElementById('btnPlay').click()); await sleep(1200); };
// clears the current wave by hand (hits every risen zombie) until the state changes or the wave ends
const clearWave = (page) => page.evaluate(() => { const D = window.__dbg; for (let i = 0; i < 4000 && D.state === 'play' && D.run.phase === 'fight'; i++) { for (const z of D.zombies) if (z.alive && z.rise === 0) D.hit(z, 1e7, true); D.step(1); } for (let i = 0; i < 200 && D.state === 'play' && D.run.phase === 'cleared'; i++) D.step(1); return D.state; });

const scenarios = {
  async desktopWave() {
    const { page, errs } = await open();
    await play(page);
    const r = await page.evaluate(() => {
      const D = window.__dbg, P = D.player, S = D.ground.solids; P.maxHp = P.hp = 1e9; D.wave(4); const size = D.run.queue.length; let inside = 0;
      for (let i = 0; i < 30 * 90 && (D.run.queue.length || D.zombies.some((z) => z.alive)); i++) {
        D.step(1);
        for (const z of D.zombies) { if (z.alive && z.rise === 0 && z.pos.distanceTo(P.pos) < 4) D.hit(z, 1e6, true); if (z.alive && z.rise === 0 && S.blocked(z.pos.x, z.pos.z, 0.25)) inside++; }
      }
      return { size, spawned: Object.values(D.run.spawnTier).reduce((a, b) => a + b, 0), left: D.run.queue.length, inside };
    });
    check(r.spawned === r.size && r.left === 0, `desktop: wave 4 spawns all ${r.size} zombies`);
    check(r.inside <= 2, `desktop: zombies stay out of solid things (${r.inside} brief overlaps)`);
    check(!errs.length, `desktop: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
    await page.close();
  },
  async phoneControls() {
    const { page, errs } = await open({ w: 844, h: 390, touch: true });
    const cdp = await page.target().createCDPSession();
    const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y, id]) => ({ x, y, id, radiusX: 6, radiusY: 6, force: 1 })) });
    const center = (sel) => page.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width]; }, sel);
    const [px, py] = await center('#btnPlay'); await touch('touchStart', [[px, py, 9]]); await sleep(60); await touch('touchEnd', []); await sleep(1200);
    await page.evaluate(() => window.__dbg.calm());
    const [sx, sy, sw] = await center('#tStick');
    const p0 = await page.evaluate(() => ({ x: window.__dbg.player.pos.x, z: window.__dbg.player.pos.z }));
    await touch('touchStart', [[sx, sy, 1]]); await touch('touchMove', [[sx, sy - sw * 0.45, 1]]);
    await page.evaluate(() => window.__dbg.step(30));
    const p1 = await page.evaluate(() => ({ x: window.__dbg.player.pos.x, z: window.__dbg.player.pos.z }));
    await touch('touchEnd', []);
    check(Math.hypot(p1.x - p0.x, p1.z - p0.z) > 3, 'phone: the stick moves the survivor');
    const overlaps = await page.evaluate(() => {
      const T = window.__dbg.touch(), out = {};
      const test = () => {
        const els = [...document.querySelectorAll('.tBtn,.tStick')].filter((e) => getComputedStyle(e).display !== 'none').concat(['botL', 'botR', 'topL', 'miniWrap'].map((id) => document.getElementById(id)));
        const R = els.map((e) => [e.dataset.t || e.id || e.className, e.getBoundingClientRect(), e.matches('.tStick,.tBtn:not(.top)')]), hits = [];
        for (let i = 0; i < R.length; i++) for (let j = i + 1; j < R.length; j++) {
          const a = R[i][1], b = R[j][1];
          if (R[i][2] && R[j][2]) { if (Math.hypot(a.left + a.width / 2 - b.left - b.width / 2, a.top + a.height / 2 - b.top - b.height / 2) < (a.width + b.width) / 2 + 4) hits.push(`${R[i][0]}x${R[j][0]}`); continue; }
          if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) hits.push(`${R[i][0]}x${R[j][0]}`);
        }
        return hits.concat(R.filter(([, r]) => r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight).map((x) => `${x[0]} off screen`));
      };
      out.plain = test();
      T.setContext(true, false, { build: true, light: true, flare: true }); out.context = test();
      T.setLayout({ left: true }); out.lefty = test();
      T.setContext(false, false, {}); T.setLayout({});
      return out;
    });
    for (const k of Object.keys(overlaps)) check(!overlaps[k].length, `phone: no controls overlap (${k})${overlaps[k].length ? `: ${overlaps[k].join(', ')}` : ''}`);
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true }); await sleep(400);
    check(await page.evaluate(() => getComputedStyle(document.getElementById('rotate')).display !== 'none'), 'phone: portrait asks to turn the phone');
    check(!errs.length, `phone: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
    await page.close();
  },
  async secondChance() {
    const { page, errs } = await open({ save: { coins: 900, best: 6 } });
    await play(page);
    const r = await page.evaluate(async () => {
      const D = window.__dbg; D.calm(); D.run.wave = 5; D.player.maxHp = 100; D.kill();
      await new Promise((res) => setTimeout(res, 1300));
      const card = D.state === 'revive' && !document.getElementById('revive').classList.contains('hidden');
      const c0 = D.save.coins, cost = +document.getElementById('revCost').textContent;
      document.getElementById('btnRevCoins').click(); await new Promise((res) => setTimeout(res, 300));
      const back = { state: D.state, hp: D.player.hp, safe: D.player.safe, paid: c0 - D.save.coins };
      D.kill(); await new Promise((res) => setTimeout(res, 1300));
      return { card, cost, back, again: D.state, results: !document.getElementById('dead').classList.contains('hidden') };
    });
    check(r.card, 'second chance: the card comes up on death after wave 3');
    check(r.back.state === 'play' && r.back.hp === 50 && r.back.safe && r.back.paid === r.cost, `second chance: coins revive with half health and cover (paid ${r.back.paid})`);
    check(r.again === 'dead' && r.results, 'second chance: only once; the next death shows the results');
    check(!errs.length, `second chance: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
    await page.close();
  },
  async extraction() {
    const { page, errs } = await open({ save: { coins: 100, best: 12 } });
    await play(page);
    await page.evaluate(() => { const D = window.__dbg; D.player.maxHp = D.player.hp = 1e9; D.wave(10); });
    const s1 = await clearWave(page);
    check(s1 === 'extract', `extraction: offered after the boss wave (state ${s1})`);
    const r = await page.evaluate(async () => {
      const D = window.__dbg, bonus = +document.getElementById('extBonus').textContent;
      document.getElementById('btnExtract').click(); await new Promise((res) => setTimeout(res, 300));
      return { bonus, state: D.state, won: document.getElementById('dead').classList.contains('won'), title: document.getElementById('deadT').textContent, counted: D.save.metrics.extracted };
    });
    check(r.bonus > 0 && r.state === 'dead' && r.won && r.title.startsWith('EXTRACTED') && r.counted === 1, `extraction: Extract ends the run as a win with +${r.bonus} coins`);
    await page.evaluate(() => document.getElementById('btnRetry').click());
    await page.waitForFunction(() => window.__dbg.state === 'play', { timeout: 30000 }).catch(() => {});
    check(await page.evaluate(() => window.__dbg.state === 'play' && !window.__dbg.run.extracted), 'extraction: Retry starts a new run');
    await page.evaluate(() => { const D = window.__dbg; D.player.maxHp = D.player.hp = 1e9; D.wave(10); });
    await clearWave(page);
    const k = await page.evaluate(async () => { document.getElementById('btnKeepFighting').click(); await new Promise((res) => setTimeout(res, 300)); return window.__dbg.state; });
    check(k === 'cards', 'extraction: Keep fighting goes on to the upgrade cards');
    check(!errs.length, `extraction: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
    await page.close();
  },
  // graphics presets x camera views x screen sizes: a wave runs without errors; the app going to the background
  // pauses the run, quiets the sound and saves
  async settingsMatrix() {
    for (const [gfx, view, w, h, touch] of [['low', 'first', 844, 390, true], ['medium', 'third', 1280, 720, false], ['high', 'first', 1366, 768, false], ['low', 'third', 667, 375, true]]) {
      const { page, errs } = await open({ w, h, touch, q: `&gfx=${gfx}&view=${view}` });
      await play(page);
      const r = await page.evaluate(() => {
        const D = window.__dbg; D.player.maxHp = D.player.hp = 1e9; D.wave(3); const size = D.run.queue.length;
        for (let i = 0; i < 30 * 40 && D.run.queue.length; i++) D.step(1);
        return { size, spawned: Object.values(D.run.spawnTier).reduce((a, b) => a + b, 0), view: D.player.view };
      });
      check(r.spawned === r.size && r.view === view, `matrix ${gfx}/${view}/${w}x${h}: wave 3 spawns in full`);
      const bg = await page.evaluate(async () => {
        Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
        Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
        document.dispatchEvent(new Event('visibilitychange')); await new Promise((res) => setTimeout(res, 300));
        const a = window.__dbg.sfx().ctx; return { state: window.__dbg.state, audio: a ? a.state : 'none', saved: !!localStorage.getItem('islandOutbreak.save') };
      });
      check(bg.state === 'pause' && bg.audio !== 'running' && bg.saved, `matrix ${gfx}/${view}: the background pauses, quiets and saves (${bg.state}, ${bg.audio})`);
      check(!errs.length, `matrix ${gfx}/${view}: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
      await page.close();
    }
  },
  async oldSave() {
    const { page, errs } = await open({ save: { coins: 201, best: 0, sens: 1, vol: 1, primary: null } });
    const r = await page.evaluate(() => { const S = window.__dbg.save; return { coins: S.coins, cls: S.cls, dif: S.difficulty, tips: S.tipsOn, metrics: !!S.metrics, extra: S.subs === false && S.threatArrows === true && S.mutOn === false && S.melee === 'knife' && S.gunMods.length === 0 && !!S.records }; });
    check(r.coins === 201 && r.cls === 'none' && r.dif === 'normal' && r.tips === true && r.metrics && r.extra, 'old save: loads with its coins and the default new settings');
    check(!errs.length, `old save: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
    await page.close();
  },
  // the newer pieces in a real page: the weekly row on a phone's main page, the Howler at wave 20, arrows and subtitles
  async newFeatures() {
    const { page, errs } = await open({ w: 844, h: 390, touch: true, save: { best: 12, coins: 0, subs: true, mutOn: true } });
    const home = await page.evaluate(() => {
      const r = (id) => document.getElementById(id).getBoundingClientRect(), m = r('mutSel'), p = r('btnPlay');
      return { mut: m.height > 10 && m.bottom <= innerHeight, play: p.bottom <= innerHeight + 1 && p.height > 20, on: !!document.querySelector('#mutSel button.on[data-mut=on]') };
    });
    check(home.mut && home.play && home.on, 'new: the weekly mutator row fits a phone main page with Play still on screen');
    await page.evaluate(() => document.getElementById('btnPlay').click()); await sleep(1200);
    const r = await page.evaluate(() => {
      const D = window.__dbg; D.calm(); D.player.maxHp = D.player.hp = 1e9; D.wave(20);
      let boss = null; for (let i = 0; i < 30 * 30 && !boss; i++) { D.step(1); boss = D.zombies.find((z) => z.type === 'howler' && z.alive) || null; }
      const bar = document.getElementById('bossName').textContent;
      for (const z of D.zombies) z.alive = false;
      const w = D.spawn('walker', -3); w.rise = 0; w.T = { ...w.T, speed: 0.0001, reach: 0, dmg: 0 }; w.groanT = 0; D.step(2);
      const arrows = [...document.querySelectorAll('#threat i')].filter((i) => +i.style.opacity > 0).length;
      return { mut: D.run.rules.mutator, boss: !!boss, bar, arrows, cap: [...document.querySelectorAll('#caps .cap.on')].map((c) => c.textContent).join() };
    });
    check(!!r.mut, `new: the weekly mutator is on in the run (${r.mut})`);
    check(r.boss && r.bar === 'The Howler', 'new: wave 20 brings the Howler with its boss bar');
    check(r.arrows === 1 && /behind you/.test(r.cap), `new: a zombie behind gets a danger arrow and a subtitle (${r.cap})`);
    check(!errs.length, `new: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
    await page.close();
  },
  // the island between waves: a landing at a site, a break that waits, a cupboard searched, Save and quit, Continue
  async sites() {
    const { page, errs } = await open({ save: { best: 3, coins: 0 }, q: '&land=hollow' });
    await play(page);
    const land = await page.evaluate(() => ({ title: document.getElementById('banner').textContent, inside: !!window.__dbg.houses.siteAt(window.__dbg.player.pos.x, window.__dbg.player.pos.z) }));
    check(/Pine Hollow/.test(land.title) && land.inside, `sites: the run lands at a site (${land.title.slice(0, 40)})`);
    await page.evaluate(() => { for (let i = 0; i < 30; i++) window.__dbg.step(30); }); // 30 s
    const idle = await page.evaluate(() => ({ phase: window.__dbg.run.phase, wave: window.__dbg.run.wave, left: document.getElementById('leftT').textContent }));
    check(idle.phase === 'break' && idle.wave === 0 && /press N/.test(idle.left), `sites: the first wave waits for the player (${idle.left})`);
    // walk up to a cupboard and hold Use
    const got = await page.evaluate(() => {
      const D = window.__dbg, H = D.houses, L = [...H.lootSpots()].find((q) => q.b.site && q.b.site.id === 'hollow');
      D.player.spawn(L.x, L.z, 0); D.step(2); return { kind: L.kind, coins: D.save.coins, hp: D.player.hp, nades: D.run.grenades };
    });
    await page.keyboard.down('KeyE'); await page.evaluate(() => { for (let i = 0; i < 40; i++) window.__dbg.step(1); }); await page.keyboard.up('KeyE');
    const after = await page.evaluate(() => ({ coins: window.__dbg.save.coins, nades: window.__dbg.run.grenades, toast: document.getElementById('toast').textContent, left: [...window.__dbg.houses.lootSpots()].filter((q) => !q.stock).length }));
    check(after.left === 1 && after.toast.length > 3, `sites: holding Use at a ${got.kind} searches it (${after.toast})`);
    await page.keyboard.press('KeyN'); await sleep(150);
    const go = await page.evaluate(() => window.__dbg.run.phase);
    check(go === 'fight', 'sites: N starts the wave');
    await clearWave(page); await sleep(200);
    await page.evaluate(() => document.querySelector('#cardRow .ucard').click()); await sleep(300);
    await page.keyboard.press('KeyP'); await sleep(300); await page.evaluate(() => document.getElementById('btnQuit').click()); await sleep(800);
    const home = await page.evaluate(() => ({ cont: !document.getElementById('btnContinue').classList.contains('hidden'), sub: document.getElementById('contSub').textContent }));
    check(home.cont && /wave 2 next/.test(home.sub), `sites: after Save and quit the main page offers Continue (${home.sub})`);
    await page.evaluate(() => document.getElementById('btnContinue').click()); await sleep(1200);
    const back = await page.evaluate(() => ({ wave: window.__dbg.run.wave, phase: window.__dbg.run.phase, picks: Object.keys(window.__dbg.save.cont.stats.picks).length, state: window.__dbg.state }));
    check(back.state === 'play' && back.wave === 1 && back.phase === 'break' && back.picks === 1, 'sites: Continue picks the run up at the same break with its card');
    check(!errs.length, `sites: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
    await page.close();
  },
  // what waits on the island: sleepers in the buildings (a shot wakes them), a boarded doorway, stragglers in a long
  // break, a hound pack at wave 7, and the records of where the player landed
  async dangers() {
    const { page, errs } = await open({ save: { best: 9, coins: 300 }, q: '&land=hollow' });
    await play(page);
    const s0 = await page.evaluate(() => { const D = window.__dbg; return { sleepers: D.zombies.filter((z) => z.sleep > 0).length, extra: D.zombies.every((z) => z.extra), left: document.getElementById('leftT').textContent }; });
    check(s0.sleepers >= 4 && s0.extra && /press N/.test(s0.left), `dangers: the dead lie asleep in the buildings (${s0.sleepers}) and the wave still waits`);
    // a shot near a sleeper wakes it; it gets up and comes
    const w = await page.evaluate(() => {
      const D = window.__dbg, P = D.player.pos, z = D.zombies.filter((q) => q.sleep > 0).sort((a, b) => a.pos.distanceTo(P) - b.pos.distanceTo(P))[0];
      D.player.spawn(z.pos.x + 12, z.pos.z, -Math.PI / 2); D.step(2); const asleep = z.sleep > 0 && z.wakeT === 0;
      D.fire(); D.step(2); const waking = z.wakeT > 0; for (let i = 0; i < 90; i++) D.step(1);
      return { asleep, waking, up: z.sleep === 0 && z.alive };
    });
    check(w.asleep && w.waking && w.up, 'dangers: a gunshot wakes a sleeper and it gets up');
    // board up a doorway of the bungalow
    const b = await page.evaluate(() => {
      const D = window.__dbg, H = D.houses, bl = H.blds.find((q) => q.site && q.site.id === 'hollow' && q.tplId === 'bungalow');
      for (const z of D.zombies) z.alive = false; D.step(2);
      const o = bl.ops.find((q) => q.k === 'd' && q.ext), [x, z] = o.horiz ? bl.toWorld(o.c, o.fixed) : bl.toWorld(o.fixed, o.c), dx = x - bl.cx, dz = z - bl.cz, d = Math.hypot(dx, dz);
      D.player.spawn(x + (dx / d) * 1.8, z + (dz / d) * 1.8, Math.atan2(-dx, -dz)); D.step(3);
      return { prompt: document.getElementById('prompt').textContent };
    });
    await page.keyboard.press('KeyB'); await sleep(200);
    const b2 = await page.evaluate(() => ({ toast: document.getElementById('toast').textContent, n: window.__dbg.save.metrics.boarded }));
    check(/Doorway/.test(b.prompt) && /Doorway boarded up/.test(b2.toast) && b2.n === 1, `dangers: B at a doorway boards it up (${b.prompt})`);
    // a long break: the dead drift in, and they are not part of a wave
    const st = await page.evaluate(() => { const D = window.__dbg; for (let i = 0; i < 175; i++) D.step(30); return { n: D.zombies.filter((z) => z.alive && z.extra && !z.sleep).length, phase: D.run.phase, wave: D.run.wave }; });
    check(st.n >= 1 && st.phase === 'break' && st.wave === 0, `dangers: after a long break a few stragglers drift in (${st.n}), and the wave still waits`);
    // wave 7: a hound pack
    const h = await page.evaluate(() => { const D = window.__dbg; for (const z of D.zombies) z.alive = false; D.step(2); D.wave(7); let n = 0; for (let i = 0; i < 400 && n < 3; i++) { D.step(1); n = D.zombies.filter((z) => z.type === 'hound').length; } const hs = D.zombies.filter((z) => z.type === 'hound'); let far = 0; for (const a of hs) for (const c of hs) far = Math.max(far, a.pos.distanceTo(c.pos)); return { n, far: far.toFixed(1), banner: document.getElementById('banner').textContent }; });
    check(h.n >= 3 && +h.far < 8 && /Hound/.test(h.banner), `dangers: wave 7 brings a pack of hounds that rise together (${h.n}, ${h.far} m apart)`);
    // records: the landing and the new counters
    await page.keyboard.press('KeyP'); await sleep(300); await page.evaluate(() => document.getElementById('btnQuit').click()); await sleep(800);
    await page.evaluate(() => document.querySelector('[data-panel="missions"]').click()); await sleep(300);
    await page.evaluate(() => document.querySelector('[data-tab="records"]').click()); await sleep(300);
    const rec = await page.evaluate(() => document.querySelector('#panel, .panel.show, body').innerText);
    check(/Pine Hollow/.test(rec) && /Doorways boarded up/.test(rec), 'dangers: Records show where the player landed and what they did there');
    check(!errs.length, `dangers: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
    await page.close();
  },
  // the new dangers: a sleeping dog pack, the firefighter's helmet, and the Alpha that leads a pack
  async packs() {
    const { page, errs } = await open({ save: { best: 13, coins: 300 }, q: '&land=hollow' });
    await play(page);
    // a dog pack asleep in a barn or warehouse: one wakes, all three get up
    const d = await page.evaluate(() => {
      const D = window.__dbg; for (const z of D.zombies) z.alive = false; D.step(2);
      const n = D.dogPack(), dogs = D.zombies.filter((z) => z.type === 'hound' && z.sleep > 0), pack = dogs.length && dogs.every((z) => z.sleepPack === dogs[0].sleepPack);
      if (dogs.length) D.hit(dogs[0], 1, false); for (let i = 0; i < 90; i++) D.step(1);
      return { n, pack, up: dogs.length === 3 && dogs.every((z) => z.sleep === 0) };
    });
    check(d.n === 3 && d.pack && d.up, `packs: three hounds sleep together in a barn and wake together (${d.n})`);
    // wave 11: the firefighter; a headshot glances off the helmet until it is knocked off
    const f = await page.evaluate(() => {
      const D = window.__dbg; for (const z of D.zombies) z.alive = false; D.step(2); D.calm(); D.wave(11); D.step(2);
      const banner = document.getElementById('banner').textContent, z = D.spawn('firefighter', 9), hp0 = z.hp;
      D.hit(z, 40, true); const glance = hp0 - z.hp; D.hit(z, 40, true); D.step(2);
      return { banner, glance, off: z.helmetHp === 0, toast: document.getElementById('toast').textContent };
    });
    check(/Firefighter/.test(f.banner) && f.glance < 10 && f.off, `packs: wave 11 brings the Firefighter, whose helmet takes most of a headshot (${f.glance} of 40)`);
    // wave 12: an Alpha with its pack; when it dies, the hounds run and are gone
    const a = await page.evaluate(() => {
      const D = window.__dbg; for (const z of D.zombies) z.alive = false; D.step(2); D.wave(12);
      let al = null; for (let i = 0; i < 500 && !(al && D.zombies.filter((z) => z.type === 'hound').length >= 3); i++) { D.step(1); al = D.zombies.find((z) => z.type === 'alpha'); }
      const banner = document.getElementById('banner').textContent, dogs = D.zombies.filter((z) => z.type === 'hound');
      if (!al) return { banner };
      D.slay(al); D.step(2); const toast = document.getElementById('toast').textContent, fleeing = dogs.filter((z) => z.flee > 0).length;
      for (let i = 0; i < 30; i++) D.step(30);
      return { banner, dogs: dogs.length, toast, fleeing, gone: dogs.every((z) => !D.zombies.includes(z)) };
    });
    check(/Alpha/.test(a.banner) && a.dogs >= 3 && /Alpha is down/.test(a.toast) && a.fleeing >= 3 && a.gone, `packs: wave 12 brings an Alpha with its pack, and when it dies the pack runs (${a.fleeing} of ${a.dogs})`);
    check(!errs.length, `packs: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
    await page.close();
  },
  // game feel and the newest dangers: the Alpha's warning howl, the Screamer, the boss card, slow motion, flying coins
  async feel() {
    const { page, errs } = await open({ save: { best: 13, coins: 300 }, q: '&land=fuel' });
    await play(page);
    // wave 12: a howl far off first; the Alpha comes a few seconds later where it howled
    const a = await page.evaluate(() => {
      const D = window.__dbg; D.calm(); for (const z of D.zombies) z.alive = false; D.step(2); D.wave(12);
      for (let i = 0; i < 600 && !D.run.alphaWarn; i++) D.step(1);
      const w = D.run.alphaWarn && { x: D.run.alphaWarn.x, z: D.run.alphaWarn.z }, toast = document.getElementById('toast').textContent, early = D.zombies.some((z) => z.type === 'alpha');
      let al = null, steps = 0; for (; steps < 600 && !al; steps++) { D.step(1); al = D.zombies.find((z) => z.type === 'alpha'); }
      return { w: !!w, toast, early, steps, near: al && w ? Math.hypot(al.pos.x - w.x, al.pos.z - w.z) : 99, cleared: !D.run.alphaWarn };
    });
    check(a.w && /Alpha howls/.test(a.toast) && !a.early && a.steps > 90 && a.near < 1 && a.cleared, `feel: an Alpha howls far off first and comes ${(a.steps / 30).toFixed(1)} s later where it howled`);
    // wave 9: the Screamer; its scream wakes a sleeper near it
    const s = await page.evaluate(() => {
      const D = window.__dbg; for (const z of D.zombies) z.alive = false; D.step(2); D.wave(9); D.step(2);
      const banner = document.getElementById('banner').textContent, sc = D.spawn('screamer', 12, 0); sc.screamT = 0;
      const sl = D.spawn('walker', 14, 4); sl.sleepAt(sl.pos.x, sl.pos.z, 0, D.ground);
      for (let i = 0; i < 90; i++) D.step(1);
      return { banner, woke: sl.sleep === 0 || sl.wakeT > 0, toast: document.getElementById('toast').textContent, n: D.run.screams };
    });
    check(/Screamer/.test(s.banner) && s.woke && s.n >= 1 && /Screamer/.test(s.toast), `feel: wave 9 brings the Screamer, and its scream wakes a sleeper (${s.toast})`);
    // the last kill of a wave slows the world for a moment, and coins fly to the counter
    const k = await page.evaluate(() => {
      const D = window.__dbg; D.run.queue.length = 0; for (const z of D.zombies) z.alive = false; D.step(2);
      const z = D.spawn('walker', 6, 0); z.rise = 0; D.step(1); D.slay(z); return { slow: D.run.lastSlow || 0, coins: document.querySelectorAll('.coinFly').length };
    });
    check(k.slow === 1 && k.coins >= 1, `feel: the last kill of a wave brings slow motion, and coins fly to the counter (${k.coins})`);
    // a boss rising gets its own name card, and the wave banner gives way to it
    const b = await page.evaluate(() => {
      const D = window.__dbg; for (const z of D.zombies) z.alive = false; D.step(2); D.wave(10);
      for (let i = 0; i < 2000 && !D.zombies.some((z) => z.T.boss); i++) D.step(1);
      return { card: document.getElementById('bossCard').classList.contains('show'), name: document.getElementById('bcName').textContent, banner: document.getElementById('banner').classList.contains('show') };
    });
    check(b.card && /Abomination/.test(b.name) && !b.banner, `feel: a boss rising gets a name card (${b.name})`);
    const gone = await page.waitForFunction(() => !document.querySelector('.coinFly'), { timeout: 8000 }).then(() => 0, () => 1); // a slow software renderer delays the clean-up timer
    check(gone === 0, 'feel: flying coins never stay on the screen');
    check(!errs.length, `feel: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
    await page.close();
  },
  // the new guns: the Crossbow lets sleepers sleep, the Flamethrower sets zombies burning; gunfire in a break carries;
  // slow motion can be turned off
  async arms() {
    const { page, errs } = await open({ save: { best: 13, coins: 300, guns: ['crossbow', 'flamer'], primary: 'crossbow' }, q: '&land=fuel' });
    await page.evaluate(() => document.querySelector('[data-panel="armory"]').click()); await sleep(400);
    const ar = await page.evaluate(() => document.getElementById('panelArmory').innerText);
    check(/Crossbow/.test(ar) && /Flamethrower/.test(ar) && /Special/.test(ar), 'arms: the Armory lists the Crossbow and the Flamethrower under Special');
    await page.evaluate(() => { const b = document.querySelector('#panelArmory [data-act=back]') || document.getElementById('sheetBack'); b.click(); }); await sleep(300);
    await play(page);
    // a crossbow bolt makes no noise: a sleeper 8 m away sleeps on; a pistol shot wakes it
    const c = await page.evaluate(() => {
      const D = window.__dbg; D.calm(); for (const z of D.zombies) z.alive = false; D.step(2);
      const sl = D.spawn('walker', 8, 3); sl.sleepAt(sl.pos.x, sl.pos.z, 0, D.ground); const gun = D.arsenal.w.id;
      D.fire(); D.step(3); const slept = sl.sleep > 0 && sl.wakeT === 0;
      D.arsenal.select(0); D.step(12); D.fire(); D.step(3);
      return { gun, slept, woke: sl.wakeT > 0 || sl.sleep === 0 };
    });
    check(c.gun === 'crossbow' && c.slept && c.woke, 'arms: a crossbow shot leaves a sleeper asleep; a pistol shot wakes it');
    // the flamethrower: a zombie it touches keeps burning after the flame stops, and burns to death
    const f = await page.evaluate(() => {
      const D = window.__dbg; for (const z of D.zombies) z.alive = false; D.step(2); D.arsenal.give('flamer'); D.step(12); D.player.pitch = 0;
      const z = D.spawn('walker', 4, 0); z.rise = 0; const k0 = D.run.kills; D.hold(true); for (let i = 0; i < 60 && z.hp > 30; i++) D.step(1); D.hold(false); D.step(1);
      const burning = z.burnT > 0, hp1 = z.hp; z.place(z.pos.x + 30, z.pos.z, D.ground); D.step(20); // carried off out of reach: it burns on
      const hp2 = z.hp; for (let i = 0; i < 200 && z.alive; i++) D.step(1);
      return { gun: D.arsenal.w.id, burning, burnt: hp2 < hp1, dead: !z.alive, kills: D.run.kills - k0, hp1: Math.round(hp1) };
    });
    check(f.gun === 'flamer' && f.burning && f.burnt && f.dead && f.kills === 1, `arms: the flamethrower sets a zombie burning, and it burns on to its death (${JSON.stringify(f)})`);
    // gunfire in a break carries: a rifle shot brings the stragglers sooner
    const n = await page.evaluate(() => { const D = window.__dbg; D.arsenal.give('rifle'); D.step(12); const t0 = D.run.idleT; D.fire(); D.step(2); return { phase: D.run.phase, add: D.run.idleT - t0 }; });
    check(n.phase === 'break' && n.add > 5, `arms: a rifle shot in the break brings the stragglers ${n.add.toFixed(1)} s sooner`);
    // Slow motion: Off: the last kill of a wave does not slow the world
    const s = await page.evaluate(() => { const D = window.__dbg; D.save.slowmo = false; D.wave(1); D.run.queue.length = 0; for (const z of D.zombies) z.alive = false; D.step(2); const l0 = D.run.lastSlow || 0; const z = D.spawn('walker', 6, 0); z.rise = 0; D.step(1); D.slay(z); return (D.run.lastSlow || 0) - l0; });
    check(s === 0, 'arms: with Slow motion turned off the last kill of a wave does not slow the world');
    check(!errs.length, `arms: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
    await page.close();
  },
  // the player's own controls: the phone button layout editor and safe grenade, then key rebinding on a computer
  async controls() {
    const { page, errs } = await open({ w: 844, h: 390, touch: true, save: { best: 3 } });
    await page.evaluate(() => document.querySelector('[data-panel="settings"]').click()); await sleep(400);
    await page.evaluate(() => document.querySelector('[data-act="editLayout"]').click()); await sleep(300);
    const mid = (n) => page.evaluate((n) => { const r = document.querySelector(`.tBtn[data-t=${n}]`).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, n);
    const c = await mid('nade');
    await page.touchscreen.touchStart(c[0], c[1]); for (let i = 1; i <= 6; i++) { await page.touchscreen.touchMove(c[0] - 40 * i, c[1] - 25 * i); await sleep(16); } await page.touchscreen.touchEnd();
    await page.evaluate(() => document.querySelector('[data-te=bigger]').click());
    const bar = await page.evaluate(() => { const r = document.getElementById('tEdit').getBoundingClientRect(); return r.height < 80 && r.bottom <= innerHeight; });
    await page.evaluate(() => document.querySelector('[data-te=done]').click()); await sleep(300);
    const saved = await page.evaluate(() => window.__dbg.save.tPos.nade || null);
    check(!!saved && saved.y < 0.5 && saved.s > 1 && bar, `controls: a phone button can be dragged and resized, and the layout is saved (${JSON.stringify(saved)})`);
    await page.evaluate(() => document.querySelector('#panelSettings [data-act=back]').click()); await sleep(300);
    await play(page); await page.evaluate(() => window.__dbg.calm());
    const g = await mid('nade'), nades = () => page.evaluate(() => window.__dbg.run.grenades);
    const n0 = await nades();
    await page.touchscreen.touchStart(g[0], g[1]); for (let i = 1; i <= 5; i++) { await page.touchscreen.touchMove(g[0] + 30 * i, g[1]); await sleep(16); } await page.touchscreen.touchEnd(); await sleep(200);
    const n1 = await nades(); await page.touchscreen.tap(g[0], g[1]); await sleep(300); const n2 = await nades();
    check(n0 > 0 && n1 === n0 && n2 === n0 - 1, `controls: a swipe that starts on Grenade turns the camera, a tap throws (${n0}, ${n1}, ${n2})`);
    check(!errs.length, `controls: no page errors on the phone${errs.length ? `: ${errs[0]}` : ''}`);
    await page.close();
    const D = await open({ save: { best: 3 } }), p = D.page;
    await p.evaluate(() => document.querySelector('[data-panel="settings"]').click()); await sleep(400);
    await p.evaluate(() => document.querySelector('[data-key="grenade"]').click()); await sleep(100);
    await p.keyboard.press('KeyT'); await sleep(200);
    await p.evaluate(() => document.querySelector('[data-key="jump"]').click()); await p.keyboard.press('Escape'); await sleep(200);
    const open2 = await p.evaluate(() => !document.getElementById('panelSettings').classList.contains('hidden'));
    await p.evaluate(() => document.querySelector('#panelSettings [data-act=back]').click()); await sleep(300);
    await play(p); await p.evaluate(() => window.__dbg.calm());
    const k = () => p.evaluate(() => window.__dbg.run.grenades), a = await k();
    await p.keyboard.press('KeyG'); await sleep(150); const b = await k();
    await p.keyboard.press('KeyT'); await sleep(150); const d = await k();
    const hint = await p.evaluate(() => document.querySelector('#nades kbd').textContent);
    check(open2 && a > 0 && b === a && d === a - 1 && hint === 'T', `controls: Grenade moved to T on a computer: G does nothing, T throws, the HUD shows T (${a}, ${b}, ${d}, ${hint})`);
    check(!D.errs.length, `controls: no page errors on the computer${D.errs.length ? `: ${D.errs[0]}` : ''}`);
    await p.close();
  },
};

const only = process.argv.slice(2);
try {
  for (const [name, fn] of Object.entries(scenarios)) {
    if (only.length && !only.includes(name)) continue;
    const t0 = Date.now();
    try { await fn(); } catch (e) { check(false, `${name}: ${e.message}`); }
    console.log(`     ${name} in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  }
} finally {
  await browser.close(); server.kill();
}
console.log(fails ? `\n${fails} browser check(s) failed` : '\nall browser checks passed');
process.exit(fails ? 1 : 0);

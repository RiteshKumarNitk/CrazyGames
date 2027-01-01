// Browser checks of the built game (npm run e2e): starts its own server for dist/, opens Chrome headless with a
// software renderer, and plays through what the Node tests cannot see: a desktop wave, the phone controls, the
// second chance, endless waves, graphics and screen sizes, an old save, and the newer pieces (weekly row, the Howler,
// danger arrows and subtitles), and the player's own controls (phone layout editor, key rebinding). Needs Google Chrome; set CHROME_PATH if it is somewhere else.
// Exit code 0 when everything passes. Frame times here come from a software renderer and mean nothing for phones.
import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import puppeteer from 'puppeteer-core';
import { createServer } from 'node:net';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const PKG = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
// a free port the system picks (E2E_PORT to choose one): another program may hold any fixed port
const freePort = () => new Promise((res, rej) => { const s = createServer(); s.on('error', rej); s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => res(p)); }); });
const PORT = +process.env.E2E_PORT || await freePort(), URL = `http://localhost:${PORT}/`;
const CHROME = process.env.CHROME_PATH || {
  win32: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  darwin: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
}[process.platform] || '/usr/bin/google-chrome';
if (!existsSync(CHROME)) { console.error(`Chrome not found at ${CHROME}. Set CHROME_PATH to your Chrome or Chromium.`); process.exit(1); }
if (!existsSync(join(root, 'dist', 'game.js'))) { console.error('dist/ is missing: run npm run build first.'); process.exit(1); }

let fails = 0; const failed = [];
const check = (ok, name) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}`); if (!ok) { fails++; failed.push(name); } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// the server
const server = spawn(process.execPath, [join(root, 'tools', 'serve.mjs'), String(PORT)], { stdio: ['ignore', 'pipe', 'inherit'] });
await new Promise((res, rej) => { server.stdout.on('data', (d) => { if (String(d).includes('http://')) res(); }); server.on('exit', () => rej(new Error('the server stopped'))); setTimeout(() => rej(new Error('the server did not start')), 10000); });
// sound as in an ordinary Chrome tab, pinned: none before the page has a gesture, unless a parent frame with one passes
// it on (allow="autoplay"). Note that every page.evaluate counts as a gesture (see the autoplay scenario).
const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio', '--hide-scrollbars', '--autoplay-policy=document-user-activation-required', ...(process.env.CI ? ['--no-sandbox'] : [])] }); // CI runners (Linux) block Chrome's sandbox

// a fresh page in its own browser context (its own storage, so no save leaks from one scenario to the next):
// viewport, optional save, ?debug (and ?touch); waits for the main page. page.close() closes the context too.
// pre: { fn, arg } runs in the page before any of its scripts (a stand-in for a portal's SDK)
// block: a RegExp of URLs the server answers with 404 (a failed download)
async function open({ w = 1280, h = 720, touch = false, save = null, q = '', pre = null, block = null } = {}) {
  const ctx = await browser.createBrowserContext(), page = await ctx.newPage();
  const close = page.close.bind(page); page.close = async () => { await close(); await ctx.close(); };
  await page.setViewport({ width: w, height: h, isMobile: touch, hasTouch: touch, deviceScaleFactor: 1 });
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  if (block) { await page.setRequestInterception(true); page.on('request', (r) => (block.test(r.url()) ? r.respond({ status: 404, body: 'gone' }) : r.continue())); }
  // the seed goes in once per tab, so a reload keeps what the game saved since
  if (save) await page.evaluateOnNewDocument((s) => { if (!sessionStorage.getItem('e2eSeeded')) { localStorage.setItem('islandOutbreak.save', s); sessionStorage.setItem('e2eSeeded', '1'); } }, JSON.stringify(save));
  if (pre) await page.evaluateOnNewDocument(pre.fn, pre.arg);
  await page.goto(`${URL}?debug${touch ? '&touch' : ''}${q}`, { waitUntil: 'load' });
  await page.waitForFunction(() => document.getElementById('loading')?.classList.contains('hidden'), { timeout: 180000 });
  return { page, errs };
}
const play = async (page) => { await page.evaluate(() => document.getElementById('btnPlay').click()); await sleep(1200); };
// clears the current wave by hand (hits every risen zombie) until the state changes or the wave ends
const clearWave = (page) => page.evaluate(() => { const D = window.__dbg; for (let i = 0; i < 4000 && D.state === 'play' && D.run.phase === 'fight'; i++) { for (const z of D.zombies) if (z.alive && z.rise === 0) D.hit(z, 1e7, true); D.step(1); } for (let i = 0; i < 200 && D.state === 'play' && D.run.phase === 'cleared'; i++) D.step(1); return D.state; });

// a stand-in for the Playgama Bridge v2 (wiki.playgama.com/playgama/bridge-sdk): it records what the game sends and
// lets a test fire the platform's events; store is the save held in Bridge storage
const PG_MOCK = (store) => {
  const H = {}, pg = (window.__pg = { msgs: [], sets: [], shows: [], store, log: [], events: [], ver: null, emit: (e, v) => H[e] && H[e](v) });
  const E = { AUDIO_STATE_CHANGED: 'audio_state_changed', PAUSE_STATE_CHANGED: 'pause_state_changed', INTERSTITIAL_STATE_CHANGED: 'interstitial_state_changed', REWARDED_STATE_CHANGED: 'rewarded_state_changed' };
  // the Playgama page starts as <html class="pgWait"> (tools/playgama-zip.mjs); the stand-in puts the class on as the
  // game calls initialize, and logs whether the page was still blank then and whether a canvas was already there
  const blank = () => document.documentElement.classList.contains('pgWait') && !document.querySelector('#game canvas');
  window.bridge = {
    EVENT_NAME: E, device: { type: 'desktop' },
    analytics: { send: (n, d) => pg.events.push([n, d]) },
    initialize: () => { pg.ver = window.bridge.gameVersion ?? null; document.documentElement.classList.add('pgWait'); pg.log.push(`init:${blank()}`); return new Promise((r) => setTimeout(() => { pg.log.push(`inited:${blank()}`); r(); }, 50)); },
    setGameLoadingProgress: (p) => pg.log.push(p),
    player: { isAuthorized: true, name: 'Tester', photos: ['https://example.com/a.png'] },
    platform: { id: 'playgama', isAudioEnabled: false, sendMessage: (m) => { pg.log.push(m); pg.msgs.push([m, !!document.getElementById('loading')?.classList.contains('hidden')]); }, on: (e, h) => { H[e] = h; } },
    storage: { get: () => Promise.resolve([pg.store]), set: (k, v) => { pg.sets.push(v[0]); pg.store = v[0]; return Promise.resolve(); } },
    advertisement: { isInterstitialSupported: true, isRewardedSupported: true, on: (e, h) => { H[e] = h; }, showInterstitial: () => pg.shows.push('interstitial'), showRewarded: () => pg.shows.push('rewarded') },
  };
};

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
  // the Playgama build's side of the Bridge: game_ready after loading, the save in Bridge storage only, the platform's
  // mute and pause, the mute button, no Esc, a reward only for 'rewarded', and no interstitial timer of our own
  async playgama() {
    const { page, errs } = await open({ pre: { fn: PG_MOCK, arg: JSON.stringify({ coins: 900, best: 6 }) } });
    const s0 = await page.evaluate(() => ({ msgs: window.__pg.msgs, coins: window.__dbg.save.coins, pm: window.__dbg.sfx().platformMuted, blood: window.__dbg.save.blood }));
    check(s0.msgs.length === 1 && s0.msgs[0][0] === 'game_ready' && s0.msgs[0][1], `playgama: game_ready is sent once, after the loading screen is gone (${JSON.stringify(s0.msgs)})`);
    check(s0.coins === 900, `playgama: the save comes from Bridge storage (${s0.coins} coins)`);
    check(s0.blood === false, 'playgama: Blood starts off for a save that never chose (Playgama files blood as sensitive content)');
    const boot = await page.evaluate(() => ({ log: window.__pg.log.slice(0, window.__pg.log.indexOf('game_ready') + 1), shown: !document.documentElement.classList.contains('pgWait') }));
    const nums = boot.log.filter((x) => typeof x === 'number'), at = (x) => boot.log.indexOf(x);
    check(boot.log[0] === 'init:true' && at('inited:true') === 1 && boot.shown, `playgama: the page stays blank (no canvas) until the Bridge is initialised, then shows (${boot.log.slice(0, 3).join(', ')})`);
    check(nums.length >= 5 && nums.every((n, i) => i === 0 || n >= nums[i - 1]) && nums[nums.length - 1] === 100 && boot.log[boot.log.length - 1] === 'game_ready' && at(nums[0]) > at('inited:true'), `playgama: the loading progress goes to the Bridge after it is initialised, rising to 100 before game_ready (${nums.join(' ')})`);
    const s1 = await page.evaluate(async () => { const pg = window.__pg, D = window.__dbg, was = D.sfx().platformMuted; pg.emit('audio_state_changed', true); const on = D.sfx().platformMuted; pg.emit('audio_state_changed', false); return { was, on, off: D.sfx().platformMuted }; });
    check(s1.was === true && s1.on === false && s1.off === true, 'playgama: sound starts off when the platform says so, and follows it on and off');
    const m = await page.evaluate(async () => {
      const b = document.querySelector('[data-panel="mute"]'), D = window.__dbg, n = window.__pg.sets.length; b.click(); await new Promise((r) => setTimeout(r, 200));
      const off = { sound: D.save.sound, pressed: b.getAttribute('aria-pressed'), saved: window.__pg.sets.length > n }; b.click();
      return { off, on: D.save.sound, local: localStorage.getItem('islandOutbreak.save') };
    });
    check(m.off.sound === false && m.off.pressed === 'true' && m.off.saved && m.on === true, 'playgama: the mute button on the main page mutes in one tap, and the save goes to Bridge storage');
    check(m.local === null, 'playgama: nothing is written to localStorage');
    await page.evaluate(() => document.querySelector('[data-panel="settings"]').click()); await sleep(300);
    await page.keyboard.press('Escape'); await sleep(300);
    check(await page.evaluate(() => !document.getElementById('panelSettings').classList.contains('hidden')), 'playgama: Esc does nothing (the game may not use it there)');
    await page.evaluate(() => document.querySelector('#panelSettings .back')?.click()); await sleep(300);
    await play(page);
    const p = await page.evaluate(async () => {
      const D = window.__dbg, pg = window.__pg; pg.emit('pause_state_changed', true); await new Promise((r) => setTimeout(r, 200));
      const paused = D.state, quiet = !D.sfx().ctx || D.sfx().paused; pg.emit('pause_state_changed', false); await new Promise((r) => setTimeout(r, 200));
      const after = D.state; document.getElementById('btnResume').click(); await new Promise((r) => setTimeout(r, 200));
      return { paused, quiet, after, back: D.state };
    });
    check(p.paused === 'pause' && p.quiet && p.after === 'pause' && p.back === 'play', `playgama: the platform's pause pauses the run and the sound; the player resumes (${JSON.stringify(p)})`);
    // the second chance: an ad closed without 'rewarded' gives nothing
    const die = () => page.evaluate(async () => { const D = window.__dbg; D.calm(); D.run.wave = 5; D.player.maxHp = 100; D.kill(); await new Promise((r) => setTimeout(r, 1300)); return D.state; });
    const st = await die();
    const r1 = await page.evaluate(async () => {
      const D = window.__dbg, pg = window.__pg, quietNow = () => !D.sfx().ctx || D.sfx().paused; document.getElementById('btnRevAd').click(); await new Promise((r) => setTimeout(r, 100));
      const asked = pg.shows.slice(), quietAsk = quietNow(); pg.emit('rewarded_state_changed', 'loading'); pg.emit('rewarded_state_changed', 'opened'); const quiet = quietNow();
      pg.emit('rewarded_state_changed', 'closed'); await new Promise((r) => setTimeout(r, 200));
      return { asked, quietAsk, quiet, back: !D.sfx().ctx || !D.sfx().paused, state: D.state, adHidden: document.getElementById('btnRevAd').classList.contains('hidden'), msg: document.getElementById('revMsg').textContent };
    });
    check(st === 'revive' && r1.asked.join() === 'rewarded' && r1.quiet && r1.state === 'revive' && r1.adHidden, `playgama: a rewarded ad closed before 'rewarded' revives nobody (${r1.msg})`);
    check(r1.quietAsk && r1.back, `playgama: the sound is off from the ad request (before the platform says the ad opened) and back once it closes (${JSON.stringify({ ask: r1.quietAsk, back: r1.back })})`);
    // give up, then Retry: an interstitial first, even this early in the run (the Bridge spaces them, not the game)
    const r2 = await page.evaluate(async () => {
      const D = window.__dbg, pg = window.__pg; document.getElementById('btnRevNo').click(); await new Promise((r) => setTimeout(r, 1500));
      const dead = D.state, playT = D.run.playT; document.getElementById('btnRetry').click(); await new Promise((r) => setTimeout(r, 100));
      const asked = pg.shows.slice(1); pg.emit('interstitial_state_changed', 'opened'); pg.emit('interstitial_state_changed', 'closed'); await new Promise((r) => setTimeout(r, 1500));
      return { dead, playT, asked, state: D.state };
    });
    check(r2.dead === 'dead' && r2.playT < 90 && r2.asked.join() === 'interstitial' && r2.state === 'play', `playgama: Retry shows an interstitial with no timer of the game's own (${Math.round(r2.playT)} s played), then the run starts`);
    // the next death: watched to 'rewarded', the player is back
    const st2 = await die();
    const r3 = await page.evaluate(async () => {
      const D = window.__dbg, pg = window.__pg; document.getElementById('btnRevAd').click(); await new Promise((r) => setTimeout(r, 100));
      for (const s of ['loading', 'opened', 'rewarded', 'closed']) pg.emit('rewarded_state_changed', s); await new Promise((r) => setTimeout(r, 300));
      return { state: D.state, n: D.save.metrics.revAd, local: localStorage.getItem('islandOutbreak.save') };
    });
    check(st2 === 'revive' && r3.state === 'play' && r3.n === 1 && r3.local === null, `playgama: a rewarded ad watched to 'rewarded' revives the player (${r3.state})`);
    // Playgama analytics (src/telemetry.js): the version on the Bridge before initialize, and the funnel events of
    // all the above, plus a wave started and cleared
    const tm = await page.evaluate(async () => {
      const D = window.__dbg, pg = window.__pg; D.player.maxHp = D.player.hp = 1e9;
      D.wave(6); D.run.queue.length = 0; D.step(3); await new Promise((r) => setTimeout(r, 300));
      return { ver: pg.ver, ev: pg.events };
    });
    const evN = tm.ev.map((e) => e[0]), evOf = (n) => tm.ev.filter((e) => e[0] === n).map((e) => e[1]), idx = (n, k = 0) => evN.indexOf(n, k);
    const [rs1, rs2] = evOf('run_started'), [pf1, pf2] = evOf('progression_failed'), [re1] = evOf('run_ended'), ps = evOf('progression_started').pop(), pc = evOf('progression_completed').pop();
    check(/^\d+\.\d+\.\d+-b\d+$/.test(tm.ver || ''), `playgama: the game's version is on the Bridge before initialize (${tm.ver})`);
    check(rs1 && rs2 && rs1.mode === 'classic' && rs1.continued === false && rs1.first_run === false && rs1.first_zombie === false && typeof rs1.difficulty === 'string', `playgama: run_started for Play and for Retry, with the mode and difficulty; a save with a best wave is no first run (${JSON.stringify(rs1)})`);
    check(pf1 && pf2 && pf1.step_id === 'wave' && pf1.step_index === 6 && pf1.phase === 'break' && pf1.reason === 'unknown' && pf1.revived === false, `playgama: progression_failed names the wave, the phase and the cause (${JSON.stringify(pf1)})`);
    check(re1 && re1.result === 'died' && re1.wave === 5 && idx('run_ended') > idx('progression_failed') && idx('run_started', idx('run_ended')) > idx('run_ended') && evOf('run_ended').length === 1, `playgama: one run_ended (died) after Give up, before the Retry's run_started; none for the revived run (${JSON.stringify(re1)})`);
    check(ps && ps.step_index === 6 && pc && pc.step_index === 6 && typeof pc.duration_sec === 'number' && idx('progression_completed') > evN.lastIndexOf('progression_started'), `playgama: a wave sends progression_started, then progression_completed when cleared (${JSON.stringify(pc)})`);
    check(tm.ev.every(([, d]) => d && Object.values(d).every((v) => ['string', 'number', 'boolean'].includes(typeof v))), 'playgama: every event\'s data is flat (strings, numbers, booleans)');
    check(!errs.length, `playgama: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
    await page.close();
  },
  // Playgama analytics on a new save: the tutorial's steps and Skip, then Save and quit after a few seconds of play
  // (run_ended 'quit' and the performance sample of that play)
  async telemetry() {
    const { page, errs } = await open({ pre: { fn: PG_MOCK, arg: null } });
    await play(page);
    const t1 = await page.evaluate(async () => {
      const D = window.__dbg, pg = window.__pg; D.calm(); D.step(2);
      const tutAt = D.save.tut; D.run.walked = (D.run.walked || 0) + 6; D.step(3);
      document.getElementById('tutSkip').click(); await new Promise((r) => setTimeout(r, 200));
      return { tutAt, tut: D.save.tut, ev: pg.events.slice() };
    });
    const step = t1.ev.find((e) => e[0] === 'tutorial_step'), skip = t1.ev.find((e) => e[0] === 'tutorial_skipped'), rs = t1.ev.find((e) => e[0] === 'run_started');
    const k1 = await page.evaluate(() => { const D = window.__dbg, pg = window.__pg, n = pg.events.length; D.slay(D.spawn('walker', 7)); D.step(1); D.slay(D.spawn('walker', 7)); D.step(1); return pg.events.slice(n).filter((e) => e[0] === 'first_kill'); });
    check(k1.length === 1 && k1[0][1].early === false && k1[0][1].head === true && Number.isInteger(k1[0][1].sec), `telemetry: the first kill ever sends first_kill once, with its second of play (${JSON.stringify(k1)})`);
    check(t1.tutAt === 0 && rs && rs[1].first_run === true && rs[1].first_zombie === true, `telemetry: a new save's first run sends run_started with first_run (${JSON.stringify(rs && rs[1])})`);
    check(step && step[1].step_id === 'move' && step[1].step_index === 1 && skip && skip[1].step_id === 'shoot' && skip[1].step_index === 2 && t1.tut === 3, `telemetry: a tutorial step done and Skip, each with the step (${JSON.stringify([step && step[1], skip && skip[1]])})`);
    // real seconds of play: the performance sample needs 10 s of it before a run's end sends it. Wait for the counted
    // play, not a fixed time: a slow test browser drops the first (long) frame after each pause, so 12 s of waiting
    // could count under 10 (FLAKY twice)
    await page.waitForFunction(() => window.__dbg.telemetry.act >= 10500 || window.__pg.events.some((e) => e[0] === 'performance_sample'), { timeout: 120000, polling: 250 }).catch(() => {});
    const t2 = await page.evaluate(async () => {
      const D = window.__dbg, pg = window.__pg, n = pg.events.length; pg.emit('pause_state_changed', true); // the platform pauses it, as a tab switch would
      await new Promise((r) => setTimeout(r, 300)); const paused = D.state;
      document.getElementById('btnQuit').click(); await new Promise((r) => setTimeout(r, 300));
      return { paused, state: D.state, ev: pg.events.slice(n), samples: pg.events.filter((e) => e[0] === 'performance_sample') };
    });
    // the sample goes out at the quit, or, when the slow test browser reached the 30 s window first, at that window
    const re = t2.ev.find((e) => e[0] === 'run_ended'), ps = t2.ev.find((e) => e[0] === 'performance_sample') || t2.samples[t2.samples.length - 1];
    check(t2.paused === 'pause' && t2.state === 'title' && re && re[1].result === 'quit', `telemetry: Save and quit sends run_ended 'quit' (${JSON.stringify(re && re[1])})`);
    const P = ps && ps[1];
    check(P && P.target_fps === 60 && P.active_ms >= 10000 && P.window_ms >= P.active_ms && P.frame_count > 0 && P.fps_avg > 0 && P.frame_time_max_ms >= P.frame_time_p50_ms && /^\d+\.\d+\.\d+-b\d+$/.test(P.game_version) && P.device === 'desktop' && typeof P.gfx === 'string', `telemetry: the play before quitting goes out as one performance_sample (${P ? `${P.frame_count} frames, ${P.active_ms} ms active, ${P.fps_avg} fps avg` : 'none'})`);
    check(!errs.length, `telemetry: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
    await page.close();
  },
  // endless: a boss wave ends like any other (cards, a break, the next wave), nothing asks the player to stop; from
  // wave 30 both bosses come, and past wave 10 a bite hurts more (RAMP in waves.js)
  async endless() {
    const { page, errs } = await open({ save: { coins: 100, best: 12 } });
    await play(page);
    const after = async (n) => {
      await page.evaluate((w) => { const D = window.__dbg; D.player.maxHp = D.player.hp = 1e9; D.wave(w); }, n);
      const boss = await page.evaluate(() => { const D = window.__dbg; return { kinds: D.run.queue.filter((t) => t === 'boss' || t === 'howler'), banner: document.getElementById('banner').textContent }; });
      await clearWave(page); // then the cards (a boss's slow motion stretches the moment before them)
      const s = await page.evaluate(() => { const D = window.__dbg; for (let i = 0; i < 1200 && D.state === 'play' && D.run.phase === 'cleared'; i++) D.step(1); return D.state; });
      await page.keyboard.press('Digit1'); await sleep(200); await page.evaluate(() => window.__dbg.step(2));
      const br = await page.evaluate(() => ({ state: window.__dbg.state, phase: window.__dbg.run.phase }));
      await page.keyboard.press('KeyN'); await sleep(200); await page.evaluate(() => window.__dbg.step(2));
      const next = await page.evaluate(() => ({ state: window.__dbg.state, wave: window.__dbg.run.wave, phase: window.__dbg.run.phase }));
      return { boss, s, br, next };
    };
    for (const n of [10, 20]) {
      const r = await after(n);
      check(r.boss.kinds.length === 1 && r.s === 'cards' && r.br.state === 'play' && r.br.phase === 'break' && r.next.wave === n + 1 && r.next.phase === 'fight', `endless: boss wave ${n} ends like any wave: cards, a break, then wave ${n + 1} (${JSON.stringify(r)})`);
    }
    const r30 = await after(30);
    check(r30.boss.kinds.length === 2 && r30.boss.kinds.includes('boss') && r30.boss.kinds.includes('howler') && /follows/.test(r30.boss.banner) && r30.s === 'cards' && r30.next.wave === 31, `endless: wave 30 brings both bosses and goes on to wave 31 (${JSON.stringify(r30.boss)})`);
    const bite = await page.evaluate(() => {
      const D = window.__dbg, P = D.player; D.run.queue.length = 0; for (const z of D.zombies) if (z.alive) D.hit(z, 1e7, true); D.step(1); P.maxHp = P.hp = 1000;
      const z = D.spawn('walker', 1.2); let t = 0; while (P.hp === 1000 && t++ < 400) D.step(1);
      return { lost: +(1000 - P.hp).toFixed(2), dmgMul: D.run.W.dmgMul, speedMul: D.run.W.speedMul, wave: D.run.wave };
    });
    check(Math.abs(bite.lost - 10 * bite.dmgMul) < 0.05 && bite.dmgMul > 1.4 && bite.speedMul > 1.1, `endless: on wave ${bite.wave} a walker's bite takes ${bite.lost} (10 x${bite.dmgMul.toFixed(2)}), and zombies move x${bite.speedMul.toFixed(3)}`);
    check(!(await page.evaluate(() => !!document.getElementById('extract') || /CHOPPER|Extract now/i.test(document.body.innerHTML))), 'endless: there is no extraction screen left anywhere in the page');
    check(!errs.length, `endless: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
    await page.close();
  },
  // a supply drop's gun: the gun it replaces lies on the ground with its name over it, and walking back over it (once
  // the player has stepped away) swaps them again, rounds as they were
  async gunSwap() {
    const { page, errs } = await open({ save: { coins: 100, best: 3, guns: ['rifle'], primary: 'rifle' } });
    await play(page);
    const r = await page.evaluate(() => {
      const D = window.__dbg, P = D.player; D.calm(); D.step(2);
      const rifle = D.arsenal.primary; rifle.ammo = Math.max(1, rifle.G.mag - 1); const ammo0 = rifle.ammo, reserve = rifle.reserve;
      const x = P.pos.x + Math.sin(P.yaw) * 3, z = P.pos.z + Math.cos(P.yaw) * 3;
      const crate = D.pickups.spawn('crate', x, z, D.ground, { gun: 'shotgun', grenades: 2, label: 'Shotgun + 2 grenades', fall: 0 });
      const tagged = !!crate.m.getObjectByName('tag');
      P.spawn(x, z, P.yaw); D.step(3);
      const card = () => { const c = document.querySelector('#lootFeed .loot'); return c ? [...c.querySelectorAll('b,em,small')].map((e) => e.textContent).join(' | ') : ''; };
      const g = D.pickups.guns[0], toast = card();
      const after = { hand: D.arsenal.w.id, ground: g ? g.weapon.id : null, gtag: !!(g && g.m.getObjectByName('tag')), toast };
      for (let i = 0; i < 30; i++) D.step(1); const still = D.arsenal.w.id; // standing on it: no swap back
      P.spawn(g.x + 4, g.z, P.yaw); D.step(2); P.spawn(g.x, g.z, P.yaw); D.step(3);
      const g2 = D.pickups.guns[0];
      return { tagged, after, still, back: D.arsenal.w.id, ammo: D.arsenal.w.ammo === ammo0, reserveKept: D.arsenal.w.reserve === reserve, now: g2 ? g2.weapon.id : null, toast2: card() };
    });
    check(r.tagged && r.after.hand === 'shotgun' && r.after.ground === 'rifle' && r.after.gtag && /^Shotgun \| NEW GUN \| .*Rifle is on the ground/.test(r.after.toast), `gunSwap: the drop's shotgun goes in hand with a NEW GUN card, the rifle lies on the ground with its name (${JSON.stringify(r.after)})`);
    check(r.still === 'shotgun' && r.back === 'rifle' && r.ammo && r.reserveKept && r.now === 'shotgun' && /^Rifle \| BACK IN HAND \| Shotgun left on the ground/.test(r.toast2), `gunSwap: standing on it does nothing; stepping away and back swaps them, rounds as they were (${JSON.stringify({ still: r.still, back: r.back, ammo: r.ammo, now: r.now, toast: r.toast2 })})`);
    check(!errs.length, `gunSwap: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
    await page.close();
  },
  // what was picked up: a card with its icon, name and amount, its icon then flies to its HUD spot; the pickup itself
  // flies to the player; at most 3 cards; on a phone the cards sit top-centre, clear of the sticks and buttons
  async loot() {
    for (const touch of [false, true]) {
      const tag = touch ? 'loot (phone)' : 'loot';
      const { page, errs } = await open({ w: touch ? 844 : 1280, h: touch ? 390 : 720, touch, save: { coins: 100, best: 3, guns: ['rifle'], primary: 'rifle', tut: 3 } });
      await play(page);
      const r = await page.evaluate(() => {
        const D = window.__dbg, P = D.player; D.calm(); D.step(2);
        window.__flown = 0; new MutationObserver((ms) => { for (const m of ms) for (const n of m.addedNodes) if (n.classList && n.classList.contains('lootFly')) window.__flown++; }).observe(document.body, { childList: true });
        const w = D.arsenal.primary; w.reserve = 0; P.hp = P.maxHp - 50; D.run.grenades = 0;
        const at = (k) => ({ x: P.pos.x + Math.sin(P.yaw) * (1 + k * 0.01), z: P.pos.z + Math.cos(P.yaw) * (1 + k * 0.01) });
        const out = {}; const cards = () => [...document.querySelectorAll('#lootFeed .loot')].map((c) => `${c.className.replace('loot ', '')}: ${[...c.querySelectorAll('b,em')].map((e) => e.textContent).join(' ')}`);
        let p = at(0); D.pickups.spawn('ammo', p.x, p.z, D.ground); D.step(1);
        out.ammo = { cards: cards(), flying: D.pickups.flying.length, reserve: w.reserve };
        for (let i = 0; i < 12; i++) D.step(1); out.flyDone = D.pickups.flying.length;
        p = at(1); D.pickups.spawn('med', p.x, p.z, D.ground); D.step(1); p = at(2); D.pickups.spawn('grenade', p.x, p.z, D.ground); D.step(1);
        p = at(3); D.pickups.spawn('grenade', p.x, p.z, D.ground); D.step(1);
        out.four = cards(); out.hp = P.hp; out.nades = D.run.grenades;
        const feed = document.getElementById('lootFeed').getBoundingClientRect();
        const rects = [...document.querySelectorAll('#lootFeed .loot')].map((c) => c.getBoundingClientRect());
        const hit = [...document.querySelectorAll('#touchUI .tBtn, #tStick')].filter((e) => e.offsetParent).filter((e) => { const b = e.getBoundingClientRect(); return b.width && rects.some((f) => b.left < f.right && b.right > f.left && b.top < f.bottom && b.bottom > f.top); }).map((e) => e.dataset.t || e.id);
        out.at = { feed: { x: feed.left, y: feed.top, w: feed.width, h: feed.height }, vw: innerWidth, vh: innerHeight, hit, cards: rects.length };
        return out;
      });
      check(r.ammo.cards.length === 1 && /^ammo: Rifle ammo \+\d+/.test(r.ammo.cards[0]) && r.ammo.reserve > 0 && r.ammo.flying === 1 && r.flyDone === 0, `${tag}: an ammo box shows "Rifle ammo +N" and flies to the player, then goes (${JSON.stringify(r.ammo)}, after: ${r.flyDone})`);
      check(r.four.length === 3 && /^grenade: Grenade \+1/.test(r.four[0]) && r.four.some((c) => /^health: Medkit \+\d+ health/.test(c)) && r.nades === 2, `${tag}: medkit and grenades each show a card, newest on top, at most 3 (${JSON.stringify(r.four)})`);
      // the icon leaves its card for its HUD spot, then goes (page timers run late in a test browser: wait for them)
      await page.waitForFunction(() => window.__flown >= 1 && !document.querySelector('.lootFly'), { timeout: 15000 }).catch(() => {});
      const f = await page.evaluate(() => ({ fly: window.__flown }));
      const g = await page.evaluate(() => ({ fly: document.querySelectorAll('.lootFly').length }));
      check(f.fly >= 1 && g.fly === 0, `${tag}: the card's icon flies to its HUD spot and is gone after (${f.fly} flew, ${g.fly} left)`);
      const A = r.at; check(A.cards > 0 && !A.hit.length && (touch ? A.feed.x + A.feed.w < A.vw / 2 && A.feed.y > A.vh * 0.25 : A.feed.x > A.vw / 2 && A.feed.y > A.vh * 0.3 && A.feed.y < A.vh * 0.6), `${tag}: the cards sit ${touch ? 'left of the crosshair, under the Start wave button, clear of the stick and buttons' : 'right of the crosshair'} (${JSON.stringify(A.feed)}, over: ${A.hit.join(',') || 'nothing'})`);
      await page.waitForFunction(() => !document.querySelector('#lootFeed .loot'), { timeout: 15000 }).catch(() => {});
      const gone = await page.evaluate(() => document.querySelectorAll('#lootFeed .loot').length);
      check(gone === 0, `${tag}: the cards go by themselves (${gone} left)`);
      check(!errs.length, `${tag}: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
      await page.close();
    }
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
      // the lake mirrors the island on High only (src/env/reflect.js), drawn while the lake is in view
      const m0 = await page.evaluate(() => { const D = window.__dbg, P = D.player; D.calm(); P.spawn(-33, -60, 0); D.step(3); const c = D.camera.position; P.yaw = Math.atan2(-95 - c.x, -72 - c.z); P.pitch = -0.1; D.step(2); return D.mirror ? D.mirror.frames : -1; });
      const m1 = gfx === 'high' ? await page.waitForFunction((f0) => window.__dbg.mirror.frames > f0 + 1, { timeout: 30000, polling: 100 }, m0).then(() => page.evaluate(() => window.__dbg.mirror.frames)).catch(() => m0) : m0;
      check(gfx === 'high' ? m0 >= 0 && m1 > m0 + 1 : m0 === -1, `matrix ${gfx}: the lake ${gfx === 'high' ? `mirrors the island (${m1 - m0} mirror views drawn)` : 'has no mirror (High only)'}`);
      // the rim light (src/env/rim.js): on the survivor's own material (a clone) and the guns, off on Low; its colour goes blue at night
      // (the colour is set as each frame is drawn, so wait for real frames)
      await page.evaluate(() => window.__dbg.tod(1));
      const nightB = await page.waitForFunction(() => { const c = window.__dbg.rim.RIM_U.rimColor.value; return c.b > c.r * 1.5 && c.b; }, { timeout: 30000, polling: 100 }).then((h) => h.jsonValue()).catch(() => 0);
      await page.evaluate(() => window.__dbg.tod(0));
      const dayB = await page.waitForFunction((nb) => { const c = window.__dbg.rim.RIM_U.rimColor.value; return c.b < nb * 0.5 && c.b + 1e-6; }, { timeout: 30000, polling: 100 }, nightB).then((h) => h.jsonValue()).catch(() => 1);
      const rim = await page.evaluate((nb, db) => { const D = window.__dbg, U = D.rim.RIM_U;
        return { on: U.rimOn.value, player: D.player.mat ? D.player.mat.customProgramCacheKey().includes('rim') : false, blue: nb > 0 && db < nb }; }, nightB, dayB);
      check(rim.player && rim.blue && rim.on === (gfx === 'low' ? 0 : 1), `matrix ${gfx}: rim light ${gfx === 'low' ? 'off (Low)' : 'on'}, on the survivor, moonlight blue at night`);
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
  // the Playgama QA sizes: in a 640 x 640 window the landing banner clears the minimap and the tutorial card waits for
  // it, and the main menu with Continue keeps its last row of tiles in the window; on a phone on its side (844 x 390)
  // the results keep Retry, Armory and Main menu in sight without scrolling
  async smallScreens() {
    { const { page, errs } = await open({ w: 640, h: 640, q: '&land=hollow' });
      await play(page); await page.evaluate(() => window.__dbg.step(2));
      const lay = await page.evaluate(() => {
        const text = (id) => { const g = document.createRange(); g.selectNodeContents(document.getElementById(id)); return g.getBoundingClientRect(); };
        const hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom, b = text('bannerT'), m = document.getElementById('miniWrap').getBoundingClientRect();
        return { banner: document.getElementById('banner').classList.contains('show'), tut: document.getElementById('tut').classList.contains('show'), mini: hit(b, m), inside: b.left >= 0 && b.right <= innerWidth };
      });
      check(lay.banner && !lay.tut && !lay.mini && lay.inside, `small screens: at 640x640 the landing banner fits, clears the minimap, and the tutorial card waits for it (${JSON.stringify(lay)})`);
      await page.keyboard.press('KeyP'); await sleep(200); await page.evaluate(() => document.getElementById('btnQuit').click()); await sleep(800);
      const home = await page.evaluate(() => { const d = document.querySelector('.dock'), t = [...document.querySelectorAll('#panelHome .tile')].map((e) => e.getBoundingClientRect().bottom);
        return { cont: !document.getElementById('btnContinue').classList.contains('hidden') && document.getElementById('btnContinue').getClientRects().length > 0, low: Math.round(Math.max(...t)), over: d.scrollHeight - d.clientHeight }; });
      check(home.cont && home.low <= 640 && home.over <= 1, `small screens: at 640x640 the main menu with Continue keeps every tile in the window (lowest at ${home.low} px, ${home.over} px to scroll)`);
      check(!errs.length, `small screens (640x640): no page errors${errs.length ? `: ${errs[0]}` : ''}`);
      await page.close(); }
    { const { page, errs } = await open({ w: 844, h: 390, touch: true });
      // the results come up after the fall and a 0.9 s timer: on a slow CI machine 2.4 s was not always enough (FLAKY)
      await play(page); await page.evaluate(() => window.__dbg.kill());
      await page.waitForFunction(() => !document.getElementById('dead').classList.contains('hidden'), { timeout: 30000 }).catch(() => {}); await sleep(600);
      const r = await page.evaluate(() => { const box = document.querySelector('#dead .box'), b = ['btnRetry', 'btnDeadShop', 'btnHome'].map((id) => document.getElementById(id).getBoundingClientRect());
        return { shown: !document.getElementById('dead').classList.contains('hidden'), low: Math.round(Math.max(...b.map((q) => q.bottom))), over: box.scrollHeight - box.clientHeight }; });
      check(r.shown && r.low <= 390 && r.over <= 1, `small screens: on a phone on its side the results keep Retry, Armory and Main menu in sight (lowest at ${r.low} px, ${r.over} px to scroll)`);
      check(!errs.length, `small screens (844x390): no page errors${errs.length ? `: ${errs[0]}` : ''}`);
      await page.close(); }
  },
  // the survivor editor: the new body, face and eye options, Random and Save look, the face close-up on the Hair and
  // face tab, eyes that blink in play, third person, and the editor on a phone
  async survivor() {
    const old = { hair: 'short', skin: 2, top: 'jacket', topColor: 1, hat: 'cap', face: 'beard' }; // a look saved before body types and faces
    const { page, errs } = await open({ save: { coins: 99999, best: 13, tut: 3, primary: null, avatar: old } });
    const r0 = await page.evaluate(() => ({ a: { ...window.__dbg.save.avatar }, lids: !!window.__dbg.player.rig.lids }));
    check(r0.a.frame === 'a' && r0.a.faceShape === 'oval' && r0.a.eyeColor === 1 && r0.a.hat === 'cap' && r0.a.skin === 2 && r0.lids, `survivor: an old save keeps its look and gets body type A, an oval face and the default eyes (${JSON.stringify(r0.a)})`);
    const camD = () => page.evaluate(() => { const D = window.__dbg, p = D.player.pos, c = D.camera.position; return Math.hypot(c.x - p.x, c.y - (p.y + 1.6), c.z - p.z); });
    const tabs = await page.evaluate(async () => {
      const w = (ms) => new Promise((r) => setTimeout(r, ms)), P = document.getElementById('panelAvatar');
      document.querySelector('[data-panel="avatar"]').click(); await w(300);
      P.querySelector('[data-tab="body"]').click(); await w(150);
      const body = [...P.querySelectorAll('[data-k="frame"]')].map((b) => b.textContent);
      P.querySelector('[data-k="frame"][data-v="b"]').click(); await w(150);
      const frameB = window.__dbg.player.rig.avatar.frame;
      P.querySelector('[data-tab="hair"]').click(); await w(150);
      const shapes = P.querySelectorAll('[data-k="faceShape"]').length, eyes = P.querySelectorAll('[data-k="eyeColor"]').length;
      P.querySelector('[data-k="faceShape"][data-v="square"]').click(); await w(100);
      P.querySelector('[data-k="eyeColor"][data-v="4"]').click(); await w(100);
      const rig = window.__dbg.player.rig.avatar;
      return { body, frameB, shapes, eyes, preview: rig.faceShape === 'square' && rig.eyeColor === 4, saved: window.__dbg.save.avatar.faceShape };
    });
    check(tabs.body.join() === 'Body A,Body B' && tabs.frameB === 'b' && tabs.shapes === 5 && tabs.eyes === 6 && tabs.preview && tabs.saved === 'oval', `survivor: Body has body types A and B, Hair and face has 5 face shapes and 6 eye colours, and a choice shows at once without saving (${JSON.stringify(tabs)})`);
    // the Hair and face tab brings the camera to the face (the menu runs slowly in headless Chrome: wait for it)
    const near = await page.waitForFunction(() => { const D = window.__dbg, p = D.player.pos, c = D.camera.position; return Math.hypot(c.x - p.x, c.y - (p.y + 1.6), c.z - p.z) < 1.6; }, { timeout: 90000, polling: 500 }).then(() => true, () => false);
    const dNear = await camD();
    await page.evaluate(() => document.querySelector('#panelAvatar [data-tab="clothes"]').click());
    const back = await page.waitForFunction(() => { const D = window.__dbg, p = D.player.pos, c = D.camera.position; return Math.hypot(c.x - p.x, c.y - (p.y + 1.6), c.z - p.z) > 2; }, { timeout: 90000, polling: 500 }).then(() => true, () => false);
    check(near && back, `survivor: the Hair and face tab moves the camera close to the face (${dNear.toFixed(2)} m) and the other tabs move it back`);
    const rand = await page.evaluate(async () => {
      const w = (ms) => new Promise((r) => setTimeout(r, ms)), P = document.getElementById('panelAvatar'), seen = new Set();
      for (let i = 0; i < 6; i++) { P.querySelector('[data-act="random"]').click(); await w(80); seen.add(JSON.stringify(window.__dbg.player.rig.avatar)); }
      P.querySelector('[data-tab="hair"]').click(); await w(100);
      P.querySelector('[data-k="faceShape"][data-v="long"]').click(); P.querySelector('[data-k="eyeColor"][data-v="3"]').click(); await w(100);
      P.querySelector('[data-tab="body"]').click(); await w(100); P.querySelector('[data-k="frame"][data-v="b"]').click(); await w(100);
      P.querySelector('[data-act="done"]').click(); await w(300);
      const S = window.__dbg.save.avatar;
      return { looks: seen.size, frame: S.frame, shape: S.faceShape, eye: S.eyeColor, stored: /"faceShape":"long"/.test(localStorage.getItem('islandOutbreak.save') || '') };
    });
    check(rand.looks >= 4 && rand.frame === 'b' && rand.shape === 'long' && rand.eye === 3 && rand.stored, `survivor: Random makes new looks (${rand.looks} of 6) and Save look keeps body type, face shape and eyes in the save`);
    // in play: the eyelids blink, and third person shows the survivor with that face
    await play(page);
    const blink = await page.evaluate(() => {
      const D = window.__dbg; D.calm(); D.player.maxHp = D.player.hp = 1e9; let lo = 9, hi = -9;
      for (let i = 0; i < 150; i++) { D.step(1); const x = D.player.rig.lids.rotation.x; lo = Math.min(lo, x); hi = Math.max(hi, x); }
      return { lo, hi, frame: D.player.rig.avatar.frame, hud: document.getElementById('leftT').textContent };
    });
    check(blink.frame === 'b', `survivor: the run starts with the saved look (body type ${blink.frame})`);
    check(/held/.test(blink.hud) && !/\d{5,}/.test(blink.hud), `survivor: a countdown stopped by the debug tools reads held, not a huge number (${blink.hud})`);
    check(!errs.length, `survivor: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
    await page.close();
    const tp = await open({ q: '&view=third', save: { coins: 500, best: 3, tut: 3, primary: null } });
    await play(tp.page);
    const third = await tp.page.evaluate(() => {
      const D = window.__dbg; D.calm(); D.player.maxHp = D.player.hp = 1e9; const R = D.player.rig; let lo = 9, hi = -9;
      for (let i = 0; i < 150; i++) { D.step(1); lo = Math.min(lo, R.lids.rotation.x); hi = Math.max(hi, R.lids.rotation.x); }
      return { view: D.player.view, shown: R.root.visible, meshes: R.meshes.length, lo: +lo.toFixed(2), hi: +hi.toFixed(2) };
    });
    check(third.view === 'third' && third.shown && third.meshes === 13 && third.hi - third.lo > 0.5 && !tp.errs.length, `survivor: third person shows the whole survivor, and the eyelids blink in play (${JSON.stringify(third)})`);
    await tp.page.close();
    // the editor on a phone: the tabs and the face and eye choices fit the screen
    const ph = await open({ w: 844, h: 390, touch: true, save: { coins: 500, best: 3, tut: 3, primary: null } });
    const fits = await ph.page.evaluate(async () => {
      const w = (ms) => new Promise((r) => setTimeout(r, ms)), P = document.getElementById('panelAvatar');
      document.querySelector('[data-panel="avatar"]').click(); await w(300);
      P.querySelector('[data-tab="hair"]').click(); await w(200);
      const inside = (el) => { const b = el.getBoundingClientRect(); return b.width > 10 && b.left >= 0 && b.right <= innerWidth + 1; };
      const tabsOk = [...P.querySelectorAll('[data-tab]')].every(inside), chips = [...P.querySelectorAll('[data-k="faceShape"], [data-k="eyeColor"]')];
      const save = P.querySelector('[data-act="done"]').getBoundingClientRect();
      return { tabsOk, chips: chips.length, chipsOk: chips.every(inside), save: save.bottom <= innerHeight + 1 && save.top >= 0 };
    });
    check(fits.tabsOk && fits.chips === 11 && fits.chipsOk && fits.save, `survivor: on a phone the editor's tabs, the face and eye choices and Save look fit the screen (${JSON.stringify(fits)})`);
    check(!ph.errs.length, `survivor (phone): no page errors${ph.errs.length ? `: ${ph.errs[0]}` : ''}`);
    await ph.page.close();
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
      const r = (id) => document.getElementById(id).getBoundingClientRect(), m = r('btnSetup'), p = r('btnPlay');
      return { setup: m.height > 10 && m.bottom <= innerHeight, play: p.bottom <= innerHeight + 1 && p.height > 20, chips: document.getElementById('setupChips').textContent };
    });
    check(home.setup && home.play && !/Weekly off|No weekly/.test(home.chips), `new: the weekly challenge shows on a phone main page with Play still on screen (${home.chips})`);
    await page.evaluate(() => document.getElementById('btnPlay').click()); await sleep(1200);
    const r = await page.evaluate(() => {
      const D = window.__dbg; D.calm(); D.player.maxHp = D.player.hp = 1e9; D.wave(20);
      let boss = null; for (let i = 0; i < 30 * 30 && !boss; i++) { D.step(1); boss = D.zombies.find((z) => z.type === 'howler' && z.alive) || null; }
      const bar = document.getElementById('bossName').textContent;
      for (const z of D.zombies) z.alive = false;
      // the walker groans until it is heard: a groan waits out the last one (0.6 s) and the same subtitle its gap (3.5 s),
      // and a wave 20 walker that groaned just before would hide this one (it made this check fail now and then)
      const w = D.spawn('walker', -3); w.rise = 0; w.T = { ...w.T, speed: 0.0001, reach: 0, dmg: 0 };
      const capText = () => [...document.querySelectorAll('#caps .cap.on')].map((c) => c.textContent).join();
      for (let i = 0; i < 150 && !/behind you/.test(capText()); i++) { for (const z of D.zombies) if (z !== w) z.alive = false; w.groanT = 0; D.step(1); }
      const arrows = [...document.querySelectorAll('#threat i')].filter((i) => +i.style.opacity > 0).length;
      return { mut: D.run.rules.mutator, boss: !!boss, bar, arrows, cap: capText() };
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
    check(idle.phase === 'break' && idle.wave === 0 && /press N/.test(idle.left) && /in 0:[23]\d/.test(idle.left), `sites: after 30 s the first wave is still counting down (${idle.left})`);
    // walk up to a cupboard and hold Use
    const got = await page.evaluate(() => {
      const D = window.__dbg, H = D.houses, L = [...H.lootSpots()].find((q) => q.b.site && q.b.site.id === 'hollow');
      D.player.spawn(L.x, L.z, 0); D.step(2); return { kind: L.kind, coins: D.save.coins, hp: D.player.hp, nades: D.run.grenades };
    });
    await page.keyboard.down('KeyE'); await page.evaluate(() => { for (let i = 0; i < 40; i++) window.__dbg.step(1); }); await page.keyboard.up('KeyE');
    const after = await page.evaluate(() => ({ coins: window.__dbg.save.coins, nades: window.__dbg.run.grenades, card: (document.querySelector('#lootFeed .loot') || {}).textContent || '', left: [...window.__dbg.houses.lootSpots()].filter((q) => !q.stock).length }));
    check(after.left === 1 && /From the/.test(after.card), `sites: holding Use at a ${got.kind} searches it, and a card says what was in it (${after.card})`);
    await page.keyboard.press('KeyN'); await sleep(150);
    const go = await page.evaluate(() => window.__dbg.run.phase);
    check(go === 'fight', 'sites: N starts the wave');
    await clearWave(page); await sleep(200);
    await page.evaluate(() => document.querySelector('#cardRow .ucard').click()); await sleep(300);
    await page.keyboard.press('KeyP'); await sleep(300); await page.evaluate(() => document.getElementById('btnQuit').click()); await sleep(800);
    const homeBtns = () => page.evaluate(() => ({ pl: document.querySelector('#btnPlay .pl').textContent, sub: document.getElementById('playSub').textContent, row: !document.getElementById('btnContinue').classList.contains('hidden'), rowB: document.querySelector('#btnContinue b').textContent, rowSub: document.getElementById('contSub').textContent, mode: window.__dbg.save.runs && Object.keys(window.__dbg.save.runs).join(',') }));
    const home = await homeBtns();
    check(home.pl === 'CONTINUE' && /Wave 2 next/.test(home.sub) && home.row && home.rowB === 'New run' && home.mode === 'classic', `sites: after Save and quit the big button says CONTINUE, wave 2 next, and the row under it is New run (${JSON.stringify(home)})`);
    await page.evaluate(() => document.getElementById('btnPlay').click()); await sleep(1200);
    const back = await page.evaluate(() => ({ wave: window.__dbg.run.wave, phase: window.__dbg.run.phase, picks: Object.keys(window.__dbg.save.runs.classic.stats.picks).length, state: window.__dbg.state }));
    check(back.state === 'play' && back.wave === 1 && back.phase === 'break' && back.picks === 1, 'sites: the big button picks the run up at the same break with its card');
    // Save and quit, reload the page: still CONTINUE; New run needs a second press, and then starts at wave 1
    await page.keyboard.press('KeyP'); await sleep(300); await page.evaluate(() => document.getElementById('btnQuit').click()); await sleep(800);
    await page.reload({ waitUntil: 'load' }); await page.waitForFunction(() => document.getElementById('loading')?.classList.contains('hidden') && window.__dbg && window.__dbg.state === 'title', { timeout: 180000 }); await sleep(500);
    const again = await homeBtns();
    check(again.pl === 'CONTINUE' && /Wave 2 next/.test(again.sub), `sites: after a reload the saved run is still offered (${again.pl}, ${again.sub})`);
    await page.evaluate(() => document.getElementById('btnContinue').click()); await sleep(300);
    const armed = await page.evaluate(() => ({ state: window.__dbg.state, b: document.querySelector('#btnContinue b').textContent, sub: document.getElementById('contSub').textContent }));
    check(armed.state === 'title' && /Press again/.test(armed.b) && /wave 2 will be lost/.test(armed.sub), `sites: one press of New run only asks again (${armed.b}; ${armed.sub})`);
    await page.evaluate(() => document.getElementById('btnContinue').click()); await sleep(1200);
    const fresh = await page.evaluate(() => ({ state: window.__dbg.state, wave: window.__dbg.run.wave, picks: Object.keys(window.__dbg.save.runs.classic.stats.picks).length }));
    check(fresh.state === 'play' && fresh.wave === 0 && fresh.picks === 0, `sites: the second press starts a new run from wave 1 (${JSON.stringify(fresh)})`);
    check(!errs.length, `sites: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
    await page.close();
  },
  // each mode keeps its own saved run: Classic, Endless Nights and Daily each go on from their own wave, and playing one
  // does not wipe the others
  async continueModes() {
    const { page, errs } = await open({ save: { best: 8, coins: 0, tut: 3 } });
    await play(page); await page.evaluate(() => window.__dbg.step(10));
    await page.keyboard.press('KeyP'); await sleep(300); await page.evaluate(() => document.getElementById('btnQuit').click()); await sleep(800);
    // the Classic run is saved at its first break; copy it as an Endless Nights run at wave 4 and a Daily run at wave 2
    await page.evaluate(() => { const S = window.__dbg.save, C = S.runs.classic; S.runs.nights = { ...JSON.parse(JSON.stringify(C)), mode: 'nights', wave: 4, t: C.t + 1 }; S.runs.daily = { ...JSON.parse(JSON.stringify(C)), mode: 'daily', wave: 2, t: C.t + 2 }; window.__dbg.home().render(); });
    const pick = async (mode) => { await page.evaluate((m) => document.querySelector(`.mCard[data-mode="${m}"]`).click(), mode); await sleep(200);
      return page.evaluate((m) => ({ pl: document.querySelector('#btnPlay .pl').textContent, sub: document.getElementById('playSub').textContent, card: document.querySelector(`.mCard[data-mode="${m}"] small`).textContent }), mode); };
    const quit = async () => { await page.keyboard.press('KeyP'); await sleep(300); await page.evaluate(() => document.getElementById('btnQuit').click()); await sleep(800); };
    for (const [mode, wave] of [['nights', 4], ['daily', 2], ['classic', 0]]) {
      const h = await pick(mode);
      check(h.pl === 'CONTINUE' && h.sub.includes(`Wave ${wave + 1} next`) && h.card === `Saved, wave ${wave + 1}`, `continue (${mode}): its card and the big button offer its own saved run (${h.pl}; ${h.sub}; ${h.card})`);
      await page.evaluate(() => document.getElementById('btnPlay').click()); await sleep(1200);
      const r = await page.evaluate(() => ({ state: window.__dbg.state, mode: window.__dbg.run.rules.mode, wave: window.__dbg.run.wave, phase: window.__dbg.run.phase }));
      check(r.state === 'play' && r.mode === mode && r.wave === wave && r.phase === 'break', `continue (${mode}): the run goes on at its own wave (${JSON.stringify(r)})`);
      await quit();
    }
    const left = await page.evaluate(() => Object.keys(window.__dbg.save.runs).sort().join(','));
    check(left === 'classic,daily,nights', `continue: all three saved runs are still there after playing each (${left})`);
    // dying ends only that mode's run
    await pick('nights'); await page.evaluate(() => document.getElementById('btnPlay').click()); await sleep(1200);
    await page.evaluate(() => window.__dbg.kill()); await sleep(500);
    const dead = await page.evaluate(() => Object.keys(window.__dbg.save.runs).sort().join(','));
    check(dead === 'classic,daily', `continue: dying in Endless Nights frees only its slot (${dead})`);
    check(!errs.length, `continue: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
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
      // every toast from here on: another one (a countdown cue, a straggler) can replace it before the check reads it
      window.__toasts = []; const t = document.getElementById('toast');
      new MutationObserver(() => window.__toasts.push(t.textContent)).observe(t, { childList: true, characterData: true, subtree: true });
      return { prompt: document.getElementById('prompt').textContent };
    });
    // the board goes up on the key's keydown; wait for it rather than a fixed 200 ms (FLAKY on CI)
    await page.keyboard.press('KeyB');
    await page.waitForFunction(() => window.__dbg.save.metrics.boarded >= 1, { timeout: 10000 }).catch(() => {});
    const b2 = await page.evaluate(() => ({ toasts: window.__toasts, n: window.__dbg.save.metrics.boarded, bars: window.__dbg.gp().barricades.list.length, phase: window.__dbg.run.phase, coins: window.__dbg.save.coins }));
    check(/Doorway/.test(b.prompt) && b2.toasts.some((x) => /Doorway boarded up/.test(x)) && b2.n === 1 && b2.bars === 1, `dangers: B at a doorway boards it up (${b.prompt} / ${JSON.stringify(b2)})`);
    // and taken down again from inside: step through to the inner side, hold E for a second
    const u = await page.evaluate(() => {
      const D = window.__dbg, bar = D.gp().barricades.list[0], P = D.player.pos, dx = bar.x - P.x, dz = bar.z - P.z, d = Math.hypot(dx, dz);
      D.player.spawn(bar.x + (dx / d) * 1.1, bar.z + (dz / d) * 1.1, Math.atan2(-dx, -dz)); D.step(3); window.__toasts = [];
      return { prompt: document.getElementById('prompt').textContent, coins: D.save.coins, n: D.gp().barricades.list.length };
    });
    await page.keyboard.down('KeyE'); await page.evaluate(() => { for (let i = 0; i < 40; i++) window.__dbg.step(1); }); await page.keyboard.up('KeyE');
    // every toast since: the tutorial's countdown toast can replace "Barricade taken down" before this reads it (it did)
    const u2 = await page.evaluate(() => ({ toasts: window.__toasts, coins: window.__dbg.save.coins, n: window.__dbg.gp().barricades.list.length, m: window.__dbg.save.metrics.unbuilt }));
    check(/hold E to take it down \(\+12 coins\)/.test(u.prompt) && u.n === 1 && u2.n === 0 && u2.coins === u.coins + 12 && u2.toasts.some((x) => /Barricade taken down/.test(x)) && u2.m === 1, `dangers: from inside, holding E by the boarded doorway takes it down and gives 12 coins back (${u.prompt} / ${JSON.stringify(u2.toasts)})`);
    // a long break: the dead drift in, and they are not part of a wave (the player is kept alive: standing still, the
    // first stragglers can bite them to death, and then wave 7 below never comes). The break's countdown is held off
    // here (it would start wave 1 at the minute) to see the stragglers come in a break of their own.
    const st = await page.evaluate(() => { const D = window.__dbg; D.player.maxHp = D.player.hp = 1e9; D.run.breakT = 1e9; for (let i = 0; i < 90; i++) D.step(30); return { n: D.zombies.filter((z) => z.alive && z.extra && !z.sleep).length, phase: D.run.phase, wave: D.run.wave }; });
    check(st.n >= 1 && st.phase === 'break' && st.wave === 0, `dangers: in a long break a few stragglers drift in (${st.n}), and they are not a wave`);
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
  // the break counts down by itself (the owner: "timer shuru kar do"; a minute before a hard wave "room ko secure karne
  // ka time do"): the first wave after 1:00, an ordinary break 0:30, a boss wave 1:00 with a banner; N still brings it
  // sooner. Then the sound after a pause and Save and quit (it stayed off for the rest of the visit: "Endless wala mode on
  // kiya or sound chala gya").
  async countdown() {
    const tap = async (page, id) => { const [x, y] = await page.evaluate((i) => { const r = document.getElementById(i).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, id); await page.mouse.click(x, y); }; // a real click: the browser lets sound start
    const { page, errs } = await open({ save: { best: 12, coins: 0 } });
    await tap(page, 'btnPlay'); await sleep(1200);
    // (each read steps a frame first: the HUD is written in the frame, and headless Chrome draws only a few a second)
    const a = await page.evaluate(() => { const D = window.__dbg; D.player.maxHp = D.player.hp = 1e9; D.step(1); return { t: D.run.breakT, phase: D.run.phase, hud: document.getElementById('leftT').textContent }; });
    check(a.phase === 'break' && a.t > 50 && a.t <= 60 && /Wave 1 in (1:00|0:5\d)/.test(a.hud) && /press N/.test(a.hud), `countdown: the first wave comes in a minute, counted down on the HUD (${a.hud})`);
    const b = await page.evaluate(() => { const D = window.__dbg; for (let i = 0; i < 70 && D.run.phase === 'break'; i++) D.step(30); return { phase: D.run.phase, wave: D.run.wave }; });
    check(b.phase === 'fight' && b.wave === 1, `countdown: with no key pressed, wave 1 starts when the minute is up (${b.phase}, wave ${b.wave})`);
    await clearWave(page); await sleep(200);
    await page.evaluate(() => document.querySelector('#cardRow .ucard').click()); await sleep(300);
    const c = await page.evaluate(() => { window.__dbg.step(1); return { t: window.__dbg.run.breakT, why: window.__dbg.run.breakWhy, hud: document.getElementById('leftT').textContent }; });
    check(!c.why && c.t > 20 && c.t <= 30 && /Next wave in 0:[123]\d/.test(c.hud), `countdown: an ordinary break is half a minute (${c.hud}, ${c.t.toFixed(1)} s)`);
    // the break before the boss wave: a minute, with a banner (wave 9 played to its end here)
    await page.evaluate(() => window.__dbg.wave(9)); await clearWave(page); await sleep(200);
    await page.evaluate(() => document.querySelector('#cardRow .ucard').click()); await sleep(300);
    const d = await page.evaluate(() => { window.__dbg.step(1); return { t: window.__dbg.run.breakT, why: window.__dbg.run.breakWhy, hud: document.getElementById('leftT').textContent, banner: document.getElementById('banner').textContent }; });
    // wave 9 is a night wave, so this break is also dawn: its banner says the boss comes next
    check(d.why === 'boss' && d.t > 50 && /BOSS wave in (1:00|0:5\d)/.test(d.hud) && /BOSS comes next|Boss wave next/.test(d.banner), `countdown: before the boss wave there is a minute to find a room, and the banner says so (${d.hud} / ${d.banner.slice(0, 60)})`);
    await page.keyboard.press('KeyN'); await sleep(200);
    const e = await page.evaluate(() => ({ phase: window.__dbg.run.phase, wave: window.__dbg.run.wave }));
    check(e.phase === 'fight' && e.wave === 10, `countdown: N still starts it sooner (${e.phase}, wave ${e.wave})`);
    // pause, Save and quit, then a new run: the sound is back on
    const s0 = await page.evaluate(() => ({ ctx: window.__dbg.sfx().ctx && window.__dbg.sfx().ctx.state }));
    await page.keyboard.press('KeyP'); await sleep(300);
    const s1 = await page.evaluate(() => ({ paused: window.__dbg.sfx().paused, state: window.__dbg.state }));
    await page.evaluate(() => document.getElementById('btnQuit').click()); await sleep(800);
    const s2 = await page.evaluate(() => ({ paused: window.__dbg.sfx().paused, state: window.__dbg.state }));
    await tap(page, 'btnPlay'); await sleep(1500);
    const s3 = await page.evaluate(() => ({ paused: window.__dbg.sfx().paused, ctx: window.__dbg.sfx().ctx && window.__dbg.sfx().ctx.state, state: window.__dbg.state }));
    check(s0.ctx === 'running' && s1.state === 'pause' && s1.paused && s2.state === 'title' && !s2.paused && s3.state === 'play' && !s3.paused && s3.ctx === 'running', `countdown: after a pause and Save and quit the sound is on again, on the main page and in the next run (${JSON.stringify([s0, s1, s2, s3])})`);
    check(!errs.length, `countdown: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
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
  // the first run on a new save: a tutorial card with three steps done by doing them (walk, shoot, search), then
  // the wave key; on a phone Skip can be tapped over the controls; a played save never sees it; a break spent
  // searching without a shot counts for the quiet-break mission
  async tutorial() {
    const bannerGone = async (page) => { await page.waitForFunction(() => !document.getElementById('banner').classList.contains('show'), { timeout: 120000 }); await page.evaluate(() => window.__dbg.step(2)); };
    const tutCard = (page) => page.evaluate(() => { const e = document.getElementById('tut'); return { show: e.classList.contains('show'), text: e.innerText.replace(/\s+/g, ' '), tut: window.__dbg.save.tut }; });
    { const { page, errs } = await open({ q: '&land=hollow' });
      await play(page); await page.evaluate(() => window.__dbg.step(2));
      const c0 = await tutCard(page), b0 = await page.evaluate(() => document.getElementById('banner').classList.contains('show'));
      await bannerGone(page); // the landing banner (3.6 s of real time) goes first
      const c1 = await tutCard(page);
      check(b0 && !c0.show && c1.show && /Tutorial 1\/3/.test(c1.text) && /Move/.test(c1.text) && /W A S D/.test(c1.text), `tutorial: a new save's first run shows step 1 once the landing banner is gone, never under it (${c1.text})`);
      const fz = await page.evaluate(() => {
        const D = window.__dbg; for (let i = 0; i < 600 && D.run.firstAt == null; i++) D.step(1);
        const z = D.zombies.find((q) => q.extra && q.alive && !(q.sleep > 0)), c = D.camera.position, d = D.camera.getWorldDirection(new c.constructor());
        if (!z) return { at: D.run.firstAt, playT: D.run.playT };
        const dx = z.pos.x - c.x, dz = z.pos.z - c.z, l = Math.hypot(dx, dz), q = z.pos.clone(); q.y += 1; q.project(D.camera);
        return { at: D.run.firstAt, dist: +l.toFixed(1), sx: +q.x.toFixed(2), sy: +q.y.toFixed(2), wave: D.run.wave };
      });
      check(fz.at != null && fz.at <= 15 && fz.dist > 10 && fz.dist < 23 && fz.sx > -0.76 && fz.sx < 0.21 && fz.sy > -0.81 && fz.sy < 0.61 && fz.wave === 0, `tutorial: the first zombie rises on screen in front of a new player (left of the gun) within 15 s of play, before wave 1 (${JSON.stringify(fz)})`);
      const fzSay = await page.evaluate(() => { const t = document.getElementById('toast'); return { show: t.classList.contains('show'), text: t.textContent, map: window.__dbg.map.ready }; });
      check(fzSay.show && /A zombie is coming! Click to shoot it/.test(fzSay.text), `tutorial: a line says the zombie is coming and how to shoot it (${fzSay.text})`);
      check(fzSay.map, 'tutorial: the island map is painted once a run starts, even when Play comes before the main page finished it');
      await page.keyboard.down('KeyW'); await page.evaluate(() => { for (let i = 0; i < 75; i++) window.__dbg.step(1); }); await page.keyboard.up('KeyW');
      const c2 = await tutCard(page); const walked = await page.evaluate(() => window.__dbg.run.walked);
      check(c2.show && /2\/3/.test(c2.text) && /Shoot/.test(c2.text), `tutorial: walking 5 m moves it on to shooting (${walked.toFixed(1)} m: ${c2.text.slice(0, 30)})`);
      await page.evaluate(() => { window.__dbg.fire(); window.__dbg.step(3); });
      const c3 = await tutCard(page);
      check(c3.show && /3\/3/.test(c3.text) && /Hold E/.test(c3.text), `tutorial: a shot moves it on to searching (${c3.text.slice(0, 40)})`);
      await page.evaluate(() => { const D = window.__dbg, L = [...D.houses.lootSpots()].find((q) => q.b.site && q.b.site.id === 'hollow' && q.stock); D.player.spawn(L.x, L.z, 0); D.step(2); });
      await page.keyboard.down('KeyE'); await page.evaluate(() => { for (let i = 0; i < 40; i++) window.__dbg.step(1); }); await page.keyboard.up('KeyE'); await page.evaluate(() => window.__dbg.step(2));
      const c4 = await tutCard(page), toast = await page.evaluate(() => document.getElementById('toast').textContent), kept = await page.evaluate(() => JSON.parse(localStorage.getItem('islandOutbreak.save') || '{}').tut);
      check(!c4.show && c4.tut === 3 && kept === 3 && /press N/.test(toast), `tutorial: a search finishes it, it is saved, and the wave key comes next (${toast})`);
      // the first kill ever pays a bonus once (FIRST_KILL in gameplay.js), and it is kept in the save
      const fk = await page.evaluate(() => {
        const D = window.__dbg, z = D.run.firstZ, alive = !!(z && z.alive), t = document.getElementById('toast');
        const c0 = D.save.coins; if (alive) D.slay(z); D.step(1); const g1 = D.save.coins - c0, say1 = t.textContent;
        t.textContent = ''; const z2 = D.spawn('walker', 7); D.step(1); const c1 = D.save.coins; D.slay(z2); D.step(1);
        return { alive, g1, g2: D.save.coins - c1, say1, say2: t.textContent, fk: D.save.firstKill, kept: JSON.parse(localStorage.getItem('islandOutbreak.save') || '{}').firstKill };
      });
      check(fk.alive && fk.fk && fk.kept === true && /First kill! \+50 coins/.test(fk.say1) && fk.g1 >= 50, `tutorial: the first kill ever pays 50 coins more and says so, and the save keeps it (${JSON.stringify(fk)})`);
      check(fk.g2 > 0 && fk.g2 < fk.g1 && !/First kill/.test(fk.say2), `tutorial: the next kill pays only its own coins (${fk.g1} then ${fk.g2})`);
      check(!errs.length, `tutorial: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
      await page.close(); }
    { const { page, errs } = await open({ w: 844, h: 390, touch: true, q: '&land=hollow' });
      await play(page); await bannerGone(page); await sleep(300);
      const fz = await page.evaluate(() => { const D = window.__dbg; for (let i = 0; i < 600 && D.run.firstAt == null; i++) D.step(1); const z = D.zombies.find((q) => q.extra && q.alive && !(q.sleep > 0)); if (!z) return { at: D.run.firstAt }; const q = z.pos.clone(); q.y += 1; q.project(D.camera); return { at: D.run.firstAt, sx: +q.x.toFixed(2), sy: +q.y.toFixed(2) }; });
      check(fz.at != null && fz.at <= 15 && fz.sx > -0.46 && fz.sx < 0.21, `tutorial: on a phone the first zombie rises right of the stick and left of the gun (${JSON.stringify(fz)})`);
      const fzSay = await page.evaluate(() => document.getElementById('toast').textContent);
      check(/Tap Fire to shoot it/.test(fzSay), `tutorial: on a phone the line names the Fire button (${fzSay})`);
      const c = await tutCard(page), r = await page.evaluate(() => { const b = document.getElementById('tutSkip').getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; });
      const top = await page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.id, r);
      await page.touchscreen.tap(r.x, r.y); await sleep(300); await page.evaluate(() => window.__dbg.step(2));
      const after = await tutCard(page), toast = await page.evaluate(() => document.getElementById('toast').textContent);
      check(c.show && /Drag the left stick/.test(c.text) && top === 'tutSkip' && !after.show && after.tut === 3 && /skipped/.test(toast), `tutorial: on a phone it names the stick, and Skip can be tapped over the controls (${top})`);
      check(!errs.length, `tutorial (phone): no page errors${errs.length ? `: ${errs[0]}` : ''}`);
      await page.close(); }
    { const { page, errs } = await open({ save: { best: 2, coins: 0, missions: [{ id: 'quiet', goal: 2, n: 0, reward: 120 }, { id: 'silent', goal: 5, n: 0, reward: 120 }, { id: 'drum', goal: 8, n: 0, reward: 120 }] }, q: '&land=hollow' });
      await play(page); await page.evaluate(() => window.__dbg.step(2));
      const c = await tutCard(page);
      check(!c.show && c.tut === 3, 'tutorial: a save that has played never sees it');
      for (let k = 0; k < 2; k++) {
        await page.evaluate((k) => { const D = window.__dbg, L = [...D.houses.lootSpots()].filter((q) => q.b.site && q.b.site.id === 'hollow' && q.stock)[0]; D.player.spawn(L.x, L.z, 0); D.step(2); }, k);
        await page.keyboard.down('KeyE'); await page.evaluate(() => { for (let i = 0; i < 40; i++) window.__dbg.step(1); }); await page.keyboard.up('KeyE'); await page.evaluate(() => window.__dbg.step(2));
      }
      const before = await page.evaluate(() => ({ s: window.__dbg.run.breakSearch, shots: window.__dbg.run.breakShots }));
      await page.keyboard.press('KeyN'); await sleep(150); await page.evaluate(() => window.__dbg.step(2));
      const q = await page.evaluate(() => ({ phase: window.__dbg.run.phase, n: window.__dbg.save.missions.find((m) => m.id === 'quiet').n }));
      check(before.s === 2 && before.shots === 0 && q.phase === 'fight' && q.n === 1, `tutorial: two searches and no shot in a break count for the quiet-break mission (${JSON.stringify({ ...before, ...q })})`);
      check(!errs.length, `tutorial (played save): no page errors${errs.length ? `: ${errs[0]}` : ''}`);
      await page.close(); }
  },
  // fire and quiet: a suppressed shot rings small on the map; a shot fuel drum goes up, kills what is beside it and
  // sets the ones near it burning; fire walks from one zombie to the next; a crossbow bolt lies where it ended and
  // is taken back; a knife in a sleeper kills it outright and pays the silent-kill bonus
  async fire() {
    const { page, errs } = await open({ save: { best: 13, coins: 300, guns: ['crossbow', 'flamer'], primary: 'crossbow', gunMods: ['p_supp'] }, q: '&land=fuel' });
    await play(page);
    await page.evaluate(() => { // turns the camera onto a point (yaw and pitch, a few frames to settle)
      window.__aim = (tx, ty, tz) => { const D = window.__dbg; for (let k = 0; k < 6; k++) { D.step(1); const c = D.camera.position, v = c.clone(); D.camera.getWorldDirection(v);
        let dy = Math.atan2(tx - c.x, tz - c.z) - Math.atan2(v.x, v.z); dy = Math.atan2(Math.sin(dy), Math.cos(dy)); D.player.yaw += dy;
        D.player.pitch += Math.atan2(ty - c.y, Math.hypot(tx - c.x, tz - c.z)) - Math.asin(v.y); } };
    });
    const n = await page.evaluate(() => { const D = window.__dbg; D.calm(); for (const z of D.zombies) z.alive = false; D.step(2); D.arsenal.select(0); D.step(12); D.fire(); D.step(2); const R = D.map.noiseRing; return { gun: D.arsenal.w.id, noise: D.arsenal.w.G.noise, r: R && R.r }; });
    check(n.gun === 'pistol' && n.r === n.noise && n.noise === 9, `fire: a suppressed pistol shot shows its noise on the map (${n.r} m)`);
    const b = await page.evaluate(() => {
      const D = window.__dbg, p = D.player.pos, G = D.ground, H = D.houses;
      for (const z of D.zombies) z.alive = false; D.step(2);
      const drums = D.barrels.list.filter((x) => !x.gone).sort((a, c) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(c.x - p.x, c.z - p.z));
      for (const dr of drums) for (let k = 0; k < 16; k++) { // a clear spot 8 m off, with an open line to the drum
        const a = (k / 16) * Math.PI * 2, x = dr.x + Math.sin(a) * 8, z = dr.z + Math.cos(a) * 8;
        if (!G.walkable(x, z) || H.buildingAt(x, z) || G.solids.blocked(x, z, 0.5) || H.segBlocked({ x, z }, dr)) continue;
        if (D.barrels.list.some((o) => o !== dr && !o.gone && Math.hypot(o.x - x, o.z - z) < 8.5)) continue; // only this drum in the line of fire
        D.player.pos.set(x, G.height(x, z), z); D.step(2);
        const nx = dr.x + (dr.x - x) / 8 * 1.1, nz = dr.z + (dr.z - z) / 8 * 1.1; // a walker just behind the drum, one 6.5 m off it to the side
        const z1 = D.spawn('walker', 30, 0); z1.place(nx, nz, G); z1.rise = 0;
        const sx = dr.x + Math.cos(a) * 6.5, sz = dr.z - Math.sin(a) * 6.5, z2 = D.spawn('walker', 30, 0); z2.place(sx, sz, G); z2.rise = 0; z2.burnT = 0;
        const far = H.segBlocked({ x: dr.x, z: dr.z }, z2.pos);
        window.__aim(dr.x, dr.y + 0.5, dr.z); const b0 = D.run.barrels || 0; D.step(1); const rim = D.barrels.aimed === dr && D.barrels.mark.visible;
        D.fire(); D.step(12);
        return { rim, unrim: !D.barrels.mark.visible || D.barrels.aimed !== dr, gone: dr.gone, near: !z1.alive, burning: z2.alive && z2.burnT > 0, far, blasts: (D.run.barrels || 0) - b0, hp: Math.round(D.player.hp) };
      }
      return { none: true };
    });
    check(b.rim && b.unrim, 'fire: the drum under the crosshair has a red rim, and the wreck has none');
    check(b.gone && b.near && b.blasts >= 1, `fire: a shot fuel drum goes up and kills the zombie beside it (${JSON.stringify(b)})`);
    check(b.burning || b.far, 'fire: a zombie a little further from the drum is set burning');
    const s = await page.evaluate(() => {
      const D = window.__dbg; for (const z of D.zombies) z.alive = false; D.step(2);
      const A = D.spawn('walker', 14, -0.5), B = D.spawn('walker', 14, 0.5); A.burnT = 6; A.burnDps = 4; A.burnBy = 'flamer'; const s0 = D.run.spread || 0;
      D.step(45); return { lit: B.burnT > 0, spread: (D.run.spread || 0) - s0, gap: +Math.hypot(A.pos.x - B.pos.x, A.pos.z - B.pos.z).toFixed(2) };
    });
    check(s.lit && s.spread >= 1, `fire: a burning zombie sets the one beside it alight (${JSON.stringify(s)})`);
    const t = await page.evaluate(() => {
      const D = window.__dbg; for (const z of D.zombies) z.alive = false; D.step(2); D.arsenal.select(1); D.step(14);
      const w = D.arsenal.w; w.reserve = 5; w.ammo = w.G.mag; const z = D.spawn('walker', 7, 0); D.step(1); const c = z.center(z.pos.clone()); window.__aim(c.x, c.y, c.z);
      const k0 = D.pickups.list.filter((P) => P.kind === 'bolt').length; D.fire(); D.step(3);
      const bolts = D.pickups.list.filter((P) => P.kind === 'bolt'); if (bolts.length <= k0) return { gun: w.id, bolts: bolts.length, dead: !z.alive };
      // the walker's own drop (ammo) can lie by the bolt, and walking there took both ("got": 11, FLAKY): only the bolt stays
      const P = bolts[bolts.length - 1];
      for (let i = D.pickups.list.length - 1; i >= 0; i--) if (D.pickups.list[i] !== P && D.pickups.list[i].kind !== 'bolt') D.pickups.remove(i);
      const r0 = w.reserve; D.player.pos.set(P.x, D.ground.height(P.x, P.z), P.z); D.step(3);
      return { gun: w.id, dead: !z.alive, bolts: bolts.length - k0, taken: !D.pickups.list.includes(P), got: w.reserve - r0 };
    });
    check(t.gun === 'crossbow' && t.bolts === 1 && t.taken && t.got === 1, `fire: a crossbow bolt lies where it ended and is picked up as one bolt (${JSON.stringify(t)})`);
    const k = await page.evaluate(() => {
      const D = window.__dbg; for (const z of D.zombies) z.alive = false; D.step(2);
      const awake = D.spawn('walker', 1.4, 0); D.step(1); D.melee(); D.step(1); const awakeAlive = awake.alive; awake.alive = false; D.step(25);
      const z = D.spawn('walker', 1.4, 0); z.sleepAt(z.pos.x, z.pos.z, 0, D.ground); D.step(1); const c0 = D.save.coins, s0 = D.run.silent || 0;
      D.melee(); D.step(2);
      return { awakeAlive, dead: !z.alive, silent: (D.run.silent || 0) - s0, coins: D.save.coins - c0 };
    });
    check(k.awakeAlive && k.dead && k.silent === 1 && k.coins >= 15, `fire: a knife only hurts an awake walker but kills a sleeping one outright, with the silent-kill bonus (${JSON.stringify(k)})`);
    check(!errs.length, `fire: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
    await page.close();
  },
  // the main page on a phone: one screen, a locked mode that says what opens it, run setup, unlocks that scroll by
  // finger, Settings tabs with sliders a finger can drag; then moving: the stick comes to a thumb that lands away from
  // it, and slow motion and a hit-stop slow the world, not the player
  // a browser without WebGL: the loading screen says so plainly, in place of a bar that never fills
  async noWebGL() {
    const ctx = await browser.createBrowserContext(), page = await ctx.newPage(), errs = [], said = [];
    await page.setViewport({ width: 1280, height: 720 });
    page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => { if (m.text().startsWith('[webgl]')) said.push(m.text()); });
    await page.evaluateOnNewDocument(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k, o) { return /webgl/i.test(k) ? null : g.call(this, k, o); }; });
    await page.goto(`${URL}?debug`, { waitUntil: 'load' });
    const ok = await page.waitForFunction(() => document.getElementById('loading').classList.contains('noGl'), { timeout: 60000 }).then(() => true, () => false);
    const r = await page.evaluate(() => { const L = document.getElementById('loading'), bar = L.querySelector('.loadBar'); return { shown: !L.classList.contains('hidden') && getComputedStyle(L).display !== 'none', bar: bar ? getComputedStyle(bar).display : 'none', text: document.getElementById('loadText').textContent }; });
    check(ok && r.shown && r.bar === 'none' && /needs 3D graphics \(WebGL\)/.test(r.text) && /hardware acceleration/.test(r.text), `noWebGL: the loading screen says the browser could not start 3D graphics and what to try (${r.text.slice(0, 60)})`);
    check(said.length === 1 && !errs.length, `noWebGL: the error is logged once and nothing else breaks (${said[0] || 'no log'}${errs.length ? `; ${errs[0]}` : ''})`);
    await page.close(); await ctx.close();
  },
  async menu() {
    const { page, errs } = await open({ w: 844, h: 390, touch: true, save: { best: 4, coins: 640, primary: null } });
    // the island map is painted a few rows a frame on the main page: it finishes there, and matches one painted at once
    const mp = await page.waitForFunction(() => window.__dbg.map.ready, { timeout: 90000 }).then(() => page.evaluate(() => {
      const D = window.__dbg, M = D.map, E = new M.constructor(D.ground, document.createElement('canvas'), document.createElement('canvas'), D.houses);
      const px = (c) => c.getContext('2d').getImageData(0, 0, c.width, c.height).data; const a = px(M.img), b = px(E.img);
      let diff = 0; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) diff++;
      return { state: D.state, w: M.img.width, h: M.img.height, n: a.length, diff };
    }), () => null);
    check(mp && mp.state === 'title' && mp.n > 0 && mp.n === mp.w * mp.h * 4 && mp.diff === 0, `menu: the island map finishes painting on the main page, the same picture as one painted at once (${JSON.stringify(mp)})`);
    // How to play on a phone: the buttons' names, no keyboard keys
    const how = await page.evaluate(async () => {
      document.querySelector('[data-panel="how"]').click(); await new Promise((r) => setTimeout(r, 300));
      const t = document.querySelector('#panelHow .how').innerText, tabs = document.querySelectorAll('#panelHow [data-gtab]').length;
      // the guide's other tabs: what every zombie and gun does
      document.querySelector('#panelHow [data-gtab="zombies"]').click(); await new Promise((r) => setTimeout(r, 200));
      const z = document.querySelector('#panelHow .how').innerText;
      document.querySelector('#panelHow [data-gtab="guns"]').click(); await new Promise((r) => setTimeout(r, 200));
      const g = document.querySelector('#panelHow .how').innerText;
      document.querySelector('#panelHow [data-gtab="build"]').click(); await new Promise((r) => setTimeout(r, 200));
      const b = document.querySelector('#panelHow .how').innerText;
      document.getElementById('howBack').click(); await new Promise((r) => setTimeout(r, 300));
      return { keys: /WASD|press E|\bB\b puts|Esc/.test(t + z + g + b), tap: /tap Use/.test(t) && /Build puts up/.test(t), tabs, zombies: /Walker/.test(z) && /Runner/.test(z) && /From wave/.test(z), guns: /Shotgun/.test(g) && /Crossbow/.test(g), build: /Barricade/.test(b) && /Hold Use/.test(b) };
    });
    check(!how.keys && how.tap, 'menu: How to play on a phone names the buttons and shows no keyboard keys');
    check(how.tabs === 6 && how.zombies && how.guns && how.build, `menu: the guide has six tabs that tell every zombie (with its first wave), gun and barricade (${how.tabs} tabs)`);
    const cdp = await page.target().createCDPSession();
    const drag = async (x0, y0, dx, dy) => {
      const tp = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: Math.round(x), y: Math.round(y) }] });
      await tp('touchStart', x0, y0); for (let k = 1; k <= 8; k++) { await tp('touchMove', x0 + (dx * k) / 8, y0 + (dy * k) / 8); await sleep(16); } await tp('touchEnd'); await sleep(400);
    };
    const fit = await page.evaluate(() => {
      const r = ['modeSel', 'btnPlay', 'btnSetup', 'nextUp', 'tiles'].map((id) => document.getElementById(id).getBoundingClientRect());
      return { fits: r.every((b) => b.height > 10 && b.top >= 0 && b.bottom <= innerHeight + 1), tiles: document.querySelectorAll('#tiles .tile').length, cards: document.querySelectorAll('#modeSel .mCard').length, locked: !!document.querySelector('.mCard.locked[data-mode=nights]'), next: document.getElementById('nextUp').textContent };
    });
    check(fit.fits && fit.tiles === 6 && fit.cards === 3, `menu: on a phone the modes, Play, run setup, next unlock and all 6 tiles fit one screen (${fit.tiles} tiles, ${fit.cards} modes)`);
    await page.evaluate(() => document.querySelector('[data-mode=nights]').click()); await sleep(200);
    const lock = await page.evaluate(() => ({ on: document.querySelector('.mCard.on').dataset.mode, toast: document.getElementById('toast').textContent }));
    check(fit.locked && lock.on === 'classic' && /wave 6/.test(lock.toast) && /Weekly challenge/.test(fit.next), `menu: a locked mode says what opens it, and the next unlock shows (${lock.toast} / ${fit.next})`);
    await page.evaluate(() => document.getElementById('btnSetup').click()); await sleep(300);
    await page.evaluate(() => { document.querySelector('#panelRun [data-dif=hard]').click(); document.querySelector('#panelRun [data-cls=medic]').click(); }); await sleep(200);
    const rs = await page.evaluate(() => ({ dif: window.__dbg.save.difficulty, cls: window.__dbg.save.cls, weeklyLocked: !!document.querySelector('#panelRun .lockBox') }));
    await page.evaluate(() => document.querySelector('#panelRun [data-act=back]').click()); await sleep(300);
    const chips = await page.evaluate(() => document.getElementById('setupChips').textContent);
    check(rs.dif === 'hard' && rs.cls === 'medic' && rs.weeklyLocked && /Hard/.test(chips) && /Medic/.test(chips), `menu: run setup sets difficulty and class and shows the weekly challenge locked; the main page says so (${chips})`);
    await page.evaluate(() => document.getElementById('nextUp').click()); await sleep(300);
    const pos = await page.evaluate(() => { const l = document.querySelector('#panelUnlocks .list'), b = l.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height * 0.8, rows: l.querySelectorAll('.unl').length, nights: l.textContent.includes('4/6') }; });
    await drag(pos.x, pos.y, 0, -110);
    const st = await page.evaluate(() => document.querySelector('#panelUnlocks .list').scrollTop);
    check(pos.rows >= 10 && pos.nights && st > 20, `menu: the unlocks list (${pos.rows} rows) scrolls with a finger (${st} px)`);
    await page.evaluate(() => document.querySelector('#panelUnlocks [data-act=back]').click()); await sleep(300);
    await page.evaluate(() => document.querySelector('#util [data-panel=settings]').click()); await sleep(300);
    const tabs = await page.evaluate(() => document.querySelectorAll('#panelSettings [data-stab]').length);
    const ver = await page.evaluate(() => document.getElementById('appVer')?.textContent || '');
    check(ver === `Island Outbreak ${PKG.version} (build ${PKG.buildNumber})`, `menu: Settings shows the version from package.json (${ver})`);
    await page.evaluate(() => document.querySelector('[data-stab=sound]').click()); await sleep(200);
    const s = await page.evaluate(() => { const i = document.querySelector('#panelSettings input[data-range=musicVol]'), b = i.getBoundingClientRect(); return { x: b.left + b.width * (+i.value / 100), y: b.top + b.height / 2, w: b.width, v: window.__dbg.save.musicVol }; });
    await drag(s.x, s.y, -s.w * 0.4, 0);
    const v1 = await page.evaluate(() => window.__dbg.save.musicVol);
    await page.evaluate(() => document.querySelector('[data-step=musicVol][data-d="-1"]').click());
    const v2 = await page.evaluate(() => window.__dbg.save.musicVol);
    await page.evaluate(() => document.querySelector('[data-stab=controls]').click()); await sleep(200);
    const size = await page.evaluate(() => { const i = document.querySelector('input[data-range=tSize]'); return [+i.min, +i.max]; });
    check(tabs === 4 && v1 < s.v - 0.1 && v2 < v1 && size[0] === 80 && size[1] === 130, `menu: Settings has 4 tabs, a slider follows a finger (${s.v} -> ${v1} -> ${v2}), button size runs ${size.join('-')}%`);
    await page.evaluate(() => document.querySelector('#panelSettings [data-act=back]').click()); await sleep(300);
    await play(page); await page.evaluate(() => window.__dbg.calm());
    const k = await page.evaluate(() => { const b = document.getElementById('tStick').getBoundingClientRect(); return { cx: b.left + b.width / 2, cy: b.top + b.height / 2, r: b.width / 2, W: innerWidth, H: innerHeight }; });
    const tx = Math.round(Math.min(k.W * 0.38, k.cx + k.r * 2)), ty = Math.round(Math.max(k.H * 0.4, k.cy - k.r * 1.2));
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: tx, y: ty }] }); await sleep(100);
    const m0 = await page.evaluate(() => ({ mag: window.__dbg.touch().move.mag, moved: document.getElementById('tStick').style.transform }));
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: Math.round(tx + k.r * 0.8), y: ty }] }); await sleep(100);
    const m1 = await page.evaluate(() => window.__dbg.touch().move.x);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await sleep(100);
    const m2 = await page.evaluate(() => ({ mag: window.__dbg.touch().move.mag, moved: document.getElementById('tStick').style.transform }));
    check(Math.hypot(tx - k.cx, ty - k.cy) > k.r * 1.5 && m0.mag === 0 && /translate/.test(m0.moved) && m1 > 0.5 && m2.mag === 0 && !m2.moved, `menu: a thumb away from the stick brings the stick to it (no lurch: ${m0.mag}), then a slide moves (${m1.toFixed(2)})`);
    const t = await page.evaluate(() => {
      const D = window.__dbg; D.save.slowmo = true; D.slow(0.25, 3); D.stepScaled(2); const slow = D.dts.slice();
      D.stepScaled(200); D.headStop(); D.stepScaled(1); const stop = D.dts.slice(); return { slow, stop };
    });
    const ok = (a) => a[1] >= a[0] * 2.5 && a[1] >= (0.75 / 30);
    check(ok(t.slow) && ok(t.stop), `menu: slow motion and a hit-stop slow the world, the player keeps their pace (${t.slow.map((x) => (x * 30).toFixed(2)).join('/')}, ${t.stop.map((x) => (x * 30).toFixed(2)).join('/')})`);
    check(!errs.length, `menu: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
    await page.close();
  },
  // the player's own controls: the phone button layout editor and safe grenade, then key rebinding on a computer
  async controls() {
    const { page, errs } = await open({ w: 844, h: 390, touch: true, save: { best: 3 } });
    await page.evaluate(() => document.querySelector('[data-panel="settings"]').click()); await sleep(400);
    await page.evaluate(() => document.querySelector('[data-stab="controls"]').click()); await sleep(200);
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
    await p.evaluate(() => document.querySelector('[data-stab="controls"]').click()); await sleep(200);
    await p.evaluate(() => document.querySelector('[data-key="grenade"]').click()); await sleep(100);
    await p.keyboard.press('KeyT'); await sleep(200);
    await p.evaluate(() => document.querySelector('[data-key="jump"]').click()); await p.keyboard.press('Escape'); await sleep(200);
    const open2 = await p.evaluate(() => !document.getElementById('panelSettings').classList.contains('hidden'));
    await p.evaluate(() => document.querySelector('#panelSettings [data-act=back]').click()); await sleep(300);
    await play(p); await p.evaluate(() => window.__dbg.calm());
    // the HUD is drawn by the first frames of play, which a slow software renderer (CI) may not have shown yet
    await p.waitForFunction(() => window.__dbg.state === 'play' && document.querySelector('#nades kbd'), { timeout: 120000 }).catch(() => {});
    const k = () => p.evaluate(() => window.__dbg.run.grenades), a = await k();
    await p.keyboard.press('KeyG'); await sleep(150); const b = await k();
    await p.keyboard.press('KeyT'); await p.waitForFunction((a) => window.__dbg.run.grenades !== a, { timeout: 30000 }, a).catch(() => {}); const d = await k();
    const hint = await p.evaluate(() => { const e = document.querySelector('#nades kbd'); return e ? e.textContent : null; });
    check(open2 && a > 0 && b === a && d === a - 1 && hint === 'T', `controls: Grenade moved to T on a computer: G does nothing, T throws, the HUD shows T (${a}, ${b}, ${d}, ${hint})`);
    check(!D.errs.length, `controls: no page errors on the computer${D.errs.length ? `: ${D.errs[0]}` : ''}`);
    await p.close();
  },
  // the main page's sound (the owner: "jab tk maine screen par tap nhi kiya tab tk sound shuru hua he nhi"): a plain tab
  // holds sound until a gesture, so the page starts and loads none and says a click starts it; a click or a key
  // anywhere does; in a portal's frame that passes on the player's click (allow="autoplay") the music starts by itself
  // Every page.evaluate counts as a gesture in Chrome, so these pages are only read once the game has logged its
  // decision ('[sound] ...'); ?autoplay asks for the try (other checks start the sound at the first tap, as before)
  async autoplay() {
    const st = (f) => f.evaluate(() => { const S = window.__dbg.sfx(), t = document.getElementById('toast'); return { ctx: S.ctx ? S.ctx.state : null, loading: !!S.recP, music: !!(S.score && S.score.on), hint: t.classList.contains('show') ? t.textContent : '' }; });
    const running = (f) => f.waitForFunction(() => { const S = window.__dbg && window.__dbg.sfx(); return !!(S && S.ctx && S.ctx.state === 'running'); }, { timeout: 30000 }).catch(() => {});
    // a page that is not touched by a script until the game says what its sound did; page() runs on it
    const untouched = async (page) => {
      const ctx = await browser.createBrowserContext(), p = await ctx.newPage(), said = [], errs = [];
      await p.setViewport({ width: 1280, height: 720 });
      p.on('console', (m) => { const t = m.text(); if (t.startsWith('[sound]')) said.push(t); }); p.on('pageerror', (e) => errs.push(e.message));
      try {
        await page(p);
        for (let i = 0; i < 1800 && !said.length; i++) await sleep(100);
        return { p, said: said[0] || 'nothing in 180 s', errs, close: async () => { await p.close(); await ctx.close(); } };
      } catch (e) { await p.close(); await ctx.close(); throw e; }
    };
    { const T = await untouched((p) => p.goto(`${URL}?debug&autoplay`, { waitUntil: 'load' }));
      const a = await st(T.p);
      check(/waits for a tap/.test(T.said) && !a.ctx && !a.loading && a.hint === 'Click anywhere for sound', `autoplay: a plain tab starts and loads no sound before a gesture, and says a click starts it (${T.said}, ${JSON.stringify(a)})`);
      const [lx, ly] = await T.p.evaluate(() => { const r = document.querySelector('#title .logo').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
      await T.p.mouse.click(lx, ly); await running(T.p); const b = await st(T.p); // the game's name: no button
      check(b.ctx === 'running' && b.loading && !b.hint, `autoplay: a click anywhere on the main page starts the sound and the hint goes (${JSON.stringify(b)})`);
      check(!T.errs.length, `autoplay: no page errors${T.errs.length ? `: ${T.errs[0]}` : ''}`);
      await T.close(); }
    { const T = await untouched((p) => p.goto(`${URL}?debug&autoplay`, { waitUntil: 'load' }));
      await T.p.keyboard.press('KeyZ'); await running(T.p); const k = await st(T.p);
      check(k.ctx === 'running', `autoplay: a key starts the sound too (${JSON.stringify(k)})`);
      await T.close(); }
    { // a portal's page: the player clicks its Play, and it opens the game in a frame that may play sound (allow="autoplay")
      const T = await untouched(async (p) => {
        await p.setContent(`<!doctype html><body style="margin:0"><button id="go" style="position:fixed;left:0;top:0;width:240px;height:70px">Play</button><script>go.onclick = () => { const f = document.createElement('iframe'); f.allow = 'autoplay'; f.src = '${URL}?debug&autoplay'; f.style.cssText = 'border:0;width:100vw;height:100vh;display:block'; document.body.appendChild(f); go.remove(); };</script>`);
        await p.mouse.click(120, 35);
      });
      const frame = T.p.frames().find((x) => x.url().startsWith(URL));
      let c = { frame: false };
      if (frame) { await frame.waitForFunction(() => { const S = window.__dbg.sfx(); return !!(S.ctx && S.score && S.score.on); }, { timeout: 60000 }).catch(() => {}); c = await st(frame); }
      check(/plays on the main page/.test(T.said) && c.ctx === 'running' && c.music && c.loading && !c.hint, `autoplay: in a portal's frame that passes on the player's click, the main page's music starts with no tap in the game (${T.said}, ${JSON.stringify(c)})`);
      await T.close(); }
  },
  // the recorded sounds (public/audio) load after the first tap and take the recipes' place, and the recorded music
  // takes over from the generative score; with every sound file failing, the game keeps its own sound and plays on
  async sound() {
    const tap = async (page) => { const [x, y] = await page.evaluate(() => { const r = document.getElementById('btnPlay').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); await page.mouse.click(x, y); }; // a real click: the browser lets sound start
    { const { page, errs } = await open();
      await tap(page);
      await page.waitForFunction(() => { const S = window.__dbg.sfx(); return S.recP && S.recorded.size === S.recP.size; }, { timeout: 180000 });
      await page.waitForFunction(() => { const S = window.__dbg.sfx(); return S.score && S.score.on && !S.music; }, { timeout: 180000 });
      const r = await page.evaluate(async () => {
        const D = window.__dbg, S = D.sfx(); D.calm(); D.step(30);
        const v0 = S.voices.length; S.shot('pistol'); const coin = S.rec('ui_coin'); S.pickup(); S.door(true); S.flame(); S.wave();
        return { n: S.recorded.size, ctx: S.ctx.state, pistol: S.bank.get('shot_pistol')[0].sampleRate, groan: S.bank.get('z_groan').length, rain: !!S.bank.get('rain_loop'),
          track: S.score.cur && S.score.cur.name, wind: S.amb && S.amb.wind.rec, flame: S.fl && S.fl.rec, coin, voices: S.voices.length - v0, mb: S.bankBytes() / 1048576 };
      });
      check(r.n >= 90 && r.pistol === 32000 && r.groan === 4 && r.rain, `sound: ${r.n} recorded sounds load after the first tap and replace the recipes (the pistol at ${r.pistol} Hz, ${r.groan} groans)`);
      check(/^music_/.test(r.track || '') && r.wind && r.flame && r.coin && r.voices >= 4, `sound: the recorded music (${r.track}), wind, flame and interface sounds play (${r.voices} voices from 6 calls)`);
      check(r.mb < 12, `sound: the decoded bank stays under 12 MB (${r.mb.toFixed(1)} MB)`);
      check(!errs.length, `sound: no page errors${errs.length ? `: ${errs[0]}` : ''}`);
      await page.close(); }
    { const { page, errs } = await open({ block: /\/audio\/[^/]+\.mp3$/ });
      await tap(page);
      await page.waitForFunction(() => { const S = window.__dbg.sfx(); return S.recP && !S.baking && S.bank.size > 0 && S.score && S.score.dead; }, { timeout: 180000 });
      const r = await page.evaluate(() => {
        const D = window.__dbg, S = D.sfx(); D.calm(); D.step(30);
        const v0 = S.voices.length; S.shot('pistol'); const coin = S.rec('ui_coin'); S.coin(); S.pickup(); S.door(false); S.flame();
        D.player.maxHp = D.player.hp = 1e9; D.wave(2); for (let i = 0; i < 300; i++) D.step(1);
        return { n: S.recorded.size, bank: S.bank.size, pistol: S.bank.get('shot_pistol')[0].sampleRate, music: !!S.music, wind: S.amb && S.amb.wind.rec, coin, voices: S.voices.length >= v0, state: D.state };
      });
      check(r.n === 0 && r.bank >= 61 && r.pistol === 24000, `sound: with every file failing, all ${r.bank} recipes are baked as before (the pistol at ${r.pistol} Hz)`);
      check(r.music && r.wind === false && r.coin === false && r.state === 'play', 'sound: ...and the generative music, live wind and interface tones play, and the game goes on');
      check(!errs.length, `sound: no page errors without the sound files${errs.length ? `: ${errs[0]}` : ''}`);
      await page.close(); }
  },
};

// E2E_RETRY=1 (CI): a scenario with a failed check runs once more. Passing the second time, it counts as passed but
// is listed as FLAKY with the checks that failed first, so a check that fails now and then is seen, not hidden.
const only = process.argv.slice(2), RETRY = +process.env.E2E_RETRY || 0, flaky = [];
try {
  for (const [name, fn] of Object.entries(scenarios)) {
    if (only.length && !only.includes(name)) continue;
    for (let tries = 0, first = []; ; tries++) {
      const f0 = fails, n0 = failed.length, t0 = Date.now();
      try { await fn(); } catch (e) { check(false, `${name}: ${e.message}`); }
      console.log(`     ${name} in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
      if (fails === f0) { if (tries) flaky.push(`${name} (failed first: ${first.join(' | ')})`); break; }
      if (tries >= RETRY) break;
      first = failed.slice(n0); fails = f0; console.log(`RETRY ${name}: ${first.length} check(s) failed; running it once more`);
    }
  }
} finally {
  await browser.close(); server.kill();
}
for (const f of flaky) console.log(`FLAKY ${f}`);
console.log(fails ? `\n${fails} browser check(s) failed` : `\nall browser checks passed${flaky.length ? ` (${flaky.length} only on a second try)` : ''}`);
process.exit(fails ? 1 : 0);

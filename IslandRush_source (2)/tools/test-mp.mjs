// End-to-end check of the private-room room server: run with `node tools/test-mp.mjs`
// It starts server/ko-server.mjs on a test port in fast mode, then plays full matches with WebSocket clients.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import WebSocket from 'ws';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 8899;
const URL = `ws://127.0.0.1:${PORT}`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function startServer() {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['server/ko-server.mjs'], {
      cwd: ROOT,
      env: { ...process.env, PORT: String(PORT), HOST: '127.0.0.1', KO_FAST: '1', KO_SPEED: '25', KO_FAST_TIMEOUT: '8' },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let out = '';
    const onData = (d) => { out += d.toString(); if (/room server on/.test(out)) { child.stdout.off('data', onData); resolve(child); } };
    child.stdout.on('data', onData);
    child.stderr.on('data', (d) => process.stderr.write(`[server] ${d}`));
    child.on('exit', (code) => { if (!/room server on/.test(out)) reject(new Error(`server exited with ${code}: ${out}`)); });
    setTimeout(() => reject(new Error('server did not start')), 8000);
  });
}

class Client {
  constructor(label) {
    this.label = label;
    this.msgs = []; this.consumed = new Set(); this.listeners = [];
    this.ws = new WebSocket(URL);
    this.ws.on('message', (d) => {
      let m; try { m = JSON.parse(d.toString()); } catch (e) { return; }
      this.msgs.push(m);
      for (const f of this.listeners.slice()) f();
    });
    this.ws.on('error', () => {});
  }
  open() {
    return new Promise((res, rej) => {
      if (this.ws.readyState === 1) { res(); return; }
      this.ws.once('open', res); this.ws.once('error', rej);
    });
  }
  send(m) { this.ws.send(JSON.stringify(m)); }
  wait(pred, ms = 30000) {
    return new Promise((resolve, reject) => {
      let done = false;
      const scan = () => {
        if (done) return;
        for (let i = 0; i < this.msgs.length; i++) {
          if (this.consumed.has(i)) continue;
          if (pred(this.msgs[i])) {
            done = true; this.consumed.add(i); cleanup(); resolve(this.msgs[i]); return;
          }
        }
      };
      const timer = setTimeout(() => { if (done) return; done = true; cleanup(); reject(new Error(`timeout: ${this.label}`)); }, ms);
      const cleanup = () => { clearTimeout(timer); this.listeners = this.listeners.filter((f) => f !== scan); };
      this.listeners.push(scan);
      scan();
    });
  }
  close() { try { this.ws.close(); } catch (e) { /* ignore */ } }
  terminate() { try { this.ws.terminate(); } catch (e) { /* ignore */ } }
}

async function connect(label) {
  const c = new Client(label);
  await c.open();
  return c;
}
// one client creates or joins; resolves after the joined message
async function enterRoom(c, kind, info, code) {
  const joined = c.wait((m) => m.t === 'joined' || m.t === 'error');
  c.send({ t: kind, ...info, code });
  const m = await joined;
  assert.equal(m.t, 'joined', `${c.label} ${kind}: ${m.msg || ''}`);
  return m;
}
// hold "run forward" and tap jump now and then to exercise the input path
function drive(c, stopAfter) {
  let k = 0;
  const t = setInterval(() => {
    if (c.ws.readyState !== 1) return;
    k++;
    c.send({ t: 'i', x: 0, z: 1, j: k % 20 === 10, d: k % 47 === 30 });
  }, 30);
  return () => clearInterval(t);
}
const info = (name) => ({ name, animal: 'tiger', color: 0x2e86de });

const health = async () => (await fetch(`http://127.0.0.1:${PORT}/health`)).json();

async function main() {
  const server = await startServer();
  const clients = [];
  try {
    assert.deepEqual(await health(), { ok: true, rooms: 0 });

    // ---- 1. create, join by code, errors
    const A = await connect('A'); clients.push(A);
    const B = await connect('B'); clients.push(B);
    const C = await connect('C'); clients.push(C);
    const ja = await enterRoom(A, 'create', info('Alice'));
    assert.equal(ja.seat, 0); assert.equal(ja.code.length, 4);
    const roomA = await A.wait((m) => m.t === 'room');
    assert.equal(roomA.phase, 'lobby'); assert.equal(roomA.players.length, 1); assert.equal(roomA.bots, 11);

    const bad = C.wait((m) => m.t === 'error');
    C.send({ t: 'join', code: 'ZZZZ', ...info('Carol') });
    assert.match((await bad).msg, /Room not found/);

    const jb = await enterRoom(B, 'join', info('Bob'), ja.code.toLowerCase());
    assert.equal(jb.seat, 1);
    const roomB = await B.wait((m) => m.t === 'room' && m.players.length === 2);
    assert.equal(roomB.bots, 10);
    assert.equal(roomB.players[1].name, 'Bob');

    // ---- 2. ready starts round 1 with 2 humans + 10 bots
    const round0A = A.wait((m) => m.t === 'round' && m.round === 0);
    const round0B = B.wait((m) => m.t === 'round' && m.round === 0);
    A.send({ t: 'ready', on: true });
    await sleep(120);
    assert.equal(A.msgs.some((m) => m.t === 'round'), false, 'one ready player does not start the match');
    B.send({ t: 'ready', on: true });
    let [rA, rB] = await Promise.all([round0A, round0B]);
    assert.equal(rA.ents.length, 12); assert.equal(rA.you, 0); assert.equal(rB.you, 1);
    assert.equal(rA.ents.filter((e) => e[4] >= 0).length, 2, 'two human seats in round 1');
    assert.deepEqual(rA.ents.map((e) => e[4]), [0, 1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1]);

    // a late joiner is told the match already started
    const late = C.wait((m) => m.t === 'error');
    C.send({ t: 'join', code: ja.code, ...info('Carol') });
    assert.match((await late).msg, /already started/i);

    // ---- 3. play the whole match: round 1 (12), round 2 (8), final (4)
    const rounds = [rA, rB];
    for (let round = 0; round < 3; round++) {
      const size = [12, 8, 4][round];
      const msgs = rounds;
      assert.equal(msgs[0].ents.length, size, `round ${round + 1} entrant count`);
      const stops = [drive(A), drive(B)];
      const runPs = [A, B].map((c) => c.wait((m) => m.t === 'phase' && m.p === 'run'));
      const endPs = [A, B].map((c) => c.wait((m) => m.t === 'roundEnd' && m.round === round));
      // first snapshot: full racer list and, in the final, tile states
      const snap = await A.wait((m) => m.t === 'snap' && m.rd === round);
      assert.equal(snap.rs.length, size, 'snapshot racer count');
      assert.equal(snap.rs[0].length, 11, 'each racer state has 11 numbers');
      if (round === 2) assert.ok(snap.tl && snap.tl.length > 0, 'final round snapshots carry tile states');
      await Promise.all(runPs);
      const ends = await Promise.all(endPs);
      stops.forEach((s) => s());
      const end = ends[0];
      assert.equal(end.standings.length, size);
      assert.equal(end.standings[0].pos, 1);
      if (round < 2) {
        assert.equal(end.final, false);
        assert.equal(end.qualified.length, [8, 4][round], `round ${round + 1} qualified count`);
        // votes: qualified players vote next, then round 2/3 arrives
        const nextA = A.wait((m) => m.t === 'round' && m.round === round + 1);
        const nextB = B.wait((m) => m.t === 'round' && m.round === round + 1);
        for (const [c, seat] of [[A, 0], [B, 1]]) {
          if (!end.needNext.includes(seat)) continue;
          c.send({ t: 'next' });
          const v = await c.wait((m) => m.t === 'votes' && m.next.includes(seat) && m.needNext.length === end.needNext.length);
          assert.ok(v.next.includes(seat));
        }
        const [na, nb] = await Promise.all([nextA, nextB]);
        assert.equal(na.ents.length, [8, 4][round]);
        assert.equal(nb.ents.length, [8, 4][round]);
        assert.equal(na.you, end.needNext.includes(0) ? 0 : -1, 'my racer id is kept between rounds');
        assert.equal(nb.you, end.needNext.includes(1) ? 1 : -1);
        rounds[0] = na; rounds[1] = nb;
      } else {
        assert.equal(end.final, true);
        assert.equal(end.qualified.length, 1);
        assert.ok(end.winner && typeof end.winner.name === 'string');
        assert.ok(end.winner.seat === 0 || end.winner.seat === 1 || end.winner.seat === -1);
      }
    }

    // ---- 4. rematch: both connected players vote, a fresh match starts in the same room
    const reA = A.wait((m) => m.t === 'round' && m.round === 0);
    const reB = B.wait((m) => m.t === 'round' && m.round === 0);
    A.send({ t: 'rematch' });
    await sleep(100);
    assert.equal(A.msgs.filter((m) => m.t === 'round' && m.round === 0).length, 1, 'one rematch vote does not restart the match');
    B.send({ t: 'rematch' });
    const [ra2, rb2] = await Promise.all([reA, reB]);
    assert.equal(ra2.ents.length, 12); assert.equal(ra2.you, 0); assert.equal(rb2.you, 1);

    // ---- 5. a player drops mid-round: a bot takes over, the other player can finish alone
    for (const c of [A, B]) c.send({ t: 'leave' });
    await sleep(150);
    for (const c of [A, B]) c.close();
    await sleep(200);
    assert.equal((await health()).rooms, 0, 'empty room is removed');

    const D = await connect('D'); clients.push(D);
    const E = await connect('E'); clients.push(E);
    const jd = await enterRoom(D, 'create', info('Dan'));
    await enterRoom(E, 'join', info('Eve'), jd.code);
    const d0 = D.wait((m) => m.t === 'round' && m.round === 0);
    const e0 = E.wait((m) => m.t === 'round' && m.round === 0);
    D.send({ t: 'ready', on: true }); E.send({ t: 'ready', on: true });
    await Promise.all([d0, e0]);
    const dStop = drive(D);
    await D.wait((m) => m.t === 'phase' && m.p === 'run');
    const snap0 = await D.wait((m) => m.t === 'snap' && m.rd === 0);
    const z0 = snap0.rs[0][2];
    const snapM = await D.wait((m) => m.t === 'snap' && m.rd === 0 && m.tm >= 2);
    assert.ok(snapM.rs[0][2] > z0 + 0.5, 'held input moves the player racer forward');
    // Eve drops while the round is running
    E.terminate();
    let round = 0;
    let msg = await D.wait((m) => m.t === 'roundEnd' && m.round === 0);
    assert.equal(msg.standings.length, 12);
    assert.equal(msg.standings.some((s) => s.seat === 1), false, 'dropped player has no human seat left');
    assert.equal(msg.standings.some((s) => s.id === 1 && s.seat === -1), true, 'dropped player seat is a bot now');
    while (round < 2) {
      const nextRound = D.wait((m) => m.t === 'round' && m.round === round + 1);
      if (msg.needNext.includes(0)) D.send({ t: 'next' });
      const r = await nextRound;
      round++;
      assert.equal(r.ents.length, round === 1 ? 8 : 4);
      msg = await D.wait((m) => m.t === 'roundEnd' && m.round === round);
    }
    dStop();
    if (round === 2) {
      // final reached
      assert.equal(msg.final, true);
      const reD = D.wait((m) => m.t === 'round' && m.round === 0);
      D.send({ t: 'rematch' });
      const rr = await reD;
      assert.equal(rr.ents.length, 12); assert.equal(rr.you, 0);
      assert.equal(rr.ents.filter((e) => e[4] >= 0).length, 1, 'only the connected player is human');
    }
    D.send({ t: 'leave' });
    await sleep(150);
    D.close(); E.close();
    await sleep(200);
    assert.equal((await health()).rooms, 0, 'room removed after the last player leaves');

    // ---- 6. room is full at 4 players; bad names and animals are cleaned
    const four = [];
    for (let i = 0; i < 4; i++) { const c = await connect(`P${i}`); four.push(c); clients.push(c); }
    const j0 = await enterRoom(four[0], 'create', { name: '<b>Bad</b>\u0007Name that is far too long', animal: 'dragon', color: 1e9 });
    const r0 = await four[0].wait((m) => m.t === 'room');
    assert.ok(r0.players[0].name.length <= 16 && !/[<>]/.test(r0.players[0].name), 'name is cleaned');
    assert.equal(r0.players[0].animal, 'tiger', 'unknown animal falls back to tiger');
    assert.equal(r0.players[0].color, 0x2e86de, 'bad color falls back to default');
    for (let i = 1; i < 4; i++) await enterRoom(four[i], 'join', info(`P${i}`), j0.code);
    const F = await connect('F'); clients.push(F);
    const full = F.wait((m) => m.t === 'error');
    F.send({ t: 'join', code: j0.code, ...info('Finn') });
    assert.match((await full).msg, /full/i);
    F.close();
    for (const c of four) { c.send({ t: 'leave' }); c.close(); }
    await sleep(250);
    assert.equal((await health()).rooms, 0);

    console.log('all multiplayer checks passed');
  } finally {
    for (const c of clients) c.terminate();
    server.kill();
  }
}

main().catch((e) => { console.error(e); process.exit(1); });

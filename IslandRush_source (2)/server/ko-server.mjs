// Island Knockout private-room server prototype.
// Run: node server/ko-server.mjs
// Environment:
//   PORT   (8787)      port to listen on
//   HOST   (127.0.0.1) address to bind; use 0.0.0.0 to let other computers connect
//   KO_FAST=1          short intro/count/result timers and a short race time limit (tests)
//   KO_SPEED (1..50)   simulation fast-forward for tests
//   KO_FAST_TIMEOUT    race time limit in seconds when KO_FAST=1 (default 6)
//
// The server owns the match: it runs the same pure-JS simulation as the game (src/knockout/kosim.js),
// takes only player input from clients, and sends snapshots 30 times a second.
import http from 'node:http';
import { WebSocketServer } from 'ws';
import { KORound, rng, BOT_NAMES, BOT_ANIMALS, BOT_COLORS, KO } from '../src/knockout/kosim.js';
import { ROUNDS } from '../src/knockout/courses.js';

const PORT = +(process.env.PORT || 8787);
const HOST = process.env.HOST || '127.0.0.1';
const FAST = process.env.KO_FAST === '1';
const SPEED = Math.max(1, Math.min(50, +(process.env.KO_SPEED || 1)));
const INTRO_S = FAST ? 0.15 : 2.3;
const COUNT_S = FAST ? 0.15 : 2.25;
const END_S = FAST ? 0.1 : 1.4;
const RESULT_S = FAST ? 2.2 : 6;
const FAST_TIMEOUT = Math.max(1, +(process.env.KO_FAST_TIMEOUT || 6));
const STEP = 1 / 120;
const MAX_SEATS = 4;
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const ANIMALS = new Set(['tiger', 'fox', 'monkey', 'rhino', 'panda', 'penguin', 'lion']);
const MAX_MSG = 512;

const rooms = new Map();
let nextConn = 1;
const rand = rng(((Date.now() & 0xffffffff) ^ (Math.random() * 0x7fffffff)) >>> 0);

// ---------------------------------------------------------------- small helpers
function send(ws, m) {
  if (!ws || ws.readyState !== 1) return;
  try { ws.send(JSON.stringify(m)); } catch (e) { /* socket closed */ }
}
function broadcast(room, m) { for (const p of room.players) send(p.ws, m); }
function cleanName(v) {
  if (typeof v !== 'string') return 'Player';
  const s = v.replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, 16);
  return s || 'Player';
}
function cleanAnimal(v) { return ANIMALS.has(v) ? v : 'tiger'; }
function cleanColor(v) { return Number.isInteger(v) && v >= 0 && v <= 0xffffff ? v : 0x2e86de; }
function makeCode() {
  let c;
  do {
    c = '';
    for (let i = 0; i < 4; i++) c += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  } while (rooms.has(c));
  return c;
}
// one bot seat: same skill shape as the single-player bots
function botDef() {
  const skill = 0.25 + rand() * 0.65;
  return { skill, patience: 1.5 + rand() * 4 * skill, shortcut: 0.15 + skill * 0.6, reckless: 0.05 + (1 - skill) * 0.25, pace: 0.9 * (0.78 + 0.22 * skill) };
}
function makeBotEntrant(k) {
  const i = k % BOT_NAMES.length;
  return { id: 10 + k, name: BOT_NAMES[i], animal: BOT_ANIMALS[i], color: BOT_COLORS[i], human: false, seat: -1, bot: botDef() };
}
function humanEntrant(p) {
  return { id: p.seat, name: p.name, animal: p.animal, color: p.color, human: true, seat: p.seat, bot: null };
}

// ---------------------------------------------------------------- room messages
function roomState(room) {
  return {
    t: 'room', code: room.code,
    phase: room.stage === 'lobby' ? 'lobby' : room.stage === 'over' ? 'over' : 'playing',
    players: room.players.map((p) => ({ seat: p.seat, name: p.name, animal: p.animal, color: p.color, ready: !!p.ready })),
    bots: room.stage === 'lobby' ? Math.max(0, 12 - room.players.length) : 0,
  };
}
function broadcastRoom(room) { broadcast(room, roomState(room)); }

function checkLobbyStart(room) {
  if (room.stage !== 'lobby' || !room.players.length) return;
  if (room.players.every((p) => p.ready)) startMatch(room);
}

// ---------------------------------------------------------------- match flow
function startMatch(room) {
  room.matchSeed = ((Math.random() * 100000) | 0) + 1;
  room.nextEntrants = null;
  room.votesNext = new Set(); room.votesRematch = new Set();
  const ents = room.players.slice().sort((a, b) => a.seat - b.seat).map(humanEntrant);
  let k = 0;
  while (ents.length < 12) ents.push(makeBotEntrant(k++));
  startRound(room, 0, ents);
}

function startRound(room, i, entrants) {
  const course = ROUNDS[i]();
  if (FAST && course.timeout) course.timeout = FAST_TIMEOUT;
  const seed = (room.matchSeed * 7 + i * 101) >>> 0;
  const list = entrants.map((e) => (e.human ? { ...e, bot: null } : { ...e, bot: { ...e.bot, pace: (e.bot && e.bot.pace) || 1 } }));
  room.round = i; room.entrants = entrants; room.course = course;
  room.sim = new KORound(course, list, { seed });
  room.sim.started = false;
  room.stage = 'intro'; room.stageT = 0; room.acc = 0; room.snapT = 0;
  room.inputs = new Map(); room.pendingEv = [];
  room.votesNext = new Set(); room.votesRematch = new Set();
  room.nextEntrants = null;
  for (const p of room.players) {
    const mine = entrants.find((e) => e.human && e.seat === p.seat);
    send(p.ws, {
      t: 'round', round: i, seed, timeout: course.timeout || 0, phase: 'intro',
      ents: entrants.map((e) => [e.id, e.name, e.animal, e.color, e.human ? e.seat : -1]),
      you: mine ? mine.id : -1,
    });
  }
}

function goNext(room) {
  if (room.stage !== 'result' || !room.nextEntrants) return;
  const ents = room.nextEntrants; room.nextEntrants = null;
  startRound(room, room.round + 1, ents);
}

// ---------------------------------------------------------------- votes (next round / rematch)
function refreshVotes(room) {
  if (!room.players.length) return;
  if (room.stage === 'result' && room.nextEntrants) {
    const needNext = room.players.filter((p) => room.nextEntrants.some((e) => e.human && e.seat === p.seat)).map((p) => p.seat);
    const next = [...room.votesNext].filter((s) => needNext.includes(s));
    room.votesNext = new Set(next);
    broadcast(room, { t: 'votes', next, rematch: [], needNext, needRematch: [] });
    if (needNext.length && next.length >= needNext.length) goNext(room);
  } else if (room.stage === 'over') {
    const needRematch = room.players.map((p) => p.seat);
    const rematch = [...room.votesRematch].filter((s) => needRematch.includes(s));
    room.votesRematch = new Set(rematch);
    broadcast(room, { t: 'votes', next: [], rematch, needNext: [], needRematch });
    if (needRematch.length && rematch.length >= needRematch.length) startMatch(room);
  }
}

function endRound(room) {
  const sim = room.sim, course = room.course;
  if (!sim || !sim.over) return;
  const final = course.kind === 'survival';
  const qualifiedIds = sim.qualified.map((r) => r.id);
  const seatOf = (r) => { const e = room.entrants.find((x) => x.id === r.id); return e && e.human ? e.seat : -1; };
  const standings = sim.standings.map((r, i) => ({ pos: i + 1, id: r.id, name: r.name, color: r.color, seat: seatOf(r), q: qualifiedIds.includes(r.id) }));
  const w = sim.winner;
  const winner = w ? { id: w.id, name: w.name, color: w.color, seat: seatOf(w) } : null;
  let nextEnts = null;
  if (!final) {
    nextEnts = [];
    for (const r of sim.qualified) {
      const e = room.entrants.find((x) => x.id === r.id);
      if (e) nextEnts.push({ ...e, bot: e.bot ? { ...e.bot } : null });
    }
  }
  room.nextEntrants = nextEnts;
  room.votesNext = new Set(); room.votesRematch = new Set();
  room.stage = final ? 'over' : 'result'; room.stageT = 0;
  const needNext = final ? [] : room.players.filter((p) => nextEnts.some((e) => e.human && e.seat === p.seat)).map((p) => p.seat);
  const needRematch = final ? room.players.map((p) => p.seat) : [];
  const payload = { t: 'roundEnd', round: room.round, final, why: sim.why, standings, qualified: qualifiedIds, winner, tie: !!sim.tie, next: final ? null : room.round + 1, needNext, needRematch };
  for (const p of room.players) send(p.ws, payload);
  refreshVotes(room);
}

// ---------------------------------------------------------------- simulation tick
function applyInputs(room, now) {
  for (const r of room.sim.racers) {
    if (!r.human) continue;
    const inp = room.inputs.get(r.seat);
    if (!inp || now - inp.at > 600 || r.out || r.finished) {
      r.input.mx = 0; r.input.mz = 0; r.input.jump = false; r.input.dive = false;
    } else {
      r.input.mx = inp.x; r.input.mz = inp.z; r.input.jump = inp.j; r.input.dive = inp.d;
    }
  }
}

const KEEP = new Set(['jump', 'dive', 'land', 'knock', 'bump', 'splash', 'blast', 'geyserBlow', 'tileDrop', 'qualify', 'out']);
function collectEvents(room, list) {
  const sim = room.sim;
  for (const e of list) {
    if (!KEEP.has(e.type)) continue;
    if (e.type === 'out' && sim.c.kind !== 'survival') continue;
    const o = { type: e.type };
    if (e.r) o.r = e.r.idx;
    if (e.c) o.c = e.c.id;
    if (e.g) o.g = e.g.id;
    if (e.place !== undefined) o.place = e.place;
    if (e.late) o.late = true;
    if (e.air !== undefined) o.air = e.air;
    room.pendingEv.push(o);
  }
  if (room.pendingEv.length > 90) room.pendingEv.splice(0, room.pendingEv.length - 90);
}

function packRacer(r) {
  return [
    Math.round(r.x * 100) / 100, Math.round(r.y * 100) / 100, Math.round(r.z * 100) / 100,
    Math.round(r.vx * 100) / 100, Math.round(r.vy * 100) / 100, Math.round(r.vz * 100) / 100,
    Math.round(r.facing * 1000) / 1000,
    (r.out ? 1 : 0) | (r.finished ? 2 : 0) | (r.ground ? 4 : 0) | (r.diving ? 8 : 0) | (r.ghost > 0 ? 16 : 0),
    Math.round(r.fallen * 100) / 100, Math.round(r.stun * 100) / 100, Math.round(r.recover * 100) / 100,
  ];
}
function sendSnap(room) {
  const sim = room.sim;
  const m = {
    t: 'snap', rd: room.round, tm: +sim.t.toFixed(3), st: sim.started ? 1 : 0, ov: sim.over ? 1 : 0,
    q: sim.qualified.length, al: sim.racers.reduce((n, r) => n + (r.out ? 0 : 1), 0),
    rs: sim.racers.map(packRacer), tl: [], gs: [],
  };
  for (const c of sim.colliders) if (c.tile) m.tl.push([c.tile.state, +c.tile.t.toFixed(2), c.gone ? 1 : 0]);
  for (const g of sim.geysers) m.gs.push([g.state === 'warn' ? 1 : g.state === 'blow' ? 2 : 0, +g.u.toFixed(2)]);
  if (room.pendingEv.length) { m.ev = room.pendingEv; room.pendingEv = []; }
  broadcast(room, m);
}

function tickRoom(room, dt, now) {
  const sim = room.sim;
  if (room.stage === 'intro') {
    room.stageT += dt;
    if (room.stageT >= INTRO_S) { room.stage = 'count'; room.stageT = 0; broadcast(room, { t: 'phase', p: 'count' }); }
  } else if (room.stage === 'count') {
    room.stageT += dt;
    if (room.stageT >= COUNT_S) {
      room.stage = 'run'; room.stageT = 0; room.snapT = 0;
      sim.started = true; sim.takeEvents();
      broadcast(room, { t: 'phase', p: 'run' });
    }
  } else if (room.stage === 'run') {
    room.acc += dt * SPEED;
    const maxSteps = 32 + SPEED * 6;
    if (room.acc > maxSteps * STEP) room.acc = maxSteps * STEP;
    let n = 0;
    while (room.acc >= STEP && n < maxSteps && !sim.over) {
      applyInputs(room, now);
      sim.update(STEP);
      room.acc -= STEP; n++;
      collectEvents(room, sim.takeEvents());
    }
    if (sim.over) {
      room.stage = 'ending'; room.stageT = 0;
      sendSnap(room);
      return;
    }
    room.snapT += dt;
    if (room.snapT >= 1 / 30) { room.snapT = 0; sendSnap(room); }
  } else if (room.stage === 'ending') {
    room.stageT += dt;
    if (room.stageT >= END_S) endRound(room);
  } else if (room.stage === 'result' && sim) {
    // the same simulation clock stays still while the result card is open
    room.stageT += dt;
    if (room.stageT >= RESULT_S) goNext(room);
  }
}

// ---------------------------------------------------------------- players leaving
function convertSeatToBot(room, seat) {
  const bot = botDef();
  const live = room.stage === 'intro' || room.stage === 'count' || room.stage === 'run';
  const convert = (list) => {
    if (!list) return;
    for (let i = 0; i < list.length; i++) {
      const e = list[i];
      if (!e.human || e.seat !== seat) continue;
      const oldId = e.id;
      list[i] = { ...e, human: false, seat: -1, bot: { ...bot } };
      if (live && room.sim) {
        const r = room.sim.racers.find((x) => x.id === oldId);
        if (r) {
          r.human = false; r.seat = -1;
          r.bot = { ...bot, ni: 1, route: null, holdT: 0, stuckT: 0, lastBest: r.bestZ, think: 0, door: -1, jitter: 0, tgt: null };
        }
      }
    }
  };
  convert(room.entrants);
  convert(room.nextEntrants);
}

function leaveRoom(ws) {
  const p = ws.player; if (!p) return;
  ws.player = null;
  const room = p.room;
  const i = room.players.indexOf(p); if (i >= 0) room.players.splice(i, 1);
  room.inputs.delete(p.seat);
  convertSeatToBot(room, p.seat);
  if (!room.players.length) {
    room.deleted = true; room.sim = null;
    rooms.delete(room.code);
    return;
  }
  broadcastRoom(room);
  if (room.stage === 'lobby') checkLobbyStart(room);
  else if (room.stage === 'result' || room.stage === 'over') refreshVotes(room);
}

// ---------------------------------------------------------------- message handler
function onMessage(ws, m) {
  const p = ws.player;
  if (m.t === 'create' || m.t === 'join') {
    if (p) { send(ws, { t: 'error', msg: 'You are already in a room.' }); return; }
    let room;
    if (m.t === 'create') {
      room = {
        code: makeCode(), players: [], stage: 'lobby', stageT: 0, round: 0, sim: null, course: null,
        entrants: [], nextEntrants: null, inputs: new Map(), pendingEv: [],
        votesNext: new Set(), votesRematch: new Set(), matchSeed: 1,
      };
      rooms.set(room.code, room);
    } else {
      const code = String(m.code || '').trim().toUpperCase().slice(0, 4);
      room = rooms.get(code);
      if (!room) { send(ws, { t: 'error', msg: 'Room not found. Check the code.' }); return; }
      if (room.players.length >= MAX_SEATS) { send(ws, { t: 'error', msg: 'Room is full (4 players).' }); return; }
      if (room.stage !== 'lobby') { send(ws, { t: 'error', msg: 'That match already started.' }); return; }
    }
    const used = new Set(room.players.map((q) => q.seat));
    let seat = 0; while (used.has(seat)) seat++;
    const player = { seat, name: cleanName(m.name), animal: cleanAnimal(m.animal), color: cleanColor(m.color), ready: false, ws, room, id: ws.id };
    ws.player = player; room.players.push(player);
    send(ws, { t: 'joined', code: room.code, seat });
    broadcastRoom(room);
    return;
  }
  if (!p) return;
  const room = p.room;
  if (!room || room.deleted) return;
  if (m.t === 'ready') {
    if (room.stage !== 'lobby') return;
    p.ready = !!m.on;
    broadcastRoom(room);
    checkLobbyStart(room);
  } else if (m.t === 'i') {
    if (room.stage !== 'run' && room.stage !== 'count') return;
    const num = (v) => (typeof v === 'number' && isFinite(v) ? Math.max(-1, Math.min(1, v)) : 0);
    room.inputs.set(p.seat, { x: num(m.x), z: num(m.z), j: !!m.j, d: !!m.d, at: performance.now() });
  } else if (m.t === 'next') {
    if (room.stage !== 'result' || !room.nextEntrants) return;
    if (!room.nextEntrants.some((e) => e.human && e.seat === p.seat)) return;
    room.votesNext.add(p.seat);
    refreshVotes(room);
  } else if (m.t === 'rematch') {
    if (room.stage !== 'over') return;
    room.votesRematch.add(p.seat);
    refreshVotes(room);
  } else if (m.t === 'leave') {
    leaveRoom(ws);
  }
}

// ---------------------------------------------------------------- network
const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/health') {
    res.writeHead(200, { 'content-type': 'application/json', 'access-control-allow-origin': '*' });
    res.end(JSON.stringify({ ok: true, rooms: rooms.size }));
    return;
  }
  res.writeHead(404, { 'content-type': 'text/plain' });
  res.end('Island Knockout room server. Connect with a WebSocket client.');
});
const wss = new WebSocketServer({ server, maxPayload: 2048 });

wss.on('connection', (ws) => {
  ws.id = nextConn++; ws.player = null; ws.alive = true; ws.tokens = 120; ws.tokenT = Date.now();
  ws.on('pong', () => { ws.alive = true; });
  ws.on('message', (data, isBinary) => {
    if (isBinary) return;
    if (!data || data.length > MAX_MSG) return;
    const nowMs = Date.now();
    if (nowMs - ws.tokenT > 1000) { ws.tokenT = nowMs; ws.tokens = 120; }
    if (--ws.tokens < 0) return;
    let m;
    try { m = JSON.parse(data.toString()); } catch (e) { return; }
    if (!m || typeof m.t !== 'string') return;
    try { onMessage(ws, m); } catch (e) { console.error('message error:', e); }
  });
  ws.on('close', () => leaveRoom(ws));
  ws.on('error', () => { try { ws.terminate(); } catch (e) { /* closed */ } });
});

let lastT = performance.now();
setInterval(() => {
  const now = performance.now();
  let dt = (now - lastT) / 1000; lastT = now;
  if (dt <= 0) return;
  if (dt > 0.1) dt = 0.1;
  for (const room of rooms.values()) {
    try { tickRoom(room, dt, now); } catch (e) { console.error('tick error:', e); }
  }
}, 16);

setInterval(() => {
  for (const ws of wss.clients) {
    if (ws.alive === false) { try { ws.terminate(); } catch (e) { /* closed */ } continue; }
    ws.alive = false;
    try { ws.ping(); } catch (e) { /* closed */ }
  }
}, 15000);

server.listen(PORT, HOST, () => {
  console.log(`Island Knockout room server on ws://${HOST}:${PORT} (fast=${FAST ? 1 : 0}, speed=${SPEED})`);
});

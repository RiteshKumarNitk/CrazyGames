// WebSocket link to the Island Knockout room server (server/ko-server.mjs).
// The server address can be set with ?mp=wss://your-server or window.KO_MP_URL before game.js loads.
// With neither, it uses ws(s)://<this host>:8787, which fits local play and a server on the same host.

export function mpUrl() {
  const q = new URLSearchParams(location.search).get('mp');
  if (q) return q;
  if (window.KO_MP_URL) return window.KO_MP_URL;
  const proto = location.protocol === 'https:' ? 'wss://' : 'ws://';
  return `${proto}${location.hostname || '127.0.0.1'}:8787`;
}

export class KoNet {
  constructor() {
    this.ws = null; this.h = {};
    this.code = ''; this.seat = -1; this.inRoom = false; this.phase = 'menu';
    this.intent = false; this.lastInputAt = -1; this.lastInp = { x: 0, z: 0, j: false, d: false };
  }
  on(type, fn) { (this.h[type] = this.h[type] || []).push(fn); return this; }
  off(type, fn) { const a = this.h[type]; if (!a) return; const i = a.indexOf(fn); if (i >= 0) a.splice(i, 1); }
  emit(type, m) {
    const a = this.h[type]; if (!a) return;
    for (const fn of a.slice()) { try { fn(m); } catch (e) { console.error(e); } }
  }
  connect(url) {
    return new Promise((resolve, reject) => {
      let done = false;
      let ws;
      try { ws = new WebSocket(url); } catch (e) { reject(new Error('Bad server address.')); return; }
      this.ws = ws; this.intent = false;
      const timer = setTimeout(() => {
        if (done) return; done = true;
        try { ws.close(); } catch (e) { /* closed */ }
        reject(new Error('The server did not answer.'));
      }, 5000);
      ws.onopen = () => { if (done) return; done = true; clearTimeout(timer); resolve(); };
      ws.onerror = () => {
        if (done) return; done = true; clearTimeout(timer);
        reject(new Error('Cannot reach the room server.'));
      };
      ws.onmessage = (ev) => {
        let m;
        try { m = JSON.parse(ev.data); } catch (e) { return; }
        if (!m || typeof m.t !== 'string') return;
        if (m.t === 'joined') { this.code = m.code; this.seat = m.seat; this.inRoom = true; this.phase = 'lobby'; }
        else if (m.t === 'room') { this.phase = m.phase; if (!m.players || !m.players.length) this.inRoom = false; }
        else if (m.t === 'round') this.phase = 'playing';
        else if (m.t === 'roundEnd') this.phase = m.final ? 'over' : 'result';
        this.emit(m.t, m);
      };
      ws.onclose = () => {
        clearTimeout(timer);
        if (!done) { done = true; reject(new Error('Cannot reach the room server.')); return; }
        this.ws = null; this.inRoom = false;
        if (!this.intent) this.emit('close', {});
      };
    });
  }
  send(m) {
    const ws = this.ws;
    if (!ws || ws.readyState !== 1) return false;
    try { ws.send(JSON.stringify(m)); return true; } catch (e) { return false; }
  }
  enter(kind, info, code) {
    const m = { t: kind, name: info.name, animal: info.animal, color: info.color };
    if (kind === 'join') m.code = code;
    return this.send(m);
  }
  setReady(on) { return this.send({ t: 'ready', on: !!on }); }
  voteNext() { return this.send({ t: 'next' }); }
  voteRematch() { return this.send({ t: 'rematch' }); }
  // Input is in course directions (mx, mz). Sends at most 20 times a second when the stick is held,
  // and at once when a direction or button changes.
  input(x, z, jump, dive, force) {
    const now = performance.now();
    const last = this.lastInp;
    const changed = jump !== last.j || dive !== last.d || Math.abs(x - last.x) > 0.01 || Math.abs(z - last.z) > 0.01;
    if (!force) {
      if (changed) { if (now - this.lastInputAt < 16) return; }
      else if (now - this.lastInputAt < 50) return;
    }
    this.lastInputAt = now;
    last.x = x; last.z = z; last.j = !!jump; last.d = !!dive;
    this.send({ t: 'i', x: +x.toFixed(3), z: +z.toFixed(3), j: !!jump, d: !!dive });
  }
  leave() {
    if (this.inRoom) this.send({ t: 'leave' });
    this.inRoom = false; this.intent = true;
  }
  close() {
    this.intent = true;
    const ws = this.ws; this.ws = null;
    if (ws) { try { ws.close(); } catch (e) { /* closed */ } }
  }
}

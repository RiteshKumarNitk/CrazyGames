// tools/promo: runs in the game page before its scripts (capture.mjs injects it). Two things for a promo capture:
// 1. virtual time: once __V.start() is called, requestAnimationFrame callbacks wait in a queue and performance.now()
//    returns a clock that only __V.tick(ms) moves, so every captured frame is exactly 1/30 s of game time however long
//    the screenshot takes;
// 2. a sound log: every AudioBufferSourceNode start and stop, with its buffer (by id), the virtual time, the playback
//    rate, the product of the gains on its way out, the pan and the bus it reaches (sfx, amb, music).
(() => {
  const realRAF = window.requestAnimationFrame.bind(window);
  const realNow = performance.now.bind(performance);
  const V = (window.__V = { on: false, now: 0, q: [], frame: 0, cap: 0, rec: false, events: [], bufs: new Map(), list: [], raf: realRAF });
  window.requestAnimationFrame = (cb) => { if (!V.on) return realRAF(cb); V.q.push(cb); return V.q.length; };
  performance.now = function () { return V.on ? V.now : realNow(); };
  V.start = () => { if (!V.on) { V.now = realNow(); V.on = true; } };
  V.tick = (ms) => {
    V.now += ms; V.frame++;
    const q = V.q; V.q = [];
    for (const cb of q) { try { cb(V.now); } catch (e) { console.error('[V] frame error', e && e.message); } }
  };
  V.vt = () => V.now / 1000;

  const AN = window.AudioNode.prototype, conn = AN.connect;
  AN.connect = function (d, ...r) { if (d) (this.__outs || (this.__outs = [])).push(d); return conn.call(this, d, ...r); };
  const chain = (n) => {
    let g = 1, pan = 0, bus = null, cur = n;
    for (let hops = 0; cur && hops < 14; hops++) {
      const outs = cur.__outs; if (!outs || !outs.length) break;
      const d = outs[0];
      if (d instanceof GainNode) g *= d.gain.value;
      if (window.StereoPannerNode && d instanceof StereoPannerNode) pan = d.pan.value;
      if (d.__bus && !bus) bus = d.__bus;
      cur = d;
    }
    return { g, pan, bus };
  };
  const S = window.AudioBufferSourceNode.prototype, st = S.start, sp = S.stop;
  S.start = function (when = 0, off = 0, dur) {
    try {
      if (V.rec && this.buffer) {
        let id = V.bufs.get(this.buffer);
        if (!id) { id = V.list.length + 1; V.bufs.set(this.buffer, id); V.list.push(this.buffer); }
        const c = this.context, lead = Math.max(0, (when || 0) - c.currentTime);
        const ev = { id, t: V.cap / 30 + lead, off: off || 0, dur: dur ?? null, loop: !!this.loop, ls: this.loopStart, le: this.loopEnd, rate: this.playbackRate.value, f: V.frame, ...chain(this) };
        this.__ev = ev; V.events.push(ev);
      }
    } catch (e) { /* the log never breaks the sound */ }
    return st.call(this, when, off, dur);
  };
  S.stop = function (when = 0) {
    try { if (this.__ev && this.__ev.stopT == null && V.rec) this.__ev.stopT = V.cap / 30 + Math.max(0, (when || 0) - this.context.currentTime); } catch (e) { /* ignore */ }
    return sp.call(this, when);
  };
  // the PCM of a logged buffer as base64 float32, channel 0
  V.pcm = (id) => {
    const b = V.list[id - 1]; if (!b) return null;
    const d = b.getChannelData(0), u8 = new Uint8Array(d.buffer, d.byteOffset, d.byteLength);
    let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
    return { sr: b.sampleRate, n: d.length, b64: btoa(s) };
  };
})();

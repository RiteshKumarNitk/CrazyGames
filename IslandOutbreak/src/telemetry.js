// Playgama telemetry (the Playgama telemetry guide for agents, and the Bridge's api/analytics page): the game's own
// events go out through bridge.analytics.send, and one performance_sample per ~30 s of active play. The Bridge already
// records the session, game_ready, gameplay_30s and gameplay_60s (time after game_ready, not after Play), ads and
// purchases, so none of those is sent again here. Off Playgama `send` does nothing (see Platform.track in sdk.js).
// Event names never change. What changes (a wave number, a mode) goes in the data, and every field is listed below:
// only these go out, each a number, a boolean or a short word from one of the game's own tables. Never a player
// name, free text, a URL or an error message.
export const TELEMETRY = { window: 30000, minFlush: 10000, targetFps: 60, maxWord: 32 };

const WAVE = ['step_id', 'step_index', 'mode', 'difficulty', 'wave_type'];
export const EVENTS = {
  // the first-run tutorial (TUTORIAL in tips.js): a step done, all done, or Skip
  tutorial_step: ['step_id', 'step_index'],
  tutorial_completed: [],
  tutorial_skipped: ['step_id', 'step_index'],
  // a run starts (Play, Retry or Continue) and how it ended: died, or quit from the pause menu (there is no last wave to win)
  run_started: ['mode', 'difficulty', 'class', 'continued', 'first_run', 'first_zombie'],
  first_kill: ['sec', 'early', 'head'],
  run_ended: ['result', 'mode', 'difficulty', 'wave', 'duration_sec', 'revived'],
  // a wave is the game's level: it starts, is cleared (completed) or the player goes down in it (failed)
  progression_started: WAVE,
  progression_completed: [...WAVE, 'duration_sec'],
  progression_failed: [...WAVE, 'duration_sec', 'phase', 'reason', 'revived'],
  performance_sample: [
    'target_fps', 'window_ms', 'active_ms', 'frame_count', 'fps_avg', 'fps_p10', 'frame_time_p50_ms', 'frame_time_p95_ms',
    'frame_time_p99_ms', 'frame_time_max_ms', 'frames_over_50ms', 'frames_over_100ms', 'frames_over_250ms',
    'frames_over_500ms', 'frames_over_1000ms', 'long_task_count', 'long_task_total_ms', 'long_task_max_ms',
    'webgl_context_loss_count', 'game_version', 'gfx', 'device',
  ],
};

// the data an event may carry: only its listed fields, flat, each a finite number, a boolean or a short word
export function clean(name, data = {}) {
  const keys = EVENTS[name]; if (!keys) return null;
  const out = {};
  for (const k of keys) {
    const v = data[k];
    if (typeof v === 'boolean') out[k] = v;
    else if (typeof v === 'number' && Number.isFinite(v)) out[k] = Math.round(v * 10) / 10;
    else if (typeof v === 'string' && /^[a-z0-9_.+-]+$/i.test(v)) out[k] = v.slice(0, TELEMETRY.maxWord);
  }
  return out;
}

// what kind of wave n is, for wave_type: a wave spec from waves.js, or the break's reason (breakFor) before it
export function waveType(W, why = null) {
  if (W) return W.boss ? 'boss' : W.horde ? 'horde' : W.night ? 'night' : 'normal';
  return why === 'boss' || why === 'horde' || why === 'night' ? why : 'normal';
}

// one performance_sample from the frame times (ms) of active, visible play; o: window_ms, version, extra fields
export function perfSample(frames, o = {}) {
  const n = frames.length; if (!n) return null;
  const s = Float64Array.from(frames).sort();
  const q = (p) => s[Math.min(n - 1, Math.max(0, Math.ceil(p * n) - 1))]; // nearest rank
  let sum = 0; const over = { 50: 0, 100: 0, 250: 0, 500: 0, 1000: 0 };
  for (const f of frames) { sum += f; for (const t in over) if (f > +t) over[t]++; }
  const r1 = (v) => Math.round(v * 10) / 10;
  const S = {
    target_fps: TELEMETRY.targetFps, window_ms: Math.round(o.window_ms ?? sum), active_ms: Math.round(sum), frame_count: n,
    fps_avg: r1((1000 * n) / Math.max(1e-3, sum)),
    fps_p10: r1(1000 / Math.max(1e-3, q(0.9))), // the 10th percentile of fps is the 90th of frame time
    frame_time_p50_ms: r1(q(0.5)), frame_time_p95_ms: r1(q(0.95)), frame_time_p99_ms: r1(q(0.99)), frame_time_max_ms: r1(s[n - 1]),
    frames_over_50ms: over[50], frames_over_100ms: over[100], frames_over_250ms: over[250], frames_over_500ms: over[500], frames_over_1000ms: over[1000],
  };
  if (o.version) S.game_version = o.version;
  return Object.assign(S, o.extra || {});
}

// The game calls event() at its key steps and frame() on every animation frame. send(name, data) is the transport
// (Platform.track); nothing is sent while `on` is false (the attract demo).
export class Telemetry {
  constructor(send, { version = '', extra = null, now = () => performance.now() } = {}) {
    this.send = send; this.version = version; this.extra = extra; this.now = now; this.on = true;
    this.frames = []; this.act = 0; this.t0 = 0; this.skip = true; this.longTasks = null; this.lost = 0;
  }
  event(name, data) {
    if (!this.on) return false;
    const d = clean(name, data); if (!d) return false;
    try { this.send(name, d); } catch (e) { /* telemetry never breaks the game */ }
    return true;
  }
  // ms: this frame's real length; active: play is on screen (not paused, a menu or a background tab). The first frame
  // after any inactive stretch is dropped, so a pause, a card pick or a hidden tab never counts as a frozen frame.
  frame(ms, active) {
    if (!this.on) return;
    if (!active) { this.skip = true; return; }
    if (!(ms > 0) || !Number.isFinite(ms)) return; // a step clamped at 0 (the clock set from a click) is no frame
    if (this.skip) { this.skip = false; return; }
    if (!this.frames.length) { this.t0 = this.now() - ms; if (this.longTasks) this.longTasks = { n: 0, total: 0, max: 0 }; }
    this.frames.push(ms); this.act += ms;
    if (this.act >= TELEMETRY.window) this.flush();
  }
  gap() { this.skip = true; } // the page was hidden: the next frame's time includes the gap
  // a run ends or the player leaves play: send what was measured, if there is enough of it
  flush(force = false) {
    const n = this.frames.length; if (!n) return null;
    if (!force && this.act < TELEMETRY.minFlush) return null; // too little play: kept for the next window
    // a lost WebGL context is counted from the last sample on (it may come during a pause), long tasks only inside the window
    const extra = { ...(this.extra ? this.extra() : {}), webgl_context_loss_count: this.lost };
    if (this.longTasks) Object.assign(extra, { long_task_count: this.longTasks.n, long_task_total_ms: Math.round(this.longTasks.total), long_task_max_ms: Math.round(this.longTasks.max) });
    const S = perfSample(this.frames, { window_ms: this.now() - this.t0, version: this.version, extra });
    this.frames = []; this.act = 0; this.lost = 0; if (this.longTasks) this.longTasks = { n: 0, total: 0, max: 0 };
    this.event('performance_sample', S);
    return S;
  }
  // the browser reports long tasks (PerformanceObserver 'longtask'): counted only inside a measured window
  watchLongTasks() { this.longTasks = { n: 0, total: 0, max: 0 }; }
  longTask(ms) { if (!this.longTasks || !this.frames.length) return; const L = this.longTasks; L.n++; L.total += ms; L.max = Math.max(L.max, ms); }
  contextLost() { this.lost++; }
}

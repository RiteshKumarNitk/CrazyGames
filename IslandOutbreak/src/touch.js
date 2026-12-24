// Phone and tablet controls: a virtual joystick on the left, drag anywhere else to look, and action buttons on
// the right (fire, aim, reload, jump, sprint, grenade, switch gun, melee, dodge roll, door use and lock, pause), and
// buttons that show only when they can be used (build a barricade in the break, throw a flare, the flashlight). Built on Touch
// Events, so any number of fingers work at once: each finger is tracked by its identifier and owns one control.
// Buttons swallow their own touches, so pressing one never turns the camera; the fire button is the exception
// that FPS players expect: dragging on it aims while it fires.
//
// The game reads: move { x, y } (-1..1, y forward), sprint, takeLook() (pixels dragged since last frame),
// held.fire / held.jump / held.use, and gets taps through onTap(name).

// stick: offset from the centre (px) -> direction and strength, with a dead zone and a smooth ramp after it
export function stickVector(dx, dy, radius, dead = 0.14) {
  const d = Math.hypot(dx, dy), k = Math.min(1, d / radius);
  if (k <= dead || d < 1e-6) return { x: 0, y: 0, mag: 0 };
  const m = (k - dead) / (1 - dead), s = m / d; // strength rises from 0 at the dead zone to 1 at the rim
  return { x: dx * s, y: -dy * s, mag: m };
}
// how many pixels of drag turn the view, by mode: third person turns a little faster (the target is further
// away), aiming slows it by the zoom, like the mouse does
export function lookScale(sens, view, zoomK = 1) { return 0.0052 * sens * (view === 'third' ? 1.15 : 1) * zoomK; }

export const LAYOUT_DEFAULTS = { size: 1, opacity: 0.85, left: false, floating: false };
// buttons that act when the finger lifts, still on them: a swipe that happens to start on one turns the camera
// instead (no more grenades thrown by a look swipe that began over the Grenade button)
export const SAFE = new Set(['nade', 'flare', 'build', 'wave']);
export const SLOP = 22; // pixels a finger may move on a safe button and still count as a tap
export const NO_HIDE = new Set(['fire', 'pause', 'use', 'stick', 'wave']); // the layout editor never hides these
// the stick: a thumb that lands further than recenter x its radius from it gets the stick right under it (no lurch
// to full speed in some direction), and a thumb that slides past follow x the radius pulls the stick along, so
// turning back is quick
export const STICK = { recenter: 1.5, follow: 1.25 };
// save.tPos: { [button or 'stick']: { x, y (centre, 0..1 of the screen, for the right-handed layout), s (size), hide } }
export function cleanPos(P) {
  const out = {}; if (!P || typeof P !== 'object') return out;
  for (const k of Object.keys(P)) {
    const v = P[k]; if (!v || typeof v !== 'object' || (k !== 'stick' && !BUTTONS.some((b) => b[0] === k))) continue;
    const o = {};
    if (Number.isFinite(v.x) && Number.isFinite(v.y)) { o.x = Math.min(0.97, Math.max(0.03, v.x)); o.y = Math.min(0.97, Math.max(0.05, v.y)); }
    if (Number.isFinite(v.s)) o.s = Math.min(1.6, Math.max(0.6, v.s));
    if (v.hide === true && !NO_HIDE.has(k)) o.hide = true;
    if (Object.keys(o).length) out[k] = o;
  }
  return out;
}
export const buttonLabel = (n) => (n === 'stick' ? 'Joystick' : (BUTTONS.find((b) => b[0] === n) || [n, n])[1]);
const BUTTONS = [
  // name, label, hold (true: down/up both matter), class
  ['fire', 'Fire', true, 'big'], ['aim', 'Aim', false, ''], ['reload', 'Reload', false, ''], ['jump', 'Jump', true, ''],
  ['nade', 'Grenade', false, 'sm'], ['swap', 'Switch', false, 'sm'], ['sprint', 'Sprint', false, 'sm'],
  ['melee', 'Melee', false, 'sm'], ['roll', 'Roll', false, 'sm'],
  ['use', 'Use', true, 'ctx'], ['lock', 'Lock', false, 'ctx'], ['pause', 'Pause', false, 'top'],
  ['build', 'Build', false, 'ctx'], ['flare', 'Flare', false, 'ctx'], ['light', 'Light', false, 'ctx'],
  ['wave', 'Start wave', false, 'ctx'],
];

export class TouchControls {
  // root: the element that holds the controls; icons: { name: svg }; onTap(name): a button was tapped
  constructor(root, icons, onTap) {
    this.root = root; this.onTap = onTap;
    this.move = { x: 0, y: 0, mag: 0 }; this.sprintOn = false; this.held = {}; this.lookX = 0; this.lookY = 0;
    this.stick = null; this.looks = new Map(); this.layout = { ...LAYOUT_DEFAULTS }; this.enabled = false;
    this.pos = {}; this.editing = false; this.sel = null; this.onEdit = null; // the layout editor
    root.innerHTML = `<div class="tStick" id="tStick"><i class="tKnob"></i></div>${BUTTONS.map(([n, l, , c]) => `<button class="tBtn ${c}" data-t="${n}" aria-label="${l}">${icons[n] || ''}<span>${l}</span></button>`).join('')}`;
    this.base = root.querySelector('#tStick'); this.knob = this.base.firstChild;
    this.btn = {}; for (const b of root.querySelectorAll('.tBtn')) this.btn[b.dataset.t] = b;
    this.hold = new Set(BUTTONS.filter((x) => x[2]).map((x) => x[0]));
    this.fingers = new Map(); // touch identifier -> { kind: 'stick' | 'look' | 'btn', name }
    // Touch Events (iOS Safari and WKWebView, Android): every finger is a Touch with its own identifier,
    // and its moves and its end always come back to the element it started on, so one listener does all
    root.addEventListener('touchstart', (e) => { if (!this.enabled && !this.editing) return; e.preventDefault(); for (const t of e.changedTouches) (this.editing ? this.editDown(t) : this.down(t)); }, { passive: false });
    root.addEventListener('touchmove', (e) => { e.preventDefault(); for (const t of e.changedTouches) this.moveT(t); }, { passive: false });
    const end = (e) => { for (const t of e.changedTouches) this.up(t); };
    root.addEventListener('touchend', end); root.addEventListener('touchcancel', end);
  }
  down(t) {
    const el = document.elementFromPoint(t.clientX, t.clientY), b = el && el.closest && el.closest('.tBtn');
    if (b) { // a button: held ones report down and up; the fire button also drags the view
      const name = b.dataset.t; b.classList.add('down');
      if (SAFE.has(name)) { this.fingers.set(t.identifier, { kind: 'btn', name, b, safe: true, x: t.clientX, y: t.clientY }); return; } // acts on lift
      this.fingers.set(t.identifier, { kind: 'btn', name, b });
      if (this.hold.has(name)) this.held[name] = true;
      if (name === 'fire') this.looks.set(t.identifier, { x: t.clientX, y: t.clientY });
      if (name === 'sprint') { this.sprintOn = !this.sprintOn; b.classList.toggle('on', this.sprintOn); }
      this.onTap(name, true);
      return;
    }
    const W = window.innerWidth, SP = this.pos.stick, sx = SP && SP.x !== undefined ? (this.layout.left ? 1 - SP.x : SP.x) : this.layout.left ? 0.8 : 0.2;
    const inStickSide = sx >= 0.5 ? t.clientX > W * 0.6 : t.clientX < W * 0.4; // the side of the screen the stick is on
    if (!this.stick && inStickSide && t.clientY > window.innerHeight * 0.35) {
      this.base.style.transform = '';
      const r = this.base.getBoundingClientRect(), ox = r.left + r.width / 2, oy = r.top + r.height / 2, R = r.width / 2;
      const under = this.layout.floating || Math.hypot(t.clientX - ox, t.clientY - oy) > R * STICK.recenter;
      this.stick = { id: t.identifier, cx: under ? t.clientX : ox, cy: under ? t.clientY : oy, ox, oy, r: R };
      this.placeBase();
      this.fingers.set(t.identifier, { kind: 'stick' });
      this.base.classList.add('on'); this.stickMove(t);
    } else { this.fingers.set(t.identifier, { kind: 'look' }); this.looks.set(t.identifier, { x: t.clientX, y: t.clientY }); this.onTap('look', true, t.clientX, t.clientY); }
  }
  moveT(t) {
    const F = this.fingers.get(t.identifier);
    if (F && F.kind === 'edit') { this.editMove(t, F); return; }
    if (F && F.safe) { // moved off a safe button: not a tap, the swipe turns the camera from here
      if (Math.hypot(t.clientX - F.x, t.clientY - F.y) > SLOP) { F.b.classList.remove('down'); this.fingers.set(t.identifier, { kind: 'look' }); this.looks.set(t.identifier, { x: t.clientX, y: t.clientY }); }
      return;
    }
    if (this.stick && t.identifier === this.stick.id) this.stickMove(t); else this.drag(t);
  }
  up(t) {
    const F = this.fingers.get(t.identifier); this.fingers.delete(t.identifier); this.looks.delete(t.identifier);
    if (!F) return;
    if (F.kind === 'stick') { this.stick = null; this.move = { x: 0, y: 0, mag: 0 }; this.knob.style.transform = ''; this.base.classList.remove('on'); this.base.style.transform = ''; }
    if (F.kind === 'btn') { F.b.classList.remove('down'); if (F.safe) this.onTap(F.name, true); else if (this.hold.has(F.name)) { this.held[F.name] = false; this.onTap(F.name, false); } }
  }
  // the stick's base drawn where its centre is now (moved under the thumb or pulled along)
  placeBase() { const S = this.stick; this.base.style.transform = S && (S.cx !== S.ox || S.cy !== S.oy) ? `translate(${S.cx - S.ox}px,${S.cy - S.oy}px)` : ''; }
  stickMove(e) {
    const S = this.stick; let dx = e.clientX - S.cx, dy = e.clientY - S.cy, d = Math.hypot(dx, dy);
    if (d > S.r * STICK.follow) { const p = (d - S.r * STICK.follow) / d; S.cx += dx * p; S.cy += dy * p; dx = e.clientX - S.cx; dy = e.clientY - S.cy; d = Math.hypot(dx, dy); this.placeBase(); }
    const k = d > S.r ? S.r / d : 1;
    this.knob.style.transform = `translate(${dx * k}px,${dy * k}px)`;
    this.move = stickVector(dx, dy, S.r);
  }
  drag(e) {
    const L = this.looks.get(e.identifier); if (!L) return;
    this.lookX += e.clientX - L.x; this.lookY += e.clientY - L.y; L.x = e.clientX; L.y = e.clientY;
  }
  // pixels dragged since the last call
  takeLook() { const r = [this.lookX, this.lookY]; this.lookX = this.lookY = 0; return r; }
  // sprinting: the toggle, or the stick pushed right to the rim while going forward
  get sprint() { return (this.sprintOn || this.move.mag > 0.94) && this.move.y > 0.5; }
  // on during a run only; context buttons (door use and lock) show when there is a door
  setEnabled(on) { this.enabled = on; this.root.classList.toggle('on', on); if (!on) this.release(); }
  // use: the Use button without Lock (a bonus cache to open); extra: { build, flare, light, wave } show those buttons
  setContext(door, use = false, extra = null) {
    this.btn.use.classList.toggle('show', !!door || !!use); this.btn.lock.classList.toggle('show', !!door);
    if (extra) for (const k of ['build', 'flare', 'light', 'wave']) this.btn[k].classList.toggle('show', !!extra[k]);
  }
  setLight(on) { this.btn.light.classList.toggle('on', !!on); }
  setAim(on) { this.btn.aim.classList.toggle('on', on); }
  release() { this.stick = null; this.looks.clear(); this.fingers.clear(); this.move = { x: 0, y: 0, mag: 0 }; this.held = {}; this.knob.style.transform = ''; this.base.style.transform = ''; this.base.classList.remove('on'); for (const b of Object.values(this.btn)) b.classList.remove('down'); }
  // { size (0.8..1.3), opacity (0.3..1), left (swap sides), floating (stick appears under the thumb) }
  setLayout(L) {
    this.layout = { ...LAYOUT_DEFAULTS, ...L };
    if (L && L.pos) this.pos = cleanPos(L.pos);
    this.applyPos();
    const s = this.root.style; s.setProperty('--tk', this.layout.size); s.setProperty('--to', this.layout.opacity);
    if (typeof document !== 'undefined' && document.body) document.body.style.setProperty('--tk', this.layout.size); // the prompt above the Use row sizes with the buttons
    this.root.classList.toggle('lefty', !!this.layout.left); this.root.classList.toggle('floating', !!this.layout.floating);
  }
  // the player's own places, sizes and hidden buttons (save.tPos) over the built-in layout
  applyPos() {
    const all = [['stick', this.base], ...Object.entries(this.btn)];
    for (const [name, el] of all) {
      if (!el || !el.style || !el.classList) continue;
      const P = this.pos[name], placed = !!(P && P.x !== undefined);
      el.classList.toggle('custom', placed);
      el.style.left = placed ? `${((this.layout.left ? 1 - P.x : P.x) * 100).toFixed(2)}%` : '';
      el.style.top = placed ? `${(P.y * 100).toFixed(2)}%` : '';
      el.style.scale = P && P.s ? String(P.s) : '';
      el.classList.toggle('hid', !!(P && P.hide));
      el.classList.toggle('sel', this.editing && this.sel === name);
    }
  }
  // ---- the layout editor: every button shows; drag one to move it, then resize or hide the selected one
  startEdit(pos) { this.release(); this.editing = true; this.pos = cleanPos(pos); this.sel = null; this.root.classList.toggle('edit', true); this.applyPos(); }
  stopEdit() { this.editing = false; this.sel = null; this.fingers.clear(); this.root.classList.toggle('edit', false); this.applyPos(); return cleanPos(this.pos); }
  select(name) { this.sel = name; this.applyPos(); if (this.onEdit) this.onEdit(name, this.pos[name] || {}); }
  editDown(t) {
    const el = document.elementFromPoint(t.clientX, t.clientY), b = el && el.closest && el.closest('.tBtn, .tStick');
    if (!b) return;
    const name = b.classList.contains('tStick') ? 'stick' : b.dataset.t, r = b.getBoundingClientRect();
    this.fingers.set(t.identifier, { kind: 'edit', name, dx: t.clientX - (r.left + r.width / 2), dy: t.clientY - (r.top + r.height / 2) });
    this.select(name);
  }
  editMove(t, F) {
    const P = this.pos[F.name] || (this.pos[F.name] = {}), x = (t.clientX - F.dx) / window.innerWidth, y = (t.clientY - F.dy) / window.innerHeight;
    P.x = Math.min(0.97, Math.max(0.03, this.layout.left ? 1 - x : x)); P.y = Math.min(0.97, Math.max(0.05, y));
    this.applyPos(); if (this.onEdit) this.onEdit(F.name, P);
  }
  resize(d) { if (!this.sel) return; const P = this.pos[this.sel] || (this.pos[this.sel] = {}); P.s = Math.round(Math.min(1.6, Math.max(0.6, (P.s || 1) + d)) * 100) / 100; this.select(this.sel); }
  toggleHide() { if (!this.sel || NO_HIDE.has(this.sel)) return false; const P = this.pos[this.sel] || (this.pos[this.sel] = {}); P.hide = !P.hide; this.select(this.sel); return true; }
  resetPos() { this.pos = {}; this.sel = null; this.applyPos(); if (this.onEdit) this.onEdit(null, {}); }
}

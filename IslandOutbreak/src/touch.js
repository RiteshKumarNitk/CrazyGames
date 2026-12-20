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
const BUTTONS = [
  // name, label, hold (true: down/up both matter), class
  ['fire', 'Fire', true, 'big'], ['aim', 'Aim', false, ''], ['reload', 'Reload', false, ''], ['jump', 'Jump', true, ''],
  ['nade', 'Grenade', false, 'sm'], ['swap', 'Switch', false, 'sm'], ['sprint', 'Sprint', false, 'sm'],
  ['melee', 'Melee', false, 'sm'], ['roll', 'Roll', false, 'sm'],
  ['use', 'Use', true, 'ctx'], ['lock', 'Lock', false, 'ctx'], ['pause', 'Pause', false, 'top'],
  ['build', 'Build', false, 'ctx'], ['flare', 'Flare', false, 'ctx'], ['light', 'Light', false, 'ctx'],
];

export class TouchControls {
  // root: the element that holds the controls; icons: { name: svg }; onTap(name): a button was tapped
  constructor(root, icons, onTap) {
    this.root = root; this.onTap = onTap;
    this.move = { x: 0, y: 0, mag: 0 }; this.sprintOn = false; this.held = {}; this.lookX = 0; this.lookY = 0;
    this.stick = null; this.looks = new Map(); this.layout = { ...LAYOUT_DEFAULTS }; this.enabled = false;
    root.innerHTML = `<div class="tStick" id="tStick"><i class="tKnob"></i></div>${BUTTONS.map(([n, l, , c]) => `<button class="tBtn ${c}" data-t="${n}" aria-label="${l}">${icons[n] || ''}<span>${l}</span></button>`).join('')}`;
    this.base = root.querySelector('#tStick'); this.knob = this.base.firstChild;
    this.btn = {}; for (const b of root.querySelectorAll('.tBtn')) this.btn[b.dataset.t] = b;
    this.hold = new Set(BUTTONS.filter((x) => x[2]).map((x) => x[0]));
    this.fingers = new Map(); // touch identifier -> { kind: 'stick' | 'look' | 'btn', name }
    // Touch Events (iOS Safari and WKWebView, Android): every finger is a Touch with its own identifier,
    // and its moves and its end always come back to the element it started on, so one listener does all
    root.addEventListener('touchstart', (e) => { if (!this.enabled) return; e.preventDefault(); for (const t of e.changedTouches) this.down(t); }, { passive: false });
    root.addEventListener('touchmove', (e) => { e.preventDefault(); for (const t of e.changedTouches) this.moveT(t); }, { passive: false });
    const end = (e) => { for (const t of e.changedTouches) this.up(t); };
    root.addEventListener('touchend', end); root.addEventListener('touchcancel', end);
  }
  down(t) {
    const el = document.elementFromPoint(t.clientX, t.clientY), b = el && el.closest && el.closest('.tBtn');
    if (b) { // a button: held ones report down and up; the fire button also drags the view
      const name = b.dataset.t; b.classList.add('down');
      this.fingers.set(t.identifier, { kind: 'btn', name, b });
      if (this.hold.has(name)) this.held[name] = true;
      if (name === 'fire') this.looks.set(t.identifier, { x: t.clientX, y: t.clientY });
      if (name === 'sprint') { this.sprintOn = !this.sprintOn; b.classList.toggle('on', this.sprintOn); }
      this.onTap(name, true);
      return;
    }
    const W = window.innerWidth, inStickSide = this.layout.left ? t.clientX > W * 0.6 : t.clientX < W * 0.4;
    if (!this.stick && inStickSide && t.clientY > window.innerHeight * 0.35) {
      const r = this.base.getBoundingClientRect();
      let cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      if (this.layout.floating) { this.base.style.transform = `translate(${t.clientX - cx}px,${t.clientY - cy}px)`; cx = t.clientX; cy = t.clientY; }
      this.stick = { id: t.identifier, cx, cy, r: r.width / 2 };
      this.fingers.set(t.identifier, { kind: 'stick' });
      this.base.classList.add('on'); this.stickMove(t);
    } else { this.fingers.set(t.identifier, { kind: 'look' }); this.looks.set(t.identifier, { x: t.clientX, y: t.clientY }); this.onTap('look', true, t.clientX, t.clientY); }
  }
  moveT(t) { if (this.stick && t.identifier === this.stick.id) this.stickMove(t); else this.drag(t); }
  up(t) {
    const F = this.fingers.get(t.identifier); this.fingers.delete(t.identifier); this.looks.delete(t.identifier);
    if (!F) return;
    if (F.kind === 'stick') { this.stick = null; this.move = { x: 0, y: 0, mag: 0 }; this.knob.style.transform = ''; this.base.classList.remove('on'); if (this.layout.floating) this.base.style.transform = ''; }
    if (F.kind === 'btn') { F.b.classList.remove('down'); if (this.hold.has(F.name)) { this.held[F.name] = false; this.onTap(F.name, false); } }
  }
  stickMove(e) {
    const S = this.stick, dx = e.clientX - S.cx, dy = e.clientY - S.cy, d = Math.hypot(dx, dy), k = d > S.r ? S.r / d : 1;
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
  // use: the Use button without Lock (a bonus cache to open); extra: { build, flare, light } show those buttons
  setContext(door, use = false, extra = null) {
    this.btn.use.classList.toggle('show', !!door || !!use); this.btn.lock.classList.toggle('show', !!door);
    if (extra) for (const k of ['build', 'flare', 'light']) this.btn[k].classList.toggle('show', !!extra[k]);
  }
  setLight(on) { this.btn.light.classList.toggle('on', !!on); }
  setAim(on) { this.btn.aim.classList.toggle('on', on); }
  release() { this.stick = null; this.looks.clear(); this.fingers.clear(); this.move = { x: 0, y: 0, mag: 0 }; this.held = {}; this.knob.style.transform = ''; this.base.classList.remove('on'); for (const b of Object.values(this.btn)) b.classList.remove('down'); }
  // { size (0.8..1.3), opacity (0.3..1), left (swap sides), floating (stick appears under the thumb) }
  setLayout(L) {
    this.layout = { ...LAYOUT_DEFAULTS, ...L };
    const s = this.root.style; s.setProperty('--tk', this.layout.size); s.setProperty('--to', this.layout.opacity);
    this.root.classList.toggle('lefty', !!this.layout.left); this.root.classList.toggle('floating', !!this.layout.floating);
  }
}

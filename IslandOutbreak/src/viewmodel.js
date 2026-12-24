// First-person weapon view: gloved hands holding the gun in the lower right of the screen, drawn in its own
// small scene after the world (so the gun never clips into walls and keeps its own field of view).
// GunAnimator moves a model's parts (slide, pump, magazine, charging handle, loading shell) for firing and
// reloading; the third-person gun uses one too. Everything here only reads the weapon's state: damage, fire
// rate, reload time and ammo all stay in weapons.js.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { buildGunModel, gunMaterials, flashTexture } from './gunModels.js';
import { outfitColors } from './survivorModel.js';

const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const ease = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
const span = (p, a, b) => ease((p - a) / (b - a));
const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _u = new THREE.Vector3();

// ------------------------------------------------------------------ part animation (shared by first and third person)
export class GunAnimator {
  constructor(M) {
    this.M = M; this.id = M.id; this.info = M.info;
    this.shotT = 9; this.pumpT = 9; this.ejected = true; this.locked = false;
    this.wasReload = false; this.reloadN = 1; this.p = 0;
    this.pose = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 };
    this.left = new THREE.Vector3(); // where the support hand goes, in model space
    this.onEject = null; // (kind) => void: a casing leaves the port
    this.rest = {}; for (const k of ['slide', 'pump', 'mag', 'bolt']) if (M.parts[k]) this.rest[k] = M.parts[k].position.clone();
  }
  // live position of an anchor in model space (parts only slide, they never turn)
  at(name, out) { const a = this.M.anchors[name]; out.copy(a.position); if (a.parent !== this.M.root) out.add(a.parent.position); return out; }
  // the same with the part at rest
  restAt(name, out) { const a = this.M.anchors[name]; out.copy(a.position); for (const k in this.rest) if (this.M.parts[k] === a.parent) out.add(this.rest[k]); return out; }
  fire(ammoLeft) {
    this.shotT = 0; this.ejected = false;
    if (this.id === 'shotgun') this.pumpT = -0.14; // the pump comes after the shot
    if (this.id === 'pistol') this.locked = ammoLeft === 0; // empty: the slide stays back
  }
  eject() { if (!this.ejected) { this.ejected = true; this.onEject && this.onEject(this.id === 'shotgun' ? 'shell' : 'brass'); } }
  update(dt, w) {
    const P = this.M.parts, I = this.info, pose = this.pose;
    this.shotT += dt; this.pumpT += dt;
    pose.x = pose.y = pose.z = pose.rx = pose.ry = pose.rz = 0;
    // reload progress, and how many shells go in (a shotgun loads one at a time)
    const rl = !!(w && w.reloading);
    if (rl && !this.wasReload) this.reloadN = Math.max(1, Math.min(w.G.mag - w.ammo, w.reserve, 8));
    this.wasReload = rl;
    const p = rl ? clamp01(1 - w.reloadT / w.G.reload) : 0; this.p = p;
    let slide = 0, pump = 0, bolt = 0, magD = 0, magShow = true, shell = null;
    this.at('support', this.left);
    // firing
    if (this.id === 'pistol') {
      const t = this.shotT; slide = t < 0.035 ? t / 0.035 : this.locked ? 1 : Math.max(0, 1 - (t - 0.035) / 0.06);
      if (t > 0.03) this.eject();
    } else if (this.id === 'shotgun') {
      const u = this.pumpT / 0.42;
      if (u >= 0 && u <= 1) { pump = u < 0.45 ? ease(u / 0.45) : u < 0.55 ? 1 : 1 - ease((u - 0.55) / 0.45); pose.rx -= 0.05 * Math.sin(Math.PI * u); pose.rz -= 0.04 * Math.sin(Math.PI * u); }
      if (u > 0.42) this.eject();
    } else if (this.shotT > 0.015 && !I.noEject) this.eject(); // no casings from a crossbow or a flamethrower
    // reloading
    if (rl && this.id === 'shotgun') {
      const tilt = span(p, 0, 0.1) * (1 - span(p, 0.84, 0.96));
      pose.rz += -0.55 * tilt; pose.rx += 0.18 * tilt; pose.y += 0.025 * tilt; pose.x -= 0.02 * tilt;
      const port = this.at('port', _port), sup = this.at('support', _sup), below = _below.copy(port).add(_v.set(0, -0.12, 0.07));
      if (p < 0.1) this.left.copy(sup).lerp(below, span(p, 0, 0.1));
      else if (p < 0.82) { // one shell after another, up into the loading port and pushed home
        const n = this.reloadN, L = 0.72 / n, k = Math.min(n - 1, Math.floor((p - 0.1) / L)), u = (p - 0.1 - k * L) / L;
        const up = span(u, 0, 0.45), push = span(u, 0.45, 0.72), down = span(u, 0.72, 1);
        this.left.copy(port).add(_v.set(0, -0.12 + 0.1 * up + 0.025 * push - 0.1 * down, 0.07 - 0.06 * up - 0.035 * push + 0.025 * down));
        if (u > 0.04 && u < 0.7) shell = _shell.copy(this.left);
        this.left.y -= 0.02; // the fingers hold it from below
      } else { // back to the pump and rack it
        this.left.copy(below).lerp(sup, span(p, 0.82, 0.86));
        const r = (p - 0.86) / 0.11;
        if (r > 0 && r < 1) { pump = Math.max(pump, r < 0.5 ? ease(r * 2) : 1 - ease(r * 2 - 1)); pose.rx += 0.05 * Math.sin(Math.PI * r); }
      }
    } else if (rl) { // a magazine change: out it drops, in goes a new one, then the slide or the charging handle
      const tilt = span(p, 0, 0.14) * (1 - span(p, 0.84, 1));
      pose.rz += 0.42 * tilt; pose.rx += 0.22 * tilt; pose.y += 0.02 * tilt; pose.x -= 0.025 * tilt;
      if (p < 0.12) magD = 0;
      else if (p < 0.32) magD = Math.pow((p - 0.12) / 0.2, 2) * 1.5;
      else if (p < 0.5) { magD = 1.5; magShow = false; }
      else magD = 1 - span(p, 0.5, 0.7);
      if (p > 0.66 && p < 0.72) pose.y += 0.006 * Math.sin(((p - 0.66) / 0.06) * Math.PI); // the slap
      // the left hand's path: support, down to the pouch, up with the mag, then to the slide or charging handle
      const sup = this.at('support', _w), mag = this.restAt('magBase', _u);
      const pouch = _v.set(mag.x, mag.y - 0.3, mag.z + 0.08);
      const keys = [[0, sup], [0.1, sup], [0.3, pouch], [0.48, pouch], [0.52, null], [0.7, null], [0.76, null], [0.82, 'grab'], [0.9, 'grab'], [1, sup]];
      // null: holding the magazine (follows it); 'grab': on the slide or the charging handle
      const pos = (key, out) => (key === null ? this.restAt('magBase', out).add(_dmag.copy(this.magDir()).multiplyScalar(this.info.magTravel * magD)) : key === 'grab' ? this.at('grab', out) : out.copy(key));
      let i = 0; while (i < keys.length - 2 && p > keys[i + 1][0]) i++;
      const [p0, a] = keys[i], [p1, b] = keys[i + 1];
      pos(a, _ka); pos(b, _kb); this.left.copy(_ka).lerp(_kb, span(p, p0, p1));
      if (p > 0.8) this.locked = false;
      const r = (p - 0.83) / 0.07; // a quick pull and release
      const rack = r > 0 && r < 1 ? (r < 0.5 ? ease(r * 2) : 1 - ease(r * 2 - 1)) : 0;
      if (this.id === 'pistol') slide = Math.max(slide, p < 0.8 && this.locked ? 1 : rack);
      else bolt = rack;
      pose.rz += 0.08 * rack;
    }
    // place the parts
    if (P.slide) P.slide.position.z = this.rest.slide.z + I.slide * slide;
    if (P.pump) P.pump.position.z = this.rest.pump.z + I.pump * pump;
    if (P.bolt) P.bolt.position.z = this.rest.bolt.z + (I.bolt || 0) * bolt;
    if (P.mag) { P.mag.position.copy(this.rest.mag).addScaledVector(this.magDir(), I.magTravel * magD); P.mag.visible = magShow; }
    if (P.shell) { P.shell.visible = !!shell; if (shell) P.shell.position.copy(shell); }
  }
  magDir() { return this._md || (this._md = new THREE.Vector3().fromArray(this.info.magDir || [0, -1, 0]).normalize()); }
}
const _dmag = new THREE.Vector3(), _ka = new THREE.Vector3(), _kb = new THREE.Vector3(), _port = new THREE.Vector3(), _sup = new THREE.Vector3(), _below = new THREE.Vector3(), _shell = new THREE.Vector3();

let SMOKE = null;
function smokeTexture() {
  if (SMOKE || typeof document === 'undefined') return SMOKE;
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(0.5, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  SMOKE = new THREE.CanvasTexture(c); SMOKE.colorSpace = THREE.SRGBColorSpace;
  return SMOKE;
}

// ------------------------------------------------------------------ gloved hands and sleeves
// the sleeves and gloves take the colours of the avatar's outfit (setOutfit); one pair of materials for every gun
let SLEEVE = null, GLOVE = null;
const HANDS = {};
function handGeo(side) {
  if (HANDS[side]) return HANDS[side];
  const glove = [], sleeve = [], m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3();
  const box = (list, w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) => { const g = new THREE.BoxGeometry(w, h, d); g.applyMatrix4(m.compose(p.set(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), s.set(1, 1, 1))); list.push(g); };
  const along = (list, r0, r1, len, from, dir, seg = 10) => { // a tapered cylinder from 'from' along 'dir'
    const g = new THREE.CylinderGeometry(r1, r0, len, seg); g.translate(0, len / 2, 0);
    g.applyMatrix4(m.compose(p.copy(from), q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()), s.set(1, 1, 1))); list.push(g);
  };
  if (side === 'R') { // the firing hand: wrapped round a grip at the origin, index finger by the trigger
    box(glove, 0.046, 0.088, 0.062, 0, -0.03, 0.026, -0.32);
    for (let i = 0; i < 3; i++) box(glove, 0.05, 0.02, 0.022, 0, -0.024 - i * 0.022, -0.008 + i * 0.007, -0.32); // knuckles at the front of the grip
    box(glove, 0.016, 0.016, 0.05, -0.024, 0.01, -0.006, 0.1, 0.12); // thumb along the frame
    box(glove, 0.015, 0.015, 0.04, 0.02, 0.016, -0.04, 0, -0.08); // index finger
    const dir = new THREE.Vector3(0.3, -0.55, 1);
    along(glove, 0.03, 0.033, 0.06, new THREE.Vector3(0.004, -0.05, 0.05), dir); // wrist
    along(sleeve, 0.034, 0.042, 0.5, new THREE.Vector3(0.02, -0.08, 0.1), dir, 12);
    box(sleeve, 0.09, 0.022, 0.1, 0.02, -0.08, 0.1, -0.55, 0.3); // cuff
  } else { // the support hand: a fist round the forend or under the grip
    box(glove, 0.052, 0.045, 0.085, 0, -0.012, 0);
    for (let i = 0; i < 4; i++) box(glove, 0.02, 0.03, 0.017, 0.022, 0.0, -0.03 + i * 0.019); // fingers wrapped over the right side
    box(glove, 0.016, 0.016, 0.06, -0.026, 0.008, -0.01, 0, -0.1); // thumb
    const dir = new THREE.Vector3(-0.65, -0.55, 0.75);
    along(glove, 0.03, 0.033, 0.06, new THREE.Vector3(-0.01, -0.03, 0.03), dir);
    along(sleeve, 0.033, 0.04, 0.5, new THREE.Vector3(-0.035, -0.055, 0.06), dir, 12);
  }
  const out = { glove: mergeGeometries(glove, false), sleeve: mergeGeometries(sleeve, false) };
  for (const g of [...glove, ...sleeve]) g.dispose();
  return (HANDS[side] = out);
}
function buildHand(side) {
  const M = gunMaterials(), G = handGeo(side), g = new THREE.Group();
  SLEEVE ||= new THREE.MeshStandardMaterial({ color: 0x4b5235, roughness: 0.95, metalness: 0 });
  GLOVE ||= M.glove.clone();
  g.add(new THREE.Mesh(G.glove, GLOVE), new THREE.Mesh(G.sleeve, SLEEVE));
  return g;
}

// ------------------------------------------------------------------ poses and feel, per gun
// hip: grip position in front of the eye (m); ads: distance from the eye to the sight when aiming;
// kick: [back (m), muzzle climb (rad)] per shot; spring / damp: how fast it settles; scope: full aim hides the gun;
// roll: the gun twists in the hands (rad, rifle and shotgun); buzz: the automatic's vibration while it fires
const FEEL = {
  pistol: { hip: [0.125, -0.13, -0.42], ads: 0.27, kick: [0.035, 0.13], spring: 230, damp: 19, roll: 0.03, buzz: 0 },
  shotgun: { hip: [0.16, -0.19, -0.42], ads: 0.2, kick: [0.085, 0.24], spring: 120, damp: 12, roll: 0.09, buzz: 0 },
  smg: { hip: [0.15, -0.175, -0.39], ads: 0.2, kick: [0.017, 0.035], spring: 300, damp: 24, roll: 0.012, buzz: 1 },
  rifle: { hip: [0.165, -0.195, -0.4], ads: 0.12, kick: [0.07, 0.18], spring: 140, damp: 13, scope: true, roll: 0.06, buzz: 0 },
  crossbow: { hip: [0.15, -0.18, -0.43], ads: 0.2, kick: [0.03, 0.07], spring: 160, damp: 15, roll: 0.02, buzz: 0 },
  flamer: { hip: [0.16, -0.2, -0.41], ads: 0.24, kick: [0.004, 0.006], spring: 260, damp: 22, roll: 0.004, buzz: 1 },
};

class Spring { constructor() { this.x = 0; this.v = 0; } step(dt, k, c) { this.v += (-k * this.x - c * this.v) * dt; this.x += this.v * dt; return this.x; } }

export class ViewModel {
  constructor() {
    this.scene = new THREE.Scene();
    this.cam = new THREE.PerspectiveCamera(50, 1, 0.01, 10);
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x445533, 1.2);
    this.key = new THREE.DirectionalLight(0xffffff, 2); this.key.position.set(-0.6, 1, 0.4);
    this.rim = new THREE.DirectionalLight(0xbfd4ff, 0.6); this.rim.position.set(0.8, 0.3, -1);
    this.glow = new THREE.PointLight(0xffb45a, 0, 1.2, 2); // the muzzle flash lights the gun
    this.scene.add(this.hemi, this.key, this.rim, this.glow);
    this.holder = new THREE.Group(); this.scene.add(this.holder); // pose, sway and recoil
    this.models = {}; this.cur = null; this.next = null; this.switchT = 1; this.lowering = false;
    const tex = flashTexture();
    this.flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xffd8a0, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    this.flash.visible = false; this.flashT = 0;
    this.ads = 0; this.sprint = 0; this.sprintBlock = 0; this.swayX = 0; this.swayY = 0; this.bobK = 0; this.time = 0;
    this.kz = new Spring(); this.kr = new Spring(); this.ky = new Spring(); this.kroll = new Spring(); this.land = new Spring(); this.buzz = 0;
    this.onEject = null; this.scoped = false;
    // the knife: drawn for a melee slash from low right across to the left, while the gun dips out of the way
    this.knife = new THREE.Group(); this.meleeT = 0;
    const steel = new THREE.MeshStandardMaterial({ color: 0xb8bcc0, metalness: 0.8, roughness: 0.3 }), grip = new THREE.MeshStandardMaterial({ color: 0x2a2622, roughness: 0.9 });
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.026, 0.15), steel); blade.position.z = -0.1; blade.scale.set(1, 1, 1);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.013, 0.04, 4), steel); tip.rotation.x = -Math.PI / 2; tip.position.z = -0.195; tip.scale.set(0.6, 1, 1);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.03, 0.09), grip); handle.position.z = 0.015;
    const fist = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.055, 0.07), grip); fist.position.set(0, -0.005, 0.02);
    this.knife.add(blade, tip, handle, fist); this.knife.visible = false; this.scene.add(this.knife);
    // muzzle smoke: a few soft puffs that drift up and fade (a small pool, reused)
    const st = smokeTexture();
    this.puffs = []; this.pi = 0;
    for (let i = 0; i < 10; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: st, color: 0xb8b6ae, transparent: true, depthWrite: false, opacity: 0 }));
      sp.visible = false; sp.userData = { t: 0, max: 1, v: new THREE.Vector3(), s: 0.02 }; this.scene.add(sp); this.puffs.push(sp);
    }
  }
  puff(n) {
    this.scene.updateMatrixWorld();
    for (let i = 0; i < n; i++) {
      const sp = this.puffs[this.pi]; this.pi = (this.pi + 1) % this.puffs.length;
      this.cur.M.anchors.muzzle.getWorldPosition(sp.position);
      const u = sp.userData; u.t = u.max = 0.7 + Math.random() * 0.5; u.s = 0.02 + Math.random() * 0.015;
      u.v.set((Math.random() - 0.5) * 0.05, 0.05 + Math.random() * 0.06, -0.04 - Math.random() * 0.05);
      sp.material.rotation = Math.random() * 6; sp.visible = true;
    }
  }
  // the outfit: sleeve colour (camo base, or bare arms for a T-shirt) and gloves (tactical, fingerless or none)
  setOutfit(avatar) {
    const c = outfitColors(avatar), M = gunMaterials();
    SLEEVE ||= new THREE.MeshStandardMaterial({ color: 0x4b5235, roughness: 0.95, metalness: 0 });
    GLOVE ||= M.glove.clone();
    SLEEVE.color.setHex(c.sleeve); SLEEVE.roughness = c.bareSleeve ? 0.7 : 0.95;
    GLOVE.color.setHex(c.glove);
  }
  setAspect(a) { this.cam.aspect = a; this.cam.updateProjectionMatrix(); }
  // for a shader compile before play: the guns given, with the hands and the muzzle flash, in the scene (the knife and
  // the smoke are always in it, hidden); returns the function that takes them out again (not the gun in the hand)
  stage(ids) {
    const put = [];
    for (const id of ids) { const m = this.model(id); if (!m.root.parent) { this.holder.add(m.root); put.push(m); } }
    if (put.length && !this.flash.parent) put[0].M.anchors.muzzle.add(this.flash);
    return () => { for (const m of put.splice(0)) if (m !== this.cur) { this.holder.remove(m.root); if (this.flash.parent && this.flash.parent === m.M.anchors.muzzle) m.M.anchors.muzzle.remove(this.flash); } };
  }
  model(id) {
    if (this.models[id]) return this.models[id];
    const M = buildGunModel(id), root = new THREE.Group();
    root.add(M.root);
    const R = buildHand('R'), L = buildHand('L');
    M.root.add(R, L);
    const A = new GunAnimator(M);
    A.onEject = (kind) => this.onEject && this.onEject(kind, M.anchors.eject);
    return (this.models[id] = { id, M, root, A, L });
  }
  show(id) {
    const m = this.model(id);
    if (this.cur) this.holder.remove(this.cur.root);
    this.cur = m; this.holder.add(m.root);
    m.M.anchors.muzzle.add(this.flash);
    this.flash.position.set(0, 0, -0.06 * (m.M.info.flash || 1));
  }
  // weapon: the arsenal's current gun; switching from one to another lowers the old one and raises the new
  setGun(id, instant = false) {
    if (this.cur && this.cur.id === id && !this.next) return;
    if (!this.cur || instant) { this.show(id); this.next = null; this.switchT = 1; return; }
    if (this.next === id) return;
    this.next = id; this.lowering = true; this.switchT = 0;
  }
  // a melee slash (looks only; the game decides what it hits)
  melee() { this.meleeT = 1e-4; }
  // the melee weapon in the hand: 'knife' (built in the constructor), 'machete' or 'bat'
  setMelee(id) {
    if (this.meleeId === id) return; this.meleeId = id;
    if (!this.knifeParts) this.knifeParts = this.knife.children.slice();
    for (const c of this.knife.children.slice()) { this.knife.remove(c); if (!this.knifeParts.includes(c)) c.geometry.dispose(); }
    if (id !== 'machete' && id !== 'bat') { for (const c of this.knifeParts) this.knife.add(c); return; }
    if (!this.bright) this.bright = new THREE.MeshStandardMaterial({ color: 0xc4c8cc, metalness: 0.35, roughness: 0.4 }); // reads as steel without an environment map
    const steel = this.bright, grip = this.knifeParts[2].material, add = (g, m, x, y, z, rx = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.rotation.x = rx; this.knife.add(o); return o; };
    add(new THREE.BoxGeometry(0.05, 0.055, 0.07), grip, 0, -0.005, 0.02); // the fist
    if (id === 'machete') { // a long, wide blade with a dark spine
      add(new THREE.BoxGeometry(0.006, 0.05, 0.34), steel, 0, 0.008, -0.2);
      add(new THREE.BoxGeometry(0.008, 0.012, 0.34), grip, 0, 0.032, -0.2);
      add(new THREE.BoxGeometry(0.022, 0.03, 0.11), grip, 0, 0, 0.02);
    } else { // a wooden bat with nails through the end
      if (!this.wood) this.wood = new THREE.MeshStandardMaterial({ color: 0x8a6238, roughness: 0.85 });
      add(new THREE.CylinderGeometry(0.034, 0.018, 0.46, 8), this.wood, 0, 0, -0.2, Math.PI / 2);
      for (let k = 0; k < 6; k++) { const a = k * 1.05; add(new THREE.BoxGeometry(0.006, 0.07, 0.006), steel, Math.cos(a) * 0.03, Math.sin(a) * 0.03, -0.34 - (k % 2) * 0.05).rotation.z = a - Math.PI / 2; } // nails sticking straight out
    }
  }
  fire(w, aiming) {
    if (!this.cur) return;
    const F = FEEL[this.cur.id], a = aiming ? 0.55 : 1;
    this.kz.v += F.kick[0] * 26 * a; this.kr.v += F.kick[1] * 26 * a; this.ky.v += (Math.random() - 0.5) * F.kick[1] * 10 * a;
    this.kroll.v += F.roll * (0.6 + Math.random() * 0.8) * 26 * a * (Math.random() < 0.8 ? 1 : -1); // mostly to the right, like a right-handed grip
    if (F.buzz) this.buzz = 1;
    this.cur.A.fire(w.ammo);
    if (w.G.silent) { this.sprintBlock = 0.45; return; } // the crossbow: no flash, no smoke
    if (w.G.flame) { this.glow.intensity = 1.4; this.sprintBlock = 0.45; return; } // fire lights the gun; the flames are world effects
    this.flashT = 0.045; this.flash.visible = true;
    const s = 0.11 * (this.cur.M.info.flash || 1) * (aiming ? 0.8 : 1) * (0.85 + Math.random() * 0.3);
    this.flash.scale.set(s, s, s); this.flash.material.rotation = Math.random() * Math.PI;
    this.glow.intensity = 1.6;
    this.sprintBlock = 0.45;
    this.puff(w.G.auto ? 1 : this.cur.id === 'shotgun' ? 3 : 2);
  }
  // st: { w (weapon), aiming, speed (m/s), sprint, onGround, walkT, look: { dx, dy } (mouse movement this frame), light: { hemi, sun } }
  update(dt, st) {
    this.time += dt;
    const w = st.w;
    // switching
    if (this.next) {
      this.switchT += dt / (this.lowering ? 0.13 : 0.26);
      if (this.lowering && this.switchT >= 1) { this.show(this.next); this.lowering = false; this.switchT = 0; this.next = null; }
    } else if (this.switchT < 1) this.switchT = Math.min(1, this.switchT + dt / 0.26);
    if (!this.cur) return;
    const F = FEEL[this.cur.id], A = this.cur.A;
    // smoothed states
    const k = (rate) => Math.min(1, dt * rate);
    const reloading = w && w.reloading;
    this.ads += ((st.aiming && !reloading && !this.next ? 1 : 0) - this.ads) * k(12);
    this.sprintBlock = Math.max(0, this.sprintBlock - dt);
    this.sprint += ((st.sprint && st.speed > 6 && !st.aiming && !this.sprintBlock && !reloading ? 1 : 0) - this.sprint) * k(8);
    this.bobK += ((st.onGround ? Math.min(1, st.speed / 5) : 0) - this.bobK) * k(10);
    const sx = Math.max(-0.07, Math.min(0.07, -(st.look ? st.look.dx : 0) * 0.0007)), sy = Math.max(-0.05, Math.min(0.05, (st.look ? st.look.dy : 0) * 0.0006));
    this.swayX += (sx - this.swayX) * k(9); this.swayY += (sy - this.swayY) * k(9);
    if (st.landed) this.land.v -= 0.5;
    // springs
    const kz = this.kz.step(dt, F.spring, F.damp), kr = this.kr.step(dt, F.spring, F.damp), ky = this.ky.step(dt, F.spring, F.damp), kroll = this.kroll.step(dt, F.spring * 0.8, F.damp), land = this.land.step(dt, 160, 14);
    // an automatic shakes in the hands while it fires (small, and less when aimed)
    this.buzz = Math.max(0, this.buzz - dt * 9);
    const bz = this.buzz * this.buzz * (1 - 0.6 * ease(this.ads)), bzx = (Math.random() - 0.5) * 0.0024 * bz, bzy = (Math.random() - 0.5) * 0.0024 * bz, bzr = (Math.random() - 0.5) * 0.012 * bz;
    A.update(dt, w);
    // pose
    const ads = ease(this.ads), hip = F.hip, sight = A.at('sight', _w), H = this.holder, P = A.pose;
    const ax = -sight.x, ay = -sight.y, az = -F.ads - sight.z;
    const breathe = Math.sin(this.time * 1.7) * (1 - 0.7 * ads), still = 1 - 0.85 * ads;
    const bt = st.walkT || 0, bob = this.bobK * still * (1 + this.sprint * 0.8);
    H.position.set(
      hip[0] + (ax - hip[0]) * ads + Math.sin(bt) * 0.011 * bob + this.swayX * 0.4 * still + 0.04 * this.sprint + P.x + bzx,
      hip[1] + (ay - hip[1]) * ads - Math.abs(Math.cos(bt)) * 0.012 * bob + breathe * 0.0025 + land + this.swayY * 0.3 * still - 0.035 * this.sprint + P.y + bzy,
      hip[2] + (az - hip[2]) * ads + kz + P.z,
    );
    H.rotation.set(
      kr + breathe * 0.004 + this.swayY * still - 0.22 * this.sprint + P.rx + Math.sin(bt * 2) * 0.008 * bob,
      this.swayX * still + 0.05 * (1 - ads) + ky + 0.55 * this.sprint + P.ry,
      -this.swayX * 0.6 * still + ky * 0.5 - 0.12 * this.sprint + P.rz + Math.sin(bt) * 0.012 * bob - kroll + bzr,
    );
    // switching: drop out of view and come back up
    const sw = this.next ? ease(this.switchT) : this.switchT < 1 ? 1 - ease(this.switchT) : 0;
    if (sw) { H.position.y -= 0.24 * sw; H.position.x += 0.03 * sw; H.rotation.x -= 0.9 * sw; H.rotation.z += 0.35 * sw; }
    // melee: the gun dips and the knife sweeps across the view in about a third of a second
    if (this.meleeT > 0) {
      this.meleeT += dt / 0.34;
      if (this.meleeT >= 1) { this.meleeT = 0; this.knife.visible = false; }
      else {
        const u = this.meleeT, s = Math.sin(u * Math.PI), e = ease(Math.min(1, u / 0.7));
        H.position.y -= 0.14 * s; H.position.x += 0.07 * s; H.rotation.x -= 0.4 * s;
        this.knife.visible = true;
        const long = this.meleeId === 'machete' || this.meleeId === 'bat' ? 1 : 0; // a longer weapon swings higher, tip raised, so it is seen
        this.knife.position.set(0.26 - 0.42 * e, -0.22 + 0.13 * Math.sin(e * Math.PI) + 0.1 * long, -0.27 - 0.1 * e - 0.05 * long);
        this.knife.rotation.set(-0.25 - 0.2 * s + 0.45 * long, 0.95 - 1.7 * e, 1.0 - 1.5 * e);
      }
    }
    // the support hand
    this.cur.L.position.copy(A.left);
    // flash
    if (this.flashT > 0) { this.flashT -= dt; if (this.flashT <= 0) this.flash.visible = false; }
    this.glow.intensity = Math.max(0, this.glow.intensity - dt * 40);
    if (this.flash.visible || this.glow.intensity > 0) this.cur.M.anchors.muzzle.getWorldPosition(this.glow.position);
    for (const sp of this.puffs) {
      if (!sp.visible) continue;
      const u = sp.userData; u.t -= dt;
      if (u.t <= 0) { sp.visible = false; continue; }
      const a = u.t / u.max; sp.position.addScaledVector(u.v, dt); const sc = u.s * (1 + (1 - a) * 5); sp.scale.set(sc, sc, sc);
      sp.material.opacity = 0.32 * a * Math.min(1, (1 - a) * 8);
    }
    // a magnified optic fills the screen when fully aimed
    this.scoped = !!(F.scope && this.ads > 0.9);
    this.holder.visible = !this.scoped;
    // match the world's light so the gun darkens at night
    if (st.light) {
      const L = st.light; this.hemi.color.copy(L.hemi.color); this.hemi.groundColor.copy(L.hemi.groundColor); this.hemi.intensity = L.hemi.intensity * 0.75;
      this.key.color.copy(L.sun.color); this.key.intensity = L.sun.intensity * 0.55; this.rim.intensity = 0.25 + L.sun.intensity * 0.12;
    }
  }
  // where a point on the gun appears in the world: same spot on screen, `dist` metres out from the eye
  toWorld(obj, cam, out, dist = 0.7) {
    this.scene.updateMatrixWorld();
    obj.getWorldPosition(out).project(this.cam);
    out.z = 0.5; out.unproject(cam).sub(cam.position).normalize().multiplyScalar(dist).add(cam.position);
    return out;
  }
  muzzleWorld(cam, out) { return this.cur ? this.toWorld(this.cur.M.anchors.muzzle, cam, out, 0.75) : out.copy(cam.position); }
  render(renderer) {
    if (!this.cur) return;
    const ac = renderer.autoClear; renderer.autoClear = false; renderer.clearDepth(); renderer.render(this.scene, this.cam); renderer.autoClear = ac;
  }
}

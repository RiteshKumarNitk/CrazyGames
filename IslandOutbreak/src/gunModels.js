// Detailed weapon models: a tactical pistol, a pump shotgun, a compact SMG, an assault rifle with a
// magnified optic, a compound crossbow and a flamethrower with a fuel canister. Each gun is built once from unit shapes, merged into one geometry per material and per
// moving part, and cached; every model after that only makes a few Mesh objects that share the cache.
// Units are metres. The gun points down -Z, +Y is up, and the origin is where the firing hand grips it.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { addRim } from './env/rim.js';

// ------------------------------------------------------------------ materials (shared by every gun, the viewmodel and the casings)
let MAT = null, ENV = null;
const HAS_DOM = typeof document !== 'undefined';

// a worn finish painted on a small canvas: grain, darker grime, light scratches; plus the matching roughness
function wearTextures() {
  if (!HAS_DOM) return null;
  const mk = () => { const c = document.createElement('canvas'); c.width = c.height = 128; return c; };
  const a = mk(), r = mk(), A = a.getContext('2d'), R = r.getContext('2d');
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  A.fillStyle = '#d4d4d4'; A.fillRect(0, 0, 128, 128);
  R.fillStyle = '#9a9a9a'; R.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 900; i++) { const x = rnd() * 128, y = rnd() * 128, v = rnd(); A.fillStyle = v < 0.5 ? 'rgba(0,0,0,.10)' : 'rgba(255,255,255,.08)'; A.fillRect(x, y, 1, 1); }
  for (let i = 0; i < 7; i++) { // grime
    const x = rnd() * 128, y = rnd() * 128, s = 10 + rnd() * 26;
    for (const [C, col] of [[A, 'rgba(40,32,22,.22)'], [R, 'rgba(255,255,255,.25)']]) { const g = C.createRadialGradient(x, y, 0, x, y, s); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); C.fillStyle = g; C.fillRect(x - s, y - s, s * 2, s * 2); }
  }
  for (let i = 0; i < 46; i++) { // scratches: brighter and shinier
    const x = rnd() * 128, y = rnd() * 128, an = rnd() * Math.PI, l = 3 + rnd() * 14;
    for (const [C, col] of [[A, 'rgba(255,255,255,.55)'], [R, 'rgba(30,30,30,.7)']]) { C.strokeStyle = col; C.lineWidth = 0.7; C.beginPath(); C.moveTo(x, y); C.lineTo(x + Math.cos(an) * l, y + Math.sin(an) * l); C.stroke(); }
  }
  const tex = (c, srgb) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  return { map: tex(a, true), rough: tex(r, false) };
}

// how much of the world a sight's glass lets through when aiming is 1 - this (sim-test checks the sight pictures)
export const SIGHT_GLASS = 0.14;
export function gunMaterials() {
  if (MAT) return MAT;
  const W = wearTextures(), std = (o, worn = true) => new THREE.MeshStandardMaterial({ ...o, ...(worn && W ? { map: W.map, roughnessMap: W.rough } : {}) });
  MAT = {
    metal: std({ color: 0x3a3e44, metalness: 0.75, roughness: 0.5 }), // black anodized steel and aluminium
    steel: std({ color: 0x9aa0a6, metalness: 0.9, roughness: 0.32 }, false), // pins, bolts, barrel crowns
    poly: std({ color: 0x24272a, metalness: 0.05, roughness: 0.82 }), // black polymer
    tan: std({ color: 0x9c8a66, metalness: 0.05, roughness: 0.85 }), // flat dark earth polymer
    rubber: std({ color: 0x18191a, metalness: 0, roughness: 0.95 }, false),
    dark: new THREE.MeshStandardMaterial({ color: 0x060606, metalness: 0.2, roughness: 0.9 }), // bores, ports, slots
    brass: std({ color: 0xc9a24e, metalness: 1, roughness: 0.3 }, false),
    shell: std({ color: 0x9a1c16, metalness: 0.1, roughness: 0.55 }, false), // shotgun shell hull
    // sight and optic glass: see-through with a faint tint and a little shine (an opaque pane turned the red dot's
    // window into a black square when aiming)
    glass: new THREE.MeshStandardMaterial({ color: 0x9cc8dc, metalness: 0, roughness: 0.05, transparent: true, opacity: SIGHT_GLASS, depthWrite: false }),
    dot: new THREE.MeshBasicMaterial({ color: 0xff3a24 }),
    glove: std({ color: 0x7a6548, metalness: 0, roughness: 0.92 }), // coyote tan, reads apart from the black gun
  };
  // a thin edge of sky light on the gun's outline (moonlight at night), so a black gun does not vanish in the dark
  for (const [n, k] of [['metal', 0.6], ['steel', 0.6], ['poly', 0.5], ['tan', 0.45], ['rubber', 0.4], ['brass', 0.5], ['shell', 0.4], ['glove', 0.5]]) addRim(MAT[n], k);
  return MAT;
}
// gun skins: the colour of the metal and the polymer (one set of materials, so every gun, first and third person, follows)
const SKIN = { standard: [0x3a3e44, 0x24272a, 0.75], tan: [0x6e6450, 0x9c8a66, 0.6], woodland: [0x3e4632, 0x4b5634, 0.6], gold: [0xc9a24e, 0x2a2622, 1] };
export function setGunSkin(id) { const M = gunMaterials(), k = SKIN[id] || SKIN.standard; M.metal.color.setHex(k[0]); M.poly.color.setHex(k[1]); M.metal.metalness = k[2]; M.metal.roughness = id === 'gold' ? 0.3 : 0.5; return SKIN[id] ? id : 'standard'; }
// metal needs something to reflect: a soft room, prefiltered once; only gun materials use it
export function setGunEnvironment(renderer) {
  if (!renderer || ENV) return;
  const pm = new THREE.PMREMGenerator(renderer);
  ENV = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
  const M = gunMaterials();
  for (const k of ['metal', 'steel', 'brass', 'glass', 'poly', 'tan', 'shell', 'glove']) { M[k].envMap = ENV; M[k].needsUpdate = true; }
  setGunLight(1);
}
const ENV_K = { metal: 0.9, steel: 1, brass: 1, glass: 1.2, poly: 0.3, tan: 0.25, shell: 0.4, glove: 0.15 };
// k: 1 by day, lower at night, so the reflections dim with the light
export function setGunLight(k) { if (!MAT) return; for (const n in ENV_K) MAT[n].envMapIntensity = ENV_K[n] * k; }

// a soft four-point star for muzzle flashes (white, tinted by the material)
let FLASH = null;
export function flashTexture() {
  if (FLASH || !HAS_DOM) return FLASH;
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,230,160,.85)'); g.addColorStop(1, 'rgba(255,140,40,0)');
  x.fillStyle = g; x.beginPath();
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, r = i % 2 ? 9 : i % 4 ? 22 : 32; x.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r); }
  x.closePath(); x.fill();
  FLASH = new THREE.CanvasTexture(c); FLASH.colorSpace = THREE.SRGBColorSpace;
  return FLASH;
}

// ------------------------------------------------------------------ the kit: unit shapes copied, placed and merged
const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);
const UNIT_CYL = {}; // along Z, radius 0.5, length 1, by segment count
const cylUnit = (seg) => UNIT_CYL[seg] || (UNIT_CYL[seg] = new THREE.CylinderGeometry(0.5, 0.5, 1, seg).rotateX(Math.PI / 2));
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _a = new THREE.Vector3(), _b = new THREE.Vector3();
const Z = new THREE.Vector3(0, 0, 1);

class Kit {
  constructor() { this.parts = {}; this.anchors = {}; }
  add(part, mat, unit, sx, sy, sz, x, y, z, q) {
    const g = unit.clone(); _m.compose(_p.set(x, y, z), q || _q.identity(), _s.set(sx, sy, sz)); g.applyMatrix4(_m);
    ((this.parts[part] ||= {})[mat] ||= []).push(g);
  }
  rot(rx = 0, ry = 0, rz = 0) { return rx || ry || rz ? new THREE.Quaternion().setFromEuler(_e.set(rx, ry, rz)) : null; }
  box(part, mat, w, h, d, x, y, z, rx, ry, rz) { this.add(part, mat, UNIT_BOX, w, h, d, x, y, z, this.rot(rx, ry, rz)); }
  cyl(part, mat, r, len, x, y, z, seg = 12, rx, ry, rz) { this.add(part, mat, cylUnit(seg), r * 2, r * 2, len, x, y, z, this.rot(rx, ry, rz)); }
  pinX(part, mat, r, len, x, y, z) { this.cyl(part, mat, r, len, x, y, z, 6, 0, Math.PI / 2, 0); } // screws and pins across the gun
  pinY(part, mat, r, len, x, y, z, seg = 10) { this.cyl(part, mat, r, len, x, y, z, seg, Math.PI / 2, 0, 0); }
  // a box from a to b (w x h across)
  beam(part, mat, w, h, a, b) {
    _a.fromArray(a); _b.fromArray(b); const d = _b.clone().sub(_a), L = d.length();
    this.add(part, mat, UNIT_BOX, w, h, L, (_a.x + _b.x) / 2, (_a.y + _b.y) / 2, (_a.z + _b.z) / 2, new THREE.Quaternion().setFromUnitVectors(Z, d.normalize()));
  }
  // a picatinny rail on top: a base strip and its teeth
  rail(part, mat, x, y, z0, z1, w = 0.022) {
    const L = Math.abs(z1 - z0), zc = (z0 + z1) / 2;
    this.box(part, mat, w * 0.8, 0.005, L, x, y, zc);
    const n = Math.max(2, Math.round(L / 0.01));
    for (let i = 0; i < n; i++) this.box(part, mat, w, 0.004, 0.0055, x, y + 0.0042, Math.min(z0, z1) + (i + 0.5) * (L / n));
  }
  // the end of a barrel: crown and a dark bore
  muzzle(part, r, x, y, z) { this.cyl(part, 'steel', r * 1.05, 0.006, x, y, z + 0.003, 14); this.cyl(part, 'dark', r * 0.62, 0.012, x, y, z - 0.002, 10); }
  anchor(name, part, x, y, z) { this.anchors[name] = { part, at: [x, y, z] }; }
  done(info) {
    const parts = {};
    for (const [part, byMat] of Object.entries(this.parts)) parts[part] = Object.entries(byMat).map(([mat, list]) => ({ mat, geo: mergeGeometries(list, false) }));
    for (const byMat of Object.values(this.parts)) for (const list of Object.values(byMat)) for (const g of list) g.dispose();
    return { parts, anchors: this.anchors, info };
  }
}
// a pistol grip, a trigger guard and a trigger around (0, 0, 0)
function lower(k, gripMat, z0 = 0, rake = 0.32, gripW = 0.03) {
  k.box('body', gripMat, gripW, 0.105, 0.048, 0, -0.03, z0 + 0.022, -rake);
  for (let i = 0; i < 4; i++) k.box('body', 'rubber', gripW + 0.002, 0.012, 0.03, 0, -0.005 - i * 0.02, z0 + 0.008 + i * 0.006, -rake); // stippled panels
  k.box('body', gripMat, gripW, 0.006, 0.05, 0, -0.002, z0 - 0.042); // trigger guard
  k.box('body', gripMat, gripW * 0.8, 0.03, 0.006, 0, 0.012, z0 - 0.066);
  k.box('body', 'steel', 0.006, 0.022, 0.005, 0, 0.013, z0 - 0.036, 0.25);
}

// ------------------------------------------------------------------ designs
const DESIGNS = {
  pistol() {
    const k = new Kit(), Y = 0.058;
    // slide (moves): serrations, ports, sights, a little barrel showing at the port and the muzzle
    k.box('slide', 'metal', 0.028, 0.032, 0.19, 0, Y, -0.075);
    k.box('slide', 'metal', 0.022, 0.006, 0.18, 0, Y + 0.018, -0.075); // rounded top edge
    for (let i = 0; i < 6; i++) k.box('slide', 'dark', 0.0295, 0.024, 0.0022, 0, Y - 0.001, 0.012 - i * 0.0055);
    for (let i = 0; i < 4; i++) k.box('slide', 'dark', 0.0295, 0.024, 0.0022, 0, Y - 0.001, -0.135 - i * 0.0055);
    k.box('slide', 'dark', 0.004, 0.014, 0.042, 0.0125, Y + 0.009, -0.06); // ejection port
    k.cyl('slide', 'steel', 0.0068, 0.04, 0.004, Y + 0.004, -0.06, 10);
    k.box('slide', 'metal', 0.026, 0.009, 0.008, 0, Y + 0.021, 0.012); // rear sight
    k.box('slide', 'dark', 0.004, 0.005, 0.0085, 0, Y + 0.024, 0.012);
    k.box('slide', 'metal', 0.006, 0.009, 0.006, 0, Y + 0.021, -0.162); // front sight
    k.box('slide', 'steel', 0.0035, 0.0035, 0.0065, 0, Y + 0.024, -0.162);
    k.muzzle('slide', 0.0075, 0, Y + 0.002, -0.17);
    // frame (polymer): dust cover with a rail, grip, guard, levers and pins
    k.box('body', 'poly', 0.026, 0.022, 0.165, 0, 0.032, -0.07);
    k.rail('body', 'poly', 0, 0.0185 - 0.009, -0.15, -0.108, 0.02);
    k.box('body', 'poly', 0.028, 0.02, 0.032, 0, 0.036, 0.034); // beavertail
    lower(k, 'poly', 0, 0.32, 0.03);
    k.box('body', 'steel', 0.004, 0.006, 0.026, -0.0145, 0.042, -0.04); // slide stop
    k.box('body', 'steel', 0.004, 0.006, 0.012, -0.0145, 0.034, -0.07); // takedown
    for (const [y, z] of [[0.03, -0.02], [0.026, -0.09], [0.04, 0.02]]) k.pinX('body', 'steel', 0.0022, 0.0285, 0, y, z);
    // magazine (drops out of the grip)
    k.box('mag', 'metal', 0.021, 0.1, 0.031, 0, -0.035, 0.02, -0.32);
    k.box('mag', 'poly', 0.032, 0.009, 0.052, 0, -0.088, 0.038, -0.32);
    k.anchor('muzzle', 'slide', 0, Y + 0.002, -0.178); k.anchor('eject', 'slide', 0.016, Y + 0.012, -0.06);
    // the sight anchor is level with the tops of both sights: the front post's top is the aim point
    k.anchor('sight', 'body', 0, Y + 0.026, 0.012); k.anchor('magBase', 'mag', 0, -0.092, 0.04); k.anchor('grab', 'slide', -0.016, Y, 0.0);
    k.anchor('support', 'body', -0.012, -0.03, 0.03);
    return k.done({ magDir: [0, -Math.cos(0.32), Math.sin(0.32)], magTravel: 0.22, slide: 0.026, flash: 0.7, size: 0.22 });
  },
  shotgun() {
    const k = new Kit(), Y = 0.05;
    // receiver, ports, rail and ghost ring sight
    k.box('body', 'metal', 0.042, 0.062, 0.2, 0, 0.034, -0.06);
    k.box('body', 'dark', 0.003, 0.026, 0.07, 0.0215, 0.04, -0.07); // ejection port
    k.box('body', 'dark', 0.026, 0.003, 0.075, 0, 0.0035, -0.085); // loading port
    for (const z of [-0.015, -0.125]) k.pinX('body', 'steel', 0.003, 0.044, 0, 0.016, z);
    k.rail('body', 'metal', 0, 0.068, 0.025, -0.14, 0.022);
    // the ghost ring: a frame round an open 8 mm hole (a dark square there filled the middle of the view when aiming)
    for (const x of [-0.007, 0.007]) k.box('body', 'metal', 0.006, 0.016, 0.008, x, 0.083, 0.02);
    k.box('body', 'metal', 0.008, 0.005, 0.008, 0, 0.0775, 0.02); k.box('body', 'metal', 0.008, 0.003, 0.008, 0, 0.0895, 0.02);
    // barrel with a vented heat shield, magazine tube and clamp
    k.cyl('body', 'metal', 0.0125, 0.5, 0, Y, -0.41, 14);
    k.muzzle('body', 0.0128, 0, Y, -0.66);
    k.box('body', 'metal', 0.03, 0.014, 0.3, 0, Y + 0.016, -0.34);
    for (let i = 0; i < 7; i++) k.box('body', 'dark', 0.031, 0.008, 0.016, 0, Y + 0.016, -0.22 - i * 0.04);
    k.box('body', 'steel', 0.005, 0.008, 0.005, 0, Y + 0.016, -0.645); // bead
    k.cyl('body', 'metal', 0.0112, 0.42, 0, 0.021, -0.37, 12);
    k.cyl('body', 'steel', 0.0122, 0.016, 0, 0.021, -0.585, 12);
    k.box('body', 'metal', 0.032, 0.052, 0.016, 0, 0.036, -0.555);
    k.pinX('body', 'steel', 0.0035, 0.034, 0, 0.036, -0.555);
    // pump (moves): ribbed polymer forend on two action bars
    k.box('pump', 'poly', 0.046, 0.038, 0.17, 0, 0.022, -0.34);
    for (let i = 0; i < 8; i++) k.box('pump', 'rubber', 0.048, 0.04, 0.006, 0, 0.022, -0.275 - i * 0.019);
    for (const x of [-0.012, 0.012]) k.box('pump', 'steel', 0.003, 0.006, 0.16, x, 0.008, -0.2);
    // grip, stock with a rubber pad, sling loop, side saddle with four shells
    lower(k, 'poly', 0.03, 0.36, 0.032);
    k.beam('body', 'poly', 0.036, 0.05, [0, 0.036, 0.035], [0, 0.026, 0.27]);
    k.beam('body', 'poly', 0.032, 0.03, [0, -0.02, 0.09], [0, -0.03, 0.27]);
    k.box('body', 'poly', 0.034, 0.09, 0.03, 0, 0.0, 0.262);
    k.box('body', 'rubber', 0.04, 0.13, 0.024, 0, -0.002, 0.288);
    k.box('body', 'steel', 0.004, 0.012, 0.03, 0, -0.04, 0.24);
    k.box('body', 'poly', 0.006, 0.04, 0.1, -0.024, 0.032, -0.07);
    for (let i = 0; i < 4; i++) { k.pinY('body', 'shell', 0.0092, 0.046, -0.033, 0.034, -0.032 - i * 0.022); k.pinY('body', 'brass', 0.0098, 0.01, -0.033, 0.006, -0.032 - i * 0.022); }
    // the shell the left hand pushes in while reloading
    k.cyl('shell', 'shell', 0.0092, 0.05, 0, 0, 0.008, 10); k.cyl('shell', 'brass', 0.0098, 0.012, 0, 0, 0.038, 10);
    k.anchor('muzzle', 'body', 0, Y, -0.668); k.anchor('eject', 'body', 0.026, 0.042, -0.07); k.anchor('sight', 'body', 0, 0.084, 0.02);
    k.anchor('support', 'pump', 0, -0.006, -0.34); k.anchor('port', 'body', 0, 0.0, -0.09);
    return k.done({ pump: 0.075, flash: 1.6, size: 0.95 });
  },
  smg() {
    const k = new Kit(), Y = 0.052;
    // receiver with a full-length rail, side rails, port, selector, pins
    k.box('body', 'metal', 0.044, 0.064, 0.25, 0, 0.05, -0.08);
    k.box('body', 'metal', 0.038, 0.012, 0.25, 0, 0.087, -0.08);
    k.rail('body', 'metal', 0, 0.094, 0.04, -0.2, 0.022);
    for (const x of [-0.025, 0.025]) k.rail('body', 'metal', x, 0.04, -0.13, -0.2, 0.012);
    k.box('body', 'dark', 0.003, 0.02, 0.05, 0.0225, 0.06, -0.035);
    k.box('body', 'steel', 0.004, 0.008, 0.02, -0.024, 0.034, 0.015);
    for (const [y, z] of [[0.03, 0.0], [0.03, -0.1], [0.07, 0.03], [0.07, -0.17]]) k.pinX('body', 'steel', 0.0025, 0.046, 0, y, z);
    // barrel and a slotted muzzle device
    k.cyl('body', 'steel', 0.009, 0.06, 0, Y, -0.235, 12);
    k.cyl('body', 'metal', 0.0145, 0.055, 0, Y, -0.29, 14);
    for (let i = 0; i < 3; i++) k.box('body', 'dark', 0.03, 0.004, 0.008, 0, Y, -0.275 - i * 0.014);
    k.muzzle('body', 0.0145, 0, Y, -0.318);
    // mag well, grip, vertical foregrip, folding wire stock
    k.box('body', 'poly', 0.032, 0.03, 0.05, 0, 0.008, -0.08);
    lower(k, 'poly', 0.03, 0.3, 0.03);
    k.box('body', 'poly', 0.026, 0.075, 0.03, 0, -0.008, -0.185);
    for (let i = 0; i < 3; i++) k.box('body', 'rubber', 0.028, 0.008, 0.032, 0, -0.012 - i * 0.017, -0.185);
    for (const x of [-0.015, 0.015]) k.box('body', 'steel', 0.005, 0.006, 0.16, x, 0.05, 0.125);
    k.box('body', 'poly', 0.034, 0.075, 0.014, 0, 0.032, 0.207);
    // compact red dot: housing, glass, the dot
    k.box('body', 'poly', 0.03, 0.006, 0.05, 0, 0.1, -0.03);
    k.box('body', 'poly', 0.004, 0.03, 0.044, -0.014, 0.116, -0.03); k.box('body', 'poly', 0.004, 0.03, 0.044, 0.014, 0.116, -0.03);
    k.box('body', 'poly', 0.03, 0.005, 0.044, 0, 0.133, -0.03);
    k.box('body', 'glass', 0.024, 0.024, 0.002, 0, 0.117, -0.05);
    k.box('body', 'dot', 0.002, 0.002, 0.001, 0, 0.117, -0.03);
    // magazine (drops out), ribbed with a base plate
    k.box('mag', 'metal', 0.022, 0.12, 0.04, 0, -0.04, -0.08);
    k.box('mag', 'metal', 0.022, 0.07, 0.038, 0, -0.125, -0.074, -0.15);
    for (let i = 0; i < 4; i++) k.box('mag', 'dark', 0.0225, 0.004, 0.03, 0, -0.03 - i * 0.025, -0.08);
    k.box('mag', 'poly', 0.026, 0.01, 0.046, 0, -0.164, -0.068, -0.15);
    // charging handle on the left (pulled on reload)
    k.box('bolt', 'steel', 0.008, 0.008, 0.012, -0.026, 0.075, -0.16); k.box('bolt', 'poly', 0.016, 0.01, 0.01, -0.034, 0.075, -0.16);
    k.anchor('muzzle', 'body', 0, Y, -0.322); k.anchor('eject', 'body', 0.026, 0.062, -0.035); k.anchor('sight', 'body', 0, 0.117, -0.03);
    k.anchor('support', 'body', 0, -0.012, -0.185); k.anchor('magBase', 'mag', 0, -0.168, -0.066); k.anchor('grab', 'bolt', -0.036, 0.075, -0.16);
    return k.done({ magDir: [0, -1, 0.1], magTravel: 0.26, bolt: 0.05, flash: 0.9, size: 0.5 });
  },
  rifle() {
    const k = new Kit(), Y = 0.064;
    // lower and upper receiver, forward assist, port cover, charging handle slot
    k.box('body', 'metal', 0.034, 0.045, 0.16, 0, 0.022, -0.02);
    k.box('body', 'metal', 0.03, 0.04, 0.065, 0, -0.002, -0.075);
    k.box('body', 'metal', 0.034, 0.042, 0.21, 0, Y, -0.05);
    k.rail('body', 'metal', 0, Y + 0.024, 0.045, -0.145, 0.022);
    k.cyl('body', 'steel', 0.0065, 0.02, 0.02, Y + 0.004, 0.015, 8, 0, 0, 0);
    k.box('body', 'dark', 0.002, 0.018, 0.055, 0.0175, Y - 0.002, -0.045);
    k.box('body', 'steel', 0.004, 0.008, 0.016, -0.0175, 0.03, 0.02); // selector
    for (const [y, z] of [[0.012, 0.03], [0.012, -0.075], [0.045, 0.05], [0.045, -0.1]]) k.pinX('body', 'steel', 0.0025, 0.036, 0, y, z);
    // free-float handguard with M-LOK slots and a top rail, barrel, muzzle brake
    k.box('body', 'metal', 0.042, 0.046, 0.31, 0, Y - 0.002, -0.3);
    k.rail('body', 'metal', 0, Y + 0.025, -0.155, -0.45, 0.022);
    for (const x of [-0.0215, 0.0215]) for (let i = 0; i < 6; i++) k.box('body', 'dark', 0.002, 0.012, 0.03, x, Y - 0.004, -0.18 - i * 0.045);
    for (let i = 0; i < 5; i++) k.box('body', 'dark', 0.024, 0.002, 0.03, 0, Y - 0.026, -0.2 - i * 0.05);
    k.cyl('body', 'metal', 0.0092, 0.12, 0, Y, -0.51, 12);
    k.cyl('body', 'metal', 0.0135, 0.055, 0, Y, -0.595, 14);
    for (let i = 0; i < 3; i++) { k.box('body', 'dark', 0.03, 0.005, 0.008, 0, Y + 0.002, -0.58 - i * 0.014); }
    k.muzzle('body', 0.0135, 0, Y, -0.623);
    // grip, angled foregrip, buffer tube and collapsible stock (flat dark earth)
    lower(k, 'tan', 0.03, 0.36, 0.032);
    k.box('body', 'tan', 0.03, 0.035, 0.065, 0, Y - 0.04, -0.34, 0.45);
    k.cyl('body', 'metal', 0.015, 0.21, 0, 0.046, 0.16, 12);
    k.beam('body', 'tan', 0.04, 0.03, [0, 0.07, 0.14], [0, 0.066, 0.27]);
    k.box('body', 'tan', 0.04, 0.085, 0.12, 0, 0.03, 0.22);
    k.box('body', 'rubber', 0.044, 0.11, 0.016, 0, 0.025, 0.287);
    k.box('body', 'steel', 0.004, 0.014, 0.02, 0, -0.02, 0.2);
    // magnified optic on a mount: tube, bells, glass, a lit chevron
    k.box('body', 'metal', 0.026, 0.024, 0.07, 0, Y + 0.038, -0.03);
    k.cyl('body', 'metal', 0.019, 0.13, 0, Y + 0.066, -0.03, 16);
    k.cyl('body', 'metal', 0.024, 0.035, 0, Y + 0.066, -0.11, 16);
    k.cyl('body', 'metal', 0.022, 0.03, 0, Y + 0.066, 0.045, 16);
    k.box('body', 'metal', 0.012, 0.014, 0.03, 0, Y + 0.09, -0.04);
    k.cyl('body', 'glass', 0.021, 0.003, 0, Y + 0.066, -0.128, 16); k.cyl('body', 'glass', 0.019, 0.003, 0, Y + 0.066, 0.061, 16);
    k.box('body', 'dot', 0.003, 0.003, 0.001, 0, Y + 0.066, -0.03);
    // magazine (curved, drops out)
    k.box('mag', 'tan', 0.025, 0.09, 0.062, 0, -0.06, -0.076);
    k.box('mag', 'tan', 0.025, 0.08, 0.058, 0, -0.135, -0.062, -0.28);
    for (let i = 0; i < 3; i++) k.box('mag', 'dark', 0.0255, 0.004, 0.05, 0, -0.04 - i * 0.025, -0.076);
    k.box('mag', 'poly', 0.029, 0.012, 0.064, 0, -0.176, -0.05, -0.28);
    // charging handle (pulled on reload)
    k.box('bolt', 'metal', 0.034, 0.008, 0.012, 0, Y + 0.016, 0.058); k.box('bolt', 'metal', 0.01, 0.008, 0.04, 0, Y + 0.014, 0.04);
    k.anchor('muzzle', 'body', 0, Y, -0.628); k.anchor('eject', 'body', 0.02, Y, -0.045); k.anchor('sight', 'body', 0, Y + 0.066, 0.06);
    k.anchor('support', 'body', 0, Y - 0.05, -0.33); k.anchor('magBase', 'mag', 0, -0.18, -0.05); k.anchor('grab', 'bolt', 0.017, Y + 0.016, 0.058);
    return k.done({ magDir: [0, -0.97, 0.24], magTravel: 0.28, bolt: 0.06, flash: 1.2, size: 0.92 });
  },
  // a compound crossbow: the loaded bolt is the "magazine" (it slides in from behind on a reload), the cocking lever the bolt
  crossbow() {
    const k = new Kit(), Y = 0.062;
    // tiller, rail with a groove, butt and pad, grip
    k.box('body', 'poly', 0.04, 0.042, 0.42, 0, 0.036, -0.08);
    k.box('body', 'metal', 0.022, 0.01, 0.38, 0, Y - 0.004, -0.11);
    k.box('body', 'dark', 0.006, 0.004, 0.36, 0, Y + 0.002, -0.11);
    k.beam('body', 'poly', 0.038, 0.05, [0, 0.03, 0.1], [0, 0.012, 0.25]);
    k.box('body', 'poly', 0.036, 0.1, 0.03, 0, 0.0, 0.25);
    k.box('body', 'rubber', 0.04, 0.12, 0.02, 0, -0.002, 0.272);
    lower(k, 'poly', 0.02, 0.3, 0.03);
    k.box('body', 'poly', 0.034, 0.03, 0.12, 0, 0.004, -0.2); // the fore-stock under the rail
    // riser and the two limbs swept back to cams; foot stirrup
    k.box('body', 'metal', 0.075, 0.05, 0.05, 0, Y - 0.008, -0.31);
    for (const s of [-1, 1]) {
      k.beam('body', 'metal', 0.03, 0.012, [s * 0.03, Y - 0.006, -0.31], [s * 0.17, Y - 0.006, -0.29]);
      k.beam('body', 'metal', 0.026, 0.011, [s * 0.17, Y - 0.006, -0.29], [s * 0.27, Y - 0.006, -0.24]);
      k.pinY('body', 'steel', 0.016, 0.02, s * 0.275, Y - 0.006, -0.235, 12);
      k.beam('body', 'steel', 0.004, 0.004, [s * 0.27, Y + 0.002, -0.235], [s * 0.012, Y + 0.004, -0.04]); // the drawn string
      k.beam('body', 'steel', 0.006, 0.006, [s * 0.03, Y - 0.04, -0.34], [s * 0.035, Y - 0.06, -0.39]);
    }
    k.box('body', 'steel', 0.07, 0.006, 0.006, 0, Y - 0.062, -0.392);
    k.box('body', 'poly', 0.03, 0.02, 0.03, 0, Y + 0.006, -0.035); // the latch that holds the string
    // a red dot on a short mount
    k.box('body', 'poly', 0.03, 0.006, 0.05, 0, Y + 0.02, -0.07);
    k.box('body', 'poly', 0.004, 0.03, 0.044, -0.014, Y + 0.036, -0.07); k.box('body', 'poly', 0.004, 0.03, 0.044, 0.014, Y + 0.036, -0.07);
    k.box('body', 'poly', 0.03, 0.005, 0.044, 0, Y + 0.053, -0.07);
    k.box('body', 'glass', 0.024, 0.024, 0.002, 0, Y + 0.037, -0.09);
    k.box('body', 'dot', 0.002, 0.002, 0.001, 0, Y + 0.037, -0.07);
    // the bolt: a shaft, a broadhead and fletching (moves: it slides in from behind)
    k.cyl('mag', 'tan', 0.0045, 0.34, 0, Y + 0.01, -0.19, 8);
    k.box('mag', 'steel', 0.014, 0.004, 0.03, 0, Y + 0.01, -0.37, 0, 0, Math.PI / 4); k.box('mag', 'steel', 0.004, 0.014, 0.03, 0, Y + 0.01, -0.37);
    for (const r of [0, Math.PI / 2]) k.box('mag', 'shell', 0.022, 0.002, 0.04, 0, Y + 0.01, -0.035, 0, 0, r);
    // the cocking lever on the left (pulled on a reload)
    k.box('bolt', 'steel', 0.008, 0.012, 0.03, -0.026, 0.04, 0.0); k.box('bolt', 'poly', 0.016, 0.018, 0.014, -0.036, 0.04, 0.0);
    k.anchor('muzzle', 'mag', 0, Y + 0.01, -0.385); k.anchor('eject', 'body', 0.02, Y, -0.05); k.anchor('sight', 'body', 0, Y + 0.037, -0.05);
    k.anchor('support', 'body', 0, -0.012, -0.2); k.anchor('magBase', 'mag', 0, Y + 0.01, -0.03); k.anchor('grab', 'bolt', -0.036, 0.04, 0.0);
    return k.done({ magDir: [0, 0.35, 1], magTravel: 0.3, bolt: 0.04, flash: 0, size: 0.75, noEject: true });
  },
  // a flamethrower: a long tube with a vented heat shield, a nozzle with a pilot light, a fuel canister underneath (the magazine)
  flamer() {
    const k = new Kit(), Y = 0.05;
    k.box('body', 'metal', 0.05, 0.06, 0.16, 0, 0.034, -0.02); // the valve body
    k.cyl('body', 'metal', 0.02, 0.46, 0, Y, -0.3, 14);
    k.box('body', 'metal', 0.044, 0.012, 0.3, 0, Y + 0.026, -0.3);
    for (let i = 0; i < 8; i++) k.box('body', 'dark', 0.045, 0.006, 0.014, 0, Y + 0.027, -0.18 - i * 0.034);
    for (const x of [-0.023, 0.023]) k.box('body', 'metal', 0.004, 0.04, 0.3, x, Y + 0.008, -0.3);
    k.cyl('body', 'steel', 0.028, 0.05, 0, Y, -0.55, 14); k.cyl('body', 'dark', 0.018, 0.012, 0, Y, -0.575, 12);
    k.box('body', 'steel', 0.012, 0.012, 0.03, 0, Y - 0.03, -0.555); k.box('body', 'dot', 0.006, 0.006, 0.004, 0, Y - 0.03, -0.572); // the pilot light
    k.beam('body', 'rubber', 0.014, 0.014, [0.03, -0.02, -0.12], [0.03, Y - 0.01, -0.2]); // the fuel hose
    lower(k, 'poly', 0.03, 0.32, 0.034);
    k.box('body', 'poly', 0.028, 0.08, 0.032, 0, -0.012, -0.24); // the front handle
    for (let i = 0; i < 3; i++) k.box('body', 'rubber', 0.03, 0.008, 0.034, 0, -0.016 - i * 0.018, -0.24);
    k.beam('body', 'poly', 0.036, 0.05, [0, 0.04, 0.05], [0, 0.03, 0.22]); k.box('body', 'rubber', 0.04, 0.11, 0.02, 0, 0.012, 0.23);
    k.box('body', 'metal', 0.026, 0.006, 0.06, 0, Y + 0.036, -0.03); k.box('body', 'steel', 0.006, 0.012, 0.006, 0, Y + 0.044, -0.01); // a plain sight
    // the canister (drops out on a reload): red, with steel bands and a cap
    k.cyl('mag', 'shell', 0.04, 0.2, 0, -0.045, -0.12, 16);
    for (const z of [-0.04, -0.2]) k.cyl('mag', 'steel', 0.0415, 0.012, 0, -0.045, z, 16);
    k.cyl('mag', 'steel', 0.03, 0.02, 0, -0.045, -0.225, 12);
    // the valve wheel on the left (turned on a reload)
    k.pinX('bolt', 'steel', 0.016, 0.01, -0.03, 0.04, -0.02); k.box('bolt', 'poly', 0.012, 0.03, 0.006, -0.036, 0.04, -0.02);
    k.anchor('muzzle', 'body', 0, Y, -0.585); k.anchor('eject', 'body', 0.02, Y, -0.05); k.anchor('sight', 'body', 0, Y + 0.0505, -0.01); // the top of the post, so it does not stand over the aim point
    k.anchor('support', 'body', 0, -0.016, -0.24); k.anchor('magBase', 'mag', 0, -0.09, -0.12); k.anchor('grab', 'bolt', -0.036, 0.04, -0.02);
    return k.done({ magDir: [0, -1, 0.1], magTravel: 0.25, bolt: 0.03, flash: 0, size: 0.85, noEject: true });
  },
};

const CACHE = {};
export const GUN_IDS = Object.keys(DESIGNS);
// a new model of gun id: { id, root, parts: { slide, pump, bolt, mag, shell }, anchors, info }; geometry and materials are shared
export function buildGunModel(id) {
  if (!DESIGNS[id]) id = 'pistol';
  const D = CACHE[id] || (CACHE[id] = DESIGNS[id]()), M = gunMaterials();
  const root = new THREE.Group(), parts = { body: root };
  for (const [name, list] of Object.entries(D.parts)) {
    const g = name === 'body' ? root : new THREE.Group();
    if (g !== root) { root.add(g); parts[name] = g; }
    for (const { mat, geo } of list) { const m = new THREE.Mesh(geo, M[mat]); m.castShadow = true; g.add(m); }
  }
  const anchors = {};
  for (const [name, A] of Object.entries(D.anchors)) { const o = new THREE.Object3D(); o.position.fromArray(A.at); (parts[A.part] || root).add(o); anchors[name] = o; }
  if (parts.shell) parts.shell.visible = false;
  root.userData.gunId = id;
  return { id, root, parts, anchors, info: D.info };
}

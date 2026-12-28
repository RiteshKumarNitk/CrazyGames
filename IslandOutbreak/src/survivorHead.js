// The survivor's head, in neck space: the origin is the neck joint, the face looks down +Z and the right side is -X.
// The skull is a sphere pushed into a head by `shaper`: an ellipsoid whose jaw narrows to the chin, with soft bumps
// for the brow, cheekbones, chin and the back of the skull and dips for the eye sockets. Hair, beards and hats are
// shells over the same sphere: each point sits a thickness out from the skin, and outside its region it falls under
// the skin, so every edge follows its line (the hairline, the beard line) smoothly. Eyes, lids, nose, lips, ears and
// brows are small parts of their own. Returns three geometries: the head, the eyes (iris and pupil: they move to look)
// and the upper lids (they turn about the eyes' centre to blink).
import * as THREE from 'three';
import { smooth, paint, shell, chain, capsule, loft, mixHex, shade, hash3, ss, at, box, cyl } from './meshKit.js';

const bump = (n, x, y, z, w) => { const dx = n.x - x, dy = n.y - y, dz = n.z - z; return Math.exp(-(dx * dx + dy * dy + dz * dz) / (w * w)); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const dir = (x, y, z) => V(x, y, z).normalize();

// face shapes: half width, half height and half depth of the skull (m), how much the jaw narrows to the chin, and the
// heights of the bumps (m)
export const FACES = {
  oval: { rx: 0.079, ry: 0.121, rz: 0.1, jaw: 0.16, brow: 0.006, cheek: 0.005, hollow: 0.003, angle: 0.003, muzzle: 0.005, chin: 0.007 },
  round: { rx: 0.083, ry: 0.117, rz: 0.1, jaw: 0.13, brow: 0.005, cheek: 0.008, hollow: 0, angle: 0.004, muzzle: 0.006, chin: 0.004 },
  square: { rx: 0.081, ry: 0.12, rz: 0.1, jaw: 0.1, brow: 0.007, cheek: 0.005, hollow: 0.002, angle: 0.009, muzzle: 0.005, chin: 0.009 },
  long: { rx: 0.076, ry: 0.127, rz: 0.101, jaw: 0.2, brow: 0.006, cheek: 0.004, hollow: 0.003, angle: 0.003, muzzle: 0.005, chin: 0.008 },
  sharp: { rx: 0.077, ry: 0.122, rz: 0.1, jaw: 0.3, brow: 0.007, cheek: 0.008, hollow: 0.006, angle: 0.001, muzzle: 0.004, chin: 0.01 },
};
const CY = 0.121, CZ = 0.014; // the skull's centre above and in front of the neck joint

// shape(n, out, off): the point of unit direction n on the skin, off metres out along the radius
function shaper(F) {
  return (n, out, off = 0) => {
    const jaw = ss(-0.05, -0.9, n.y) * ss(-0.5, 0.2, n.z);
    // the lower face stands more upright than an ellipsoid's: the mouth and the chin are brought forward
    const lower = ss(-0.15, -0.8, n.y) * ss(0.35, 0.9, n.z);
    const sx = F.rx * (1 - F.jaw * jaw), sz = F.rz * (n.z < 0 ? 1.02 : (1 - 0.05 * ss(0.3, 1, n.z) * (1 - jaw)) * (1 + 0.17 * lower));
    let d = 0;
    for (const s of [1, -1]) {
      d += F.brow * bump(n, s * 0.3, 0.27, 0.91, 0.19);
      d -= 0.0075 * bump(n, s * 0.39, 0.09, 0.91, 0.13); // eye socket
      d += F.cheek * bump(n, s * 0.62, 0.0, 0.78, 0.22);
      d -= F.hollow * bump(n, s * 0.58, -0.38, 0.72, 0.2);
      d += F.angle * bump(n, s * 0.72, -0.55, 0.2, 0.25);
      d -= 0.003 * bump(n, s * 0.86, 0.35, 0.38, 0.25); // temples
    }
    d += 0.0025 * bump(n, 0, 0.26, 0.97, 0.14); // between the brows
    d += F.muzzle * bump(n, 0, -0.45, 0.89, 0.3);
    d += F.chin * (bump(n, 0.1, -0.82, 0.56, 0.2) + bump(n, -0.1, -0.82, 0.56, 0.2)) * 0.7;
    d += 0.006 * bump(n, 0, 0.2, -0.95, 0.4); // the back of the skull
    out.set(n.x * sx, n.y * F.ry, n.z * sz);
    const len = out.length();
    out.multiplyScalar((len + d + off) / len);
    out.y += CY; out.z += CZ;
    return out;
  };
}

// the hairline's height (n.y) round the head, by the angle from the front (0) to the back (pi)
const HAIRLINE = [[0, 0.56], [0.5, 0.52], [0.9, 0.43], [1.12, 0.12], [1.3, 0.1], [1.47, 0.33], [1.8, 0.3], [2.1, -0.12], [Math.PI, -0.42]];
const lineAt = (L, a) => { for (let i = 1; i < L.length; i++) if (a <= L[i][0]) { const t = (a - L[i - 1][0]) / (L[i][0] - L[i - 1][0]); return L[i - 1][1] + (L[i][1] - L[i - 1][1]) * t; } return L[L.length - 1][1]; };
const around = (n) => Math.abs(Math.atan2(n.x, n.z));
const scalp = (n, lift = 0, soft = 0.05) => { const h = lineAt(HAIRLINE, around(n)) + lift; return ss(h - soft, h + soft, n.y); };
// how a hat sits: its edge's height at the front and at the back
const hatLine = (front, back) => (n) => { const a = around(n) / Math.PI; return front + (back - front) * ss(0.15, 0.85, a); };
const covered = (n, line, soft = 0.04) => ss(line(n) - soft, line(n) + soft, n.y);

const strands = (n, k = 28) => { const a = Math.atan2(n.x, n.z); return 0.55 * Math.sin(a * k + n.y * 3.1) + 0.3 * Math.sin(a * k * 1.73 - n.y * 5.3 + 1.3); };

export function buildHead(A, o) {
  const F = { ...FACES[A.faceShape] || FACES.oval };
  const B = A.frame === 'b';
  if (B) { F.rx *= 0.965; F.ry *= 0.975; F.brow *= 0.35; F.jaw += 0.06; F.chin *= 0.6; F.angle *= 0.4; F.hollow *= 0.6; }
  const shape = shaper(F);
  const { skin, hairC, eyeC, hatOn, camo, topBase } = o;
  const Hd = [], Ey = [], Ld = [];
  const on = (n, off = 0) => shape(n, new THREE.Vector3(), off);
  // the skin's point in front at (x, y): the direction is found by a few corrections
  const surf = (x, y) => {
    const n = V(x / F.rx, (y - CY) / F.ry, 0), p = new THREE.Vector3();
    const fix = () => { n.z = Math.sqrt(Math.max(0.02, 1 - n.x * n.x - n.y * n.y)); n.normalize(); };
    fix();
    for (let i = 0; i < 10; i++) { shape(n, p, 0); n.x += ((x - p.x) / F.rx) * 0.9; n.y += ((y - p.y) / F.ry) * 0.9; fix(); }
    return shape(n, p, 0);
  };
  const faceZ = (x, y) => surf(x, y).z;

  // ---------------- skin: blush on the cheeks, darker under the jaw and in the sockets, stubble and face paint
  const stubble = A.face === 'stubble', paintOn = A.face === 'paint';
  const hairOn = A.hair !== 'bald' && A.hair !== 'afro', hairSkin = mixHex(hairC, skin, 0.25);
  const stub = mixHex(skin, hairC, 0.42), blush = mixHex(skin, 0xc0584a, 0.22), lipArea = mixHex(skin, 0xb05a50, 0.12);
  const beardZone = (n) => { const top = -0.38 + 0.42 * ss(0.55, 0.98, Math.abs(n.x)); return ss(top + 0.05, top - 0.07, n.y) * ss(-0.35, -0.1, n.z); };
  const mouthHole = (n) => { const e = (n.x / 0.22) ** 2 + ((n.y + 0.5) / 0.075) ** 2; return n.z > 0.6 ? ss(0.75, 1.25, e) : 1; };
  const skinAt = (n) => {
    let c = new THREE.Color(skin);
    c.lerp(new THREE.Color(blush), Math.min(1, (bump(n, 0.6, -0.1, 0.78, 0.2) + bump(n, -0.6, -0.1, 0.78, 0.2)) * 0.8));
    c.lerp(new THREE.Color(lipArea), bump(n, 0, -0.5, 0.86, 0.16));
    c.multiplyScalar(1 - 0.1 * ss(-0.55, -0.95, n.y) - 0.06 * (bump(n, 0.4, 0.06, 0.9, 0.12) + bump(n, -0.4, 0.06, 0.9, 0.12)));
    if (stubble || A.face === 'beard' || A.face === 'goatee' || A.face === 'moustache') { const k = beardZone(n) * mouthHole(n) * (stubble ? 0.75 : 0.45); c.lerp(new THREE.Color(stub), k); }
    if (hairOn) c.lerp(new THREE.Color(hairSkin), scalp(n, -0.04, 0.08) * (A.hair === 'buzz' || A.hair === 'fade' || A.hair === 'mohawk' ? 0.55 : 0.8));
    if (paintOn) { const k = Math.max(bump(n, 0.42, -0.02, 0.88, 0.09), bump(n, -0.42, -0.02, 0.88, 0.09), 0.7 * bump(n, 0.5, -0.2, 0.82, 0.07), 0.7 * bump(n, -0.5, -0.2, 0.82, 0.07)); c.lerp(new THREE.Color(0x2e3624), ss(0.35, 0.6, k)); }
    return c.getHex();
  };
  Hd.push(shell(shape, () => 0, skinAt));

  // ---------------- eyes: the white in the socket, the iris and pupil (they move), the lower lid; the upper lids blink
  // the eyeball's front stands a little out of the socket, so the white and the iris show between the lids
  const eyeR = 0.0118, eyeX = 0.031 * (B ? 0.97 : 1) * (F.rx / 0.079), eyeY = CY + 0.009, eyeZ = faceZ(eyeX, eyeY) - eyeR + 0.0026;
  for (const s of [1, -1]) {
    Hd.push(smooth(at(new THREE.SphereGeometry(eyeR, 10, 7), s * eyeX, eyeY, eyeZ), 0xeeebe4, 0.01));
    Hd.push(smooth(at(new THREE.SphereGeometry(eyeR * 1.09, 12, 4, 0, Math.PI * 2, Math.PI * 0.64, Math.PI * 0.36), s * eyeX, eyeY, eyeZ), shade(skin, 0.93), 0.01)); // lower lid
    Ey.push(smooth(at(new THREE.SphereGeometry(eyeR * 1.012, 14, 3, 0, Math.PI * 2, 0, 0.5), s * eyeX, eyeY, eyeZ, Math.PI / 2), eyeC, 0.06)); // iris
    Ey.push(smooth(at(new THREE.SphereGeometry(eyeR * 1.02, 10, 2, 0, Math.PI * 2, 0, 0.21), s * eyeX, eyeY, eyeZ, Math.PI / 2), 0x0c0a09, 0)); // pupil
    Ey.push(smooth(at(new THREE.SphereGeometry(eyeR * 1.026, 6, 1, 0, Math.PI * 2, 0, 0.075), s * eyeX, eyeY, eyeZ, Math.PI / 2 - 0.22, 0.2), 0xffffff, 0)); // the light caught in it
    // the upper lid: a cap over the top of the eye, turned about the eyes' centre line (lids pivot at y, z of the eyes)
    const lash = shade(hairC, 0.55);
    Ld.push(smooth(at(new THREE.SphereGeometry(eyeR * 1.12, 12, 5, 0, Math.PI * 2, 0, Math.PI * 0.56), s * eyeX, 0, 0), (x, y) => (y < eyeR * 0.12 ? lash : shade(skin, 0.97)), 0.01));
  }

  // ---------------- nose: one lofted shape, narrow between the eyes, wider and further out down to the tip, the wings
  // flaring at its foot; its sides and back are set into the face. Then the bulge of each wing and the nostrils under it
  const noseC = mixHex(skin, 0xc06a58, 0.07), nk = B ? 0.88 : 1;
  const NOSE = [[0.009, 0.0085, 0, 0.5], [-0.008, 0.0092, 0.0042, 0.6], [-0.022, 0.0094, 0.0088, 0.6], [-0.033, 0.0102, 0.0134, 0.55], [-0.04, 0.0128, 0.0164, 0.6], [-0.0455, 0.0158, 0.0148, 0.65], [-0.0495, 0.0152, 0.0096, 0.55]];
  const nose = NOSE.map(([dy, a, out, f]) => { const y = eyeY + dy, z = faceZ(0, y) - 0.0015, b = (out * nk + 0.0015) / (1 + f); return { y, a: a * nk, b, z, f }; });
  Hd.push(smooth(loft(nose, 14), (x, y) => mixHex(noseC, 0xc4604e, 0.08 * ss(eyeY - 0.03, eyeY - 0.042, y)), 0.006));
  const footY = eyeY - 0.0495, footZ = nose[6].z;
  for (const s of [1, -1]) {
    const wx = s * 0.0118 * nk, wy = eyeY - 0.0455;
    Hd.push(smooth(at(new THREE.SphereGeometry(1, 10, 7).scale(0.0042 * nk, 0.0048, 0.0052), wx, wy, faceZ(wx, wy) - 0.0008), noseC, 0.006));
    Hd.push(smooth(at(new THREE.SphereGeometry(1, 8, 4).scale(0.0036 * nk, 0.0012, 0.0046), s * 0.006 * nk, footY - 0.0002, footZ + 0.0044), shade(skin, 0.32), 0));
  }

  // ---------------- lips: a fuller lower lip under a thinner upper one, swelling only a little out of the skin and
  // following the face round its curve, their corners sinking into it; a dark line between them
  const mouthY = footY - 0.019, Mz = faceZ(0, mouthY), lipC = mixHex(skin, 0x9a4a42, B ? 0.58 : 0.48);
  const M = V(0, mouthY, Mz);
  const bend = (g) => { const P = g.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, P.getZ(i) - 6.5 * P.getX(i) ** 2); return g; };
  const lip = (w, h, d, y, out, tilt, c) => Hd.push(smooth(bend(at(new THREE.SphereGeometry(1, 16, 8).scale(w, h, d).rotateX(tilt), 0, mouthY + y, Mz + out - d)), c, 0.008));
  lip(0.0232, B ? 0.0058 : 0.0052, 0.012, 0.0048, 0.0013, 0.3, shade(lipC, 0.95));
  lip(0.0205, B ? 0.0072 : 0.0066, 0.012, -0.0062, 0.0017, -0.26, lipC);
  lip(0.0196, 0.0006, 0.006, -0.0001, 0.0007, 0, mixHex(lipC, 0x2a1210, 0.7));

  // ---------------- ears: a rim that curls from the lobe up the back and over the top, the flat of the ear inside
  // it, the dark bowl by the ear hole and the lobe; turned so the back edge stands a little off the head
  const mirrorX = (g) => { const P = g.attributes.position; for (let i = 0; i < P.count; i++) P.setX(i, -P.getX(i)); for (let i = 0; i < P.count; i += 3) { for (let k = 0; k < 3; k++) { const a = P.getComponent(i + 1, k); P.setComponent(i + 1, k, P.getComponent(i + 2, k)); P.setComponent(i + 2, k, a); } } return g; };
  const earC = mixHex(skin, 0xc06a58, 0.1);
  for (const s of [1, -1]) {
    const e = on(dir(1, 0.05, -0.18)); // where the ear meets the side of the head
    const parts = [
      at(new THREE.TorusGeometry(0.0205, 0.0042, 6, 20, Math.PI * 1.5).rotateZ(-Math.PI / 2).rotateY(Math.PI / 2).scale(1, 1.32, 1), 0.003, 0.002, -0.001),
      at(new THREE.SphereGeometry(1, 12, 8).scale(0.0035, 0.026, 0.0175), 0, 0.001, -0.001),
      at(new THREE.SphereGeometry(0.0072, 8, 6).scale(0.6, 1, 0.85), 0.0012, -0.026, 0.001),
      at(new THREE.TorusGeometry(0.0118, 0.0026, 5, 12, Math.PI * 1.1).rotateZ(-0.15).rotateY(Math.PI / 2).scale(1, 1.25, 1), 0.0026, 0.004, -0.002), // the inner ridge
    ].map((g) => { const m = smooth(g, earC, 0.01); m.rotateY(-0.42); m.rotateX(-0.12); m.translate(e.x + 0.005, e.y, e.z); return s > 0 ? m : mirrorX(m); });
    const bowl = smooth(at(new THREE.SphereGeometry(1, 10, 6).scale(0.0032, 0.0105, 0.008), 0.0008, -0.004, 0.0042), shade(skin, 0.62), 0);
    bowl.rotateY(-0.42); bowl.translate(e.x + 0.005, e.y, e.z);
    Hd.push(...parts, s > 0 ? bowl : mirrorX(bowl));
  }

  // ---------------- brows: a tapering strand along each brow ridge
  const browC = mixHex(shade(hairC, 0.85), skin, 0.18);
  for (const s of [1, -1]) {
    const xs = [0.1, 0.25, 0.42, 0.58], ys = B ? [0.255, 0.29, 0.3, 0.265] : [0.25, 0.27, 0.272, 0.245];
    const pts = xs.map((x, i) => { const y = ys[i]; return on(dir(s * x, y, Math.sqrt(Math.max(0.05, 1 - x * x - y * y))), 0.0003); });
    const r = B ? [0.002, 0.002, 0.0016, 0.001] : [0.0027, 0.0026, 0.0021, 0.0013];
    Hd.push(smooth(chain(pts, r, 5), browC, 0.03));
  }

  // ---------------- hair
  const hairCol = (n) => { const k = strands(n); return new THREE.Color(hairC).multiplyScalar(0.86 + 0.14 * k + 0.05 * ss(0.4, 1, n.y)).getHex(); };
  const buzzC = mixHex(hairC, skin, 0.35);
  const hairShell = (thick, color = hairCol, lift = 0, soft = 0.05) => Hd.push(shell(shape, (n) => { const m = scalp(n, lift, soft); return m * thick(n) - (1 - m) * 0.004; }, color, (n) => scalp(n, lift, soft) > 0.02));
  const flat = (t) => (hatOn ? Math.min(t, 0.0035) : t);
  const hs = A.hair;
  if (hs === 'short') hairShell((n) => flat(0.0068 + 0.0024 * strands(n) + 0.0035 * bump(n, 0.15, 0.62, 0.78, 0.22)));
  if (hs === 'buzz') hairShell(() => 0.0018, () => buzzC);
  if (hs === 'fade') hairShell((n) => 0.0015 + flat(0.0085 * ss(0.3, 0.62, n.y) * (1 + 0.25 * strands(n))), (n) => mixHex(buzzC, hairCol(n), ss(0.25, 0.55, n.y)));
  if (hs === 'curly') hairShell((n) => flat(0.011 + 0.006 * (0.5 + 0.5 * Math.sin(Math.atan2(n.x, n.z) * 17) * Math.sin(n.y * 19))));
  if (hs === 'afro') hairShell((n) => (hatOn ? 0.012 : 0.034 + 0.012 * ss(-0.2, 0.9, n.y)) + 0.005 * Math.sin(Math.atan2(n.x, n.z) * 13) * Math.sin(n.y * 15), hairCol, -0.06, 0.06);
  if (hs === 'long' || hs === 'ponytail' || hs === 'bun') hairShell((n) => (hs === 'long' ? flat(0.0072 + 0.003 * strands(n)) : 0.0034 + 0.0012 * strands(n, 40)));
  if (hs === 'mohawk') {
    hairShell(() => 0.0014, () => buzzC);
    if (!hatOn) Hd.push(shell(shape, (n) => { const m = ss(0.17, 0.07, Math.abs(n.x)) * ss(-0.35, -0.1, n.y) * scalp(n); return m * (0.03 * (0.7 + 0.3 * Math.abs(Math.sin(n.y * 9 + n.z * 7)))) - (1 - m) * 0.004; }, hairCol, (n) => Math.abs(n.x) < 0.2 && n.y > -0.4));
  }
  if (hs === 'long') { // down the back to the shoulder blades, and a strand in front of each ear
    const drape = new THREE.CylinderGeometry(1, 1, 1, 18, 6, true);
    const P2 = drape.attributes.position;
    for (let i = 0; i < P2.count; i++) {
      const a = Math.atan2(P2.getX(i), P2.getZ(i)), t = P2.getY(i) + 0.5; // t 1 top, 0 bottom
      const back = Math.cos(a) < 0.2, u = 1 - t, y = CY + 0.02 - u * 0.22;
      const w = (0.082 + 0.008 * u) * (back ? 1 : 0.88) * (1 - 0.32 * u * u * u), d = back ? 0.088 + 0.03 * u * u : 0.03;
      const k = 1 + 0.06 * Math.sin(a * 11 + t * 4);
      P2.setXYZ(i, Math.sin(a) * w * k, y, CZ - 0.025 + Math.cos(a) * d * k - (back ? 0 : 0.04));
    }
    Hd.push(smooth(drape, (x) => new THREE.Color(hairC).multiplyScalar(0.82 + 0.12 * Math.sin(x * 420)).getHex(), 0.04));
  }
  if (hs === 'ponytail') {
    const base = on(dir(0, 0.25, -0.97), 0.004);
    // one smooth tapered tube along a curve back and down, thickest a little below the tie (separate pieces showed
    // a step at every joint); strands run along it, so the shading varies round it, not along it
    const pts = [], rad = (t) => 0.0085 + 0.0065 * Math.sin(Math.min(1, t * 2.5) * 1.57) * (1 - 0.75 * t * t);
    for (let i = 0; i <= 9; i++) { const t = i / 9; pts.push(base.clone().add(V(0.004 * Math.sin(t * 3), -0.17 * t ** 1.15, -0.03 * Math.sin(Math.min(1, t * 2.2) * 1.4) - 0.012 * t))); }
    const curve = new THREE.CatmullRomCurve3(pts), tube = new THREE.TubeGeometry(curve, 22, 1, 9, false), tp = tube.attributes.position, tuv = tube.attributes.uv, c0 = new THREE.Vector3(), q = new THREE.Vector3();
    for (let i = 0; i < tp.count; i++) { const t = tuv.getX(i); curve.getPointAt(t, c0); q.fromBufferAttribute(tp, i).sub(c0).multiplyScalar(rad(t)).add(c0); tp.setXYZ(i, q.x, q.y, q.z); }
    const tip = curve.getPointAt(1), root = curve.getPointAt(0);
    const strand = (x, y, z) => new THREE.Color(hairC).multiplyScalar(0.88 + 0.09 * Math.sin(x * 1500 + z * 1100)).getHex();
    Hd.push(smooth(tube, strand, 0.03), smooth(at(new THREE.SphereGeometry(rad(1), 9, 6), tip.x, tip.y, tip.z), strand, 0.03), smooth(at(new THREE.SphereGeometry(rad(0), 9, 6), root.x, root.y, root.z), strand, 0.03));
    Hd.push(smooth(at(new THREE.TorusGeometry(0.0105, 0.0032, 5, 10), base.x, base.y - 0.008, base.z - 0.012, 1.0), 0x2a2420, 0));
  }
  if (hs === 'bun' && !hatOn) Hd.push(smooth(at(new THREE.IcosahedronGeometry(0.034, 2).scale(1, 0.85, 1), 0, CY + 0.08, CZ - 0.105), (x, y, z) => new THREE.Color(hairC).multiplyScalar(0.85 + 0.15 * Math.sin(x * 300 + y * 200)).getHex(), 0.04));

  // ---------------- beard, goatee, moustache
  const beardCol = (n) => new THREE.Color(hairC).multiplyScalar(0.85 + 0.15 * hash3(n.x * 40, n.y * 40, n.z * 40)).getHex();
  if (A.face === 'beard' || A.face === 'goatee') {
    const zone = A.face === 'beard' ? (n) => beardZone(n) * mouthHole(n) : (n) => ss(0.3, 0.2, Math.abs(n.x)) * ss(-0.55, -0.68, n.y) * ss(0.2, 0.45, n.z) * mouthHole(n);
    Hd.push(shell(shape, (n) => { const m = zone(n); return m * (0.003 + 0.005 * ss(-0.5, -0.9, n.y) + 0.0012 * hash3(n.x * 30, n.y * 30, 1)) - (1 - m) * 0.004; }, beardCol, (n) => zone(n) > 0.02));
  }
  if (A.face === 'moustache' || A.face === 'beard' || A.face === 'goatee') {
    for (const s of [1, -1]) {
      const pts = [V(0, M.y + 0.0115, M.z + 0.0005), V(s * 0.011, M.y + 0.011, M.z - 0.0012), V(s * 0.021, M.y + 0.0065, M.z - 0.006), V(s * 0.026, M.y + (A.face === 'moustache' ? -0.002 : 0.002), M.z - 0.01)];
      Hd.push(smooth(chain(pts, [0.004, 0.0042, 0.0034, 0.0022], 6), beardCol(V(0, 0, 1)), 0.04));
    }
  }
  if (A.face === 'scar') { const a = on(dir(-0.47, 0.38, 0.82), 0.0006), b = on(dir(-0.55, 0.02, 0.83), 0.0006); Hd.push(smooth(chain([a, a.clone().lerp(b, 0.5).add(V(0, 0, 0.0015)), b], [0.0012, 0.0018, 0.001], 5), mixHex(skin, 0xe8a8a0, 0.45), 0)); }
  if (A.face === 'bandage') {
    const c = on(dir(0.52, 0.5, 0.68), 0.0016);
    Hd.push(paint(at(box(0.034, 0.022, 0.003), c.x, c.y, c.z, -0.45, 0.62, 0.35), 0xe8e2d0, 0), paint(at(box(0.022, 0.034, 0.0034), c.x, c.y, c.z + 0.0004, -0.45, 0.62, 0.35), 0xd8d0bc, 0));
  }

  // ---------------- hats: shells over the hair (or the skin), each with its own edge
  const hairUnder = (n) => (hs === 'bald' ? 0 : hs === 'afro' ? 0.012 : 0.0035) * scalp(n);
  const hatShell = (line, thick, color, soft = 0.035) => Hd.push(shell(shape, (n) => { const m = covered(n, line, soft); return m * (hairUnder(n) + thick(n)) - (1 - m) * 0.004; }, color, (n) => covered(n, line, soft) > 0.02));
  const capC = camo ? camo[0] : topBase, capCol = camo ? (n) => camo[Math.floor(hash3(Math.floor(n.x * 5), Math.floor(n.y * 5), Math.floor(n.z * 5)) * camo.length)] : () => capC;
  if (A.hat === 'cap') {
    const L = hatLine(0.5, 0.2); hatShell(L, () => 0.0055, capCol);
    const f = on(dir(0, 0.5, 0.86), hairUnder(dir(0, 0.6, 0.8)) + 0.005);
    Hd.push(smooth(at(new THREE.CylinderGeometry(0.078, 0.078, 0.004, 14, 1, false, -Math.PI * 0.42, Math.PI * 0.84).scale(1, 1, 0.85), 0, f.y - 0.004, f.z - 0.035, -0.18), shade(capC, 0.75), 0.02, true));
    Hd.push(smooth(at(new THREE.SphereGeometry(0.006, 6, 4), 0, CY + F.ry + hairUnder(dir(0, 1, 0)) + 0.006, CZ), shade(capC, 0.8), 0.02)); // button
  }
  if (A.hat === 'beanie') {
    const L = hatLine(0.44, 0.02); const knit = (n) => 0.009 + 0.0008 * Math.sin(Math.atan2(n.x, n.z) * 44);
    hatShell(L, (n) => knit(n) + 0.004 * (1 - ss(L(n) + 0.02, L(n) + 0.16, n.y)), () => 0x3a4a5a);
  }
  if (A.hat === 'helmet') {
    const hc = camo || 0x4e5a3a, L = hatLine(0.42, 0.0);
    hatShell(L, (n) => 0.02 + 0.004 * (1 - ss(L(n), L(n) + 0.15, n.y)), (n) => (Array.isArray(hc) ? hc[Math.floor(hash3(Math.floor(n.x * 4), Math.floor(n.y * 4), Math.floor(n.z * 4)) * hc.length)] : hc), 0.025);
    const f = on(dir(0, 0.62, 0.78), 0.03);
    Hd.push(paint(at(box(0.045, 0.032, 0.022), f.x, f.y, f.z, -0.6), 0x2a2a28)); // NVG mount
    for (const s of [1, -1]) { const a = on(dir(s * 0.98, 0.15, -0.05), 0.012), b = on(dir(s * 0.3, -0.85, 0.42), 0.006); Hd.push(smooth(chain([a, a.clone().lerp(b, 0.5).add(V(s * 0.004, 0, 0)), b], [0.003, 0.003, 0.003], 4), 0x2a2622, 0)); } // chin strap
  }
  if (A.hat === 'boonie') {
    const bc = camo || 0x6b6a4c, L = hatLine(0.4, 0.3);
    hatShell(L, () => 0.012, Array.isArray(bc) ? (n) => bc[Math.floor(hash3(Math.floor(n.x * 5), Math.floor(n.y * 5), 2) * bc.length)] : () => bc);
    Hd.push(smooth(at(new THREE.CylinderGeometry(0.155, 0.16, 0.007, 18).scale(0.95, 1, 1.08), 0, CY + F.ry * 0.34 + 0.012, CZ - 0.004), bc, 0.03, true));
    Hd.push(smooth(at(new THREE.CylinderGeometry(F.rx + 0.022, F.rx + 0.024, 0.02, 16).scale(1, 1, F.rz / F.rx), 0, CY + F.ry * 0.42 + 0.018, CZ), shade(Array.isArray(bc) ? bc[2] : bc, 0.7), 0.02)); // band
  }
  if (A.hat === 'bandana') { const L = hatLine(0.42, 0.12); hatShell(L, (n) => 0.004 * ss(L(n) + 0.22, L(n) + 0.17, n.y), () => 0xb8302a); }
  if (A.hat === 'beret') { const bc = camo ? camo[0] : 0x6a1e22, L = hatLine(0.46, 0.2); hatShell(L, (n) => 0.006 + 0.022 * ss(0.3, 0.95, n.y) * (0.8 - 0.35 * n.x), () => bc); }
  if (A.hat === 'headset') {
    const hc = 0x2a2c2a;
    for (const s of [1, -1]) { const e = on(dir(s, 0.03, -0.1), 0.012); Hd.push(smooth(at(new THREE.CylinderGeometry(0.032, 0.032, 0.026, 12), e.x + s * 0.006, e.y, e.z, 0, 0, Math.PI / 2), hc, 0.02)); }
    const top = F.ry + hairUnder(dir(0, 1, 0)) + 0.008, side = F.rx + 0.026;
    Hd.push(smooth(at(new THREE.TorusGeometry(side, 0.0055, 5, 16, Math.PI).scale(1, top / side, 1), 0, CY + 0.004, CZ - 0.01), hc, 0.02));
    const e = on(dir(1, 0.03, -0.1), 0.03); Hd.push(smooth(chain([e, e.clone().add(V(-0.012, -0.035, 0.05)), V(M.x + 0.022, M.y + 0.002, M.z + 0.012)], [0.0025, 0.0025, 0.0045], 4), hc, 0));
  }
  // ---------------- eyewear
  if (A.extra === 'glasses') {
    const fr = 0x1a1a1a, z = eyeZ + eyeR + 0.006;
    for (const s of [1, -1]) {
      Hd.push(smooth(at(new THREE.TorusGeometry(0.0145, 0.0017, 4, 16).scale(1, 0.76, 1), s * eyeX, eyeY, z), fr, 0));
      Hd.push(smooth(at(new THREE.CylinderGeometry(0.014, 0.014, 0.0015, 14).scale(1, 1, 0.76), s * eyeX, eyeY, z, Math.PI / 2), 0x26323a, 0));
      const ear = on(dir(s, 0.12, -0.08), 0.004);
      Hd.push(smooth(capsule(V(s * (eyeX + 0.0145), eyeY + 0.002, z - 0.001), V(ear.x, ear.y + 0.004, ear.z + 0.012), 0.0015, 4), fr, 0));
    }
    Hd.push(smooth(capsule(V(-eyeX + 0.0145, eyeY + 0.004, z + 0.001), V(eyeX - 0.0145, eyeY + 0.004, z + 0.001), 0.0016, 4), fr, 0));
  }
  if (A.extra === 'goggles') {
    const up = A.hat === 'helmet' ? 0.6 : 0.55, f = on(dir(0, up, Math.sqrt(1 - up * up)), A.hat === 'helmet' ? 0.032 : hairUnder(dir(0, up, 0.8)) + 0.012);
    for (const s2 of [1, -1]) {
      Hd.push(smooth(at(new THREE.CylinderGeometry(0.019, 0.021, 0.014, 14), s2 * 0.026, f.y, f.z, Math.PI / 2 - 0.5, s2 * 0.32), 0x24282a, 0.02));
      Hd.push(smooth(at(new THREE.CylinderGeometry(0.0155, 0.0155, 0.004, 14), s2 * 0.026 + s2 * 0.0026, f.y + 0.0034, f.z + 0.0055, Math.PI / 2 - 0.5, s2 * 0.32), 0x5e7e8e, 0));
    }
    Hd.push(smooth(at(box(0.016, 0.012, 0.01), 0, f.y - 0.002, f.z + 0.002, -0.5), 0x24282a, 0.02)); // the bridge
    const L = hatLine(up - 0.04, up - 0.34);
    Hd.push(shell(shape, (n) => { const d = Math.abs(n.y - L(n) - 0.05); const m = ss(0.05, 0.02, d); return m * ((A.hat === 'helmet' ? 0.026 : hairUnder(n) + 0.003)) - (1 - m) * 0.004; }, () => 0x2a2a28, (n) => Math.abs(n.y - L(n) - 0.05) < 0.06));
  }

  return { head: Hd, eyes: Ey, lids: Ld, eye: { x: eyeX, y: eyeY, z: eyeZ, r: eyeR }, shape, F };
}

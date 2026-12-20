// 3D sound placement, done by hand instead of with PannerNodes: one gain, one low-pass and one stereo pan per
// voice. That is cheap enough for a big wave, and the same in first and third person because the listener sits
// at the player's head (not at the third-person camera, 4 m behind) and faces where the camera faces.
//
// listener: { x, y, z, fx, fz (unit forward on the ground), rx, rz (unit right on the ground) }
// returns null when the sound is out of range, else { gain (0..1), pan (-1 left .. 1 right), lp (Hz) }

export function makeListener() { return { x: 0, y: 0, z: 0, fx: 0, fz: 1, rx: -1, rz: 0 }; }

// from the camera's world matrix (right = column 0, forward = minus column 2) and a head position
export function setListener(L, m, x, y, z) {
  L.x = x; L.y = y; L.z = z;
  let rx = m[0], rz = m[2], n = Math.hypot(rx, rz) || 1; L.rx = rx / n; L.rz = rz / n;
  let fx = -m[8], fz = -m[10]; n = Math.hypot(fx, fz) || 1; L.fx = fx / n; L.fz = fz / n;
  return L;
}

// ref: full volume up to this distance; range: silent from here on
export function spatial(L, p, range = 40, ref = 3, out = {}) {
  const dx = p.x - L.x, dy = p.y - L.y, dz = p.z - L.z, d2 = dx * dx + dy * dy + dz * dz;
  if (d2 >= range * range) return null;
  const d = Math.sqrt(d2), h = Math.sqrt(dx * dx + dz * dz), k = d / range;
  // close to an inverse-distance law, eased to zero at the edge of the range
  out.gain = Math.pow(ref / Math.max(ref, d), 0.85) * (1 - k * k);
  const side = h > 1e-3 ? (dx * L.rx + dz * L.rz) / h : 0, front = h > 1e-3 ? (dx * L.fx + dz * L.fz) / h : 1;
  out.pan = side * Math.min(1, h / 2) * 0.85; // a sound right on top of you is in both ears
  // the air takes the highs off far sounds, and a sound behind the head is a little duller
  out.lp = Math.min(20000, 22000 / (1 + d / 9)) * (front < 0 ? 1 + 0.35 * front : 1);
  return out;
}

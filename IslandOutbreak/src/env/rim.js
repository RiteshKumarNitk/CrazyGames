// Rim light: a thin edge of sky light round a body's outline, strongest where the surface faces up and away from the
// camera (shoulders, the top of the head, the back of a raised arm), so a figure reads against the dark. One set of
// uniforms for every material that takes it: the colour follows the time of day (a cool moonlight at night, a warm
// edge at dusk, a faint one by day) and the weather (dimmer under cloud). Looks only: no light is added to the scene
// (a new light would recompile every lit shader), it is a few sums in the shaders that already run.
import * as THREE from 'three';

// colour and strength per phase of the day (the strength is in the colour); the flesh shader and the survivor, the
// first-person hands and the guns share them
export const RIM = {
  day: new THREE.Color(0xfff1dc).multiplyScalar(0.1),
  dusk: new THREE.Color(0xffb27a).multiplyScalar(0.26),
  night: new THREE.Color(0x7fa4ff).multiplyScalar(0.34),
  power: 3, // the edge's width: higher is thinner
};
export const RIM_U = {
  rimColor: { value: new THREE.Color() },
  rimUp: { value: new THREE.Vector3(0, 1, 0) }, // the world's up in view space (set per frame from the camera)
  rimOn: { value: 1 }, // 0 on Graphics Low for the materials that had no rim before (the zombies keep theirs)
};
// Graphics Low: the new rims are off (the zombies' own rim stays, as before)
export function setRimQuality(level) { RIM_U.rimOn.value = level === 'low' ? 0 : 1; }

const _up = new THREE.Vector3(), _c = new THREE.Color();
// e: the day-night blend (0 day, 1 night, smoothed as in daynight.js); overcast 0..1; camera: for the view-space up
export function setRimLight(e, overcast, camera) {
  const c = RIM_U.rimColor.value;
  if (e < 0.5) c.copy(RIM.day).lerp(RIM.dusk, e * 2); else c.copy(RIM.dusk).lerp(_c.copy(RIM.night), (e - 0.5) * 2);
  c.multiplyScalar(1 - 0.45 * overcast);
  if (camera) { _up.set(0, 1, 0).transformDirection(camera.matrixWorldInverse); RIM_U.rimUp.value.copy(_up); }
}
export function rimColorNow() { return RIM_U.rimColor.value; }

// the GLSL: needs 'normal' (view space) and 'vViewPosition', as every lit three.js material has. k scales it per material
export const RIM_HEAD = /* glsl */`
uniform vec3 rimColor;
uniform vec3 rimUp;
uniform float rimOn;
vec3 rimLight(vec3 n, vec3 viewPos, float k) {
  float f = pow(1.0 - clamp(dot(n, normalize(viewPos)), 0.0, 1.0), ${RIM.power.toFixed(1)});
  float up = 0.2 + 0.8 * clamp(dot(n, rimUp) * 0.5 + 0.5, 0.0, 1.0);
  return rimColor * (f * up * k);
}
`;

const patched = new WeakSet();
// adds the rim to a lit MeshStandardMaterial (or Phong / Lambert); k: its strength (cloth less, skin and metal more).
// Call it again on a clone: clone() does not copy onBeforeCompile.
export function addRim(m, k = 1) {
  if (!m || patched.has(m)) return m;
  patched.add(m);
  const prev = m.onBeforeCompile, prevKey = m.customProgramCacheKey;
  const own = Object.prototype.hasOwnProperty.call(m, 'onBeforeCompile');
  m.onBeforeCompile = (s, r) => {
    if (own) prev.call(m, s, r);
    Object.assign(s.uniforms, RIM_U);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + RIM_HEAD)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n  if (rimOn > 0.5) reflectedLight.indirectSpecular += rimLight(normal, vViewPosition, ${k.toFixed(3)});`);
  };
  m.customProgramCacheKey = () => (own ? prevKey.call(m) : '') + '|rim' + k.toFixed(3);
  m.needsUpdate = true;
  return m;
}

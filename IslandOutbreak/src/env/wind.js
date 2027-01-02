// Wind: one set of uniforms shared by every material that sways (tree leaves, grass, smoke, rain).
// The sway is done in the vertex shader, so it costs nothing on the CPU and draws no extra calls.
import * as THREE from 'three';

export const WIND = {
  time: { value: 0 },
  strength: { value: 0.35 }, // 0 = still air, 1 = storm
  dir: { value: new THREE.Vector2(0.8, 0.6).normalize() },
};

// tree tops and grass bend with the wind; the trunk base stays put (sway grows with height above
// the plant's origin). The push is turned into each instance's own frame so a whole forest leans
// the same way even though every tree is rotated differently.
export function addWind(material) {
  if (material.userData.wind) return material;
  material.userData.wind = true;
  // another patch already on the material (the trees' own, env/pbr.js) runs first, and keeps its program key
  const prev = material.onBeforeCompile, prevKey = material.customProgramCacheKey;
  const own = Object.prototype.hasOwnProperty.call(material, 'onBeforeCompile');
  material.onBeforeCompile = (sh, r) => {
    if (own) prev.call(material, sh, r);
    sh.uniforms.uWindT = WIND.time; sh.uniforms.uWindS = WIND.strength; sh.uniforms.uWindD = WIND.dir;
    sh.vertexShader = 'uniform float uWindT;\nuniform float uWindS;\nuniform vec2 uWindD;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      {
      #ifdef USE_INSTANCING
        vec3 ip = instanceMatrix[3].xyz;
        mat3 im = mat3(instanceMatrix);
        float is2 = max(dot(im[0], im[0]), 1e-4);
        vec3 wd = transpose(im) * vec3(uWindD.x, 0.0, uWindD.y) / is2;
        vec3 sd = transpose(im) * vec3(-uWindD.y, 0.0, uWindD.x) / is2;
      #else
        vec3 ip = vec3(0.0);
        vec3 wd = vec3(uWindD.x, 0.0, uWindD.y);
        vec3 sd = vec3(-uWindD.y, 0.0, uWindD.x);
      #endif
        float hh = max(transformed.y, 0.0);
        float ph = ip.x * 0.13 + ip.z * 0.09;
        float gust = 0.55 + 0.45 * sin(uWindT * 0.37 + ip.x * 0.011);
        float sway = (sin(uWindT * 1.25 + ph) * 0.7 + sin(uWindT * 2.7 + ph * 1.9) * 0.3) * uWindS * gust;
        float bend = 0.05 * min(hh, 1.5) + 0.0032 * hh * hh;
        float flutter = sin(uWindT * 6.5 + dot(transformed.xz, vec2(2.7, 3.1)) + ph) * 0.035 * uWindS * step(1.2, hh);
        transformed += wd * (sway + uWindS * 0.35) * bend + sd * (sway * 0.35 * bend + flutter);
      }`);
  };
  material.customProgramCacheKey = own ? () => prevKey.call(material) + '|wind1' : () => 'wind1';
  material.needsUpdate = true;
  return material;
}

export function updateWind(dt, target) {
  WIND.time.value += dt;
  const s = WIND.strength;
  s.value += (target - s.value) * Math.min(1, dt * 0.6); // gusts build up and die down slowly
}

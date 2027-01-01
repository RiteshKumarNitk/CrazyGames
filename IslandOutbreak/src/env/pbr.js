// The world's materials on Graphics Medium and High: physically based (MeshStandardMaterial) instead of plain
// Lambert, so each surface takes the light its own way: glass and wet ground are glossy and mirror the sky, metal
// shines and reflects, painted metal and car paint have a sheen, wood, stone, earth and cloth stay rough.
// Graphics Low (phones by default) keeps the Lambert material it always had: nothing here runs there.
//
// - What a surface is comes from the colour its part was built with (island/util.js part()): a small table of the
//   glass, metal, rust and paint colours below. Every other part is rough and not metal. merge() writes the pair as
//   the 'pbr' attribute (roughness, metalness; 0, 0 means "rough, not metal").
// - The reflections come from a sky picture made once at start (a gradient sphere, prefiltered with PMREM), dimmed
//   at night (setWorldLight). It adds only reflections: the ambient light stays the hemisphere light it always was,
//   so the world is as bright as before and only gains its gloss.
// - Rain wets the ground: the terrain and rocks darken and turn glossy as the rain goes on, and puddles form in the
//   flat places and mirror the sky (setWorldWet; it dries slowly after). Buildings and props stay dry (their floors
//   would be wet under a roof).
// No textures and no files: the puddles are noise from the world position, worked out in the shader.
import * as THREE from 'three';

// [roughness, metalness]
export const SURFACE = {
  glass: [0.06, 0], metal: [0.42, 0.78], painted: [0.5, 0.35], rust: [0.8, 0.3], paint: [0.3, 0.3], rubber: [0.93, 0], brass: [0.32, 0.92],
};
// part colours that are not rough wood, stone or earth (the colours come from kit.js, buildings.js, houses.js, world.js)
const BY_HEX = new Map([
  ...[0x26323a, 0x1c2228, 0x1d2a33, 0xcfd0c8].map((h) => [h, 'glass']), // window panes, car glass, broken glass
  ...[0x6f7378, 0x45484c, 0x5a5f63, 0x5a5a5a, 0x9aa0a4].map((h) => [h, 'metal']), // posts, latches, trims, chimneys, a warehouse's inside
  ...[0x8a9096, 0x6f767c, 0x9a3b2a, 0x2f5f8a, 0x3f7a4a, 0xc0702a, 0x6b6e70, 0x8a2f4a, 0xb09a3a].map((h) => [h, 'painted']), // warehouse walls and roof, containers
  ...[0x7a4a2c, 0x6b3f22, 0x4a2c1c].map((h) => [h, 'rust']),
  ...[0x8a3b32, 0x3f5d74, 0x9a9a8e, 0x6f7a5a, 0xb59a52, 0x55505a, 0x2f3a46].map((h) => [h, 'paint']), // car bodies
  [0x1d1d1f, 'rubber'], [0xc9a24a, 'brass'],
]);
export const surfaceOf = (hex) => { const k = BY_HEX.get(hex); return k ? SURFACE[k] : null; };

let ENV = null, WET = 0;
const mats = [], U = { worldWet: { value: 0 }, worldIblDiffuse: { value: 0 } };

// a sky to reflect: bright toward the horizon, blue overhead, dark earth below (prefiltered once, about 10 ms)
export function setWorldEnvironment(renderer) {
  if (ENV || !mats.length) return;
  const sc = new THREE.Scene(), g = new THREE.SphereGeometry(10, 32, 16), p = g.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color();
  const top = new THREE.Color(0x6f9fcc), hor = new THREE.Color(0xd4e2ea), low = new THREE.Color(0x56604a);
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 10; if (y >= 0) c.copy(hor).lerp(top, Math.pow(y, 0.6)); else c.copy(hor).lerp(low, Math.min(1, -y * 4)); c.toArray(col, i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  sc.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const pm = new THREE.PMREMGenerator(renderer); ENV = pm.fromScene(sc, 0.02).texture; pm.dispose(); g.dispose();
  for (const m of mats) { m.envMap = ENV; m.needsUpdate = true; }
}
// k: 1 by day, low at night (the sky is dark), so the reflections dim with the light; a storm's grey sky dims them too
let LIGHT = 1, RAIN = 0;
const applyEnv = () => { const v = LIGHT * (1 - 0.55 * RAIN); for (const m of mats) m.envMapIntensity = v; };
export function setWorldLight(k) { LIGHT = k; applyEnv(); }
// how wet the ground is: follows the rain (0 .. 1) over about 20 s, and dries over about a minute and a half
export function setWorldWet(rain, dt) {
  const to = Math.min(1, rain * 2.2);
  WET += (to - WET) * Math.min(1, dt / (to > WET ? 20 : 90));
  U.worldWet.value = WET; RAIN = Math.min(1, rain); applyEnv();
}
export const worldWet = () => WET;

const NOISE = /* glsl */`
varying vec2 vPbr;
varying vec3 vWorldP;
uniform float worldWet;
uniform float worldIblDiffuse;
float worldHash(vec2 p) { p = fract(p * vec2(0.3183099, 0.3678794)) * 17.0; return fract(p.x * p.y * (p.x + p.y)); }
float worldNoise(vec2 x) { vec2 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(worldHash(i), worldHash(i + vec2(1, 0)), f.x), mix(worldHash(i + vec2(0, 1)), worldHash(i + vec2(1, 1)), f.x), f.y); }
`;
// wet: rain darkens and glosses it, and puddles gather on the flat parts
export function worldMaterial({ side = THREE.FrontSide, wet = false } = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.92, metalness: 0, side, envMapIntensity: 1 });
  if (ENV) m.envMap = ENV;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 pbr;\nvarying vec2 vPbr;\nvarying vec3 vWorldP;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
  vPbr = pbr;
  vec4 wp4 = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    wp4 = instanceMatrix * wp4;
  #endif
  vWorldP = (modelMatrix * wp4).xyz;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + NOISE)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n  if (vPbr.x > 0.0) roughnessFactor = vPbr.x;')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n  metalnessFactor = vPbr.y;')
      // rough grass, wood and stone get no sheen at all, so they look exactly as they did with Lambert
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n  { float gloss = 1.0 - smoothstep(0.35, 0.9, material.roughness); material.specularColor *= gloss; material.specularColorBlended *= gloss; material.specularF90 *= gloss; }')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
  #ifdef WORLD_WET
    if (worldWet > 0.001) {
      vec3 upV = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
      float flatUp = smoothstep(0.62, 0.93, dot(normal, upV));
      float pud = worldNoise(vWorldP.xz * 0.32) * 0.65 + worldNoise(vWorldP.xz * 1.35 + 7.0) * 0.35;
      float puddle = smoothstep(0.7, 0.76, pud) * smoothstep(0.86, 0.97, dot(normal, upV)) * smoothstep(0.4, 0.9, worldWet);
      float w = worldWet * (0.5 + 0.5 * flatUp);
      diffuseColor.rgb *= 1.0 - 0.28 * w - 0.2 * puddle; // wet earth is darker, a puddle darker still
      roughnessFactor = mix(roughnessFactor, 0.6, w * 0.8); // damp, not glass: a soft sheen
      roughnessFactor = mix(roughnessFactor, 0.06, puddle); // a puddle mirrors the sky
    }
  #endif`)
      // the sky picture adds reflections only; the ambient light stays the hemisphere light (worldIblDiffuse 0). And
      // only glossy things mirror it: rough grass, wood and stone (roughness 0.9) would turn milky with the sky's sheen
      .replace('#include <lights_fragment_maps>', THREE.ShaderChunk.lights_fragment_maps
        .replace('iblIrradiance += getIBLIrradiance( geometryNormal );', 'iblIrradiance += getIBLIrradiance( geometryNormal ) * worldIblDiffuse;')
        .replace('radiance += iblRadiance;', 'radiance += iblRadiance * (1.0 - smoothstep(0.35, 0.9, material.roughness));'));
  };
  if (wet) m.defines = { WORLD_WET: '' };
  m.customProgramCacheKey = () => 'world1' + (wet ? 'w' : '');
  mats.push(m);
  return m;
}

// How a zombie's flesh takes the light: rotten skin that is lumpy and a little wet, matte cloth, hard teeth and claws,
// shading round instead of faceted, darker where the body folds (armpits, under the jaw, between the legs) and a cold
// edge of sky light round the outline, so a body still reads against the dark. No textures: the surface detail is
// noise from the vertex's place on the body, worked out in the shader, so nothing new is loaded.
//
// Each vertex says what it is in its 'surf' attribute: x the surface (0 cloth, 1 skin, 2 hard: teeth, nails, bone)
// and y how much of the eyes' glow falls on it (the sockets round a glowing eye). zombieModel.js paints it as it paints
// the colours. Looks only: nothing here touches the hit spheres, the rig or the animation.
import * as THREE from 'three';
import { RIM_U, RIM_HEAD } from './env/rim.js';

let LOW = false; // Settings > Graphics low: no surface noise (the bumps and blotches), the rest stays
const mats = [];
export function setFleshQuality(level) {
  const low = level === 'low'; if (low === LOW) return; LOW = low;
  for (const m of mats) { if (low) m.defines.FLESH_LOW = ''; else delete m.defines.FLESH_LOW; m.needsUpdate = true; }
}

const VERT_HEAD = /* glsl */`
attribute vec2 surf;
varying vec2 vSurf;
varying vec3 vObj;
`;
const FRAG_HEAD = /* glsl */`
varying vec2 vSurf;
varying vec3 vObj;
uniform vec3 fleshSpill;
uniform float fleshRim;
uniform float fleshMoon;
uniform float fleshAlbedo;
uniform vec2 fleshKnee;
${RIM_HEAD}float fleshHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float fleshNoise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(fleshHash(i), fleshHash(i + vec3(1, 0, 0)), f.x), mix(fleshHash(i + vec3(0, 1, 0)), fleshHash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(fleshHash(i + vec3(0, 0, 1)), fleshHash(i + vec3(1, 0, 1)), f.x), mix(fleshHash(i + vec3(0, 1, 1)), fleshHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
`;

// emissive: the hit flash's colour (a flash material is the same shader with another emissive)
export function fleshMaterial({ emissive = 0x000000 } = {}) {
  const m = new THREE.MeshPhongMaterial({ vertexColors: true, emissive, specular: 0x3a3a34, shininess: 30 });
  // albedo: rotten flesh and filthy cloth reflect little, so a flashlight close up does not turn the body to white clay
  const U = { fleshSpill: { value: new THREE.Color(0xffe066).multiplyScalar(0.6) }, fleshRim: { value: 0.55 }, fleshAlbedo: { value: 0.66 }, fleshKnee: { value: new THREE.Vector2(3.0, 2.0) }, fleshMoon: { value: 1.0 } };
  m.userData.flesh = U;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, RIM_U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + VERT_HEAD)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj = position; vSurf = surf;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + FRAG_HEAD)
      .replace('#include <color_fragment>', /* glsl */`#include <color_fragment>
  float skinK = clamp(1.0 - abs(vSurf.x - 1.0), 0.0, 1.0), clothK = clamp(1.0 - vSurf.x, 0.0, 1.0), hardK = clamp(vSurf.x - 1.0, 0.0, 1.0);
  float near = clamp(1.4 - length(vViewPosition) / 18.0, 0.0, 1.0); // the fine detail fades out with distance (no shimmer)
  float blot = fleshNoise(vObj * 7.0 + 3.3);
  float coarse = 0.5, fine = 0.5, vein = 0.0, fold = 0.5;
  #ifndef FLESH_LOW
    // skin and cloth are separate parts (surf.x is 1 or 0 across a whole part), so each pays only for its own noise
    if (skinK > 0.001) {
      coarse = fleshNoise(vObj * 41.0); fine = coarse * 0.62 + fleshNoise(vObj * 97.0 + 7.1) * 0.38;
      vein = smoothstep(0.84, 0.97, 1.0 - abs(fleshNoise(vObj * 16.0 + 11.0) * 2.0 - 1.0)) * skinK; // dark veins under the skin
    } else if (clothK > 0.001) {
      fine = 0.2 + fleshNoise(vObj * 97.0 + 7.1) * 0.6; // the weave, close up
      fold = fleshNoise(vec3(vObj.x * 22.0, vObj.y * 4.5, vObj.z * 22.0) + 5.0); // folds that run down
    }
  #endif
  // rotten skin is blotchy and veined, cloth stained; teeth stay as painted
  diffuseColor.rgb *= fleshAlbedo + hardK * (1.0 - fleshAlbedo) * 0.6;
  diffuseColor.rgb *= 1.0 + (blot - 0.5) * (0.45 * skinK + 0.34 * clothK) + (fine - 0.5) * near * (0.3 * skinK + 0.34 * clothK);
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.5, 0.42, 0.55), vein * 0.75);
  #ifndef FLESH_LOW
    diffuseColor.rgb *= 1.0 - clothK * 0.3 * smoothstep(0.5, 0.85, fold); // cloth gathers dirt in its folds
  #endif
  float wet = clamp((diffuseColor.r - max(diffuseColor.g, diffuseColor.b)) * 9.0, 0.0, 1.0) * skinK; // raw, red flesh glistens`)
      .replace('#include <lights_phong_pars_fragment>', /* glsl */`#include <lights_phong_pars_fragment>
// a flashlight a step away lights the body about eight times brighter than the sun: past the knee (the sun's
// strength) a light rises slowly, so the skin keeps its colour and detail instead of burning to white clay
void RE_Direct_Flesh( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
  IncidentLight L = directLight;
  float lum = dot(L.color, vec3(0.2126, 0.7152, 0.0722));
  if (lum > fleshKnee.x) { float over = lum - fleshKnee.x; L.color *= (fleshKnee.x + over / (1.0 + over / fleshKnee.y)) / lum; }
  RE_Direct_BlinnPhong(L, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
}
#undef RE_Direct
#define RE_Direct RE_Direct_Flesh`)
      .replace('#include <specularmap_fragment>', /* glsl */`#include <specularmap_fragment>
  specularStrength = 0.05 * clothK + skinK * (0.3 + 1.5 * wet + 0.4 * fine + 0.5 * vein) + hardK * 0.8;`)
      .replace('#include <normal_fragment_maps>', /* glsl */`#include <normal_fragment_maps>
  #ifndef FLESH_LOW
    // lumps and creases: the normal leans by noise fixed to the body (a bump from screen derivatives drew the
    // triangles' edges as dotted lines, as the 2 x 2 pixel blocks met them); creases on cloth run down
    if (near > 0.0) { // (far away the lean is 0: no noise to pay for)
      vec3 lean = skinK > 0.001 ? vec3(coarse - 0.5, fleshNoise(vObj * 41.0 + 13.0) - 0.5, fine - 0.5) * skinK * 0.9
        : vec3(fleshNoise(vec3(vObj.x * 34.0, vObj.y * 7.0, vObj.z * 34.0)) - 0.5, 0.0, blot - 0.5) * clothK * 0.5;
      normal = normalize(normal + (lean - normal * dot(lean, normal)) * near); // (the veins only darken: their sharp ridge would step along the pixel blocks)
    }
  #endif`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n  totalEmissiveRadiance += fleshSpill * vSurf.y;')
      .replace('#include <lights_phong_fragment>', /* glsl */`#include <lights_phong_fragment>
  material.specularShininess = mix(10.0, 64.0, clamp(skinK * 0.35 + wet * 0.65 + hardK * 0.6, 0.0, 1.0));`)
      .replace('#include <lights_fragment_end>', /* glsl */`#include <lights_fragment_end>
  #if defined( RE_IndirectDiffuse )
    float rim = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0);
    reflectedLight.indirectSpecular += irradiance * mix(vec3(0.6), diffuseColor.rgb, 0.4) * rim * fleshRim;
  #endif
  // the shared rim (moonlight at night): the outline stays readable in the dark; the flesh tints it a little
  reflectedLight.indirectSpecular += rimLight(normal, vViewPosition, fleshMoon) * mix(vec3(0.8), diffuseColor.rgb * 1.6, 0.3);`);
  };
  m.customProgramCacheKey = () => 'flesh2';
  if (LOW) m.defines = { FLESH_LOW: '' }; else m.defines = {};
  mats.push(m);
  return m;
}

// Baked shade from the body itself: a vertex deep in a fold (the armpit, under the chin, the inside of the mouth,
// between the fingers) sees little of the sky. The rest pose's surface is put in a grid of 2.5 cm cells, then each
// vertex looks out along twelve directions round its normal; what it runs into within 12 cm darkens it. Colours and
// their Blood off twins darken alike, so the blood and clean paints stay in step.
const DIRS = (() => { const out = [], g = Math.PI * (3 - Math.sqrt(5)); for (let i = 0; i < 12; i++) { const y = 0.15 + 0.85 * (i + 0.5) / 12, r = Math.sqrt(1 - y * y), a = i * g; out.push([Math.cos(a) * r, y, Math.sin(a) * r]); } return out; })();
export function bakeShade(geo, upto, k = 0.55, cols = []) {
  const P = geo.attributes.position.array, N = geo.attributes.normal.array, I = geo.index.array, cell = 0.025;
  geo.computeBoundingBox(); const bb = geo.boundingBox, o = bb.min.clone().subScalar(cell * 2);
  const nx = Math.ceil((bb.max.x - o.x) / cell) + 3, ny = Math.ceil((bb.max.y - o.y) / cell) + 3, nz = Math.ceil((bb.max.z - o.z) / cell) + 3;
  const grid = new Uint8Array(nx * ny * nz);
  // every triangle, filled at about the cell's size (in cell units, plain numbers: this was most of a look's build)
  const inv = 1 / cell, ox = o.x, oy = o.y, oz = o.z, C = new Float32Array(P.length);
  for (let i = 0; i < P.length; i += 3) { C[i] = (P[i] - ox) * inv; C[i + 1] = (P[i + 1] - oy) * inv; C[i + 2] = (P[i + 2] - oz) * inv; }
  for (let t = 0; t < I.length; t += 3) {
    const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3;
    const ax = C[a], ay = C[a + 1], az = C[a + 2], ux = C[b] - ax, uy = C[b + 1] - ay, uz = C[b + 2] - az, wx = C[c] - ax, wy = C[c + 1] - ay, wz = C[c + 2] - az;
    const L2 = Math.max(ux * ux + uy * uy + uz * uz, wx * wx + wy * wy + wz * wz, (ux - wx) ** 2 + (uy - wy) ** 2 + (uz - wz) ** 2);
    const n = Math.max(1, Math.ceil(Math.sqrt(L2) / 0.7)), f = 1 / n;
    for (let u = 0; u <= n; u++) for (let v = 0; v <= n - u; v++) {
      const i = (ax + (ux * u + wx * v) * f) | 0, j = (ay + (uy * u + wy * v) * f) | 0, l = (az + (uz * u + wz * v) * f) | 0; // inside the padded box: never below 0
      if (i < nx && j < ny && l < nz) grid[(l * ny + j) * nx + i] = 1;
    }
  }
  const nd = DIRS.length;
  for (let v = 0; v < upto; v++) {
    let ax = N[v * 3], ay = N[v * 3 + 1], az = N[v * 3 + 2]; const nl = Math.hypot(ax, ay, az); if (nl < 1e-3) continue; ax /= nl; ay /= nl; az /= nl;
    // t1 = (1, 0, 0) or (0, 1, 0) crossed with the normal, t2 = normal x t1
    let bx, by, bz; if (Math.abs(ax) > 0.9) { bx = az; by = 0; bz = -ax; } else { bx = 0; by = -az; bz = ay; }
    const bl = Math.hypot(bx, by, bz); bx /= bl; by /= bl; bz /= bl;
    const cx = ay * bz - az * by, cy = az * bx - ax * bz, cz = ax * by - ay * bx;
    const px = (P[v * 3] + ax * cell * 1.6 - ox) * inv, py = (P[v * 3 + 1] + ay * cell * 1.6 - oy) * inv, pz = (P[v * 3 + 2] + az * cell * 1.6 - oz) * inv;
    let occ = 0;
    for (let q = 0; q < nd; q++) {
      const D = DIRS[q], rx = (bx * D[0] + ax * D[1] + cx * D[2]) * 1.2, ry = (by * D[0] + ay * D[1] + cy * D[2]) * 1.2, rz = (bz * D[0] + az * D[1] + cz * D[2]) * 1.2;
      for (let s = 1; s <= 4; s++) {
        const fi = px + rx * s, fj = py + ry * s, fl = pz + rz * s; if (fi < 0 || fj < 0 || fl < 0) continue;
        const i = fi | 0, j = fj | 0, l = fl | 0;
        if (i < nx && j < ny && l < nz && grid[(l * ny + j) * nx + i] === 1) { occ += 1 - (s - 1) * 0.2; break; }
      }
    }
    const shade = 1 - k * Math.min(1, occ / DIRS.length) ** 1.2;
    for (const a of cols) { a[v * 3] *= shade; a[v * 3 + 1] *= shade; a[v * 3 + 2] *= shade; }
  }
}

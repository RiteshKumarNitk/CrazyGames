// Loads the animated CC0 animal models (Quaternius, via the Net Forge library) and
// hands out independent clones with their own animation mixers.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { clone as skeletonClone } from 'three/examples/jsm/utils/SkeletonUtils.js';

export const MODEL_NAMES = ['trex', 'triceratops', 'raptor', 'wyvern', 'bat', 'fox', 'deer', 'frog', 'fish', 'crab', 'dragon', 'dragon_whelp', 'pirate', 'ghost_skull', 'jelly_flyer', 'blob_bird', 'chest'];

// recolour by material name so each species reads clearly in a sunny jungle
const TINTS = {
  trex: { LightYellow: 0xd9c77a, LightGreen: 0x6f9a3c, Green: 0x3f6e2c },
  triceratops: { LightBrown: 0xd99a55, Purple: 0x8a5a9c, Brown: 0xa0643a },
  raptor: { LightBrown: 0xc98a5a, Brown: 0x7a4a2e },
  wyvern: { Main: 0xd8742e, Belly: 0xffd08a, Claws: 0x3a2a22 },
  ptero2: { Main: 0x2f9e98, Belly: 0xbff0d8, Claws: 0x2a2a2a },
  ptero3: { Main: 0x9a5ad0, Belly: 0xf0d0ff, Claws: 0x2a2a2a },
  dragonRed: { Dragon_Main: 0xd8432e, Dragon_Secondary: 0xffc04a, Dragon_Horn: 0xf2ead8 },
  dragonGreen: { Dragon_Main: 0x3fae4a, Dragon_Secondary: 0xffe066, Dragon_Horn: 0xf2ead8 },
  whelpPurple: { Dragon_Main: 0x9a5ad0, Dragon_Secondary: 0xffc8f0, Dragon_Horn: 0xffffff },
  parrotRed: { Birb_Main: 0xe8352a, Birb_Secondary: 0x2f7fe0, Birb_Beak: 0xffc61a },
  parrotGreen: { Birb_Main: 0x3fbf4a, Birb_Secondary: 0xffd23f, Birb_Beak: 0xff8a2a },
  parrotBlue: { Birb_Main: 0x2f8fe8, Birb_Secondary: 0xffd23f, Birb_Beak: 0x3a2a1a },
  jellyPink: { Glub_Main: 0xff7ad0, Wings: 0xffc8ee },
  jellyBlue: { Glub_Main: 0x6fd8ff, Wings: 0xc8f4ff },
  ghost: { Ghost_Main: 0xeaf6ff, Ghost_Secondary: 0x9fe8ff },
  whelpBlue: { Dragon_Main: 0x3a8fe0, Dragon_Secondary: 0xbff0ff, Dragon_Horn: 0xffffff },
};

const store = {};

export async function loadModels(base, onProgress) {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  let done = 0;
  await Promise.all(MODEL_NAMES.map((name) => new Promise((resolve) => {
    const ok = (gltf) => {
      prepare(name, gltf);
      store[name] = gltf;
      onProgress && onProgress(++done / MODEL_NAMES.length);
      resolve();
    };
    const fail = (err) => {
      console.warn('model failed', name, err);
      onProgress && onProgress(++done / MODEL_NAMES.length);
      resolve();
    };
    const packed = window.__GLB && window.__GLB[name]; // preview build: models embedded in a script
    if (packed) {
      const bin = atob(packed), buf = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
      loader.parse(buf.buffer, '', ok, fail);
    } else loader.load(`${base}${name}.glb`, ok, undefined, fail);
  })));
  return store;
}

function prepare(name, gltf) {
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    const old = o.material;
    const c = old.color ? old.color.clone() : new THREE.Color(1, 1, 1);
    // Quaternius colours are stored darker than intended: lift them part-way to sRGB
    const lifted = c.clone().convertLinearToSRGB();
    c.lerp(lifted, 0.6);
    const m = new THREE.MeshLambertMaterial({ color: c, map: old.map || null, flatShading: true });
    m.name = old.name;
    o.material = m;
    o.castShadow = true;
    o.frustumCulled = false;
  });
}

export function hasModel(name) { return !!store[name]; }

// returns { root, mixer, play(name, fade), clips }
export function spawn(name, tint) {
  const g = store[name];
  if (!g) return null;
  const root = skeletonClone(g.scene);
  const tints = TINTS[tint || name];
  root.traverse((o) => {
    if (!o.isMesh) return;
    o.material = o.material.clone();
    if (tints && tints[o.material.name] !== undefined) o.material.color.set(tints[o.material.name]);
  });
  const mixer = g.animations.length ? new THREE.AnimationMixer(root) : null;
  const clips = {};
  for (const a of g.animations) {
    const toks = a.name.split('|').filter((t) => t && t !== 'CharacterArmature' && t !== 'Armature');
    const key = toks.sort((x, y) => y.length - x.length)[0] || a.name;
    clips[key] = a;
  }
  let current = null, currentName = '';
  const play = (clip, fade = 0.3, speed = 1) => {
    if (!mixer || currentName === clip) { if (current) current.timeScale = speed; return; }
    const a = clips[clip];
    if (!a) return;
    const next = mixer.clipAction(a);
    next.reset().setEffectiveWeight(1).play();
    next.timeScale = speed;
    if (current) current.crossFadeTo(next, fade, false);
    current = next; currentName = clip;
  };
  return { root, mixer, play, clips };
}

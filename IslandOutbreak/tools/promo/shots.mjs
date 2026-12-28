// tools/promo: what the promo videos show. Change the shots, the cut, the text, the screenshots or the music here;
// make.mjs films, mixes and renders (README: "Promo video").
//
// A shot's functions run inside the game page: they are sent as source text, so they cannot use anything from this
// file, and they must be arrow functions ((o) => {...}), not methods.
//   setup(o)  once, before recording. o is the format's options (FORMATS) with the shot's own for that format
//             (opts[format]) on top, plus yaw. Its return value is printed.
//   act(i)    before each of `frames` frames (1/30 s of game time each). State between frames lives on window.__S.
//   meta()    optional, after recording: numbers the text needs (the drum shot's blast frame), kept in meta.json.
// window.__P (helpers.js) and window.__dbg (the game's ?debug API) do the work.
// The cut keeps frames [from, to) of each shot, in this order. `rain` lays a rain bed under the shot at that gain;
// `hits` adds sounds from public/audio: [file, seconds into the shot, gain]. A `title` shot films the main page
// with only the logo on it, for the end card.

export const FPS = 30;
// the music under the whole video, and the rain bed (both from public/audio; credits in SOUND_CREDITS.md)
export const MUSIC = 'music_boss_1.mp3'; // "Basilisk Boss Battle Loop" by beardalaxy, CC0
export const RAIN = 'rain_loop_1.mp3';
// the bearing the forest shots turn from (they face yaw + 3/2 pi, into the trees)
export const YAW = -2.6779450445889927;

// base: where the forest fights are filmed; night: the light of the night shots (1 = darkest; the wide frame shows
// more sky, so it is a little lighter); vmFov: the first-person camera's angle (0 = the game's own; a tall frame needs
// a wider one or the gun fills it); logo: the end card's logo, from the top (vh) and its scale
export const FORMATS = {
  vertical: { w: 1080, h: 1920, file: 'island-outbreak-promo-9x16.mp4', base: [256.0, 571.45], night: 1, vmFov: 80, logo: { top: 13, scale: 1.45 } },
  landscape: { w: 1920, h: 1080, file: 'island-outbreak-trailer-16x9.mp4', base: [268.52, 565.19], night: 0.85, vmFov: 0, logo: { top: 9, scale: 1.25 } },
};

export const SHOTS = [
  {
    // the hook: a night horde in a storm, the SMG opening up after a beat
    tag: 's1_hook', frames: 105, from: 0, to: 105, rain: 0.10,
    opts: {
      vertical: { horde: [['runner', 12, -3], ['bloater', 15, 2.5], ['walker', 10, 0.5], ['spitter', 17, -1], ['brute', 20, 4], ['runner', 16, -5.5], ['walker', 13, 5], ['runner', 21, 0], ['spitter', 19, -3.5], ['walker', 11, -5], ['runner', 23, 2], ['brute', 22, -6]] },
      // closer in the wide frame, or they are specks
      landscape: { horde: [['runner', 8, -2.2], ['bloater', 10, 1.8], ['walker', 7, 0.4], ['spitter', 12, -0.8], ['brute', 14, 3], ['runner', 11, -4], ['walker', 9, 3.6], ['runner', 15, 0], ['spitter', 13, -2.6], ['walker', 8, -3.6], ['runner', 16, 1.6], ['brute', 15.5, -4.5]] },
    },
    setup: (o) => {
      const P = window.__P, Y = o.yaw + 3 * Math.PI / 2;
      P.goto(o.base); P.face(Y, 0.03); P.gun('smg');
      P.wave(7, o.night, 'storm');
      for (const [k, d, s] of o.horde) P.at(k, Y, d, s);
      P.idle(2);
    },
    act: (i) => {
      const D = window.__dbg, P = window.__P; P.keep();
      if (i < 26) { D.hold(false); D.player.pitch += 0.0008; return; }
      const z = P.nearest(); if (!z) { D.hold(false); return; }
      const e = P.aimAt(P.head(z), 0.33); D.hold(e < 0.06);
    },
  },
  {
    // a hound pack and its Alpha rushing in out of the rain, the shotgun at close range. Both formats at the landscape's
    // spot: at the vertical's own, a cabin stands just right of the view and the aim swung onto its wall
    tag: 's1b_pack', frames: 84, from: 0, to: 68, rain: 0.09,
    opts: { vertical: { base: [268.52, 565.19] } },
    setup: (o) => {
      const P = window.__P, Y = o.yaw + 3 * Math.PI / 2 - 0.05;
      P.goto(o.base); P.face(Y, -0.03); P.gun('shotgun');
      P.wave(12, o.night, 'rain');
      for (const [k, d, s] of [['hound', 10, -1.6], ['alpha', 13, 0.2], ['hound', 11, 1.8], ['hound', 14, -3.2]]) P.at(k, Y, d, s);
      window.__S = { cd: 0, Y };
      P.idle(2);
    },
    act: (i) => {
      const D = window.__dbg, P = window.__P, S = window.__S; P.keep(); S.cd--;
      // only a hound in front: one that runs round the side would turn the camera to a wall
      const ahead = (q) => Math.abs(Math.atan2(Math.sin(P.yawTo(q.pos.x, q.pos.z) - S.Y), Math.cos(P.yawTo(q.pos.x, q.pos.z) - S.Y))) < 0.45;
      const z = P.nearest((q) => q.pos.distanceTo(D.player.pos) < 13 && ahead(q)); if (!z) return;
      const e = P.aimAt(P.head(z), i < 14 ? 0.12 : 0.45);
      if (i >= 16 && e < 0.1 && S.cd <= 0) { D.fire(); S.cd = 11; }
    },
  },
  {
    // scoped rifle headshots in the rain; the third one in slow motion
    tag: 's2_head', frames: 105, from: 0, to: 105, rain: 0.08,
    setup: (o) => {
      const P = window.__P, Y = o.yaw + 3 * Math.PI / 2 + 0.1;
      P.goto(o.base); P.face(Y, 0.02); P.gun('rifle');
      P.wave(8, o.night, 'rain');
      for (const [k, d, s] of [['walker', 16, -1.2], ['runner', 20, 1.2], ['walker', 18, 2.6], ['walker', 22, -2.6], ['runner', 24, 0.2], ['walker', 19, -3.8]]) P.at(k, Y, d, s);
      window.__S = { cd: 0, shots: 0, slow: false };
      P.idle(2);
    },
    act: (i) => {
      const D = window.__dbg, P = window.__P, S = window.__S; P.keep();
      S.cd--;
      if (i === 4) D.aim(true);
      if (i < 12) return;
      const z = P.nearest(); if (!z) return;
      const e = P.aimAt(P.head(z), 0.4);
      if (e < 0.008 && S.cd <= 0) { D.fire(); S.cd = 13; S.shots++; if (S.shots === 3 && !S.slow) { S.slow = true; D.slow(0.3, 1.1); } }
    },
  },
  {
    // the flamethrower at sunset, close in
    tag: 's3_flame', frames: 105, from: 0, to: 105,
    setup: (o) => {
      const P = window.__P, Y = o.yaw + 3 * Math.PI / 2 - 0.12;
      P.goto(o.base); P.face(Y, -0.05); P.gun('flamer');
      P.wave(9, 0.5, 'clear');
      for (const [k, d, s] of [['walker', 6, -1.5], ['walker', 7, 0.6], ['runner', 9, -0.5], ['walker', 8, 1.6], ['walker', 7.5, -3], ['walker', 10, 1.0], ['brute', 11, -2], ['runner', 12, 0.2]]) P.at(k, Y, d, s);
      window.__S = { Y };
      P.idle(2);
    },
    act: (i) => {
      const D = window.__dbg, P = window.__P, Y = window.__S.Y; P.keep();
      if (i < 10) { D.hold(false); return; }
      // only the ones in the frame, or the camera swings away after them
      const inView = (z) => { const p = D.player.pos; let a = Math.atan2(z.pos.x - p.x, z.pos.z - p.z) - Y; a = Math.atan2(Math.sin(a), Math.cos(a)); return a < 0.3 && a > -0.6; };
      const z = P.nearest(inView); if (!z) { D.hold(false); return; }
      P.aimAt(P.body(z), 0.22); D.hold(true);
    },
  },
  {
    // a rifle shot into the fuel drums by the containers, zombies round them. The camera stands 7.5 m off at an
    // angle where no fence is in the way.
    tag: 's4_boom', frames: 90, from: 12, to: 90,
    setup: () => {
      const P = window.__P, cx = 261.9, cz = 583.9, a = Math.PI / 8;
      P.goto([cx + Math.sin(a) * 7.5, cz + Math.cos(a) * 7.5]); P.idle(1);
      P.wave(9, 0.55, 'clear');
      P.face(P.yawTo(cx, cz), -0.08); P.gun('rifle');
      for (const [k, x, z] of [['walker', 262.8, 584.8], ['walker', 260.4, 583.4], ['runner', 263.6, 582.6], ['walker', 259.6, 585.6], ['walker', 264.6, 585.2], ['brute', 261.4, 581.6]]) P.atXY(k, x, z);
      window.__S = { fired: 0, cd: 0, c: [cx, cz], n0: P.drums(cx, cz).length, blast: null };
      P.idle(2);
      return { drums: window.__S.n0 };
    },
    act: (i) => {
      const D = window.__dbg, P = window.__P, S = window.__S; P.keep(); S.cd--;
      const left = P.drums(S.c[0], S.c[1]);
      // a drum went up in the last tick, so the last frame saved is the blast's first
      if (S.blast == null && left.length < S.n0) S.blast = i - 1;
      const dr = left[0]; if (!dr) return;
      const t = { x: dr.x, y: dr.y + 0.5, z: dr.z };
      if (i < 24) { P.aimAt(t, 0.1); return; }
      const e = P.aimAt(t, 0.35);
      if (e < 0.012 && S.cd <= 0 && S.fired < 4) { D.fire(); S.fired++; S.cd = 10; }
    },
    meta: () => ({ blast: window.__S.blast, fired: window.__S.fired }),
  },
  {
    // the boss in a storm, with its health bar; small zombies that come close are shot first
    tag: 's5_boss', frames: 150, from: 0, to: 150, rain: 0.10,
    setup: (o) => {
      const P = window.__P, Y = o.yaw + 3 * Math.PI / 2 + 0.15;
      P.goto(o.base); P.face(Y, 0.1); P.gun('smg');
      P.wave(10, o.night, 'storm');
      P.at('boss', Y, 13, 0.0); P.at('walker', Y, 17, -2.5); P.at('runner', Y, 19, 2.5);
      P.idle(2);
    },
    act: (i) => {
      const D = window.__dbg, P = window.__P; P.keep();
      const boss = D.zombies.find((z) => z.alive && z.type === 'boss');
      const close = P.nearest((z) => z.type !== 'boss' && z.pos.distanceTo(D.player.pos) < 4.5);
      const t = close || boss; if (!t) { D.hold(false); return; }
      const e = P.aimAt(P.head(t), i < 24 ? 0.06 : 0.25);
      D.hold(i >= 24 && e < 0.09);
    },
  },
  {
    // the thumbnails' frame (THUMBS): not in the videos. Every type walks in under the flashlight, the HUD hidden, no
    // shots; landscape keeps them by the gun for the words on the left (a positive side is left here), vertical below
    // the words
    tag: 'thumb', still: true, frames: 60, from: 0, to: 0,
    opts: {
      vertical: { pose: [['brute', 7.5, 0.2], ['runner', 9.5, -1.3], ['spitter', 7.0, 1.4], ['bloater', 9.5, 1.9], ['walker', 6.5, -1.0], ['walker', 10, -2.4]] },
      landscape: { pose: [['brute', 6, 1.4], ['runner', 8, 0.2], ['spitter', 5.5, 2.6], ['bloater', 8, 3.2], ['walker', 5, 0.4], ['walker', 8.5, -0.8]] },
    },
    setup: (o) => {
      const P = window.__P, Y = o.yaw + 3 * Math.PI / 2 - 0.05;
      P.goto(o.base); P.face(Y, 0.04); P.gun('shotgun');
      P.wave(8, o.night, 'storm');
      const st = document.createElement('style');
      st.textContent = '#hud,#toast,#banner,#lootFeed,#tut{visibility:hidden!important}';
      document.head.appendChild(st);
      for (const [k, d, sd] of o.pose) P.at(k, Y, d, sd);
      P.idle(2);
    },
    act: () => { window.__P.keep(); },
  },
  // the end card: the main page's island and survivor with only the logo, the text drawn over it by render.mjs
  { tag: 'end', title: true, frames: 110, from: 0, to: 105, hits: [['imp_boss_1.mp3', 0.0, 0.55]] },
];

// the text over the video, per format. t: line(text, from s, to s, y, size, color, x) (centred unless x is given),
// button(text, from, to, y, size, w, h) (black on an orange box), at[tag] (the shot's start in the video), end (the
// end card's start), total (the video's length), blast (the drum blast's first frame), ORANGE
export const TEXT = {
  vertical: ({ line, button, at, end, total, blast, ORANGE }) => [
    line('THEY COME', 0.15, at.s1b_pack - 0.12, 300, 140),
    line('AT NIGHT', 0.35, at.s1b_pack - 0.12, 450, 175, ORANGE),
    line('THEY HUNT', at.s1b_pack + 0.15, at.s2_head - 0.12, 300, 140),
    line('IN PACKS', at.s1b_pack + 0.3, at.s2_head - 0.12, 450, 175, ORANGE),
    line('AIM FOR', at.s2_head + 0.15, at.s3_flame - 0.12, 300, 140),
    line('THE HEAD', at.s2_head + 0.3, at.s3_flame - 0.12, 450, 175, ORANGE),
    line('BURN', at.s3_flame + 0.15, at.s4_boom - 0.12, 300, 140),
    line('THEM ALL', at.s3_flame + 0.3, at.s4_boom - 0.12, 450, 175, ORANGE),
    line('BOOM!', blast, at.s5_boss - 0.1, 340, 260, ORANGE),
    line('EVERY 10TH WAVE', at.s5_boss + 0.3, end - 0.12, 330, 96),
    line('A BOSS', at.s5_boss + 0.5, end - 0.12, 440, 200, ORANGE),
    // under the logo, above the survivor's head; the button under his feet, clear of a Reels caption
    line('HOW LONG CAN', end + 0.35, total, 488, 84),
    line('YOU SURVIVE?', end + 0.5, total, 572, 108, ORANGE),
    button('PLAY FREE  \u2022  LINK IN BIO', end + 1.0, total + 1, 1418, 64, 660, 112),
  ],
  landscape: ({ line, button, at, end, total, blast, ORANGE }) => [
    line('THEY COME', 0.15, at.s1b_pack - 0.12, 140, 110),
    line('AT NIGHT', 0.35, at.s1b_pack - 0.12, 255, 140, ORANGE),
    line('THEY HUNT', at.s1b_pack + 0.15, at.s2_head - 0.12, 140, 110),
    line('IN PACKS', at.s1b_pack + 0.3, at.s2_head - 0.12, 255, 140, ORANGE),
    line('AIM FOR', at.s2_head + 0.15, at.s3_flame - 0.12, 140, 110),
    line('THE HEAD', at.s2_head + 0.3, at.s3_flame - 0.12, 255, 140, ORANGE),
    line('BURN', at.s3_flame + 0.15, at.s4_boom - 0.12, 140, 110),
    line('THEM ALL', at.s3_flame + 0.3, at.s4_boom - 0.12, 255, 140, ORANGE),
    line('BOOM!', blast, at.s5_boss - 0.1, 140, 220, ORANGE),
    // on the left, clear of the boss and its health bar
    line('EVERY 10TH WAVE', at.s5_boss + 0.3, end - 0.12, 250, 76, 'white', 110),
    line('A BOSS', at.s5_boss + 0.5, end - 0.12, 334, 150, ORANGE, 110),
    // under the survivor's feet; a store page has no "link in bio"
    line('HOW LONG CAN YOU', end + 0.35, total, 786, 62),
    line('SURVIVE?', end + 0.5, total, 846, 96, ORANGE),
    button('PLAY NOW  \u2022  FREE', end + 1.0, total + 1, 962, 52, 520, 80),
  ],
};

// store screenshots, from the landscape frames (no text on them): [shot, frame (or a function of the shot's meta), name]
export const SCREENS = [
  ['s1_hook', 40, '01-night-horde'],
  ['s2_head', 60, '02-scope-headshot'],
  ['s3_flame', 40, '03-flamethrower'],
  ['s4_boom', (m) => (m.blast ?? 29) + 9, '04-barrel-blast'],
  ['s5_boss', 110, '05-boss'],
];

// thumbnails (thumb.mjs): one frame of a shot (the still 'thumb', not in the videos) with no text, cropped in toward focus ([x, y], 0-1 of the frame) by zoom,
// with more contrast and a dark edge, a few big words and the game's name on an orange tag. lines: [text, color, y,
// size] centred, or with an x; tag: [text, size, y] centred, or with an x. YouTube takes 1280 x 720 under 2 MB; a Reels or Shorts cover is the video's own size.
export const THUMBS = {
  landscape: { file: 'thumb-youtube-1280x720.jpg', w: 1280, h: 720, shot: 'thumb', frame: 40, zoom: 1.45, focus: [0.3, 0.62],
    lines: [['CAN YOU', 'white', 170, 120, 60], ['SURVIVE?', '0xFF8A1E', 285, 165, 50]], tag: ['ISLAND OUTBREAK', 40, 520, 76] },
  vertical: { file: 'cover-reels-1080x1920.jpg', w: 1080, h: 1920, shot: 'thumb', frame: 50, zoom: 1.12, focus: [0.5, 0.55],
    lines: [['CAN YOU', 'white', 260, 160], ['SURVIVE', '0xFF8A1E', 405, 240], ['THE NIGHT?', 'white', 640, 140]], tag: ['ISLAND OUTBREAK', 54, 1560] },
};

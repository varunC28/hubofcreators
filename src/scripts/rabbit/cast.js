import { curve, group, ink, oval, polar, shape, smooth, tube, union } from './ink.js';

// The rabbit. It faces right, its hip is at 0,0. Angles: 0 = forward, 90 = down, -90 = up. Every pose has the same numbers, so any two can be mixed.
// eye: 0 shut, 1 open, 2 wide. sit: 1 rounds the belly.
const BODY = { torso: -54, bend: 9, head: 6, eye: 1, mouth: 1, slump: 24, chin: 16, sit: 0, tail: 184, nearLeg: [126, 172, 124], farLeg: [0, 58, -24], nearArm: [84, 8], farArm: [168, 60], ears: [[-160, -174, -188], [-140, -158, -176]] };
export const READY = { ...BODY, torso: -66, mouth: 0, nearLeg: [104, 146, 28], farLeg: [34, 112, 0], nearArm: [62, -24], farArm: [136, 62], ears: [[-116, -122, -130], [-104, -108, -114]], tail: 172 };
export const CROUCH = { ...READY, torso: -30, head: -8, nearLeg: [96, 168, 48], farLeg: [6, 128, 0], nearArm: [128, 60], farArm: [60, -10], ears: [[-170, -182, -192], [-158, -172, -184]] };
export const LEAP = { ...BODY, torso: -40, tail: 210, head: 0, nearLeg: [150, 176, 158], farLeg: [4, 34, -10], nearArm: [66, 4], farArm: [172, 100] };
export const CHEESE = { ...LEAP, torso: -58, head: -8, nearArm: [-28, -66], farArm: [206, 262], farLeg: [-10, 62, 10], nearLeg: [128, 196, 170] };
export const SKID = { ...BODY, torso: -106, head: -4, mouth: 0, eye: 2, tail: 140, nearLeg: [38, 50, -16], farLeg: [22, 34, -24], nearArm: [-8, -52], farArm: [30, -40], ears: [[-74, -50, -30], [-62, -40, -20]] };
export const YAWN = { ...BODY, torso: -92, head: -16, eye: 0, mouth: 1, tail: 150, nearLeg: [84, 98, 0], farLeg: [72, 92, 0], nearArm: [-14, -84], farArm: [-160, -104], ears: [[-128, -146, -164], [-112, -128, -148]] };
export const SLEEP = { ...BODY, torso: -108, bend: -8, head: 10, chin: 20, eye: 0, mouth: 0, sit: 1, slump: 12, tail: 158, nearLeg: [2, 24, -80], farLeg: [-12, 30, -68], nearArm: [70, 14], farArm: [60, 14], ears: [[-128, -118, -104], [-162, -200, -256]] };
export const JOLT = { ...BODY, torso: -86, head: -6, eye: 2, mouth: 1, tail: 160, nearLeg: [96, 60, 20], farLeg: [40, 104, 60], nearArm: [-34, -78], farArm: [-146, -104], ears: [[-100, -92, -84], [-84, -78, -70]] };

/** A pose between two others. */
export const blend = (a, b, t) => t <= 0 ? a : t >= 1 ? b : Array.isArray(a) ? a.map((v, i) => blend(v, b[i], t)) : typeof a === 'object' ? Object.fromEntries(Object.keys(a).map((k) => [k, blend(a[k], b[k], t)])) : a + (b - a) * t;

// One leg through a full stride, from touching down in front to swinging forward again.
const STRIDE = [[22, 48, -18], [50, 82, 2], [80, 108, 14], [108, 138, 45], [132, 166, 112], [122, 196, 165], [78, 176, 140], [26, 100, 40]];
const step = (p) => { const f = ((p % 1) + 1) % 1 * 8, i = Math.floor(f), t = f - i, at = (k) => STRIDE[(i + k + 8) % 8]; return [0, 1, 2].map((j) => { const [a, b, d, e] = [at(-1)[j], at(0)[j], at(1)[j], at(2)[j]]; return 0.5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t * t + (3 * b - a - 3 * d + e) * t ** 3); }); };
export function running(p) {
  const s = Math.cos(p * 2 * Math.PI), q = Math.sin(p * 4 * Math.PI), arm = (v) => [90 + 52 * v, 14 + 50 * v];
  const ear = (a) => a.map((v, i) => v + q * (4 + i * 5));
  return { ...BODY, torso: BODY.torso + q * 2.5, head: BODY.head - q * 3, nearLeg: step(p), farLeg: step(p + 0.5), nearArm: arm(s), farArm: arm(-s), ears: BODY.ears.map(ear), tail: BODY.tail + q * 6 };
}
const FAT = [[35, 37, 28, 17], [45, 49, 32, 20]];
/** How far the lowest part of the rabbit is below its hip. */
export function depth(o) {
  const down = ([a, b, f], from) => { const n = polar(polar(from, a, 58), b, 54); return Math.max(polar(n, f, 64)[1] + 16, n[1] + 13); };
  return Math.max(down(o.nearLeg, polar([0, 0], o.torso + 90, 4)), down(o.farLeg, [8, 0]), FAT[0][0] + (FAT[1][0] - FAT[0][0]) * o.sit);
}
export function rabbitHead(o) {
  const ear = ([a, b, d], root) => { const p1 = polar(root, a, 44), p2 = polar(p1, b, 46), p3 = polar(p2, d, 44); tube([root, p1, p2, p3], [10, 16, 18, 3]); return () => tube([polar(root, a, 26), p1, p2, polar(p2, d, 20)], [2, 7, 9, 2], { w: .7, fill: null }); };
  union(() => ear(o.ears[1], [-2, -36])()); 
  if (o.mouth > 0.5) { shape([[20, 20], [27, 44], [42, 55], [56, 45], [59, 24], [40, 14]], {}); shape([[25, 20], [32, 38], [43, 46], [52, 38], [55, 20], [40, 14]], { fill: '#000' }); shape([[31, 36], [38, 35], [46, 37], [50, 39], [43, 44], [36, 42]], { stroke: null }); }
  else shape([[22, 24], [31, 39], [45, 40], [54, 26], [40, 16]], {});
  ink([[45, 18], [45, 35], [53, 36], [54, 35], [62, 34], [62, 16]], {}); curve([[53.5, 20], [54, 34]], { w: .8 });
  let inner;
  union(() => { shape([[-8, -52], [14, -50], [29, -35], [42, -18], [60, -15], [71, -5], [71, 11], [60, 21], [42, 23], [30, 32], [12, 43], [-14, 42], [-37, 26], [-44, -2], [-34, -36]]); inner = ear(o.ears[0], [-20, -36]); });
  inner(); curve([[-29, -44], [-20, -34], [-9, -39]], { w: .8 });
  curve([[65, 6], [59, 14], [45, 15], [31, 14], [20, 5]]); curve([[24, 0], [20, 5], [15, 8]], { w: .8 });
  [[48, 3], [54, 6], [47, 9]].forEach(([x, y]) => oval(x, y, .9, .9, { fill: '#000', w: .4 }));
  oval(67, -7, 10.5, 8.5, { fill: '#000' }, 12); oval(64, -10, 3, 1.8, { stroke: null }, -10);
  if (o.eye < 0.5) { curve([[2, -13], [9, -7], [19, -11]], { w: 1.2 }); curve([[26, -15], [31, -11], [37, -15]], { w: 1.2 }); curve([[1, -28], [8, -32], [16, -29]], { w: .9 }); }
  else { const big = o.eye > 1.5 ? 1.15 : 1; oval(29, -21, 7 * big, 12.5 * big, {}, 6); oval(31.5, -19, 3.2, 6, { fill: '#000', stroke: null }); oval(12, -18, 9.5 * big, 14.5 * big, {}, 4); oval(16, -16, 4.6, 8, { fill: '#000', stroke: null }); oval(17.4, -20, 1.6, 2.4, { stroke: null }); curve([[-4, -38], [5, -43], [15, -40]], { w: 1.3 }); }
}
function foot(ank, a, len = 64) { const h = polar(ank, a + 180, 8), m = polar(ank, a, len * .5), t = polar(ank, a, len); tube([h, ank, m, t], [11, 13, 14, 16]); [-1, 1].forEach((s) => { const b = polar(polar(t, a, 14), a + 90, s * 5.5); curve([b, polar(b, a + 180, 12)], { w: .8 }); }); }
function fluff(at, r) { union(() => { for (let i = 0; i < 7; i++) { const p = polar(at, i * 360 / 7, r * .62); oval(...p, r * .52, r * .52); } oval(...at, r * .7, r * .7); }); }
export function rabbit(o) {
  const hip = [0, 0], sit = o.sit > 0.5, F = FAT[0].map((v, i) => v + (FAT[1][i] - v) * o.sit), mid = polar(hip, o.torso - o.bend, 52), chest = polar(mid, o.torso + o.bend, 46), neck = polar(chest, o.torso + o.bend * 2, 26);
  const leg = ([a, b, f], from) => { const k = polar(from, a, 58), n = polar(k, b, 54); foot(n, f); tube([from, polar(from, a, 30), k, polar(k, b, 28), n], [30, 27, 18, 12, 11]); };
  const arm = ([a, b], from, open) => union(() => { const e = polar(from, a, 42), w = polar(e, b, 36), h = polar(w, b, 13); tube([from, e, w, h], [12, 11, 9, 14], { open }); [-5, 0, 5].forEach((s) => { const q = polar(polar(h, b, 13), b + 90, s); curve([q, polar(q, b + 180, 9)], { w: .8 }); }); });
  const headAt = polar(polar(neck, o.torso, o.slump), o.torso + 90, o.chin);
  arm(o.farArm, polar(chest, o.torso - 90, 4), 0); union(() => leg(o.farLeg, polar(hip, 0, 8)));
  fluff(polar(hip, o.tail, 44), 19);
  const near = polar(hip, o.torso + 90, 4);
  union(() => { tube([hip, mid, chest, neck], F); leg(o.nearLeg, near); });
  if (sit) curve([polar(near, -62, 22), polar(near, -30, 34), polar(near, -8, 46)], { w: .8 });
  if (o.tape) o.tape(polar(polar(chest, o.torso, 10), o.torso + 90, 20));
  if (o.bib) group(...polar(polar(mid, o.torso, 0), o.torso + 90, -5), .9, o.torso + 90, () => { ink([[-25, -27], [25, -27], [25, 25], [-25, 25]]); [[-21, -23], [21, -23], [21, 21], [-21, 21]].forEach(([x, y]) => oval(x, y, 1.3, 1.3, { fill: '#000', w: .4 })); mark(0, 1, .5); });
  if (o.hold) { const from = polar(polar(chest, o.torso, 8), o.torso + 90, 9), e = polar(from, o.nearArm[0], 42); o.hold(polar(e, o.nearArm[1], 52)); }
  arm(o.nearArm, polar(polar(chest, o.torso, 8 - 14 * o.sit), o.torso + 90, 9 - 7 * o.sit), .2);
  group(...headAt, 1, o.head, () => rabbitHead(o));
}
// The rabbit's own logo, for the bib and the billboard.
export const mark = (x, y, s, col = '#000') => group(x, y, s, 0, () => { const f = { fill: col, stroke: null }; oval(-12, -20, 8, 24, f, -14); oval(12, -20, 8, 24, f, 14); oval(0, 16, 24, 20, f); });

// The tortoise. It faces right and stands on y = 0. hold and hat draw something in its mouth and on its head; the rabbit's hold draws something in its hand.
export function tortoise(o = {}) {
  const leg = (x, d0, beat) => { const a = (o.walk || 0) * 2 * Math.PI + beat, d = d0 + Math.cos(a) * 11, up = Math.max(0, -Math.sin(a)) * 7; group(0, -up, 1, 0, () => union(() => { tube([[x, -40], [x + d * .5, -24], [x + d, -14]], [20, 17, 14]); ink(smooth([[x + d - 16, -14], [x + d - 18, -2], [x + d - 12, 1], [x + d + 14, 1], [x + d + 24, -3], [x + d + 14, -15]], true, 8)); [4, 11, 18].forEach((k) => curve([[x + d + k, 0], [x + d + k - 1, -7]], { w: .8 })); })); };
  leg(-48, 14, 3.6); leg(76, 10, .5);
  shape([[-96, -34], [-116, -22], [-132, -14], [-110, -16], [-88, -20]]);
  group(92, -46 + Math.sin((o.walk || 0) * 4 * Math.PI) * 1.5, 1.22, o.head || 0, () => {
    if (o.hold) o.hold();
    union(() => { tube([[-22, 8], [2, 4], [26, -12]], [17, 15, 14]); shape([[12, -20], [20, -38], [42, -44], [62, -33], [70, -19], [62, -6], [40, -1], [20, -3]]); });
    if (o.shock) { shape([[67, -12], [55, -16], [46, -9], [54, -2], [64, -5]], { fill: '#000' }); oval(45, -31, 8.5, 10.5, {}); oval(48, -30, 2.8, 3.8, { fill: '#000', stroke: null }); curve([[34, -49], [43, -55], [54, -51]]); }
    else { curve([[69, -20], [55, -15], [42, -17], [36, -23]]); oval(48, -29, 3.2, 4.6, { fill: '#000', stroke: null }); curve([[40, -37], [48, -39], [56, -34]]); }
    if (o.hat) o.hat();
    curve([[-2, 13], [5, 6]], { w: .7 }); curve([[7, 12], [13, 5]], { w: .7 });
  });
  leg(-76, 6, 0); leg(46, 8, 2.6);
  const top = [[-104, -38], [-97, -66], [-72, -98], [-32, -117], [10, -118], [48, -103], [80, -74], [104, -42]];
  ink([...smooth(top), ...smooth([[104, -42], [106, -30], [70, -24], [0, -21], [-70, -24], [-107, -29], [-104, -38]])]);
  curve([[-100, -44], [-60, -39], [0, -37], [60, -41], [100, -48]]);
  [-76, -46, -16, 16, 46, 76].forEach((x) => curve([[x, -39 - Math.max(0, x - 40) * .12], [x + 1.5, -23]], { w: .75 }));
  [[[-88, -77], [-58, -72], [-24, -81], [12, -81], [46, -74], [74, -78]], [[-58, -72], [-64, -39]], [[-24, -81], [-24, -37]], [[12, -81], [14, -37]], [[46, -74], [54, -40]], [[-24, -81], [-35, -103], [-41, -114]], [[12, -81], [21, -104], [25, -114]], [[-35, -103], [-6, -108], [21, -104]], [[-58, -72], [-63, -90], [-69, -100]], [[46, -74], [53, -91], [58, -97]]].forEach((p) => ink(p, { fill: null, closed: false, w: .85 }));
}

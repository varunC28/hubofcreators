import { box, curve, ink, noise, oval, polar, rad, smooth, tube, union } from './ink.js';
export function tree(h = 330) {
  union(() => { tube([[-46, -h * .66], [-76, -h * .8], [-98, -h * .9]], [16, 11, 8]);
  ink([...smooth([[-52, -h], [-54, -h * .6], [-58, -h * .28], [-74, -44], [-108, -6], [-128, 2]]), ...smooth([[-128, 2], [-92, 2], [-70, -6], [-40, 3], [0, -3], [34, 4], [66, -5], [96, 3], [134, 2]]), ...smooth([[134, 2], [104, -12], [76, -50], [62, -h * .3], [58, -h * .62], [60, -h]])]); });
  oval(-99, -h * .904, 4.5, 8.5, {}, 38);
  oval(4, -h, 56, 11); oval(4, -h, 38, 7, { w: .7 }); oval(5, -h, 19, 3.4, { w: .7 });
  for (let col = 0; col < 7; col++) for (let row = 0; row < 7; row++) { const i = col * 7 + row; if (noise(i + 5) < .22) continue; const v = (row + .15 + noise(i) * .5) / 7, y = -h * .93 + v * h * .88, k = 14 + noise(i + 40) * 22, u = (col - 3) / 3 + (noise(i + 60) - .5) * .12, X = (yy) => 4 + u * (45 + 70 * Math.max(0, (yy + h * .3) / (h * .3)) ** 2); if (y + k > -8) continue; curve([[X(y), y], [X(y + k / 2) + 1.5, y + k / 2], [X(y + k), y + k]], { w: .7 }); }
}
export function flag(h = 300, w = 170, t = 0) {
  const n = 7, m = 5, cw = w / n, ch = w * .66 / m, wave = (x) => Math.sin(x / w * 5.4 + t) * w * .055 * Math.min(1, x / 30 + .2), pt = (i, j) => [4 + i * cw, -h + 6 + j * ch + wave(i * cw)];
  const edge = (j) => Array.from({ length: 29 }, (_, k) => pt(k / 28 * n, j)); ink([...edge(0), ...edge(m).reverse()]);
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if ((i + j) % 2 === 0) { const s = (jj) => Array.from({ length: 5 }, (_, k) => pt(i + k / 4, jj)); ink([...s(j), ...s(j + 1).reverse()], { fill: '#000', w: .3 }); }
  ink([[0, 0], [0, -h]], { fill: null, closed: false, w: 2.6 }); oval(0, -h - 4, 5, 5, { fill: '#000' });
}
export function camera(flash = 0) {
  [[-52, 0], [52, 0], [6, 0]].forEach(([x], i) => tube([[i === 2 ? 2 : x * .1, -170], [x, -3]], [4.5, 3.5]));
  ink([[-16, -186], [16, -186], [12, -168], [-12, -168]]);
  box(-62, -270, 122, 84, 9);
  ink([[-34, -270], [-24, -290], [18, -290], [28, -270]]); curve([[-62, -248], [60, -248]], { w: .8 }); [-50, -43, -36, -29].forEach((x) => curve([[x, -238], [x, -200]], { w: .7 }));
  ink([[60, -254], [92, -258], [92, -196], [60, -200]]); [70, 78].forEach((x) => curve([[x, -254], [x, -200]], { w: .7 })); ink([[92, -264], [112, -268], [112, -186], [92, -190]]); oval(112, -227, 12, 41, { fill: '#000' }); oval(110, -238, 4, 12, { stroke: null }, 8);
  ink([[-10, -290], [-6, -302], [6, -302], [10, -290]]); ink([[-26, -302], [26, -304], [34, -346], [-26, -340]]); curve([[26, -304], [34, -346]], { w: 2 });
  if (flash > 0) for (let i = 0; i < 9; i++) { const a = -88 + i * 17, p = polar([34, -326], a, 34); ink([p, polar(p, a, (i % 2 ? 26 : 46) * flash)], { fill: null, closed: false, w: 1.5 }); }
}
export function megaphone() {
  ink([[-10, 24], [-22, 74], [2, 80], [16, 28]]); ink(smooth([[-66, -20], [-72, 0], [-66, 20]]).concat([[-22, 26], [-22, -26]])); 
  ink([[-22, -26], [92, -78], [92, 78], [-22, 26]]); curve([[-6, -33], [-6, 33]], { w: .8 }); oval(92, 0, 20, 78); oval(92, 0, 13, 62, { fill: '#000' }); oval(88, 0, 8, 17); curve([[14, -16], [66, -34]], { w: .8 }); curve([[14, -6], [46, -12]], { w: .8 });
}
/** Sound rings: how far they have travelled. */
export const blast = (list) => list.forEach((far) => curve([-26, -13, 0, 13, 26].map((a) => polar([0, 0], a, far)), { w: 1.6 }));
export function board(w, h) { // stands on y = 0
  [[-w * .33], [w * .33]].forEach(([x]) => ink([[x - 9, 0], [x - 9, -140], [x + 9, -140], [x + 9, 0]]));
  ink([[-w * .33, -128], [w * .33, -20]], { fill: null, closed: false, w: .8 }); ink([[w * .33, -128], [-w * .33, -20]], { fill: null, closed: false, w: .8 });
  box(-w / 2, -140 - h, w, h, 6); box(-w / 2 + 11, -129 - h, w - 22, h - 22, 3, { w: .7 });
  [-.32, 0, .32].forEach((k) => { const x = k * w; curve([[x, -140 - h], [x, -164 - h], [x + 14, -172 - h]]); ink([[x + 4, -180 - h], [x + 26, -174 - h], [x + 20, -160 - h], [x + 2, -168 - h]]); });
}
export function burst(x, y, rx, ry) { // the torn hole
  const n = 17, ring = (k, j) => Array.from({ length: n * 2 }, (_, i) => { const a = i / (n * 2) * 360, q = (i % 2 ? 1 : .76) * k + (noise(i + j) - .5) * .12; return [x + Math.cos(rad(a)) * rx * q, y + Math.sin(rad(a)) * ry * q]; }); const r = ring(1, 3); ink(r, { fill: '#000' });
  for (let i = 1; i < n * 2; i += 2) { const p = r[i], a = r[i - 1], b = r[(i + 1) % (n * 2)], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], k = 1.0 + noise(i) * .35; if (i % 4 === 1) ink([a, [p[0] + (p[0] - m[0]) * .1, p[1] + (p[1] - m[1]) * .1], b, [m[0] + (p[0] - m[0]) * -.15, m[1] + (p[1] - m[1]) * -.15]].map((q) => q)); } }

/** Things that only appear in the still scenes of the inner pages. Everything that stands does so on y = 0. */
import { box, c, group, ink, noise, oval, polar, smooth } from './ink.js';
const line = (pts, o = {}) => ink(pts, { fill: null, closed: false, ...o }), black = { fill: '#000' };

/** Points right; its tip is at 0,0. */
export function pencil(long = 170) {
  ink([[-34, -9], [-34, 9], [-long, 9], [-long, -9]]); line([[-34, -3], [-long, -3]], { w: .7 }); line([[-34, 3], [-long, 3]], { w: .7 });
  ink([[-34, -9], [-29, -6], [-34, -3], [-29, 0], [-34, 3], [-29, 6], [-34, 9], [0, 0]]); ink([[-11, -3], [0, 0], [-11, 3]], black);
  ink([[-long, -9], [-long, 9], [-long - 15, 9], [-long - 15, -9]], black); ink([[-long - 15, -9], [-long - 15, 9], ...smooth([[-long - 15, 9], [-long - 31, 7], [-long - 31, -7], [-long - 15, -9]])]);
}
export function beret() { ink(smooth([[14, -38], [2, -50], [14, -64], [40, -66], [60, -56], [62, -42], [40, -46]], true), black); line([[34, -64], [36, -74]], { w: 1.6 }); }
export function cap() { ink([...smooth([[12, -36], [16, -56], [38, -64], [58, -54], [62, -36]]), [12, -36]], black); ink(smooth([[16, -40], [-4, -40], [-14, -33], [-2, -30], [18, -33]], true), black); }

export function books() { // 128 high
  const book = (x, y, w, h, o = {}) => { ink([[x, y - h], [x + w, y - h], [x + w, y], [x, y]], o); return [x, y, w, h]; };
  book(-120, 0, 250, 40); line([[-94, 0], [-94, -40]], { w: .8 }); line([[100, 0], [100, -40]], { w: .8 }); line([[-60, -20], [40, -20]], { w: .8 });
  book(-104, -40, 226, 30, black); line([[-80, -46], [-80, -64]], { stroke: '#fff' }); line([[96, -46], [96, -64]], { stroke: '#fff' });
  ink([...smooth([[-126, -72], [-134, -84], [-126, -98]]), [112, -98], [112, -92], [-118, -92], [-118, -78], [112, -78], [112, -72]]); line([[112, -92], [108, -85], [112, -78]], { w: .8 }); [-88, -82].forEach((y) => line([[-114, y], [106, y]], { w: .5 }));
  book(-98, -98, 214, 30); [-76, -68, 86, 94].forEach((x) => line([[x, -98], [x, -128]], { w: .8 })); oval(10, -113, 7, 7, black);
}
export function crumple(r, seed) { const p = Array.from({ length: 11 }, (_, i) => polar([0, -r * .86], i * 360 / 11, r * (.84 + noise(i + seed) * .3))); ink(p); [[0, 4, 7], [2, 8], [5, 9]].forEach((path, k) => line([p[path[0]], [noise(seed + k) * r * .7 - r * .35, -r * (.6 + noise(seed + k + 9) * .6)], p[path[1]]], { w: .7 })); }

/** A sheet of drawing paper on an easel. Its middle is at 0,0. */
export function easel(w, h, floor) {
  line([[0, -h / 2 - 60], [-w * .52, floor]], { w: 5.4 }); line([[0, -h / 2 - 60], [w * .4, floor]], { w: 5.4 }); line([[0, -h / 2 - 60], [-w * .52, floor]], { w: 3.2, stroke: '#fff' }); line([[0, -h / 2 - 60], [w * .4, floor]], { w: 3.2, stroke: '#fff' });
}
export function sheet(w, h) {
  const l = -w / 2, t = -h / 2; ink([[l, t], [-l, t], [-l, -t], [l + 46, -t], [l, -t - 40]]); ink([[l + 46, -t], [l + 40, -t - 34], [l, -t - 40]]);
}
/** The clip that holds the sheet, which is h high. */
export function clip(h) {
  const t = -h / 2; ink([[-28, t - 14], [28, t - 14], [34, t + 12], [-34, t + 12]], black); oval(0, t - 16, 9, 9, { fill: null, w: 1.4 });
}

export const crate = (x, y, w, h) => { ink([[x, y - h], [x + w, y - h], [x + w, y], [x, y]]); box(x + w / 2 - 26, y - h * .62, 52, h * .26, h * .12, black); line([[x + 9, y - h], [x + 9, y]], { w: .7 }); line([[x + w - 9, y - h], [x + w - 9, y]], { w: .7 }); };
function legs(spread, up) { [-spread, spread].forEach((x) => line([[0, -up], [x, 0]], { w: 1.5 })); line([[-spread * .5, -up * .5], [spread * .5, -up * .5]], { w: .8 }); }
export function softbox(h) { // a studio lamp that shines down to the left
  legs(62, 110); line([[0, -h], [0, 0]], { w: 2.4 }); box(-9, -h * .55, 18, 22, 4, black);
  group(0, -h, 1, -26, () => { ink([[8, -18], [58, -18], [58, 18], [8, 18]], black); ink([[-10, -28], [12, -28], [12, 28], [-10, 28]]); ink([[-10, -26], [-96, -96], [-96, 96], [-10, 26]], black); ink([[-96, -96], [-118, -96], [-118, 96], [-96, 96]]); [-58, -22, 14, 50].forEach((y) => line([[-118, y], [-96, y]], { w: .6 })); });
}
/** A clapperboard with its bottom middle at 0,0. */
export function clapper(big, small) {
  ink([[-66, -92], [66, -92], [66, 0], [-66, 0]], black);
  const bar = () => { ink([[-66, -20], [66, -20], [66, 0], [-66, 0]]); for (let i = 0; i < 5; i++) { const x = -66 + i * 28; ink([[x, 0], [x + 12, 0], [Math.min(66, x + 26), -20], [x + 14, -20]], { fill: '#000', w: .3 }); } };
  group(0, -92, 1, 0, bar); group(-66, -114, 1, -20, () => group(66, 0, 1, 0, bar)); oval(-60, -106, 3, 3, {});
  c.words?.(small, -56, -54, 28); c.words?.(big, -56, -24, 21);
}
export function envelope() { ink([[-44, -30], [44, -30], [44, 30], [-44, 30]]); line([[-44, -30], [0, 6], [44, -30]]); line([[-44, 30], [-12, -3]], { w: .8 }); line([[44, 30], [12, -3]], { w: .8 }); oval(0, 5, 8, 8, black); }
export const cup = () => { ink([[-15, 0], [-19, -40], [19, -40], [15, 0]]); ink([[-22, -40], [-20, -49], [20, -49], [22, -40]], black); ink([[-17.6, -28], [17.6, -28], [16.4, -13], [-16.4, -13]], black); };

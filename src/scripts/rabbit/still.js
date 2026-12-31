/** Turns drawings of the race into plain SVG while the site is built, so a still picture needs no script on the page and stays sharp. */
import { camera } from './props.js';
import { CHEESE, depth, LEAP, rabbit, running, tortoise } from './cast.js';
import { c, curve, group, ink, oval, setPen } from './ink.js';
import { beret, books, cap, clapper, clip, crate, crumple, cup, easel, envelope, pencil, sheet, softbox } from './studio.js';

// The few canvas commands the pen uses, written down as SVG paths instead of painted.
function recorder() {
  let m = [1, 0, 0, 1, 0, 0], runs = [], box = [1e9, 1e9, -1e9, -1e9], inside = null; const kept = [], out = [];
  const times = ([a, b, c, e, x, y], [g, h, i, j, u, v]) => [a * g + c * h, b * g + e * h, a * i + c * j, b * i + e * j, a * u + c * v + x, b * u + e * v + y];
  const n = (v) => String(Math.round(v * 10) / 10), spot = (x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  // Points that lie on a straight line between their neighbours are left out, which halves the size.
  const thin = (p) => { const keep = [p[0]]; let from = 0; for (let i = 2; i < p.length; i++) { const [a, b] = [p[from], p[i]], long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; let off = 0; for (let k = from + 1; k < i; k++) off = Math.max(off, Math.abs((b[0] - a[0]) * (a[1] - p[k][1]) - (a[0] - p[k][0]) * (b[1] - a[1])) / long); if (off > 0.3) { keep.push(p[i - 1]); from = i - 1; } } if (p.length > 1) keep.push(p.at(-1)); return keep; };
  // Every point is written as its distance from the one before, in tenths.
  const path = () => runs.map(({ p, shut }) => { let at = [0, 0]; return thin(p).map((q, i) => { const to = q.map((v) => Math.round(v * 10)), step = [to[0] - at[0], to[1] - at[1]]; at = to; return `${i ? '' : 'M'}${step[0] / 10}${step[1] < 0 ? '' : ' '}${step[1] / 10}${i ? '' : 'l'}`; }).reduce((a, b) => a + (a.endsWith('l') || b.startsWith('-') ? '' : ' ') + b) + (shut ? 'z' : ''); }).join('');
  const hidden = () => { if (!inside) return false; const all = runs.flatMap((r) => r.p), xs = all.map((p) => p[0]), ys = all.map((p) => p[1]); return Math.max(...xs) < inside[0] - 3 || Math.min(...xs) > inside[2] + 3 || Math.max(...ys) < inside[1] - 3 || Math.min(...ys) > inside[3] + 3; };
  return {
    sketch: false, // true: thin pencil lines and no black
    save() { kept.push(m); }, restore() { m = kept.pop(); },
    getTransform: () => ({ a: m[0], b: m[1], c: m[2], d: m[3], e: m[4], f: m[5] }), setTransform(o) { m = [o.a, o.b, o.c, o.d, o.e, o.f]; },
    translate(x, y) { m = times(m, [1, 0, 0, 1, x, y]); }, scale(x, y) { m = times(m, [x, 0, 0, y, 0, 0]); }, rotate(a) { m = times(m, [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0]); },
    beginPath() { runs = []; }, moveTo(x, y) { runs.push({ p: [spot(x, y)] }); }, lineTo(x, y) { runs.at(-1).p.push(spot(x, y)); }, closePath() { runs.at(-1).shut = true; },
    fill() { if (hidden()) return; this.grow(); out.push({ d: path(), fill: this.sketch && this.fillStyle === '#000' ? '#c9c9c4' : this.fillStyle }); },
    stroke() { if (hidden()) return; this.grow(); const d = path(), w = n(this.lineWidth * Math.hypot(m[0], m[1])), last = out.at(-1), look = this.sketch ? ` stroke="${w < 1 ? '#d4d4cf' : '#777'}" stroke-width="${n(Math.max(1, w * 0.7))}"` : ` stroke="${this.strokeStyle}" stroke-width="${w}"`; if (last?.d === d && !last.look) last.look = look; else out.push({ d, look }); },
    grow() { for (const { p } of runs) for (let [x, y] of p) { if (inside) { x = Math.max(inside[0], Math.min(inside[2], x)); y = Math.max(inside[1], Math.min(inside[3], y)); } box = [Math.min(box[0], x), Math.min(box[1], y), Math.max(box[2], x), Math.max(box[3], y)]; } },
    words(text, x, y, size) { out.push({ raw: `<text transform="matrix(${m.map((v) => Math.round(v * 1000) / 1000).join(' ')})" x="${x}" y="${y}" font-size="${size}" fill="#fff">${text}</text>` }); },
    /** Shows only the part of a drawing inside these points. */
    window(id, points, fn) { const all = points.map(([x, y]) => spot(x, y)), d = 'M' + all.map((p) => p.map(n).join(' ')).join('L') + 'Z'; out.push({ raw: `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">` }); inside = [Math.min(...all.map((p) => p[0])), Math.min(...all.map((p) => p[1])), Math.max(...all.map((p) => p[0])), Math.max(...all.map((p) => p[1]))]; fn(); inside = null; out.push({ raw: '</g>' }); },
    result: () => ({ box, svg: out.map((o) => o.raw || `<path${o.fill ? ` fill="${o.fill}"` : ''}${o.look || ''} d="${o.d}"/>`).join('') }),
  };
}

const STAND = { ...CHEESE, torso: -95, head: -2, nearLeg: [88, 97, 2], farLeg: [66, 88, 0], farArm: [112, 40], tail: 158, ears: [[-98, -104, -112], [-80, -82, -86]] };
const SCENES = {
  /** About: the tortoise draws the rabbit, and it leaps off the paper. */
  maker() {
    const at = [330, -318], w = 400, h = 480, tilt = -4, R = 1.5, pose = { ...LEAP, torso: -38, bib: true };
    group(...at, 1, 0, () => easel(w, h, 318));
    group(...at, 1, tilt, () => sheet(w, h));
    const drawn = () => group(at[0] + 172, at[1] + 46, R, 0, () => rabbit(pose));
    const side = (from, to, tall) => group(...at, 1, tilt, () => c.window(from < 0 ? 'on-paper' : 'off-paper', [[from, -tall], [to, -tall], [to, tall], [from + (from < 0 ? 46 : 0), tall], [from, tall - (from < 0 ? 40 : 0)]], () => { c.save(); c.rotate(-tilt * Math.PI / 180); c.translate(-at[0], -at[1]); if (from < 0) sketch(at); drawn(); c.sketch = false; c.restore(); }));
    side(-w / 2 + 2, w / 2, h / 2 - 2); group(...at, 1, tilt, () => clip(h)); side(w / 2, 900, 900);
    group(-20, -128, 1, 0, () => tortoise({ head: -14, hat: beret, hold: () => group(214, -4, 1, 4, () => pencil(150)) })); group(-20, 0, 1, 0, books);
    [[170, 24, 3], [560, 20, 8], [604, 30, 15]].forEach(([x, r, seed]) => group(x, 0, 1, 0, () => crumple(r, seed)));
  },
  /** Content Creation, left: the tortoise behind the camera. */
  crew() { crate(-112, 0, 250, 66); crate(-98, -66, 222, 56); crate(-104, -122, 230, 50); group(-6, -172, 1, 0, () => tortoise({ head: -2, hat: cap })); group(262, 0, 1.06, 0, () => camera()); group(-150, 0, 1, 0, cup); },
  /** Content Creation, right: the rabbit with the clapperboard, under a studio lamp. */
  talent() { group(178, 0, 1, 0, () => softbox(625)); group(0, -depth(STAND) * 1.3, 1.3, 0, () => rabbit({ ...STAND, nearArm: [34, -6], bib: true, hold: ([x, y]) => group(x + 74, y + 12, .98, -13, () => clapper('TAKE 10', 'HoC'), -1) }), -1); },
  /** The end of About: the rabbit brings your letter. */
  post() { const pose = running(0.93); group(0, -depth(pose) * 1.4, 1.4, 0, () => rabbit({ ...pose, bib: true, nearArm: [44, -14], hold: ([x, y]) => group(x + 50, y + 4, 1, 8, envelope) })); [[-230, -250, 70], [-300, -190, 96], [-250, -120, 50]].forEach(([x, y, l]) => ink([[x, y], [x + l, y]], { fill: null, closed: false })); },
};
// The first rough lines on the paper: the big shapes, the direction of the jump and a grid.
function sketch([x, y]) {
  c.sketch = true;
  for (let i = -5; i < 6; i++) { ink([[x + i * 50, y - 290], [x + i * 50, y + 290]], { fill: null, closed: false, w: 0.1 }); ink([[x - 250, y + i * 50], [x + 250, y + i * 50]], { fill: null, closed: false, w: 0.1 }); }
  const o = { fill: null, w: 0.6 }; oval(x + 158, y + 46, 82, 82, o); oval(x + 158, y + 46, 96, 96, o); oval(x + 58, y + 22, 50, 50, o); oval(x + 20, y + 98, 104, 44, o, 14); oval(x + 190, y - 150, 190, 60, o, 24); curve([[x - 220, y + 200], [x - 90, y + 130], [x + 158, y + 46], [x + 350, y - 90]], { w: 0.6 });
}

/** ground: how far the picture goes below the line it stands on. */
export function still(name, paper, thickness) {
  const pen = recorder(); setPen(pen, 1, thickness, paper); SCENES[name](); const { box: [l, t, r, b], svg } = pen.result(), pad = 10;
  return { svg, width: Math.round(r - l + pad * 2), height: Math.round(b - t + pad * 2), ground: Math.round(b + pad), view: [l - pad, t - pad, r - l + pad * 2, b - t + pad * 2].map(Math.round).join(' ') };
}

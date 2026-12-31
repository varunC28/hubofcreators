// Pen and ink: smooth lines, tubes for limbs, white fills. Everything is drawn from numbers, so it can move and stays sharp at any size.
export let c;
let LW = 3, BASE = 1, PAPER = '#fff', shown = 1;
/** The canvas to draw on, how many of its dots make one screen pixel, the thickness of the lines and the colour of the paper. */
export function setPen(context, base, line, paper) { [c, BASE, LW, PAPER] = [context, base, line, paper]; }
/** Draws only the first part of every line (0 to 1), as if the pen were still busy. */
export function reveal(part, fn) { if (part <= 0) return; shown = Math.min(1, part); fn(); shown = 1; }
export const rad = (d) => d * Math.PI / 180, polar = ([x, y], deg, len) => [x + Math.cos(rad(deg)) * len, y + Math.sin(rad(deg)) * len];
export const mix = (a, b, t) => a + (b - a) * t;
export function smooth(p, closed = false, n = 14) {
  const out = [], L = p.length, at = (i) => closed ? p[(i + L) % L] : p[Math.max(0, Math.min(L - 1, i))];
  for (let i = 0; i < (closed ? L : L - 1); i++) for (let k = 0; k < n; k++) {
    const [a, b, d, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)], t = k / n, t2 = t * t, t3 = t2 * t;
    out.push(a.map((_, j) => 0.5 * (2 * b[j] + (d[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * t2 + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * t3)));
  }
  if (!closed) out.push(p[L - 1]);
  return out;
}
const scaleNow = () => { const m = c.getTransform(); return Math.hypot(m.a, m.b) / BASE; };
let U = null; // while a union is being collected
// Several shapes with one shared outline, like one cut-out. Lines without a fill inside it are drawn last, on top.
export function union(fn) {
  const before = U; U = []; fn(); const all = U; U = before;
  if (U) { U.push(...all); return; }
  const put = (o, how) => { c.save(); c.setTransform(o.m); ink(o.poly, how); c.restore(); };
  for (const o of all) if (o.o.fill !== null && o.o.stroke) put(o, { ...o.o, fill: null, w: o.o.w * 2 });
  for (const o of all) if (o.o.fill !== null) put(o, { ...o.o, stroke: null });
  for (const o of all) if (o.o.fill === null) put(o, o.o);
}
export function ink(poly, { fill = PAPER, stroke = '#000', w = 1, closed = true, line } = {}) {
  if (U) { U.push({ poly, o: { fill, stroke, w, closed, line }, m: c.getTransform() }); return; }
  const path = (pts, shut) => { c.beginPath(); for (let i = 0; i < pts.length; i++) i ? c.lineTo(pts[i][0], pts[i][1]) : c.moveTo(pts[i][0], pts[i][1]); if (shut) c.closePath(); };
  if (fill) { const wait = shown < 1 && fill !== PAPER; path(poly, true); c.fillStyle = fill; if (wait) c.globalAlpha = Math.max(0, shown * 3 - 2); c.fill(); if (wait) c.globalAlpha = 1; }
  if (stroke) {
    const pts = line || poly, shut = line ? false : closed; path(pts, shut);
    if (shown < 1) { let long = 0; for (let i = 1; i < pts.length + (shut ? 1 : 0); i++) { const a = pts[i - 1], b = pts[i % pts.length]; long += Math.hypot(b[0] - a[0], b[1] - a[1]); } c.setLineDash([long * shown, long * 2]); }
    c.strokeStyle = stroke; c.lineWidth = LW * w / scaleNow(); c.lineJoin = c.lineCap = 'round'; c.stroke(); if (shown < 1) c.setLineDash([]);
  }
}
export const curve = (pts, o = {}) => ink(smooth(pts), { fill: null, closed: false, ...o });
export const shape = (pts, o = {}) => ink(smooth(pts, true), o);
export const oval = (x, y, rx, ry, o = {}, rot = 0) => { const p = []; for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2, u = Math.cos(a) * rx, v = Math.sin(a) * ry, r = rad(rot); p.push([x + u * Math.cos(r) - v * Math.sin(r), y + u * Math.sin(r) + v * Math.cos(r)]); } ink(p, o); };
// A limb: a line down the middle with a thickness at each point. "open" leaves out the line where it joins the body.
export function tube(pts, r, { open = 0, ...o } = {}) {
  const m = smooth(pts.map((p, i) => [...p, r[i]]), false, 16), L = [], R = [];
  m.forEach(([x, y, q], i) => { const a = m[Math.max(0, i - 1)], b = m[Math.min(m.length - 1, i + 1)], k = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / k, ny = (b[0] - a[0]) / k; L.push([x + nx * q, y + ny * q]); R.push([x - nx * q, y - ny * q]); });
  const cap = (e, d, q, s) => { const a = Math.atan2(e[1] - d[1], e[0] - d[0]); return Array.from({ length: 13 }, (_, i) => { const t = a + s * (Math.PI / 2 - i / 12 * Math.PI); return [e[0] + Math.cos(t) * q, e[1] + Math.sin(t) * q]; }); };
  const z = m.length - 1, end = cap(m[z], m[z - 1], m[z][2], 1), start = cap(m[0], m[1], m[0][2], 1), k = Math.round(open * z);
  const poly = [...L, ...end, ...[...R].reverse(), ...start];
  if (U && o.fill !== null) m.forEach(([x, y, q], i) => i % 3 || q > 4 && oval(x, y, q * .88 - 2, q * .88 - 2, { stroke: null }));
  ink(poly, open ? { ...o, line: [...L.slice(k), ...end, ...R.slice(k).reverse()] } : o);
}
export const group = (x, y, s, rot, fn, flip = 1) => { c.save(); c.translate(x, y); c.rotate(rad(rot)); c.scale(s * flip, s); fn(); c.restore(); };
export const noise = (i) => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
export const box = (x, y, w, h, r, o) => { const p = []; [[x + w - r, y + r, -90], [x + w - r, y + h - r, 0], [x + r, y + h - r, 90], [x + r, y + r, 180]].forEach(([a, b, d]) => { for (let i = 0; i < 7; i++) p.push(polar([a, b], d + i * 15, r)); }); ink(p, o); };

/**
 * "We make sure your Rabbit never sleeps.": the race from Hub Of Creators' own banner, with a new ending.
 * draw(t) paints the picture for one moment, t in seconds. The story plays once; after END the rabbit laps the tortoise for ever.
 * Places are in steps along the ground line: the hero is about 1,450 steps wide on a computer and 720 on a phone.
 */
import { blast, board, burst, camera, flag, megaphone, tree } from './props.js';
import { blend, CHEESE, CROUCH, depth, JOLT, LEAP, mark, rabbit, rabbitHead, READY, running, SKID, SLEEP, tortoise, YAWN } from './cast.js';
import { c, curve, group, ink, mix, noise, oval, polar, reveal, setPen, tube, union } from './ink.js';

export const WIN = 17.4, END = 18.4; // the tagline appears; the endless run
const LAP = 8, R = 1.4, T = 0.95; // seconds per lap; sizes of the rabbit and the tortoise
const AT = { tree: 2896, nap: 2750, bib: 3750, camera: 4230, horn: 5230, board: 6500, tortoise: 7550, flag: 8150 };
const part = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a))), ease = (u) => u * u * (3 - 2 * u), back = (u) => 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2;

// Where the rabbit is: time, place, speed.
const PATH = [[0, 520, 0], [2.5, 520, 0], [2.85, 478, 0], [3.1, 580, 800], [3.5, 1000, 1200], [4.6, 2330, 1150], [5.05, 2640, 250], [5.25, 2665, 0], [6.1, 2665, 0], [6.6, AT.nap, 0], [10, AT.nap, 0], [10.7, 3120, 700], [11.5, AT.bib, 800], [12.25, 4350, 780], [12.75, 4640, 400], [13.3, 4950, 800], [13.9, 5440, 820], [14.35, 5950, 1450], [14.9, 6500, 900], [15.5, 7130, 1000], [16.5, AT.flag, 1000]];
function place(t) {
  if (t >= 16.5) return AT.flag + (t - 16.5) * 1000;
  const i = Math.max(1, PATH.findIndex((k) => k[0] > t)), [a, x, v] = PATH[i - 1], [b, y, w] = PATH[i], h = b - a, u = Math.max(0, t - a) / h, u2 = u * u, u3 = u2 * u;
  return x * (2 * u3 - 3 * u2 + 1) + v * h * (u3 - 2 * u2 + u) + y * (3 * u2 - 2 * u3) + w * h * (u3 - u2);
}
const run = (t) => running(place(t) / 430);
const POSES = [[0, READY], [2.5, READY], [2.85, CROUCH], [3.05, run], [4.5, run], [4.75, SKID], [5.2, SKID], [5.5, YAWN], [6, YAWN], [6.6, SLEEP], [10, SLEEP], [10.1, JOLT], [10.48, JOLT], [10.72, run], [1e9, run]];
// Jumps: from, to, height, pose in the air.
const JUMPS = [[10, 10.72, 125], [12.2, 13.3, 130, CHEESE], [14.35, 15.5, 240, LEAP], [15.6, 16.24, 120, LEAP]];
const lapOf = (t) => t < 16.5 + LAP / 2 ? 0 : Math.floor((t - 16.5 - LAP / 2) / LAP) + 1; // which flag is nearest

function hero(t) {
  const i = Math.max(1, POSES.findIndex((k) => k[0] > t)), at = (p) => typeof p === 'function' ? p(t) : p, [a, p] = POSES[i - 1], [b, q] = POSES[i];
  let pose = blend(at(p), at(q), p === q ? 0 : ease(part(t, a, b))), up = 0;
  const tt = t > 17 ? 15.6 + ((t - 15.6) % LAP) : t;
  for (const [from, to, high, air] of JUMPS) if (tt > from && tt < to && (t < 17 || from > 15)) { const u = part(tt, from, to); up = high * 4 * u * (1 - u); if (air) pose = blend(pose, air, ease(Math.min(1, u * 5, (1 - u) * 6))); }
  // Asleep: slow breathing. On the start line: a glance and a bounce.
  if (t > 6.6 && t < 10) pose = { ...pose, head: pose.head + Math.sin(t * 2.6) * 2.5, slump: pose.slump + Math.sin(t * 2.6) * 1.6 };
  if (t < 2.5) { const k = Math.sin(t * 9) * part(t, 1.9, 2.2); pose = { ...pose, torso: pose.torso + k * 2, bend: pose.bend + k * 2 }; }
  const flip = t < 8 ? mix(1, -1, ease(part(t, 6, 6.16))) : mix(-1, 1, ease(part(t, 10.05, 10.2)));
  const pop = t > 14.86 && t < 15.2 ? mix(0.62, 1, back(part(t, 14.86, 15.1))) : 1;
  return { x: place(t), y: -depth(pose) * R - up + (t > 6 && t < 10.1 ? 6 : 0), up, pose, flip: Math.abs(flip) < 0.12 ? 0.12 : flip, pop };
}

// Two loose ends of finish tape. s: seconds since it broke.
const tape = (s) => ([x, y]) => {
  tube([[x + 5, y - 12], [x + 12, y + 2], [x + 2, y + 16]], [4, 6, 5]);
  const grow = Math.min(1, 0.25 + s * 3);
  for (const [dy, long, k] of [[-52, 240, 0], [-2, 215, 2]]) {
    const top = [], low = [];
    for (let i = 0; i <= 26; i++) { const u = i / 26, px = x - u * long * grow, py = y + dy * u + Math.sin(u * 9 + k - s * 13) * 14 * u; top.push([px, py - 7]); low.push([px + 2, py + 8]); }
    ink([...top, ...[...low].reverse()]);
    for (let i = 1; i < 9; i++) { const j = i * 3 - 1; ink([top[j], top[j + 1], low[j + 1], low[j]], { fill: '#000', w: 0.2 }); }
  }
};
const cloud = (x, s, size) => { const u = s / 0.55; if (u <= 0 || u >= 1) return; for (let i = 0; i < 4; i++) { const r = size * (0.5 + noise(i + 3) * 0.6) * Math.sin(Math.min(1, u * 1.5) * Math.PI * 0.75) * (1 - u * 0.6); if (r > 1) oval(x - (i * 17 + u * (30 + i * 12)) * size / 14, -r * 0.8 - u * (i % 2 ? 22 : 8), r, r * 0.85); } };

export function createRace(canvas, { paper = '#fff', display = 'Archivo', body = 'Questrial' } = {}) {
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0, dots = 1;
  const words = (s, x, y, px, { wide = false, align = 'center', bold = 0.025 } = {}) => { c.font = wide ? `800 expanded ${px}px ${display}` : `400 ${px}px ${body}`; c.textAlign = align; c.fillStyle = c.strokeStyle = '#000'; c.lineJoin = 'round'; if (bold) { c.lineWidth = px * bold; c.strokeText(s, x, y); } c.fillText(s, x, y); };

  function size(width, height, ratio) {
    [W, H] = [width, height]; dots = Math.min(ratio, Math.sqrt(9e6 / (W * H))); // no more dots than the eye can use
    canvas.width = Math.round(W * dots); canvas.height = Math.round(H * dots);
  }

  function draw(t) {
    const tall = W / H < 1.1, fit = Math.min(H / 800, W / (tall ? 720 : 1250));
    // The camera: how far ahead of the rabbit it looks (in screen widths), and how close it is.
    const ahead = (tall ? [[0, -0.165], [2.6, -0.165], [3.6, 0.12], [4.8, 0.12], [5.8, 0.01], [9.5, 0.01], [10.2, -0.07], [11.2, 0.13], [12.1, 0.12], [12.6, -0.12], [13.2, 0.1], [13.8, -0.06], [14.3, 0.2], [14.9, 0.04], [15.5, 0.13], [16.6, 0.13], [18.4, -0.03]] : [[0, 0.17], [2.6, 0.17], [3.6, 0.16], [4.8, 0.16], [5.8, 0.24], [8.9, 0.24], [9.5, 0.03], [10, -0.05], [10.2, -0.05], [11.2, 0.18], [12, 0.18], [12.6, 0.03], [13.3, 0.14], [13.9, 0.05], [14.35, 0.2], [14.9, 0.1], [15.5, 0.18], [16.6, 0.18], [18.2, -0.2]]);
    const near = tall ? [[10.2, 1], [11, 0.88], [16, 0.88], [17, 1]] : [[8.9, 1], [9.5, 1.28], [9.75, 1.28], [10.1, 0.8], [10.5, 0.8], [11.1, 1]];
    const key = (list) => { const i = list.findIndex((k) => k[0] > t); return i < 0 ? list.at(-1)[1] : i === 0 ? list[0][1] : mix(list[i - 1][1], list[i][1], ease(part(t, list[i - 1][0], list[i][0]))); };
    const k = fit * key(near), view = W / k, line = H * (tall ? key([[16.6, 0.68], [18.4, 0.87]]) : 0.8125);
    let mean = 0; for (let i = -3; i <= 3; i++) mean += place(Math.max(0, t + i * 0.09)) / 7;
    const eye = mean + key(ahead) * view, left = eye - view / 2 - 40, right = eye + view / 2 + 40, seen = (x, half) => x + half > left && x - half < right;
    setPen(ctx, dots, Math.max(1.7, Math.min(4.6, 3 * fit)), paper);
    ctx.setTransform(dots, 0, 0, dots, 0, 0); ctx.fillStyle = paper; ctx.fillRect(0, 0, W, H);
    ctx.translate(W / 2, line); ctx.scale(k, k); ctx.translate(-eye, 0);
    const me = hero(t), lap = lapOf(t), shift = lap * LAP * 1000;

    // ---- The ground line. HoC runs through it as a small wave that wakes the rabbit and then draws what comes next.
    const wave = t > 9.2 && t < 10 ? mix(AT.nap + 760, AT.nap, part(t, 9.2, 10)) : t > 10.2 && t < 14.6 ? me.x + mix(100, 640, ease(part(t, 10.2, 11))) : null;
    const lift = (x) => wave === null ? 0 : -30 * Math.exp(-(((x - wave) / 34) ** 2)) * (t < 10 ? part(t, 9.2, 9.35) : 1 - part(t, 14.2, 14.6));
    const end = t < 1 ? mix(left, right, ease(t)) : right, ground = [];
    for (let x = left; x < end; x += 7) ground.push([x, lift(x)]); ground.push([end, lift(end)]);
    ink(ground, { fill: null, closed: false, w: 0.8 });
    for (let i = Math.ceil(left / 190); i * 190 < Math.min(right, end); i++) { // grass and pebbles
      const x = i * 190 + noise(i) * 150, kind = noise(i + 31); if (x > end || Math.abs(x - AT.tree) < 200) continue;
      if (kind < 0.45) [[-7, -11], [0, -17], [8, -10]].forEach(([a, b]) => curve([[x + a * 0.3, 0], [x + a, b]], { w: 0.7 })); else if (kind < 0.8) curve([[x - 8, 0], [x - 5, -6], [x + 3, -7], [x + 9, 0]], { w: 0.7 });
    }

    // ---- Things along the way, each drawn by the pen as the wave gets there.
    const drawn = (x, long = 0.55, early = 620) => { let a = 10.6; while (a < 16 && place(a) + early < x) a += 0.05; return part(t, a, a + long); };
    if (seen(AT.tree, 260)) reveal(part(t, 3.9, 4.6), () => group(AT.tree, 5, 1.3, 0, () => tree(350)));
    const wide = W / fit; // the first flag and the tortoise are out of the picture by the time the rabbit wakes
    if (t > 5 && t < 10.1) { const x = AT.nap + 0.57 * wide; if (seen(x, 200)) group(x, 0, 1.05, 0, () => flag(300, 160, -t * 5)); }
    if (t > 10.5 && t < 13 && seen(AT.bib, 200) && place(t) < AT.bib - 10) reveal(drawn(AT.bib), () => {
      curve([[AT.bib - 90, 0], [AT.bib - 20, -8], [AT.bib + 6, -60], [AT.bib - 26, -98], [AT.bib - 48, -66], [AT.bib - 20, -40], [AT.bib + 2, -90], [AT.bib, -172]], { w: 0.8 });
      group(AT.bib, -208, 1.45, Math.sin(t * 9) * 5, () => { ink([[-25, -27], [25, -27], [25, 25], [-25, 25]]); mark(0, 1, 0.5); });
    });
    const flash = part(t, 12.6, 12.7) * (1 - part(t, 12.85, 13.15));
    if (t > 10.5 && seen(AT.camera, 260)) reveal(drawn(AT.camera), () => group(AT.camera, 0, 1.22, 0, () => camera(flash * 1.4)));
    if (t > 10.5 && seen(AT.horn, 400)) reveal(drawn(AT.horn), () => {
      const x = AT.horn, kick = part(t, 13.85, 13.93) * (1 - part(t, 13.93, 14.3)) * 16;
      curve([[x - 140, 0], [x - 46, 0], [x + 4, -14], [x + 20, -60], [x - 10, -92], [x - 36, -66], [x - 20, -40], [x - 2, -70], [x - 14, -123]], { w: 0.8 });
      group(x - kick, -195, 1, -7, () => { const s = t - 13.85; if (s > 0 && s < 0.8) blast([0, 1, 2, 3].map((i) => 130 + (s - i * 0.09) * 900).filter((d) => d > 130 && d < 620)); megaphone(); });
    });

    // ---- The tortoise: at the start, passing the sleeper, and overtaken near the flag.
    const walk = t < 5 ? 205 + part(t, 2.6, 5) * 260 : t < 10.1 ? mix(AT.nap - 0.26 * wide - 420, AT.nap + 0.47 * wide + 130, part(t, 6.1, 9.7)) : AT.tortoise + shift + (t - 15.92 - lap * LAP) * 60;
    const plod = () => { if (seen(walk, 170)) reveal(part(t, 0.5, 1.6), () => group(walk, t > 5 && t < 10.1 ? 16 : 4, T, 0, () => { const gap = walk - me.x, late = t > 11; tortoise({ walk: walk / 60, shock: late && gap < 420, head: late && gap < 420 ? -8 : t > 7 && t < 8.6 ? -7 * Math.sin(part(t, 7, 8.6) * Math.PI) : 0 }); })); };
    if (t < 5 || t > 10.1) plod();
    // ---- The finish: smaller on later laps, so it stays below the button.
    const goal = AT.flag + shift, broke = t - 16.5 - lap * LAP;
    if (t > 11 && seen(goal, 240)) { group(goal, 0, lap ? 0.62 : 0.95, 0, () => flag(300, 160, -t * 5)); }

    // ---- The rabbit
    const since = broke >= 0 ? broke : lap ? broke + LAP : -1, held = since >= 0 && since < 3.4;
    const cast = () => {
      const show = { ...me.pose, bib: t > 11.48, tape: held ? tape(since) : null };
      const go = () => group(me.x, me.y, R * me.pop, 0, () => { c.scale(me.flip, 1); rabbit(show); });
      if (t < 2.2) reveal(part(t, 0.8, 2), go); else go();
      if (since >= 3.4 && since < 4.6) group(me.x - (since - 3.4) * 1000, Math.min(-30, me.y - 120 + (since - 3.4) ** 2 * 900), R, Math.max(-24, (since - 3.4) * -60), () => tape(since)([0, 0]));
    };
    const behind = t > 14 && t < 14.88;
    if (behind) cast();
    if (t > 10.5 && seen(AT.board, 300)) reveal(drawn(AT.board, 0.6, 1120), () => {
      const X = AT.board, open = t > 14.84 ? back(part(t, 14.84, 14.98)) : 0, shake = t > 14.84 ? Math.sin((t - 14.84) * 60) * 5 * (1 - part(t, 14.84, 15.2)) : 0;
      group(X + shake, 0, 1, 0, () => {
        board(480, 382); const seenAs = drawn(AT.board, 0.6, 1120);
        if (seenAs > 0.6) { c.globalAlpha = part(seenAs, 0.6, 1); words('WIDE AWAKE.', -208, -454, 40, { wide: true, align: 'left', bold: 0 }); c.globalAlpha = 1; }
        if (!open) group(24, -262, 1.42, -6, () => rabbitHead({ ...LEAP, ears: [[-150, -164, -176], [-134, -150, -166]] })); else burst(7, -294, 188 * open, 122 * open);
      });
      if (open) for (let i = 0; i < 16; i++) { const s = t - 14.86, a = -160 + i * 9.5 + noise(i) * 20, v = 420 + noise(i + 7) * 520, x = X + Math.cos(a * Math.PI / 180) * v * s + 260 * s, y = -294 + Math.sin(a * Math.PI / 180) * v * s + 900 * s * s, r = 9 + noise(i + 2) * 13; if (y < 0 && s < 1.6) group(x, y, 1, s * (300 + i * 40), () => ink([[-r, -r * 0.6], [r, -r * 0.3], [r * 0.2, r]])); }
    });
    // HoC itself pushes up out of the line, right under the sleeper.
    if (t > 9.95 && t < 13 && seen(AT.nap - 40, 330)) { const u = back(part(t, 9.95, 10.2)); c.save(); c.beginPath(); c.rect(AT.nap - 500, -400, 1000, 400); c.clip(); words('HoC', AT.nap - 40, 14 + 190 * (1 - u), 196, { wide: true, bold: 0 }); c.restore(); }
    if (!behind) cast();
    if (t >= 5 && t <= 10.1) plod(); // in front of the sleeper

    // ---- Small touches: dust, speed lines, snores.
    [[3.02, 480], [4.72, 2520], [4.9, 2650], [10.72, 3110], [13.3, 4940], [15.5, 7120], [16.24, 7880]].forEach(([a, x]) => cloud(x, t - a, 17));
    if (t > 18 && me.up === 0) { const p = place(t) / 430 * 2, n = Math.floor(p), s = (p - n) * 0.215; cloud(n / 2 * 430 - 40, s + 0.08, 10); }
    const fast = (t > 3.2 && t < 4.5) || (t > 14 && t < 14.4) || t > 16.4;
    if (fast) [[-250, -250, 90], [-300, -170, 130], [-262, -92, 76]].forEach(([dx, dy, l], i) => { const w = (Math.sin(t * 17 + i * 2.1) + 1) / 2; if (w > 0.25) curve([[me.x + dx - w * 60, dy - me.up * 0.6], [me.x + dx - w * 60 - l * w, dy - me.up * 0.6]], { w: 0.9 }); });
    if (t > 6.7 && t < 9.95) for (let i = 0; i < 5; i++) { const s = t - 6.8 - i * 0.62, u = s / 1.9; if (u > 0 && u < 1) { const z = mix(8, 30, u), x = AT.nap - 96 - u * (tall ? 170 : 230), y = -272 - u * 270; c.globalAlpha = Math.min(1, (1 - u) * 4); group(x + Math.sin(u * 9) * 12, y, 1, Math.sin(u * 7) * 10, () => ink([[-z, -z], [z, -z], [-z, z], [z, z]], { fill: null, closed: false, w: 1.7 })); c.globalAlpha = 1; } }

    // ---- The names of the services
    const px = Math.max(29, 17 / k);
    for (const [s, x] of [['Branding', AT.bib], ['Content Creation', AT.camera], ['Marketing', AT.horn], ['Campaigns', AT.board]]) { const u = t > 10.5 ? part(drawn(x, 0.55, x === AT.board ? 1120 : 620), 0.3, 1) : 0; if (u && seen(x, 160)) { c.globalAlpha = u; words(s, x, px * 2 + (1 - u) * 10, px); c.globalAlpha = 1; } }
  }
  return { size, draw };
}

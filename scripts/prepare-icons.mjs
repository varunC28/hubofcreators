// Makes the icons for browser tabs and phone home screens from the logo: the letters HoC, without the tagline.
//   node scripts/prepare-icons.mjs
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
const file = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));
const letters = await sharp(file('src/assets/brand/logo-dark.png')).extract({ left: 194, top: 27, width: 682, height: 171 }).png().toBuffer();

/** size in pixels; share of the width the letters take; corner radius as a share of the size. */
async function icon(size, share, corner) {
  const mask = await sharp(letters).resize({ width: Math.round(size * share), kernel: 'lanczos3' }).ensureAlpha().toBuffer();
  const back = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${size * corner}" fill="#fffcf8"/></svg>`);
  return sharp(back).composite([{ input: mask }]).png({ compressionLevel: 9 }).toBuffer();
}
const small = await Promise.all([16, 32, 48].map((size) => icon(size, 0.94, 0.16)));
// An .ico file is a short list of sizes followed by the pictures themselves.
const head = Buffer.alloc(6 + 16 * small.length); head.writeUInt16LE(1, 2); head.writeUInt16LE(small.length, 4);
let at = head.length;
small.forEach((png, i) => {
  const o = 6 + 16 * i, size = [16, 32, 48][i];
  head[o] = size; head[o + 1] = size; head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6); head.writeUInt32LE(png.length, o + 8); head.writeUInt32LE(at, o + 12); at += png.length;
});
await writeFile(file('public/favicon.ico'), Buffer.concat([head, ...small]));
await writeFile(file('public/icon-192.png'), await icon(192, 0.88, 0.16));
await writeFile(file('public/apple-touch-icon.png'), await icon(180, 0.8, 0)); // iPhones round the corners themselves

// How every picture on the site is made: shrunk to the size it is shown at, sharpened again, then compressed.
// Shrinking always softens a picture; without the second step they look blurred next to the original.
// Raise RECIPE after changing anything here, so browsers and the build stop using the older files.
import { createHash } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { baseService } from 'astro/assets';
import sharp from 'sharp';

const RECIPE = 's3';
// Finished pictures are kept here, so the local site doesn't make them again on every visit. Safe to delete.
const KEEP = new URL('node_modules/.cache/pictures/', pathToFileURL(`${process.cwd()}/`));
const LOWEST = 86; // quality never goes below this, except for the faint pictures behind text, which ask for 75 or less

export default {
  ...baseService,
  propertiesToHash: [...(baseService.propertiesToHash ?? ['src', 'width', 'height', 'format', 'quality', 'fit', 'position']), 'recipe'],
  validateOptions(options, config) {
    const valid = baseService.validateOptions(options, config);
    const asked = Number(valid.quality) || 0;
    valid.quality = asked && asked <= 75 ? asked : Math.max(asked, LOWEST);
    valid.recipe = RECIPE;
    return valid;
  },
  getURL: (options, config) => {
    const url = baseService.getURL(options, config);
    return typeof url === 'string' && url.includes('?') ? `${url}&recipe=${RECIPE}` : url;
  },
  getHTMLAttributes({ recipe, ...options }, config) { return baseService.getHTMLAttributes(options, config); },
  async transform(input, options) {
    const { width, height, fit, position, format, quality, background } = options;
    if (format === 'svg') return { data: input, format };
    const key = createHash('sha1').update(input).update(JSON.stringify([RECIPE, width, height, fit, position, format, quality, background])).digest('hex');
    const kept = new URL(`${key}.${format}`, KEEP);
    const ready = await readFile(kept).catch(() => null);
    if (ready) return { data: new Uint8Array(ready), format };
    const picture = sharp(input, { failOn: 'none' }).rotate();
    const original = await sharp(input).metadata();
    const w = width && Math.round(width), h = height && Math.round(height);
    if (w || h) {
      picture.resize({ width: w, height: fit || !w ? h : undefined, fit: fit === 'contain' || fit === 'scale-down' ? 'inside' : fit === 'fill' ? 'fill' : 'cover', position, withoutEnlargement: Boolean(fit), kernel: 'lanczos3' });
      // Logos with see-through edges are crisp already, and sharpening would draw a line around them.
      if (w && w < original.width && !original.hasAlpha) picture.sharpen({ sigma: 0.7, m1: 0.5, m2: 1.4, x1: 2, y2: 8, y3: 12 });
    }
    if (background) picture.flatten({ background });
    const q = Number(quality) || LOWEST;
    if (format === 'webp') picture.webp({ quality: q, smartSubsample: true, effort: 5 });
    else if (format === 'avif') picture.avif({ quality: q - 16, effort: 5 }); // AVIF counts differently: 70 here is closer to the original than WebP's 86
    else if (format) picture.toFormat(format, { quality: q });
    const { data, info } = await picture.toBuffer({ resolveWithObject: true });
    await mkdir(KEEP, { recursive: true });
    const part = new URL(`${key}.${process.pid}-${Math.random()}`, KEEP);
    await writeFile(part, data).then(() => rename(part, kept)).catch(() => {});
    return { data: new Uint8Array(data), format: info.format };
  },
};

// Shared by the case-study files beside this one.
//   node scripts/assets/neonpanda.mjs          everything for that page
//   node scripts/assets/neonpanda.mjs none     only the pictures
//   node scripts/assets/neonpanda.mjs reel-2   only videos whose name contains reel-2
import { execFile } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import sharp from 'sharp';

const run = promisify(execFile);
const only = process.argv[2] ?? '';

/** original: folder in "Wix originals/Case Studies". folder: folder in src/assets/case-studies. */
export function page(original, folder) {
  const src = (name) => fileURLToPath(new URL(`../../../Wix originals/Case Studies/${original}/${name}`, import.meta.url));
  const out = (name) => fileURLToPath(new URL(`../../src/assets/case-studies/${folder}/${name}`, import.meta.url));
  const ready = mkdir(out('.'), { recursive: true });
  return {
    src, out,
    /** Saves a web-sized JPEG. crop is { left, top, width, height } in pixels of the original. */
    async picture(from, to, { width = 1920, crop, quality = 92, enlarge = false } = {}) {
      await ready;
      let image = sharp(src(from)).rotate();
      if (crop) image = image.extract(crop);
      await (enlarge ? image.resize({ width, kernel: 'lanczos3' }).sharpen({ sigma: 1.1, m1: 0.4, m2: 1.8 }) : image.resize({ width, withoutEnlargement: true })).flatten({ background: '#fff' }).jpeg({ quality, mozjpeg: true }).toFile(out(`${to}.jpg`));
    },
    /** Saves a compressed MP4 and a poster of its first frame (or of the frame at poster seconds). size is ffmpeg's width:height. */
    async video(from, to, { size, crf = 22, sound = true, poster = 0 }) {
      if (!to.includes(only)) return;
      await ready;
      const scale = ['-vf', `scale=${size},setsar=1`];
      await run('ffmpeg', ['-v', 'error', '-y', '-i', src(from), ...(sound ? ['-c:a', 'aac', '-b:a', '96k'] : ['-an']), ...scale, '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-pix_fmt', 'yuv420p', '-map_metadata', '-1', '-movflags', '+faststart', out(`${to}.mp4`)]);
      const { stdout } = await run('ffmpeg', ['-v', 'error', '-ss', String(poster), '-i', src(from), '-frames:v', '1', ...scale, '-f', 'image2pipe', '-c:v', 'png', '-'], { encoding: 'buffer', maxBuffer: 1e8 });
      await sharp(stdout).webp({ quality: 92 }).toFile(out(`${to}-poster.webp`));
    },
  };
}

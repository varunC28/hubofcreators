// Turns the originals in ../Team and ../Wix originals/Team into web-sized masters in src/assets/team.
// The originals are never modified. HEIC goes through macOS `sips` first.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const sources = ['../../Team/', '../../Wix originals/Team/'].map((dir) => fileURLToPath(new URL(dir, import.meta.url)));
const out = fileURLToPath(new URL('../src/assets/team/', import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), 'hoc-'));

for (const [src, file] of sources.flatMap((dir) => readdirSync(dir).map((name) => [dir, name]))) {
  if (!/\.(jpe?g|png|heic)$/i.test(file)) continue;
  const slug = file.replace(/\.\w+$/, '').replace(/^Copy of /, '').split('_')[0].trim().toLowerCase().replaceAll(' ', '-');
  let input = join(src, file);
  if (extname(file).toLowerCase() === '.heic') {
    const converted = join(tmp, `${slug}.jpg`);
    execFileSync('sips', ['-s', 'format', 'jpeg', input, '--out', converted], { stdio: 'ignore' });
    input = converted;
  }
  // Same 335:435 centre crop as the live page, at 4x for sharp screens.
  const info = await sharp(input).rotate().resize(1340, 1740, { fit: 'cover' })
    .flatten({ background: '#fff' }).jpeg({ quality: 93, chromaSubsampling: '4:4:4' }).toFile(join(out, `${slug}.jpg`));
  console.log(slug, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)}KB`);
}
rmSync(tmp, { recursive: true });

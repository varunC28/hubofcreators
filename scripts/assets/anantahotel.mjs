import { page } from './lib.mjs';
const { picture, video } = page('Ananta Hotel', 'ananta');

await picture('banner.jpg', 'banner', { width: 3840, quality: 82 });
// Cut out of a magazine page, just inside its green border.
await picture('brand-story.jpg', 'brand-story', { crop: { left: 234, top: 332, width: 608, height: 404 }, quality: 92 });
await picture('grid.jpg', 'grid', { quality: 90 });
await picture('instagram.png', 'instagram', { quality: 92 });
await picture('press-1.jpg', 'press-elle-decor', { quality: 88 });
await picture('press-2.jpg', 'press-bw-hotelier', { quality: 88 });

for (const n of [1, 2, 3, 5]) await video(`reel-${n}.mp4`, `reel-${n}`, { size: '540:-2' });
await video('reel-4.mp4', 'reel-4', { size: '1280:-2', crf: 28 });
await video('content.mp4', 'content', { size: '608:-2', poster: 3 });
for (const n of [1, 2, 3, 4]) await video(`pushkar-${n}.mp4`, `pushkar-${n}`, { size: '1080:-2' });
await video('launch.mp4', 'launch', { size: '720:-2', poster: 5 });

import { page } from './lib.mjs';
const { picture, video } = page('Neon Panda', 'neon-panda');

await picture('banner.jpg', 'banner', { width: 3840, quality: 82 });
// Without the slogan in the sky, like on the old site.
await picture('about.jpg', 'about', { crop: { left: 0, top: 316, width: 1080, height: 717 }, quality: 90 });
// Without the phone's clock and battery, and ending below the last number.
for (const n of [1, 2, 3, 4]) await picture(`insights-${n}.jpg`, `insights-${n}`, { crop: { left: 0, top: 131, width: 1290, height: 2620 }, quality: 88 });

// The posters skip black, empty and blurred first frames.
const reelPosters = [2, 1, 2, 7, 4, 5];
for (const [i, poster] of reelPosters.entries()) await video(`reel-${i + 1}.mp4`, `reel-${i + 1}`, { size: '540:-2', poster });
await video('content.mp4', 'content', { size: '720:-2' });
const campaignPosters = [3, 1, 5, 4];
for (const [i, poster] of campaignPosters.entries()) await video(`campaign-${i + 1}.mp4`, `campaign-${i + 1}`, { size: '720:-2', poster });

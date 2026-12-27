import { page } from './lib.mjs';
const { picture, video } = page('Atelier V', 'atelier-v');

await picture('banner.jpg', 'banner', { width: 3840, quality: 92 });
await picture('grid.jpg', 'grid', { width: 1200 });
for (let n = 1; n <= 12; n++) await picture(`content-${n}.jpg`, `content-${n}`, { width: [1, 3, 5].includes(n) ? 1800 : 1200 });

// Cropped to whole messages; the chat header and typing bar are left out where possible.
await picture('message-1.jpeg', 'message-1', { crop: { left: 3, top: 0, width: 733, height: 1434 }, quality: 92 });
await picture('message-2.jpg', 'message-2', { crop: { left: 0, top: 0, width: 1059, height: 669 }, quality: 92 });
await picture('message-3.jpg', 'message-3', { crop: { left: 0, top: 94, width: 736, height: 415 }, quality: 92 });
await picture('message-4.jpeg', 'message-4', { crop: { left: 0, top: 145, width: 960, height: 1013 }, quality: 92 });
await picture('message-5.jpg', 'message-5', { crop: { left: 89, top: 605, width: 697, height: 656 }, quality: 92 });

await video('story.mp4', 'story', { size: '1280:-2', crf: 22 });
for (const n of [1, 2]) await video(`reel-${n}.mp4`, `reel-${n}`, { size: '540:-2' });
await video('reel-3.mp4', 'reel-3', { size: '540:-2', poster: 0.5 });
await video('reel-4.mp4', 'reel-4', { size: '720:-2', poster: 2 });
await video('reel-5.mp4', 'reel-5', { size: '540:-2', poster: 1.7 });
// An upright film shown in a wide frame: only the middle is ever seen.
await video('takeover.mp4', 'takeover', { size: '720:-2,crop=720:460', crf: 22 });

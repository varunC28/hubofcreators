import { page } from './lib.mjs';
const { picture, video } = page('Mitti Cafe', 'mitti');

// Cut above and below, so the lettering painted into the photo never shows behind the title.
await picture('banner.jpg', 'banner', { crop: { left: 0, top: 365, width: 1080, height: 620 }, width: 2160, enlarge: true });
await picture('story.png', 'story', { quality: 92 });
// The crops leave out the lettering at the top, as on the original site.
await picture('grid-1.jpeg', 'grid-1', { crop: { left: 0, top: 443, width: 1080, height: 776 }, quality: 92 });
await picture('grid-2.jpg', 'grid-2', { quality: 92 });
await picture('mango-1.jpg', 'mango-1', { width: 1200, crop: { left: 50, top: 0, width: 3139, height: 4050 } });
await picture('mango-2.jpg', 'mango-2', { width: 1200, crop: { left: 0, top: 1383, width: 3240, height: 2025 } });
await picture('mango-3.jpg', 'mango-3', { width: 1200, crop: { left: 0, top: 1011, width: 3240, height: 2028 } });

for (const n of [1, 2, 3, 4]) await video(`reel-${n}.mp4`, `reel-${n}`, { size: '540:-2' });
await video('content.mp4', 'content', { size: '864:-2', poster: 2 });
await video('awareness.mp4', 'awareness', { size: '360:-2', crf: 22 });
await video('launch-1.mp4', 'launch-1', { size: '720:-2', crf: 22, poster: 1 });
await video('launch-2.mp4', 'launch-2', { size: '720:-2', crf: 22, poster: 2 });
await video('campaign-1.mp4', 'campaign-1', { size: '540:-2', poster: 3 });
await video('campaign-2.mp4', 'campaign-2', { size: '540:-2' });

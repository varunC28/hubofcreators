import { page } from './lib.mjs';
const { picture, video } = page('Siolim Coffee', 'siolim');

await picture('banner.jpg', 'banner', { width: 2160, enlarge: true });
await picture('brand-story.jpg', 'brand-story', { crop: { left: 0, top: 189, width: 1080, height: 963 }, quality: 92 });
await picture('chemistry.jpg', 'chemistry', { quality: 92 });
// Without the thin dark line along its top and bottom edges.
await picture('merch-brown.png', 'merch-brown', { crop: { left: 0, top: 12, width: 2050, height: 1434 }, width: 1920, quality: 92 });
await picture('merch-white.png', 'merch-white', { width: 480, enlarge: true, quality: 95 });
for (let n = 1; n <= 26; n++) await picture(`product-${String(n).padStart(2, '0')}.jpg`, `product-${String(n).padStart(2, '0')}`, { width: 900 });

await video('reel-1.mp4', 'reel-1', { size: '360:-2' });
// These two are wide films inside tall black frames: the crop takes the black away, so they fill the wide places in the grid.
await video('reel-2.mp4', 'reel-2', { size: '608:-2,crop=556:504:26:288' });
await video('reel-4.mp4', 'reel-4', { size: '720:-2,crop=656:600:32:340', poster: 2 });
await video('reel-3.mp4', 'reel-3', { size: '608:-2' });
await video('reel-5.mp4', 'reel-5', { size: '608:-2' });
// It opens on black. This frame has no words for the play button to cover.
await video('launch.mp4', 'launch', { size: '560:-2', poster: 7 });

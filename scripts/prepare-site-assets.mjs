// Turns the logos, pictures and videos in ../Wix originals and ../Home into web-sized
// files in src/assets. The originals are never modified. Needs ffmpeg.
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { copyFile, readdir } from 'node:fs/promises';
import { promisify } from 'node:util';
import sharp from 'sharp';

const src = (name) => fileURLToPath(new URL(`../../Wix originals/${name}`, import.meta.url));
const home = (name) => fileURLToPath(new URL(`../../Home/${name}`, import.meta.url));
const out = (name) => fileURLToPath(new URL(`../src/assets/${name}`, import.meta.url));

// [original, output, crop (as on the live site), output width]
const images = [
  ['Logo black.png', 'brand/logo-dark.png', { left: 0, top: 1170, width: 3336, height: 1013 }, 1024],
  ['Logo white.png', 'brand/logo-light.png', { left: 1222, top: 998, width: 1514, height: 410 }, 1316],
  ['Hero icon chart.png', 'home/icon-chart.png', { left: 435, top: 61, width: 1040, height: 959 }, 280],
  ['Hero icon search.png', 'home/icon-search.png', { left: 422, top: 83, width: 1073, height: 907 }, 308],
];
await Promise.all(images.map(([from, to, crop, width]) =>
  sharp(src(from)).extract(crop).resize({ width }).png({ compressionLevel: 9 }).toFile(out(to))));

// Banner pictures keep every pixel of the original's width.
const banners = [
  ['Copy of 87bf3526abb52bffaef1f04fc6affaad.jpg', 'home/step-positioning.jpg', { left: 0, top: 92, width: 735, height: 195 }],
  ['05f931164533abea7fec9a6765ea2cbe.jpg', 'home/step-visibility.jpg', { left: 0, top: 641, width: 1200, height: 319 }],
  ['775ec82bdd6a4bd60dfe9b6953cb943a.jpg', 'home/step-results.jpg', { left: 0, top: 531, width: 1080, height: 287 }],
];
await Promise.all(banners.map(([from, to, crop]) =>
  sharp(home(from)).extract(crop).jpeg({ quality: 93, chromaSubsampling: '4:4:4' }).toFile(out(to))));

await sharp(src('Testimonials background.jpg')).resize({ width: 2560 }).jpeg({ quality: 85 }).toFile(out('home/testimonials.jpg'));

// Industry photos are cut to the wide strip each card shows: from the middle, or from top (in pixels).
const industries = [['Hospitality', 'hospitality'], ['D2C', 'd2c', 531], ['Entertainment', 'entertainment'], ['Manufacturing', 'manufacturing'], ['Finance', 'finance'], ['SAAS', 'saas']];
await Promise.all(industries.map(async ([from, to, top]) => {
  const photo = sharp(src(`Industries/${from}.jpg`));
  const { width, height } = await photo.metadata();
  const strip = Math.round(width * 89 / 308);
  await photo.extract({ left: 0, top: top ?? Math.round((height - strip) / 2), width, height: strip })
    .resize({ width: 1040 }).jpeg({ quality: 90 }).toFile(out(`industries/${to}.jpg`));
}));

// Client logos sit on one sheet; each is cut out and trimmed to its own edges.
const sheet = {
  starbucks: [335, 405, 170, 160], bookmyshow: [610, 430, 330, 115], 'red-bull': [1035, 410, 255, 155], siolim: [1405, 450, 265, 70],
  'the-park': [340, 630, 150, 115], kotak: [1045, 650, 235, 80], 'phoenix-citadel': [1430, 625, 140, 125],
  hyatt: [265, 835, 310, 120], taj: [625, 830, 300, 125], marriott: [1405, 810, 195, 150],
};
await Promise.all(Object.entries(sheet).map(async ([name, [left, top, width, height]]) => {
  const cut = await sharp(src('Client logos/All clients.png')).extract({ left, top, width, height }).png().toBuffer();
  await sharp(cut).trim({ threshold: 8 }).png().toFile(out(`clients/${name}.png`));
}));
await sharp(src('Client logos/Extra client.png')).trim({ threshold: 8 }).png().toFile(out('clients/ananta.png'));

// Partner logos are squares with the logo in the middle band.
const partners = ['elevenlabs', 'freepik', 'trello', 'freeflow', 'google-workspace', 'adobe', 'higgsfield'];
await Promise.all(partners.map((name, i) =>
  sharp(src(`Partner logos/Partner ${i + 1}.png`)).extract({ left: 0, top: 1181, width: 3375, height: 1013 }).resize({ width: 520 }).png().toFile(out(`partners/${name}.png`))));

// Logos on the portfolio page: shrunk, then trimmed to their own edges.
const portfolioLogos = ['the-saathh', 'sobo', 'organipaks', 'siolim', 'funiverse', 'corum', 'neon-panda', 'black-mango', 'budan', 'blurb-clover', 'blurb', '99-kitchen', 'beverly-hills', 'blurb-mascot'];
await Promise.all(portfolioLogos.map(async (name) => {
  const small = await sharp(src(`Portfolio logos/${name}.png`)).resize({ width: 1600, withoutEnlargement: true }).png().toBuffer();
  const cut = await sharp(small).trim({ threshold: 8 }).png().toBuffer();
  await sharp(cut).resize({ width: 960, withoutEnlargement: true }).png({ compressionLevel: 9 }).toFile(out(`portfolio-logos/${name}.png`));
}));

// Pictures on the portfolio page are saved as lighter files, at most 1600px wide.
for (const [folder, to] of [['Creatives', 'creatives'], ['Packagings', 'packagings']]) {
  const names = (await readdir(src(folder))).filter((name) => /\.(png|jpe?g)$/.test(name));
  await Promise.all(names.map((name) =>
    sharp(src(`${folder}/${name}`)).resize({ width: 1600, withoutEnlargement: true }).flatten({ background: '#fff' }).jpeg({ quality: 92, chromaSubsampling: '4:4:4' }).toFile(out(`${to}/${name.replace(/\.\w+$/, '')}.jpg`))));
}

// Merchandise: the T-shirt picture loses the thin dark lines along its top and bottom edge.
await sharp(src('Merchandise/v-collective.jpg')).extract({ left: 0, top: 3, width: 767, height: 457 }).jpeg({ quality: 92, chromaSubsampling: '4:4:4' }).toFile(out('merchandise/v-collective.jpg'));
await copyFile(src('Merchandise/shltr.jpg'), out('merchandise/shltr.jpg'));

// Brand books: a cover for each card and the PDF its button opens. Three covers were rendered
// from the PDF's first page, because the pictures on Wix were too small.
const brandBooks = [
  ['blurb', 'blurb cover from PDF.png'],
  ['go-silly', 'go-silly cover from PDF.png', { left: 56, top: 153, width: 1413, height: 781 }],
  ['one-communiti', 'one-communiti cover from PDF.png', { left: 0, top: 8, width: 1590, height: 1115 }],
  ['the-saathh', 'the-saathh.jpg', { left: 0, top: 0, width: 1133, height: 633 }],
  ['funiverse', 'funiverse.png', { left: 2, top: 2, width: 1194, height: 662 }],
];
await Promise.all(brandBooks.map(async ([name, cover, crop]) => {
  const picture = sharp(src(`Brand books/${cover}`));
  await (crop ? picture.extract(crop) : picture).flatten({ background: '#fff' }).jpeg({ quality: 92, chromaSubsampling: '4:4:4' }).toFile(out(`brand-books/${name}.jpg`));
  await copyFile(src(`Brand books/${name}.pdf`), out(`../../public/brand-books/${name}.pdf`));
}));

// Brand book examples on the Logos, Brand Book and Packaging page: covers rendered from the PDFs, and the PDFs.
await Promise.all(['lifestyle', 'hospitality', 'entertainment', 'd2c'].map(async (name) => {
  await sharp(src(`Logos Brand Book Packaging/covers from PDF/${name}.png`)).resize({ width: 1600 }).flatten({ background: '#fff' }).jpeg({ quality: 90, chromaSubsampling: '4:4:4' }).toFile(out(`logos-brandbook-packaging/${name}.jpg`));
  await copyFile(src(`Logos Brand Book Packaging/${name}.pdf`), out(`../../public/brand-examples/${name}.pdf`));
}));

// Social Media Marketing backgrounds.
await sharp(src('Social Media Marketing/intro.jpg')).resize({ width: 2560, withoutEnlargement: true }).jpeg({ quality: 85 }).toFile(out('social-media-marketing/intro.jpg'));

await copyFile(src('Social Media Marketing/part-1.jpg'), out('social-media-marketing/part-1.jpg'));
for (const n of [2, 4, 5, 6]) await sharp(src(`Social Media Marketing/part-${n}.jpg`)).resize({ width: 2880, withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(out(`social-media-marketing/part-${n}.jpg`));
// Files behind the buttons. The reports (39 and 58 MB) and the video (65 MB) are too heavy, so the site gets lighter copies.
await Promise.all([
  ['lighter copies/report-ca-va.pdf', 'report-ca-va.pdf'], ['lighter copies/report-october.pdf', 'report-neon-panda.pdf'],
  ['calendar-1.png', 'calendar-copper-kettle.png'], ['calendar-2.png', 'calendar-sirena-moris.png'],
  ['mind-map.pdf', 'mind-map-99-kitchen.pdf'], ['budget-sheet.jpg', 'budget-sheet-siolim.jpg'],
  ['audience.jpg', 'audience.jpg'], ['insights.jpg', 'insights.jpg'],
  ['lighter copies/kickstart-siolim.mp4', 'kickstart-siolim.mp4'],
].map(([from, to]) => copyFile(src(`Social Media Marketing/${from}`), out(`../../public/social-media/${to}`))));

// Menus: a cover rendered from each PDF, and the PDF it opens. The pictures on Wix were too small.
// Copper Kettle loses its print marks, HOH pizza shows its first two columns, Boho shows two pages.
const menuCrops = {
  'copper-kettle': { left: 138, top: 138, width: 1218, height: 1724 },
  'hoh-pizza': { left: 55, top: 0, width: 1385, height: 1939 },
  'revolution-monsoon': { left: 6, top: 6, width: 899, height: 1248 },
};
const menuNames = (await readdir(src('Menus'))).filter((name) => name.endsWith('.pdf')).map((name) => name.slice(0, -4));
await Promise.all(menuNames.map(async (name) => {
  const cover = sharp(src(`Menus/covers from PDF/${name}.png`));
  await (menuCrops[name] ? cover.extract(menuCrops[name]) : cover).resize({ width: 1080, withoutEnlargement: true }).flatten({ background: '#fff' }).jpeg({ quality: 92, chromaSubsampling: '4:4:4' }).toFile(out(`menus/${name}.jpg`));
  await copyFile(src(`Menus/${name}.pdf`), out(`../../public/menus/${name}.pdf`));
}));

// Printables: covers cut from each PDF's first page, or the picture from Wix where there is no PDF.
// The poster and Beverly Hills PDFs were 135 MB and 66 MB, so the site gets the lighter copies.
const printables = {
  '99-kitchen': { left: 53, top: 289, width: 1249, height: 1546 },
  'atelier-v-bar-takeover': { left: 48, top: 0, width: 1303, height: 1600 },
  alteeq: { left: 520, top: 0, width: 1560, height: 1820 },
  berlin: { left: 0, top: 10, width: 1280, height: 1440 },
  'beverly-hills': { left: 840, top: 0, width: 1379, height: 1688 },
  zeoh: { left: 69, top: 31, width: 1231, height: 1400 },
  'cave-one-year': { left: 9, top: 0, width: 1454, height: 1780 },
  calama: { left: 0, top: 0, width: 474, height: 581, wix: true },
  'cave-two-years': { left: 0, top: 3, width: 360, height: 441, wix: true },
  'cave-welcome': { left: 0, top: 0, width: 378, height: 463, wix: true },
  'cave-loyalty-card': { left: 0, top: 0, width: 386, height: 473, wix: true },
  'diamond-chulbule': { left: 0, top: 0, width: 381, height: 467, wix: true },
};
const lighter = await readdir(src('Printables/lighter copies'));
await Promise.all(Object.entries(printables).map(async ([name, { wix, ...crop }]) => {
  await sharp(src(`Printables/${wix ? '' : 'covers from PDF/'}${name}.png`)).extract(crop).resize({ width: 1080, withoutEnlargement: true })
    .flatten({ background: '#fff' }).jpeg({ quality: 92, chromaSubsampling: '4:4:4' }).toFile(out(`printables/${name}.jpg`));
  if (!wix) await copyFile(src(`Printables/${lighter.includes(`${name}.pdf`) ? 'lighter copies/' : ''}${name}.pdf`), out(`../../public/printables/${name}.pdf`));
}));

// Content Creation cards: wide pictures lose their sides, which the tall cards never show.
await Promise.all(['photography', 'cinematography', 'ad-shoots', 'video-production', 'graphic-design', 'branding'].map(async (name) => {
  const picture = sharp(src(`Content Creation/${name}.jpg`));
  const { width, height } = await picture.metadata();
  const wide = Math.min(width, height);
  await picture.extract({ left: Math.round((width - wide) / 2), top: 0, width: wide, height }).resize({ height: 2000, withoutEnlargement: true })
    .jpeg({ quality: 88 }).toFile(out(`content-creation/${name}.jpg`));
}));

// Sound is removed from the background videos and kept in the clips, which have a sound
// button. The two reels are stored squashed; scaling to width:height restores their shape.
const videos = [
  { from: src('Hero video.mp4'), to: 'hero', size: '1280:-2', crf: 21 },
  { from: src('Brand section video.mp4'), to: 'brand', size: '1920:-2', crf: 27 },
  { from: src('Collective video.mp4'), to: 'collective', size: '1920:-2', crf: 27 },
  { from: src('Portfolio video.mp4'), to: 'portfolio', size: '1920:-2', crf: 27 },
  { from: src('Content Creation/background.mp4'), to: 'background', folder: 'content-creation', size: '1920:-2', crf: 27 },
  { from: src('Logos Brand Book Packaging/background.mp4'), to: 'background', folder: 'logos-brandbook-packaging', size: '1920:-2', crf: 27 },
  { from: home('Copy Of Shelter Reel 25-02 V2 (1).m4v'), to: 'clip-shelter', size: '606:1080', crf: 26, sound: true },
  { from: home('Bringing Creativity To Life For All Our Clients.Conceptualised - Shot - Edited By Hub Of Creator.m4v'), to: 'clip-clients', size: '720:1280', crf: 26, sound: true },
  { from: home('Paatlidun Safari Lodge Experience Video - Done.m4v'), to: 'clip-paatlidun', size: '960:540', crf: 28, sound: true },
  { from: home('Siolim X Gz - Trailer.m4v'), to: 'clip-siolim', size: '960:540', crf: 28, sound: true },
  // The portfolio reels are already web-sized, so they are copied without losing quality.
  ...['trampoline-park', 'dubai-to-hyderabad', 'fabric', 'siolim-mumbai', 'siolim-salawara', 'maniramji', 'dave-ka-divya', 'budan',
    'masala-code-interiors', 'sudden-cravings', 'masala-code-cocktail', 'christmas-at-berlin'].map((name) => ({ from: src(`Reels/${name}.mp4`), to: name, folder: 'reels', copy: true })),
  ...['hotel', 'siolim-enigma', 'siolim-atlas', 'ratnagiri-estate', 'streets-of-india', 'studio-by-hoc', 'rajvasa', 'bar-san', 'atelier-v', 'budan-french-press']
    .map((name) => ({ from: src(`Landscape videos/${name}.mp4`), to: name, folder: 'landscape', size: '1280:-2', crf: 26, sound: true,
      ...(name === 'studio-by-hoc' && { size: '1920:-2' }), // a very wide banner, shown cropped, so it needs the height
      ...(name === 'atelier-v' && { poster: 5 }) })), // starts on a blank white frame
];
// `npm run assets -- clip` converts only the videos whose folder or name contains "clip".
const only = process.argv[2] ?? '';
const run = promisify(execFile);
const convert = async ({ from, to, folder = 'home', size, crf, sound, copy, poster = 0 }) => {
  const picture = copy ? [] : ['-vf', `scale=${size},setsar=1`];
  const encode = copy ? ['-c', 'copy'] : [...(sound ? ['-c:a', 'aac', '-b:a', '96k'] : ['-an']), ...picture, '-c:v', 'libx264', '-preset', 'medium', '-crf', String(crf), '-pix_fmt', 'yuv420p'];
  await run('ffmpeg', ['-v', 'error', '-y', '-i', from, ...encode, '-map_metadata', '-1', '-movflags', '+faststart', out(`${folder}/${to}.mp4`)]);
  // The poster is the video's own first frame (unless poster says how many seconds in), so playback starts without a jump.
  const { stdout } = await run('ffmpeg', ['-v', 'error', '-ss', String(poster), '-i', from, '-frames:v', '1', ...picture, '-f', 'image2pipe', '-c:v', 'png', '-'], { encoding: 'buffer', maxBuffer: 1e8 });
  await sharp(stdout).webp({ quality: 82 }).toFile(out(`${folder}/${to}-poster.webp`));
};
// Three at a time, to keep the computer usable.
const queue = videos.filter(({ to, folder }) => `${folder}/${to}`.includes(only));
await Promise.all([1, 2, 3].map(async () => { while (queue.length) await convert(queue.shift()); }));

// The case studies each have their own file in ./assets.
for (const file of (await readdir(new URL('./assets/', import.meta.url))).filter((name) => name !== 'lib.mjs')) await import(`./assets/${file}`);

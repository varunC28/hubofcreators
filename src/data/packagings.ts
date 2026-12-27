import type { ImageMetadata } from 'astro';

const files = import.meta.glob<ImageMetadata>('../assets/packagings/*.jpg', { eager: true, import: 'default' });

/** One description per picture, in the order of the numbered files in assets/packagings. */
export const packagings = [
  'Siolim coffee tins with Hindi lettering, in green, blue and black',
  'Yellow Diamond snack packs: Chulbule and Indori Masala',
  'Siolim Excelsa coffee tins and The Atlas Series boxes and jars',
  'Siolim coffee pouches: Vasco, Morjim, Anjuna, Arambol and Candolim blends, and Ratnagiri Washed',
  'Mithaas by Deep Roots sweet boxes and tubs',
  'Siolim coffee tins in soft colours, including Ember, Torrent, Whisper and Unseen',
  'Siolim The Atlas Series jars and boxes with country cards',
  'Siolim Christmas coffee tins in red and pink',
  'Black Mango perfume box and five bottles',
].map((alt, i) => ({ image: files[`../assets/packagings/packaging-0${i + 1}.jpg`], alt }));

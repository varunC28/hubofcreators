import type { ImageMetadata } from 'astro';

const files = import.meta.glob<ImageMetadata>('../assets/portfolio-logos/*.png', { eager: true, import: 'default' });

/**
 * File name, client, width on desktop (px) and on phones (in --u units).
 * Desktop shows rows of 3, 4, 4 and 3. Phones show two to a row, except "alone".
 */
const list: [string, string, number, number, 'alone'?][] = [
  ['the-saathh', 'The Saathh', 275, 178, 'alone'],
  ['sobo', 'Sobo', 130, 70],
  ['organipaks', 'Organipaks', 264, 136],
  ['siolim', 'Siolim Specialty Coffee Roasters', 240, 197, 'alone'],
  ['funiverse', 'Funiverse', 156, 118],
  ['corum', 'Corum Kitchen and Coffee', 140, 106],
  ['neon-panda', 'Neon Panda', 186, 136],
  ['black-mango', 'Black Mango', 126, 88],
  ['budan', 'Budan', 210, 122],
  ['blurb-clover', 'Blurb clover symbol', 114, 76],
  ['blurb', 'Blurb', 220, 134],
  ['99-kitchen', '99 Kitchen & Co.', 310, 262, 'alone'],
  ['beverly-hills', 'Hiltara Beverly Hills by Bhandari', 180, 130, 'alone'],
  ['blurb-mascot', 'Blurb mascot', 186, 118],
];

export const portfolioLogos = list.map(([name, client, desktop, phone, alone]) => ({
  image: files[`../assets/portfolio-logos/${name}.png`], client, desktop, phone, alone: Boolean(alone),
}));

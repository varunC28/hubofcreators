import type { ImageMetadata } from 'astro';

const covers = import.meta.glob<ImageMetadata>('../assets/menus/*.jpg', { eager: true, import: 'default' });

/** File name (cover in assets/menus, PDF in public/menus) and description. */
const list = [
  ['copper-kettle', 'The Copper Kettle: Sizzle and Spice, the kebab festival menu'],
  ['house-of-malts-drinks', 'House of Malts drinks menu'],
  ['house-of-malts-7-years', 'House of Malts 7 years menu'],
  ['hoh', 'HOH, House of Huegah menu'],
  ['hoh-pizza', 'HOH, House of Huegah menu with pizza, soup and sandwiches'],
  ['eighteen-hi-tea', 'Eighteen Hi-Tea menu'],
  ['fit-by-mangosteen', 'Fit by Mangosteen juice menu'],
  ['revolution-monsoon', 'Cafe by Revolution monsoon menu'],
  ['revolution-navratri', 'Cafe by Revolution Navratri feast menu'],
  ['mangosteen-aam-utsav', 'Mangosteen Aam Utsav mango menu'],
  ['boho', 'Boho Farms drinks menu'],
  ['cava-diwali', 'Ça Va Diwali menu'],
  ['berlin-christmas', 'Berlin Haus de Gourmet Christmas menu'],
];

export const menus = list.map(([file, name]) => ({
  image: covers[`../assets/menus/${file}.jpg`], alt: `${name} (opens a PDF)`, href: `/menus/${file}.pdf`,
}));

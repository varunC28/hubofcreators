import type { ImageMetadata } from 'astro';

const covers = import.meta.glob<ImageMetadata>('../assets/brand-books/*.jpg', { eager: true, import: 'default' });

/** File name (cover in assets/brand-books, PDF in public/brand-books) and brand. */
const list = [
  ['blurb', 'Blurb'],
  ['go-silly', 'Go Silly'],
  ['one-communiti', 'One Communiti'],
  ['the-saathh', 'The Saathh'],
  ['funiverse', 'Funiverse'],
];

export const brandBooks = list.map(([file, brand]) => ({
  brand, cover: covers[`../assets/brand-books/${file}.jpg`], pdf: `/brand-books/${file}.pdf`,
}));

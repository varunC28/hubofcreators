import type { ImageMetadata } from 'astro';

const covers = import.meta.glob<ImageMetadata>('../assets/printables/*.jpg', { eager: true, import: 'default' });

/** File name (cover in assets/printables), description, and whether there is a PDF to open in public/printables. */
const list: [file: string, name: string, pdf?: boolean][] = [
  ['99-kitchen', '99 Kitchen & Co. catering brochure', true],
  ['atelier-v-bar-takeover', 'Atelier V bar takeover poster with Nikhil Kamble', true],
  ['alteeq', 'Alteeq outdoor furniture catalogue', true],
  ['berlin', 'Berlin Haus de Gourmet corporate events brochure', true],
  ['beverly-hills', 'Hiltara Beverly Hills by Bhandari brochure', true],
  ['zeoh', 'Zeoh butter paper designs', true],
  // On the live site these two and "Welcome to Cave Coffee" link to private Google Drive files. Add the PDF and "true" to link them.
  ['calama', 'Calama Pipes suction hose flyer'],
  ['cave-two-years', 'Cave Coffee two years celebration card'],
  ['cave-one-year', 'Cave Coffee first anniversary offer poster', true],
  ['cave-welcome', 'Welcome to Cave Coffee poster'],
  ['cave-loyalty-card', 'Cave Coffee loyalty card'],
  ['diamond-chulbule', 'Yellow Diamond Chulbule Teekha Tadka packaging presentation'],
];

export const printables = list.map(([file, name, pdf]) => ({
  image: covers[`../assets/printables/${file}.jpg`],
  alt: pdf ? `${name} (opens a PDF)` : name,
  href: pdf ? `/printables/${file}.pdf` : undefined,
}));

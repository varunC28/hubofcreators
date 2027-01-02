import type { ImageMetadata } from 'astro';
/** Logos of every shape look equally big when they cover about the same area, so a new one needs no size of its own. */
export const logoWidth = ({ width, height }: ImageMetadata, area: number, widest: number) => Math.round(Math.min(Math.sqrt((area * width) / height), widest));

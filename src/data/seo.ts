import type { ImageMetadata } from 'astro';
import ananta from '../assets/case-studies/ananta/banner.jpg';
import atelierV from '../assets/case-studies/atelier-v/banner.jpg';
import mitti from '../assets/case-studies/mitti/banner.jpg';
import neonPanda from '../assets/case-studies/neon-panda/banner.jpg';
import siolim from '../assets/case-studies/siolim/banner.jpg';
import photography from '../assets/content-creation/photography.jpg';
import hero from '../assets/home/hero-share.png';
import search from '../content/lists/search.json';

/** The title and description of each page are in content/lists/search.json, where the editing page can change them. */
export interface PageInfo {
  /** The blue line in search results, also shown on the browser tab. */
  title: string;
  /** Short name, for the path Google shows and for llms.txt. */
  name: string;
  /** Shown under the title in search results and shared links. Up to 125 characters, so that shared links show it whole. */
  description: string;
  kind: 'main' | 'service' | 'case study' | 'legal' | 'article';
  /** Picture shown when the page is shared. */
  picture: ImageMetadata;
  /** Articles only. */
  date?: Date; updated?: Date; author?: string;
}

const kinds: Record<string, Pick<PageInfo, 'kind' | 'picture'>> = {
  '/content-creation': { kind: 'service', picture: photography },
  '/logos-brandbook-packaging': { kind: 'service', picture: hero },
  '/social-media-marketing': { kind: 'service', picture: hero },
  '/anantahotel': { kind: 'case study', picture: ananta },
  '/neonpanda': { kind: 'case study', picture: neonPanda },
  '/conceptualrestaurantmitti': { kind: 'case study', picture: mitti },
  '/cocktailbar': { kind: 'case study', picture: atelierV },
  '/siolimcoffee': { kind: 'case study', picture: siolim },
  '/terms-condition': { kind: 'legal', picture: hero },
};

export const pages: Record<string, PageInfo> = Object.fromEntries(search.pages.map(({ page, name, title, description }) =>
  [page, { name, title, description, ...(kinds[page] ?? { kind: 'main', picture: hero }) }]));

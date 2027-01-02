import type { ImageMetadata } from 'astro';
import saved from '../content/lists/client-logos.json';
import { logoWidth } from './logo-size';
import { each, picture } from './media';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/partners/*.png', { eager: true });

export interface ClientLogo { name: string; image: ImageMetadata; width: number; phoneWidth: number }
interface Saved { name: string; picture: string; width?: number; phoneWidth?: number }

/** Widths are in pixels, phone widths in 320ths of the screen; logos saved without one get a fitting size. */
const clients: ClientLogo[] = each(saved.logos as Saved[], ({ name, picture: path, width, phoneWidth }) => {
  const image = picture(path);
  return image && { name, image, width: width || logoWidth(image, 6400, 190), phoneWidth: phoneWidth || logoWidth(image, 1700, 84) };
});

/** Rows of up to six logos on large screens, as even as possible: 11 logos make a row of six and one of five. */
const count = Math.ceil(clients.length / 6);
export const clientRows: ClientLogo[][] = Array.from({ length: count }, (_, i) => clients.slice(Math.ceil((i * clients.length) / count), Math.ceil(((i + 1) * clients.length) / count)));

export const partners = [
  ['ElevenLabs', 'elevenlabs'], ['Freepik', 'freepik'], ['Trello', 'trello'], ['Freeflow', 'freeflow'],
  ['Google Workspace', 'google-workspace'], ['Adobe', 'adobe'], ['Higgsfield', 'higgsfield'],
].map(([name, file]) => ({ name, image: files[`../assets/partners/${file}.png`].default }));

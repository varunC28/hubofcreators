/**
 * Turns what the editing page saves in src/content, such as "/src/assets/team/nitin-sabu.jpg", into the real files.
 * An item whose file is gone is left out with a warning, so a deleted picture never stops the site from publishing.
 */
import type { ImageMetadata } from 'astro';

const pictures = import.meta.glob<ImageMetadata>('/src/assets/{team,clients,creatives,portfolio-logos,packagings,merchandise,menus,printables,brand-books,reels,landscape,case-studies}/**/*.{jpg,jpeg,png,webp,avif}', { eager: true, import: 'default' });
const videos = import.meta.glob<string>('/src/assets/{reels,landscape,case-studies}/**/*.{mp4,webm}', { eager: true, query: '?url', import: 'default' });

export interface Clip { src: string; poster: string; label: string }
export interface Shot { image: ImageMetadata; alt: string }
interface SavedClip { video: string; cover: string; description: string }
interface SavedPicture { picture: string; description: string }
export type SavedItem = { type: string; wide?: boolean; description: string; video?: string; cover?: string; picture?: string };

const missing = (path?: string) => { console.warn(`[content] Left out, because its file is missing: ${path || '(no file chosen)'}`); return undefined; };
/** A name with a space or an accent can be saved in its web form. */
const find = <T>(files: Record<string, T>, path?: string) => (path && (files[path] ?? files[decodeURI(path)])) || missing(path);

export const picture = (path?: string) => find(pictures, path);
export const clip = ({ video, cover, description }: SavedClip): Clip | undefined => {
  const src = find(videos, video);
  // Without a cover the clip still works; it is black until it plays.
  return src && { src, poster: (cover && picture(cover)?.src) || '', label: description };
};
export const shot = ({ picture: path, description }: SavedPicture): Shot | undefined => {
  const image = picture(path);
  return image && { image, alt: description };
};

/** Changes every saved item with `change` and drops the ones without a file. */
export const each = <In, Out>(list: readonly In[] | undefined, change: (item: In) => Out | undefined) => (list ?? []).map(change).filter((item) => item !== undefined);
/** A mixed list of clips and pictures. */
export const mixed = (list: readonly SavedItem[] | undefined) => each(list, (item) => {
  const media = item.type === 'picture' ? shot(item as SavedPicture) : clip(item as SavedClip);
  return media && { ...media, ...(item.wide && { wide: true }) };
});
/** An empty line starts a new paragraph. */
export const paragraphs = (text = '') => text.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean);

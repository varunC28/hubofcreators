import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import hero from '../assets/home/hero-share.png';
import { pages, type PageInfo } from './seo';

export type Article = CollectionEntry<'blog'>;

const covers = import.meta.glob<ImageMetadata>('/src/assets/blog/*.{jpg,jpeg,png,webp,avif}', { eager: true, import: 'default' });

/** Newest first. Drafts show only on this computer, never on the live site. */
export const getArticles = async () => (await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft))
  .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id));

/** The editing page writes the path in more than one way, so only the file's name counts. */
export const coverOf = ({ data }: Article) => data.cover ? covers[`/src/assets/blog/${decodeURI(data.cover.split('/').pop()!)}`] : undefined;
export const linkTo = ({ id }: Article) => `/blog/${id}`;
export const longDate = (date: Date) => date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const minutes = ({ body = '' }: Article) => Math.max(1, Math.round(body.split(/\s+/).length / 220));

export const infoOf = (article: Article): PageInfo => {
  const { title, searchTitle, description, date, updated, author } = article.data;
  return { kind: 'article', name: title, title: searchTitle ?? `${title} | Hub Of Creators`, description, date, updated, author, picture: coverOf(article) ?? hero };
};
export const blogInfo = pages['/blog'];

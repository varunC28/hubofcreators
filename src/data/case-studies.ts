import { getCollection, type CollectionEntry } from 'astro:content';
import hero from '../assets/home/hero-share.png';
import { picture } from './media';
import type { PageInfo } from './seo';

export type CaseStudy = CollectionEntry<'caseStudies'>;

/** Case studies made on the editing page, newest first. The first five have pages of their own in src/pages. Drafts show only on this computer. */
export const getCaseStudies = async () => (await getCollection('caseStudies', ({ data }) => import.meta.env.DEV || !data.draft))
  .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id));

export const caseStudyLink = ({ id }: CaseStudy) => `/case-studies/${id}`;
export const caseStudyInfo = ({ data }: CaseStudy): PageInfo => ({
  kind: 'case study', name: data.title, title: data.searchTitle ?? `${data.title} Case Study | Hub Of Creators`, description: data.description, picture: picture(data.banner) ?? hero,
});

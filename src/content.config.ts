// What the editing page creates one file per entry for: articles and new case studies.
// Everything beyond the first lines is optional, so an entry that isn't finished never stops the site from publishing.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const words = z.string().nullish().transform((value) => value?.trim() || undefined);
const day = z.coerce.date();
const list = z.array(z.any()).nullish().transform((value) => value ?? []);
const clip = z.object({ video: words, cover: words, description: words }).nullish();

export const collections = {
  blog: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/blog' }),
    schema: z.object({
      title: z.string(), description: z.string(), date: day, updated: z.union([day, z.literal('')]).nullish().transform((value) => value || undefined),
      author: words, category: words, cover: words, coverAlt: words, searchTitle: words, draft: z.boolean().nullish(),
    }),
  }),
  caseStudies: defineCollection({
    loader: glob({ pattern: '*.json', base: './src/content/case-studies' }),
    schema: z.object({
      title: z.string(), description: z.string(), date: day, searchTitle: words, draft: z.boolean().nullish(),
      banner: z.string(), bannerAlt: words,
      story: z.string(), storyPicture: words, storyAlt: words,
      reelsText: words, reels: list,
      contentText: words, contentVideo: clip,
      cardsTitle: words, cards: list,
      results: list, closing: words,
      pictures: list,
    }),
  }),
};

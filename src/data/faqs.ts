import { pages } from '../content/lists/questions.json';

export interface Faq { question: string; answer: string }

/** Questions shown near the end of a page, by address. Search engines and AI assistants read them too.
 * Every fact here comes from elsewhere on the site, so change both places together. */
export const faqs: Record<string, Faq[]> = Object.fromEntries(pages.map(({ page, questions }) => [page, questions]));

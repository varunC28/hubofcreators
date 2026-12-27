// A plain summary of the site for AI assistants, made from the same words as the pages themselves.
import type { APIRoute } from 'astro';
import { faqs } from '../data/faqs';
import { offices } from '../data/offices';
import { pages } from '../data/seo';
import { services } from '../data/services';
import { contact, social } from '../data/site';

const groups = [['main', 'Main pages'], ['service', 'Services'], ['case study', 'Case studies'], ['legal', 'Legal']] as const;

export const GET: APIRoute = ({ site }) => {
  const link = (path: string) => new URL(path, site).href;
  const text = [
    '# Hub Of Creators', `> ${pages['/'].description}`, faqs['/'][0].answer,
    '## What we do', services.map(({ name, items }) => `- ${name}: ${items.join(', ')}`).join('\n'),
    ...groups.flatMap(([kind, title]) => [`## ${title}`, Object.entries(pages).filter(([, page]) => page.kind === kind).map(([path, page]) => `- [${page.name}](${link(path)}): ${page.description}`).join('\n')]),
    '## Contact', [`- Email: ${contact.email}`, ...offices.map(({ country, street, city, phone }) => `- ${country}: ${street}, ${city}. Phone ${phone}`), ...social.map(({ name, href }) => `- ${name}: ${href}`)].join('\n'),
    '## Questions and answers', ...Object.values(faqs).flat().map(({ question, answer }) => `### ${question}\n\n${answer}`),
  ];
  return new Response(`${text.join('\n\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

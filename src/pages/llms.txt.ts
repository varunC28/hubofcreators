// A plain summary of the site for AI assistants, made from the same words as the pages themselves.
import type { APIRoute } from 'astro';
import { getArticles, infoOf, linkTo } from '../data/blog';
import { caseStudyInfo, caseStudyLink, getCaseStudies } from '../data/case-studies';
import { faqs } from '../data/faqs';
import { offices } from '../data/offices';
import { pages as fixed } from '../data/seo';
import { services } from '../data/services';
import { contact, social } from '../data/site';

const groups = [['main', 'Main pages'], ['service', 'Services'], ['case study', 'Case studies'], ['article', 'Articles'], ['legal', 'Legal']] as const;

export const GET: APIRoute = async ({ site }) => {
  const articles = (await getArticles()).filter(({ data }) => !data.draft), studies = (await getCaseStudies()).filter(({ data }) => !data.draft);
  const pages = Object.entries(fixed).filter(([path]) => path !== '/blog' || articles.length)
    .concat(studies.map((study) => [caseStudyLink(study), caseStudyInfo(study)]), articles.map((article) => [linkTo(article), infoOf(article)]));
  const link = (path: string) => new URL(path, site).href;
  const text = [
    '# Hub Of Creators', `> ${fixed['/'].description}`, faqs['/']?.[0]?.answer ?? '',
    '## What we do', services.map(({ name, items }) => `- ${name}: ${items.join(', ')}`).join('\n'),
    ...groups.filter(([kind]) => pages.some(([, page]) => page.kind === kind)).flatMap(([kind, title]) => [`## ${title}`, pages.filter(([, page]) => page.kind === kind).map(([path, page]) => `- [${page.name}](${link(path)}): ${page.description}`).join('\n')]),
    '## Contact', [`- Email: ${contact.email}`, ...offices.map(({ country, street, city, phone }) => `- ${country}: ${street}, ${city}. Phone ${phone}`), ...social.map(({ name, href }) => `- ${name}: ${href}`)].join('\n'),
    '## Questions and answers', ...Object.values(faqs).flat().map(({ question, answer }) => `### ${question}\n\n${answer}`),
  ];
  return new Response(`${text.join('\n\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

// Lists every page for search engines. New pages, articles and case studies are added by themselves.
import type { APIRoute } from 'astro';
import { getArticles, linkTo } from '../data/blog';
import { caseStudyLink, getCaseStudies } from '../data/case-studies';

const fixed = Object.keys(import.meta.glob('./*.astro'))
  .map((file) => file.slice(2, -6))
  .filter((page) => page !== '404' && page !== 'admin')
  .map((page) => (page === 'index' ? '/' : `/${page}`));

export const GET: APIRoute = async ({ site }) => {
  const articles = (await getArticles()).filter(({ data }) => !data.draft), studies = (await getCaseStudies()).filter(({ data }) => !data.draft);
  const changed = new Map(articles.map((article) => [linkTo(article), article.data.updated ?? article.data.date]));
  const pages = [...fixed, ...studies.map(caseStudyLink), ...(articles.length ? ['/blog'] : []), ...changed.keys()].sort();
  const line = (page: string) => `  <url><loc>${new URL(page, site)}</loc>${changed.has(page) ? `<lastmod>${changed.get(page)!.toISOString().slice(0, 10)}</lastmod>` : ''}</url>`;
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(line).join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};

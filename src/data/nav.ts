import { getArticles } from './blog';
import { caseStudyLink, getCaseStudies } from './case-studies';

export interface NavItem {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
}

const fixed: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Services',
    children: [
      { label: 'Content Creation', href: '/content-creation' },
      { label: 'Logos | Brand Book | Packaging', href: '/logos-brandbook-packaging' },
      { label: 'Social Media Marketing', href: '/social-media-marketing' },
    ],
  },
  {
    label: 'Case Studies',
    children: [
      { label: 'Ananta Hotel', href: '/anantahotel' },
      { label: 'Neon Panda', href: '/neonpanda' },
      { label: 'Conceptual Restaurant Mitti', href: '/conceptualrestaurantmitti' },
      { label: 'Cocktail Bar', href: '/cocktailbar' },
      { label: 'Siolim coffee', href: '/siolimcoffee' },
    ],
  },
  { label: 'Portfolio', href: '/portfolio-1' },
  { label: 'About', href: '/about' },
  { label: 'Our Team', href: '/our-team-1' },
  { label: 'Contact us', href: '/contact-us' },
];

/** The menu. New case studies add themselves, and Blog appears with the first published article. */
export const getNav = async (): Promise<NavItem[]> => {
  const [articles, studies] = await Promise.all([getArticles(), getCaseStudies()]);
  return fixed.flatMap((item) => {
    if (item.label === 'Case Studies') return [{ ...item, children: [...item.children!, ...studies.map((study) => ({ label: study.data.title, href: caseStudyLink(study) }))] }];
    return item.label === 'Portfolio' && articles.length ? [item, { label: 'Blog', href: '/blog' }] : [item];
  });
};

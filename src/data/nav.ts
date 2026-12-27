export interface NavItem {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
}

export const nav: NavItem[] = [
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

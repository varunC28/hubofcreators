import type { ImageMetadata } from 'astro';
import ananta from '../assets/case-studies/ananta/banner.jpg';
import atelierV from '../assets/case-studies/atelier-v/banner.jpg';
import mitti from '../assets/case-studies/mitti/banner.jpg';
import neonPanda from '../assets/case-studies/neon-panda/banner.jpg';
import siolim from '../assets/case-studies/siolim/banner.jpg';
import photography from '../assets/content-creation/photography.jpg';
import hero from '../assets/home/hero-share.png';

export interface PageInfo {
  /** Short name, for the path Google shows and for llms.txt. */
  name: string;
  /** Shown under the title in search results and shared links. Up to 125 characters, so that shared links show it whole. */
  description: string;
  kind: 'main' | 'service' | 'case study' | 'legal';
  /** Picture shown when the page is shared. */
  picture: ImageMetadata;
}

export const pages: Record<string, PageInfo> = {
  '/': { name: 'Home', kind: 'main', picture: hero, description: 'Branding and marketing agency in India, Australia and Mauritius. We build brands through clarity, visibility and growth.' },
  '/about': { name: 'About', kind: 'main', picture: hero, description: 'Meet Hub Of Creators: digital marketing and branding under one roof, with custom campaigns that speak to your audience.' },
  '/our-team-1': { name: 'Our Team', kind: 'main', picture: hero, description: 'The designers, visualisers, content creators and marketers behind Hub Of Creators. See who will work on your brand.' },
  '/portfolio-1': { name: 'Portfolio', kind: 'main', picture: hero, description: 'Reels, logos, creatives, brand books, packaging, merchandise, menus and videos made by Hub Of Creators for its clients.' },
  '/contact-us': { name: 'Contact us', kind: 'main', picture: hero, description: 'Talk to Hub Of Creators about your brand: phone numbers, email and offices in Indore, Chatswood and Pereybere.' },
  '/content-creation': { name: 'Content Creation', kind: 'service', picture: photography, description: 'Photography, cinematography, ad shoots, video production and graphic design that show how appealing your product is.' },
  '/logos-brandbook-packaging': { name: 'Logos, Brand Books and Packaging', kind: 'service', picture: hero, description: 'Logos, brand books and packaging that give a brand its own personality, for lifestyle, hospitality, entertainment and D2C.' },
  '/social-media-marketing': { name: 'Social Media Marketing', kind: 'service', picture: hero, description: 'End-to-end social media marketing: monthly strategy, content calendar, performance ads, campaigns and clear reports.' },
  '/anantahotel': { name: 'Ananta Group of Hotels', kind: 'case study', picture: ananta, description: 'From the Pushkar fair to the Ajabgarh resort launch: our content and campaigns for Ananta Group of Hotels.' },
  '/neonpanda': { name: 'Neon Panda', kind: 'case study', picture: neonPanda, description: 'How an AI mascot became a real Panda on the streets of Indore: our launch campaign for the Neon Panda gamezone.' },
  '/conceptualrestaurantmitti': { name: 'Mitti Cafe', kind: 'case study', picture: mitti, description: 'Awareness campaigns, outlet launches and content for Mitti Cafe, the Indore restaurant for organic, healthy, tasty food.' },
  '/cocktailbar': { name: 'Atelier V', kind: 'case study', picture: atelierV, description: 'International bar takeovers, a passport menu and quietly bold content for Atelier V, a cocktail bar in Indore.' },
  '/siolimcoffee': { name: 'Siolim Specialty Coffee Roasters', kind: 'case study', picture: siolim, description: 'Packaging, merchandise and launches that helped Siolim grow from an Indore cafe into a coffee brand known across India.' },
  '/terms-condition': { name: 'Terms and Privacy Policy', kind: 'legal', picture: hero, description: 'The terms and conditions and the privacy policy for using the Hub Of Creators website.' },
};

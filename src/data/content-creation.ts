import type { ImageMetadata } from 'astro';
import adShoots from '../assets/content-creation/ad-shoots.jpg';
import branding from '../assets/content-creation/branding.jpg';
import cinematography from '../assets/content-creation/cinematography.jpg';
import graphicDesign from '../assets/content-creation/graphic-design.jpg';
import photography from '../assets/content-creation/photography.jpg';
import videoProduction from '../assets/content-creation/video-production.jpg';

export interface ServiceCard {
  name: string;
  text: string;
  image: ImageMetadata;
  /** Where the "Check out portfolio" link goes. */
  href: string;
  /** How strongly the picture shows over black (0.5 unless set). */
  strength?: number;
  /** Keeps the bottom of the picture in view instead of the middle. */
  bottom?: boolean;
}

/** Shown two per row, in this order. */
export const contentCreation: ServiceCard[] = [
  {
    name: 'Photography', image: photography, href: '/portfolio-1', strength: 0.62, bottom: true,
    text: 'Welcome to our dedicated photography division, where artistry meets expertise. Our team of seasoned photographers possesses a passion for storytelling through the lens.',
  },
  {
    name: 'Cinematography', image: cinematography, href: '/portfolio-1', bottom: true,
    text: 'Our cinematography team is dedicated to elevating narratives through the art of visual composition. With a keen eye for detail and an innate understanding of cinematic language, we bring stories to life with breathtaking imagery.',
  },
  {
    name: 'AD Shoots', image: adShoots, href: '/portfolio-1', bottom: true,
    text: 'Our vision is to revolutionize the advertising landscape by pushing the boundaries of creativity and technology.',
  },
  {
    name: 'Video Production', image: videoProduction, href: '/portfolio-1',
    text: "Our dedicated team of video production experts is here to help you make a lasting impression in today's fast-paced digital landscape.",
  },
  {
    name: 'Graphic Design', image: graphicDesign, href: '/portfolio-1',
    text: 'From concept to execution, every design is meticulously crafted to ensure it not only looks stunning but also effectively communicates your message.',
  },
  {
    // The live site repeats the Video Production text here.
    name: 'Branding', image: branding, href: '/portfolio-1',
    text: "Our dedicated team of video production experts is here to help you make a lasting impression in today's fast-paced digital landscape.",
  },
];

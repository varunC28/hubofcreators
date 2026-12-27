import type { ImageMetadata } from 'astro';
import grid from '../assets/case-studies/atelier-v/grid.jpg';
import message1 from '../assets/case-studies/atelier-v/message-1.jpg';
import message2 from '../assets/case-studies/atelier-v/message-2.jpg';
import message3 from '../assets/case-studies/atelier-v/message-3.jpg';
import message4 from '../assets/case-studies/atelier-v/message-4.jpg';
import message5 from '../assets/case-studies/atelier-v/message-5.jpg';
import reel1 from '../assets/case-studies/atelier-v/reel-1.mp4';
import reel1Poster from '../assets/case-studies/atelier-v/reel-1-poster.webp';
import reel2 from '../assets/case-studies/atelier-v/reel-2.mp4';
import reel2Poster from '../assets/case-studies/atelier-v/reel-2-poster.webp';
import reel3 from '../assets/case-studies/atelier-v/reel-3.mp4';
import reel3Poster from '../assets/case-studies/atelier-v/reel-3-poster.webp';
import reel4 from '../assets/case-studies/atelier-v/reel-4.mp4';
import reel4Poster from '../assets/case-studies/atelier-v/reel-4-poster.webp';
import reel5 from '../assets/case-studies/atelier-v/reel-5.mp4';
import reel5Poster from '../assets/case-studies/atelier-v/reel-5-poster.webp';
import story from '../assets/case-studies/atelier-v/story.mp4';
import storyPoster from '../assets/case-studies/atelier-v/story-poster.webp';
import takeover from '../assets/case-studies/atelier-v/takeover.mp4';
import takeoverPoster from '../assets/case-studies/atelier-v/takeover-poster.webp';

export const storyVideo = { src: story, poster: storyPoster.src, label: 'The story of Atelier V' };
export const takeoverVideo = { src: takeover, poster: takeoverPoster.src, label: 'Bar takeover at Atelier V' };

export const reels = [
  { src: reel1, poster: reel1Poster.src, label: 'Atelier V reel 1' },
  { image: grid, alt: 'Pasta and a pink cocktail on a table in front of a painted wall at Atelier V', wide: true },
  { src: reel2, poster: reel2Poster.src, label: 'Atelier V reel 2' },
  { src: reel3, poster: reel3Poster.src, label: 'Atelier V reel 3' },
  { src: reel4, poster: reel4Poster.src, label: 'Atelier V reel 4', wide: true },
  { src: reel5, poster: reel5Poster.src, label: 'Atelier V reel 5' },
];

export const results = [
  { number: 'TOP 100', text: 'Asia’s Best Bars Nomination' },
  { number: '1st', text: 'In Central India for Bar Takeovers' },
  { number: 'Global', text: 'Collaborations with Top Bars' },
  { number: 'Elite', text: 'Targeting the Top 1% Audience' },
];

export const collaterals = [
  { name: 'Passport Menu', text: 'Designed to reflect a global journey through cocktails.' },
  { name: 'Brand Assets', text: 'Menus, posters, and visual systems crafted for premium recall.' },
  { name: 'Launch Creatives', text: 'Signature cocktail menu launch campaigns with high-end visuals.' },
];

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/case-studies/atelier-v/content-*.jpg', { eager: true });
/** In the order they pass by. The first is content-1.jpg, and so on. */
export const content = [
  'The long wooden bar at Atelier V, with stools and lit shelves of bottles',
  'Poster “Presenting The New Menu”: a table full of pizzas, skewers and small plates',
  'The dining room, with round-backed chairs and a painting of a bridge',
  'Glazed chicken wings with greens and a dip, close up',
  'Tables laid with blue glasses under a large painting of people at a long table',
  'A cocktail topped with golden foam, under a metal tool',
  'Glazed chicken wings in a bowl by the window',
  'A hand holding a dark cocktail with a slice of orange',
  'Fried turnovers with salad and a red dip',
  'A small glass bottle of amber drink on the bar',
  'Poster “Nasi Goreng”: fried rice with an egg, pickles and crackers',
  'Poster “Pepino Picante Margarita”: a hand holding a cocktail with a spiced rim',
].map((alt, i) => ({ alt, image: files[`../assets/case-studies/atelier-v/content-${i + 1}.jpg`].default }));

/** Placed by name in Appreciation.astro. */
export const messages = [
  { name: 'chat', image: message1, alt: 'Group chat “HoC x Atelier V”: the client answers four Whiskey Sour pictures with “Crazyyy”' },
  { name: 'wow', image: message2, alt: 'Messages from the client: “Look good” and, about the Father’s Day video, “Wow wow wow”' },
  { name: 'letter', image: message4, alt: 'A framed handwritten note to Team HoC, thanking them for the great work, signed Team Atelier V' },
  { name: 'better', image: message3, alt: 'Messages from the client about the Oktoberfest video: “This is Too good” and “Better than what I expected”' },
  { name: 'great', image: message5, alt: 'Messages from the client about a reel: “Yessss” and “Great”' },
];

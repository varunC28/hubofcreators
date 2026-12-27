import awareness from '../assets/case-studies/mitti/awareness.mp4';
import awarenessPoster from '../assets/case-studies/mitti/awareness-poster.webp';
import campaign1 from '../assets/case-studies/mitti/campaign-1.mp4';
import campaign1Poster from '../assets/case-studies/mitti/campaign-1-poster.webp';
import campaign2 from '../assets/case-studies/mitti/campaign-2.mp4';
import campaign2Poster from '../assets/case-studies/mitti/campaign-2-poster.webp';
import content from '../assets/case-studies/mitti/content.mp4';
import contentPoster from '../assets/case-studies/mitti/content-poster.webp';
import launch1 from '../assets/case-studies/mitti/launch-1.mp4';
import launch1Poster from '../assets/case-studies/mitti/launch-1-poster.webp';
import launch2 from '../assets/case-studies/mitti/launch-2.mp4';
import launch2Poster from '../assets/case-studies/mitti/launch-2-poster.webp';
import reel1 from '../assets/case-studies/mitti/reel-1.mp4';
import reel1Poster from '../assets/case-studies/mitti/reel-1-poster.webp';
import reel2 from '../assets/case-studies/mitti/reel-2.mp4';
import reel2Poster from '../assets/case-studies/mitti/reel-2-poster.webp';
import reel3 from '../assets/case-studies/mitti/reel-3.mp4';
import reel3Poster from '../assets/case-studies/mitti/reel-3-poster.webp';
import reel4 from '../assets/case-studies/mitti/reel-4.mp4';
import reel4Poster from '../assets/case-studies/mitti/reel-4-poster.webp';
import grid1 from '../assets/case-studies/mitti/grid-1.jpg';
import grid2 from '../assets/case-studies/mitti/grid-2.jpg';
import mango1 from '../assets/case-studies/mitti/mango-1.jpg';
import mango2 from '../assets/case-studies/mitti/mango-2.jpg';
import mango3 from '../assets/case-studies/mitti/mango-3.jpg';

export const reels = [
  { src: reel1, poster: reel1Poster.src, label: 'Karwa Chauth at Mitti' },
  { image: grid1, alt: 'A table of Indian dishes, a clay cup of lassi and scattered petals', wide: true },
  { src: reel2, poster: reel2Poster.src, label: 'Mitti reel: a hot day' },
  { src: reel3, poster: reel3Poster.src, label: 'Mitti reel: sensations' },
  { src: reel4, poster: reel4Poster.src, label: 'The art of baking', wide: true },
  { image: grid2, alt: 'A2 paneer thali: parathas, rice, curries and salad on a round brass plate' },
];
export const contentVideo = { src: content, poster: contentPoster.src, label: 'Content for Mitti' };
export const awarenessVideo = { src: awareness, poster: awarenessPoster.src, label: 'Food awareness video for Mitti' };
export const launches = [
  { src: launch1, poster: launch1Poster.src, label: 'Building a new Mitti outlet' },
  { src: launch2, poster: launch2Poster.src, label: 'Handwritten notes at a Mitti outlet' },
];

export const campaigns = [
  { name: 'Mango Campaign', text: 'Seasonal storytelling designed around emotions, nostalgia, and cravings.' },
  { name: 'Food Awareness', text: 'Campaigns focused on educating people about organic and mindful eating.' },
  { name: 'Audience Psychology', text: 'Every idea is rooted in understanding human behavior and connection.' },
];
export const campaignMedia = [
  { src: campaign1, poster: campaign1Poster.src, label: "New Year's resolutions, asked at Mitti" },
  { image: mango1, alt: 'A mango dessert in a brass bowl beside a tall glass of mango shake' },
  { image: mango2, alt: 'A smoothie bowl with mango, seeds and granola' },
  { image: mango3, alt: 'A slice of cake topped with cream and mango cubes' },
  { src: campaign2, poster: campaign2Poster.src, label: 'Food awareness clip for Mitti' },
];

import content from '../assets/case-studies/ananta/content.mp4';
import contentPoster from '../assets/case-studies/ananta/content-poster.webp';
import grid from '../assets/case-studies/ananta/grid.jpg';
import launch from '../assets/case-studies/ananta/launch.mp4';
import launchPoster from '../assets/case-studies/ananta/launch-poster.webp';
import pushkar1 from '../assets/case-studies/ananta/pushkar-1.mp4';
import pushkar1Poster from '../assets/case-studies/ananta/pushkar-1-poster.webp';
import pushkar2 from '../assets/case-studies/ananta/pushkar-2.mp4';
import pushkar2Poster from '../assets/case-studies/ananta/pushkar-2-poster.webp';
import pushkar3 from '../assets/case-studies/ananta/pushkar-3.mp4';
import pushkar3Poster from '../assets/case-studies/ananta/pushkar-3-poster.webp';
import pushkar4 from '../assets/case-studies/ananta/pushkar-4.mp4';
import pushkar4Poster from '../assets/case-studies/ananta/pushkar-4-poster.webp';
import reel1 from '../assets/case-studies/ananta/reel-1.mp4';
import reel1Poster from '../assets/case-studies/ananta/reel-1-poster.webp';
import reel2 from '../assets/case-studies/ananta/reel-2.mp4';
import reel2Poster from '../assets/case-studies/ananta/reel-2-poster.webp';
import reel3 from '../assets/case-studies/ananta/reel-3.mp4';
import reel3Poster from '../assets/case-studies/ananta/reel-3-poster.webp';
import reel4 from '../assets/case-studies/ananta/reel-4.mp4';
import reel4Poster from '../assets/case-studies/ananta/reel-4-poster.webp';
import reel5 from '../assets/case-studies/ananta/reel-5.mp4';
import reel5Poster from '../assets/case-studies/ananta/reel-5-poster.webp';

export const reels = [
  { src: reel1, poster: reel1Poster.src, label: 'Ananta reel 1' },
  { image: grid, alt: 'Round thatched cottages behind bougainvillea at an Ananta resort', wide: true },
  { src: reel2, poster: reel2Poster.src, label: 'Ananta reel 2' },
  { src: reel3, poster: reel3Poster.src, label: 'Ananta reel 3' },
  { src: reel4, poster: reel4Poster.src, label: 'Ananta film', wide: true },
  { src: reel5, poster: reel5Poster.src, label: 'Ananta reel 4' },
];
export const contentVideo = { src: content, poster: contentPoster.src, label: 'Content for Ananta' };
export const launchVideo = { src: launch, poster: launchPoster.src, label: 'Ajabgarh resort launch' };
export const pushkar: [Clip, Clip, Clip, Clip] = [
  { src: pushkar1, poster: pushkar1Poster.src, label: 'Pushkar fair clip 1' },
  { src: pushkar2, poster: pushkar2Poster.src, label: 'Pushkar fair clip 2' },
  { src: pushkar3, poster: pushkar3Poster.src, label: 'Pushkar fair clip 3' },
  { src: pushkar4, poster: pushkar4Poster.src, label: 'Pushkar fair clip 4' },
];
interface Clip { src: string; poster: string; label: string }

export const results = [
  { number: '+5M', text: 'Content Reach' },
  { number: '+2.4X', text: 'Revenue Contribution Growth' },
  { number: '+327%', text: 'Increase in Engagement' },
  { number: '+189%', text: 'Rise in Direct Inquiries' },
];

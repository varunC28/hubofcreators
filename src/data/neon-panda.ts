import campaign1 from '../assets/case-studies/neon-panda/campaign-1.mp4';
import campaign1Poster from '../assets/case-studies/neon-panda/campaign-1-poster.webp';
import campaign2 from '../assets/case-studies/neon-panda/campaign-2.mp4';
import campaign2Poster from '../assets/case-studies/neon-panda/campaign-2-poster.webp';
import campaign3 from '../assets/case-studies/neon-panda/campaign-3.mp4';
import campaign3Poster from '../assets/case-studies/neon-panda/campaign-3-poster.webp';
import campaign4 from '../assets/case-studies/neon-panda/campaign-4.mp4';
import campaign4Poster from '../assets/case-studies/neon-panda/campaign-4-poster.webp';
import content from '../assets/case-studies/neon-panda/content.mp4';
import contentPoster from '../assets/case-studies/neon-panda/content-poster.webp';
import reel1 from '../assets/case-studies/neon-panda/reel-1.mp4';
import reel1Poster from '../assets/case-studies/neon-panda/reel-1-poster.webp';
import reel2 from '../assets/case-studies/neon-panda/reel-2.mp4';
import reel2Poster from '../assets/case-studies/neon-panda/reel-2-poster.webp';
import reel3 from '../assets/case-studies/neon-panda/reel-3.mp4';
import reel3Poster from '../assets/case-studies/neon-panda/reel-3-poster.webp';
import reel4 from '../assets/case-studies/neon-panda/reel-4.mp4';
import reel4Poster from '../assets/case-studies/neon-panda/reel-4-poster.webp';
import reel5 from '../assets/case-studies/neon-panda/reel-5.mp4';
import reel5Poster from '../assets/case-studies/neon-panda/reel-5-poster.webp';
import reel6 from '../assets/case-studies/neon-panda/reel-6.mp4';
import reel6Poster from '../assets/case-studies/neon-panda/reel-6-poster.webp';
import insights1 from '../assets/case-studies/neon-panda/insights-1.jpg';
import insights2 from '../assets/case-studies/neon-panda/insights-2.jpg';
import insights3 from '../assets/case-studies/neon-panda/insights-3.jpg';
import insights4 from '../assets/case-studies/neon-panda/insights-4.jpg';

interface Clip { src: string; poster: string; label: string }

export const reels: Clip[] = [
  { src: reel1, poster: reel1Poster.src, label: 'Neon Panda reel 1: the games and rides' },
  { src: reel2, poster: reel2Poster.src, label: 'Neon Panda reel 2: tap-to-play card' },
  { src: reel3, poster: reel3Poster.src, label: 'Neon Panda reel 3: the team tries to stay serious' },
  { src: reel4, poster: reel4Poster.src, label: 'Neon Panda reel 4: a real-life game show' },
  { src: reel5, poster: reel5Poster.src, label: 'Neon Panda reel 5: meet the team that built it' },
  { src: reel6, poster: reel6Poster.src, label: 'Neon Panda reel 6: face and hand painting' },
];

export const contentVideo: Clip = { src: content, poster: contentPoster.src, label: 'AI film of the Neon Panda mascot visiting the building site' };

export const awareness: [Clip, Clip, Clip, Clip] = [
  { src: campaign1, poster: campaign1Poster.src, label: 'The panda mascot at a live music night' },
  { src: campaign2, poster: campaign2Poster.src, label: 'The panda mascot in the gym' },
  { src: campaign3, poster: campaign3Poster.src, label: 'The panda mascot at a brand promotion' },
  { src: campaign4, poster: campaign4Poster.src, label: 'The panda mascot playing badminton' },
];

export const campaigns = [
  { name: 'Mascot Launch', text: 'We built a real-life mascot from scratch and took it across iconic Indore locations.' },
  { name: 'City Engagement', text: 'The Panda interacted with people, creating viral offline moments.' },
  { name: 'Content Engine', text: 'Every activity was turned into engaging, high-energy content.' },
];

export const insights = [
  { image: insights1, alt: 'Neon Panda’s Instagram profile: 195 posts, 9,426 followers and 695.8K views in the last 30 days' },
  { image: insights2, alt: 'Instagram insights for a reel from 13 June 2025: 941,995 views and 111,698 interactions' },
  { image: insights3, alt: 'Instagram insights for a reel from 26 July 2025: 785,807 views and 32,030 interactions' },
  { image: insights4, alt: 'Instagram insights for a reel from 12 June 2025: 225,142 views and 25,541 interactions' },
];

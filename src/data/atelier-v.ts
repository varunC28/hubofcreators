import message1 from '../assets/case-studies/atelier-v/message-1.jpg';
import message2 from '../assets/case-studies/atelier-v/message-2.jpg';
import message3 from '../assets/case-studies/atelier-v/message-3.jpg';
import message4 from '../assets/case-studies/atelier-v/message-4.jpg';
import message5 from '../assets/case-studies/atelier-v/message-5.jpg';
import saved from '../content/case-pages/atelier-v.json';
import { clip, each, mixed, paragraphs, shot } from './media';

export const text = { story: paragraphs(saved.story), reels: saved.reelsText, takeovers: saved.takeoverText, closing: saved.closing };
export const storyVideo = clip(saved.storyVideo);
export const takeoverVideo = clip(saved.takeoverVideo);
export const reels = mixed(saved.reels);
export const results = saved.results;
export const collaterals = saved.cards;
/** In the order they pass by. */
export const content = each(saved.pictures, shot);

/** Placed by name in Appreciation.astro. */
export const messages = [
  { name: 'chat', image: message1, alt: 'Group chat “HoC x Atelier V”: the client answers four Whiskey Sour pictures with “Crazyyy”' },
  { name: 'wow', image: message2, alt: 'Messages from the client: “Look good” and, about the Father’s Day video, “Wow wow wow”' },
  { name: 'letter', image: message4, alt: 'A framed handwritten note to Team HoC, thanking them for the great work, signed Team Atelier V' },
  { name: 'better', image: message3, alt: 'Messages from the client about the Oktoberfest video: “This is Too good” and “Better than what I expected”' },
  { name: 'great', image: message5, alt: 'Messages from the client about a reel: “Yessss” and “Great”' },
];

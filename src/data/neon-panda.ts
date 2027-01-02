import saved from '../content/case-pages/neon-panda.json';
import { clip, each, mixed, paragraphs, shot } from './media';

export const text = { story: paragraphs(saved.story), reels: saved.reelsText, content: paragraphs(saved.contentText), awareness: saved.awarenessText, awarenessNote: saved.awarenessNote };
export const reels = mixed(saved.reels);
export const contentVideo = clip(saved.contentVideo);
export const awareness = each(saved.awarenessVideos, clip);
export const campaigns = saved.cards;
export const insights = each(saved.insights, shot);

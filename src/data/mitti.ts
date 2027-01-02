import saved from '../content/case-pages/mitti.json';
import { clip, each, mixed, paragraphs } from './media';

export const text = { story: paragraphs(saved.story), reels: saved.reelsText, content: paragraphs(saved.contentText), awareness: paragraphs(saved.awarenessText), launches: saved.launchText };
export const reels = mixed(saved.reels);
export const contentVideo = clip(saved.contentVideo);
export const awarenessVideo = clip(saved.awarenessVideo);
export const launches = each(saved.launchVideos, clip);
export const campaigns = saved.cards;
export const campaignMedia = mixed(saved.media);

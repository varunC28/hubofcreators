import saved from '../content/case-pages/ananta.json';
import { clip, each, mixed, paragraphs } from './media';

export const text = { story: paragraphs(saved.story), reels: saved.reelsText, content: paragraphs(saved.contentText), festival: saved.festivalText, festivalNote: saved.festivalNote, launch: paragraphs(saved.launchText) };
export const reels = mixed(saved.reels);
export const contentVideo = clip(saved.contentVideo);
export const launchVideo = clip(saved.launchVideo);
export const pushkar = each(saved.festivalVideos, clip);
export const results = saved.results;

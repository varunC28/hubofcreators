import saved from '../content/case-pages/siolim.json';
import { clip, each, mixed, paragraphs, shot } from './media';

export const text = { story: paragraphs(saved.story), reels: saved.reelsText, merchandise: paragraphs(saved.merchandiseText), results: saved.resultsText, launch: paragraphs(saved.launchText) };
export const reels = mixed(saved.reels);
export const launchVideo = clip(saved.launchVideo);
export const products = each(saved.products, shot);

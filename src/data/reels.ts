import { videos } from '../content/portfolio/reels.json';
import { clip, each } from './media';
export const reels = each(videos, clip);

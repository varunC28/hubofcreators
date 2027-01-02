import { videos } from '../content/portfolio/landscape-videos.json';
import { clip, each } from './media';
export const landscapeVideos = each(videos, clip);

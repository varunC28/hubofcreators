import saved from '../content/portfolio/creatives.json';
import { each, shot } from './media';
export const posts = each(saved.posts, shot);
export const stories = each(saved.stories, shot);

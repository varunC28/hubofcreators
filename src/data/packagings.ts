import { pictures } from '../content/portfolio/packagings.json';
import { each, shot } from './media';
export const packagings = each(pictures, shot);

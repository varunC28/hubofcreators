import saved from '../content/portfolio/menus.json';
import { withPdf } from './pdf';
export const menus = withPdf(saved.items);

import saved from '../content/portfolio/printables.json';
import { withPdf } from './pdf';
export const printables = withPdf(saved.items);

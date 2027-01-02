import saved from '../content/portfolio/merchandise.json';
import { each, shot } from './media';

/** Each picture can open its brand's merchandise PDF. Those files are on Google Drive because they are very large. */
const items: { picture: string; description: string; link?: string }[] = saved.pictures;
export const merchandise = each(items, (item) => {
  const found = shot(item);
  return found && (item.link ? { ...found, alt: `${found.alt} (opens a PDF on Google Drive)`, href: item.link } : found);
});

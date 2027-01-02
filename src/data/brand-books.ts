import { items } from '../content/portfolio/brand-books.json';
import { each, picture } from './media';
export const brandBooks = each(items, ({ name, picture: path, pdf }) => {
  const cover = picture(path);
  return cover && { brand: name, cover, pdf };
});

import saved from '../content/portfolio/logos.json';
import { logoWidth } from './logo-size';
import { each, picture } from './media';

interface Saved { name: string; picture: string; width?: number; phoneWidth?: number; alone?: boolean }

/** Widths are for computers (px) and phones (in --u units); logos saved without one get a fitting size. */
export const portfolioLogos = each(saved.logos as Saved[], ({ name, picture: path, width, phoneWidth, alone }) => {
  const image = picture(path);
  return image && { image, client: name, desktop: width || logoWidth(image, 21000, 230), phone: phoneWidth || logoWidth(image, 8800, 132), alone: Boolean(alone) };
});

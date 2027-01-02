import { each, shot } from './media';
/** Pictures that open a PDF from the public folder when they have one. */
export const withPdf = (items: { picture: string; description: string; pdf?: string }[]) => each(items, (item) => {
  const found = shot(item);
  return found && (item.pdf ? { ...found, alt: `${found.alt} (opens a PDF)`, href: item.pdf } : found);
});

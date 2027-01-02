import type { ImageMetadata } from 'astro';
import { people } from '../content/lists/team.json';
import { each, picture } from './media';

export interface TeamMember { name: string; role: string; photo: ImageMetadata }

export const team: TeamMember[] = each(people, ({ name, role, photo }) => {
  const file = picture(photo);
  return file && { name, role, photo: file };
});

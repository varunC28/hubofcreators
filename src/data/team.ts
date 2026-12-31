import type { ImageMetadata } from 'astro';

const local = import.meta.glob<{ default: ImageMetadata }>('../assets/team/*.jpg', { eager: true });

const people: [name: string, role: string][] = [
  ['Vineet Bhawsar', 'Creative Designer'],
  ['Jayant Kushwah', 'Creative Designer'],
  ['Sanskriti Jain', 'Marketing Assistant'],
  ['Ritu Kataria', "Founder's Office"],
  ['Rashtratej Aher', 'Marketing Assistant'],
  ['Prem Mukati', 'Creative Visualiser'],
  ['Vidhi Rajpurohit', 'Creative Designer'],
  ['Pratham Motwani', 'Creative Head'],
  ['Nitin Sabu', 'Creative Designer'],
  ['Nakshatra Katkani', 'Asst. Creative Designer'],
  ['Kartik Dholya', 'Creative Designer'],
  ['Jayesh Kataria', 'Creative Visualiser'],
  ['Ayush Choudhary', 'Creative Visualiser'],
  ['Ayushi Kataria', 'Marketing Executive'],
  ['Kareena Joshi', 'Marketing Executive'],
  ['Aastha Sawani', 'Creative Designer'],
  ['Arya Khandelwal', "Founder's Office"],
];

export interface TeamMember { name: string; role: string; photo: ImageMetadata }

// Photos are matched by name: "Nitin Sabu" uses nitin-sabu.jpg (made by `npm run photos`).
export const team: TeamMember[] = people.map(([name, role]) => {
  const photo = local[`../assets/team/${name.toLowerCase().replaceAll(' ', '-')}.jpg`]?.default;
  if (!photo) throw new Error(`No photo for ${name}`);
  return { name, role, photo };
});

import type { ImageMetadata } from 'astro';

const local = import.meta.glob<{ default: ImageMetadata }>('../assets/team/*.jpg', { eager: true });

const people: [name: string, role: string][] = [
  ['Vineet Bhawsar', 'Creative Designer'],
  ['Jayant Kushwah', 'Creative Designer'],
  ['Vidhi Jain', 'Creative Designer'],
  ['Srishti Patwa', 'Asst. Creative Visualiser'],
  ['Shagun Gupta', 'Marketing Assistant'],
  ['Sanskriti Jain', 'Marketing Assistant'],
  ['Ritu Kataria', "Founder's Office"],
  ['Richa Sawhney', 'Production Assistant'],
  ['Rashtratej Aher', 'Marketing Assistant'],
  ['Prem Mukati', 'Creative Visualiser'],
  ['Vidhi Rajpurohit', 'Creative Designer'],
  ['Pratham Motwani', 'Creative Head'],
  ['Nitin Sabu', 'Creative Designer'],
  ['Nakshatra Katkani', 'Asst. Creative Designer'],
  ['Krati Jain', 'Creative Visualiser'],
  ['Kushal Kishorey', 'Content Creator'],
  ['Kartik Dholya', 'Creative Designer'],
  ['Jayesh Kataria', 'Creative Visualiser'],
  ['Goral Patil', 'Marketing Assistant'],
  ['Ayush Choudhary', 'Creative Visualiser'],
  ['Paras Bajaj', 'Marketing Assistant'],
  ['Ayushi Kataria', 'Marketing Executive'],
  ['Kareena Joshi', 'Marketing Executive'],
  ['Aastha Sawani', 'Creative Designer'],
  ['Arya Khandelwal', "Founder's Office"],
];

export interface TeamMember { name: string; role: string; photo: ImageMetadata }

// Photos are matched by name: "Vidhi Jain" uses vidhi-jain.jpg (made by `npm run photos`).
export const team: TeamMember[] = people.map(([name, role]) => {
  const photo = local[`../assets/team/${name.toLowerCase().replaceAll(' ', '-')}.jpg`]?.default;
  if (!photo) throw new Error(`No photo for ${name}`);
  return { name, role, photo };
});

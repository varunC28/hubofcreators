import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/{clients,partners}/*.png', { eager: true });
const logo = (path: string) => {
  const file = files[`../assets/${path}.png`]?.default;
  if (!file) throw new Error(`No logo at assets/${path}.png`);
  return file;
};

export interface ClientLogo { name: string; image: ImageMetadata; width: number; phoneWidth: number }
const client = (name: string, file: string, width: number, phoneWidth: number): ClientLogo =>
  ({ name, image: logo(`clients/${file}`), width, phoneWidth });

/** Two rows on large screens. Widths are in pixels, phone widths in 320ths of the screen. */
export const clientRows: ClientLogo[][] = [
  [
    client('Starbucks', 'starbucks', 74, 30),
    client('BookMyShow', 'bookmyshow', 151, 61),
    client('Red Bull', 'red-bull', 114, 46),
    client('Siolim Specialty Coffee Roasters', 'siolim', 122, 49),
    client('Kotak Securities', 'kotak', 121, 81),
    client('Phoenix Citadel', 'phoenix-citadel', 70, 46),
  ],
  [
    client('Hyatt Hotels & Resorts', 'hyatt', 147, 70),
    client('Taj Hotels', 'taj', 138, 65),
    client('The Park Hotels', 'the-park', 65, 38),
    client('Marriott', 'marriott', 89, 43),
    client('Ananta Hotels & Resorts', 'ananta', 230, 105),
  ],
];

export const partners = [
  ['ElevenLabs', 'elevenlabs'], ['Freepik', 'freepik'], ['Trello', 'trello'], ['Freeflow', 'freeflow'],
  ['Google Workspace', 'google-workspace'], ['Adobe', 'adobe'], ['Higgsfield', 'higgsfield'],
].map(([name, file]) => ({ name, image: logo(`partners/${file}`) }));

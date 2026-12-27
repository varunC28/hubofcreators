const files = import.meta.glob<string>('../assets/reels/*', { eager: true, query: '?url', import: 'default' });

/** File name in assets/reels, and the description screen readers hear. Shown in this order. */
const list = [
  ['trampoline-park', 'Trampoline park reel'],
  ['dubai-to-hyderabad', 'From Dubai to Hyderabad, with mixologist Franco Muñoz Moraga'],
  ['fabric', 'Fabric, coming soon'],
  ['siolim-mumbai', 'Siolim in Mumbai'],
  ['siolim-salawara', 'Siolim coffee, Strings of Blessings'],
  ['maniramji', 'Maniramji Jewellers'],
  ['dave-ka-divya', 'Dave Ka Divya masala'],
  ['budan', 'Budan coffee machines'],
  ['masala-code-interiors', 'Every detail finding its place'],
  ['sudden-cravings', 'Sudden, uncontrollable cravings'],
  ['masala-code-cocktail', 'A cocktail at Masala Code'],
  ['christmas-at-berlin', 'Christmas season at Berlin'],
];

export const reels = list.map(([name, label]) => ({
  label, src: files[`../assets/reels/${name}.mp4`], poster: files[`../assets/reels/${name}-poster.webp`],
}));

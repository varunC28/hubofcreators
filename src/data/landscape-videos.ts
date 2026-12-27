const files = import.meta.glob<string>('../assets/landscape/*', { eager: true, query: '?url', import: 'default' });

/** File name in assets/landscape, and the description screen readers hear. Shown in this order. */
const list = [
  ['hotel', 'Hotel film: rooms, gardens, restaurant and pool'],
  ['siolim-enigma', 'Siolim x Ground Zero: Enigma, a coffee from Panama'],
  ['siolim-atlas', 'Siolim coffee from Peru, Yemen and Ecuador: every origin tells a story'],
  ['ratnagiri-estate', 'Ratnagiri Estate: where science meets specialty'],
  ['streets-of-india', 'From the streets of India, coming soon'],
  ['studio-by-hoc', 'Studio by HoC'],
  ['rajvasa', 'Rajvasa: a new era of luxury arrives in Ujjain'],
  ['bar-san', 'Bar San at Atelier V'],
  ['atelier-v', 'Atelier V: not just food but an experience'],
  ['budan-french-press', 'Budan French Press, for your slow mornings'],
];

export const landscapeVideos = list.map(([name, label]) => ({
  label, src: files[`../assets/landscape/${name}.mp4`], poster: files[`../assets/landscape/${name}-poster.webp`],
}));

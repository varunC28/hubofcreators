import type { ImageMetadata } from 'astro';
import chemistry from '../assets/case-studies/siolim/chemistry.jpg';
import launch from '../assets/case-studies/siolim/launch.mp4';
import launchPoster from '../assets/case-studies/siolim/launch-poster.webp';
import reel1 from '../assets/case-studies/siolim/reel-1.mp4';
import reel1Poster from '../assets/case-studies/siolim/reel-1-poster.webp';
import reel2 from '../assets/case-studies/siolim/reel-2.mp4';
import reel2Poster from '../assets/case-studies/siolim/reel-2-poster.webp';
import reel3 from '../assets/case-studies/siolim/reel-3.mp4';
import reel3Poster from '../assets/case-studies/siolim/reel-3-poster.webp';
import reel4 from '../assets/case-studies/siolim/reel-4.mp4';
import reel4Poster from '../assets/case-studies/siolim/reel-4-poster.webp';
import reel5 from '../assets/case-studies/siolim/reel-5.mp4';
import reel5Poster from '../assets/case-studies/siolim/reel-5-poster.webp';

export const reels = [
  { src: reel1, poster: reel1Poster.src, label: 'Siolim: The art of baking' },
  { src: reel2, poster: reel2Poster.src, label: 'Siolim: The art of noticing', wide: true },
  { src: reel3, poster: reel3Poster.src, label: 'Siolim: Workshop' },
  { image: chemistry, alt: 'Chemistry of coffee: a Siolim poster on what is inside your cup, with a sliced coffee bean in the middle' },
  { src: reel4, poster: reel4Poster.src, label: 'Siolim: International Coffee Day', wide: true },
  { src: reel5, poster: reel5Poster.src, label: 'Siolim: Safar, from the coffee farm' },
];
export const launchVideo = { src: launch, poster: launchPoster.src, label: 'Siolim x Ground Zero coffee launch' };

const files = import.meta.glob<ImageMetadata>('../assets/case-studies/siolim/product-*.jpg', { eager: true, import: 'default' });
/** In the order of the numbered files product-01.jpg, product-02.jpg and so on. */
export const products = [
  'The Atlas Series boxes in blue and brown with jars of coffee beans',
  'The Atlas Series blue boxes with three jars of beans and a small globe',
  'The Atlas Series brown boxes with jars of beans and a compass',
  'White Christmas tin, The Glorious Promise Christmas, beside gifts and a tree',
  'A red and a white Christmas tin with tiny trees on a red background',
  'Two red Christmas tins, A Still Christmas, stacked beside a tree',
  'Ember, Tender and Torrent tins on white pedestals',
  'Tender, Torrent and Ember tins balanced on one another',
  'Two orange Ember tins stacked in window light',
  'Pink Tender tin on a concrete block',
  'Two orange Ember tins, front and back',
  'Two pink Tender tins on a pale blue background',
  'Coral Torrent tin with a few coffee beans',
  'Coral Torrent tin with a glass ball on a red background',
  'Purple Stillness tin reflected in a round mirror',
  'Pink Whisper tin on a wavy white stand',
  'Two purple Stillness tins, one balanced on the other',
  'Unseen, Stillness and Whisper tins on white pedestals',
  'Two blue Unseen tins beside a speckled stone arch',
  'Purple Stillness tins with a sunset card and a starry sky behind',
  'Two blue Unseen tins stacked',
  'Blue Unseen tin beside speckled stone shapes',
  'Two pink Whisper tins stacked against a cloudy sky',
  'Two purple Stillness tins on a purple background',
  'Blue Excelsa tin blurred by movement: a coffee that fights back',
  'Back of the blue Excelsa tin on a blue background',
].map((alt, i) => ({ alt, image: files[`../assets/case-studies/siolim/product-${String(i + 1).padStart(2, '0')}.jpg`] }));

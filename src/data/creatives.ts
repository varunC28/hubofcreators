import type { ImageMetadata } from 'astro';

const files = import.meta.glob<ImageMetadata>('../assets/creatives/*.jpg', { eager: true, import: 'default' });

/** One description per picture, in the order of the numbered files in assets/creatives. */
const pictures = (kind: string, descriptions: string[]) => descriptions.map((alt, i) => ({
  image: files[`../assets/creatives/${kind}-${String(i + 1).padStart(2, '0')}.jpg`], alt,
}));

export const posts = pictures('post', [
  'Fabric recommended track: Don’t You Worry Child by Swedish House Mafia',
  'Fabric teaser: You’ve learned the sound. Now feel it. Coming soon, Indore',
  'Fabric: Chill, the culture, on a yellow record',
  'Anaerobic vs carbonic maceration, with coffee cherries poured from a bucket',
  'Down the Hatch, a cocktail card on a red terrazzo table',
  'A cocktail with gin, olive oil, orange blossom and vanilla cheesecake',
  'What is the difference between techno and house music',
  'A cocktail with gin, passionfruit and sparkling wine',
  'Meet your bartender: Mr. Darren Lim, co-founder of Vender Bar',
  'Piyo, a cocktail in front of a palace at sunset',
  'Bar takeover: Vender x Atelier V, from Taiwan to Indore',
  'Get ready Udaipur: Atelier V’s first bar takeover in Udaipur',
  'Piyo, a cocktail in an engraved copper cup',
  'Down the Hatch, a green cocktail with mint',
  'Eviva, a cocktail on colourful tiles',
  'House music: It started in Chicago, built from disco, funk and gospel',
]);

export const stories = pictures('story', [
  'Sobo: Bombay on the plate, Sobo in every detail',
  'Revolution: Feme Fab Tuesday featuring Jenny and Sourabh',
  'Cafe by Revolution: Ambience that feels like home',
  'Siolim: We will be open at 3pm tomorrow',
  'Cafe by Revolution: Happy Ganesh Chaturthi',
  'Cafe by Revolution: Where good food meets good mood',
  'Cafe by Revolution: Feels less like a café, more like a hangout',
  'Cafe by Revolution: Veg thali that feels like home',
  'Atelier V: Flavours that travelled far to meet your glass',
  'Revolution: Sufi Night featuring Adidev',
  'Beverly Hills: A wedding deserves more than a venue',
  'Bhoomi Vaidyam: Akshaya Tritiya greeting',
  'Opium Bar from Bangkok takes over Atelier V',
  'Woffee: Know the bean, Nilgiri Arabica',
  'Cabinet 8 x Atelier V: See you tonight',
]);

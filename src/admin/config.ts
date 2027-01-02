/**
 * The editing page at /admin: which parts of the site can be changed there, and how each form looks.
 * It is Sveltia CMS, which reads and writes the files in src/content and src/assets through GitHub.
 * A new entry here also needs a place on the site that shows it: see src/data.
 */
import type { CmsConfig } from '@sveltia/cms';

/** Saving and publishing are separate, because every publish uses part of Netlify's monthly allowance. */
const backend = { name: 'github', repo: 'varunC28/hubofcreators', branch: 'newhero', auth_methods: ['oauth'], skip_ci: true } as const;

const MB = 1024 * 1024;
type Options = Record<string, unknown>;

// ---- Fields ----
const text = (name: string, label: string, options: Options = {}) => ({ name, label, widget: 'string', ...options });
const long = (name: string, label: string, options: Options = {}) => ({ name, label, widget: 'text', ...options });
/** The path is saved as "/src/assets/…", where src/data/media.ts finds it. */
const image = (name: string, label: string, folder: string, options: Options = {}) => ({ name, label, widget: 'image', media_folder: `/src/assets/${folder}`, public_folder: `/src/assets/${folder}`, choose_url: false, ...options });
const video = (name: string, label: string, folder: string, options: Options = {}) => ({
  name, label, widget: 'file', accept: 'video/mp4', media_folder: `/src/assets/${folder}`, public_folder: `/src/assets/${folder}`, choose_url: false,
  media_libraries: { all: { max_file_size: 25 * MB } }, hint: 'An MP4 file of up to 25 MB.', ...options,
});
const pdf = (folder: string, options: Options = {}) => ({
  name: 'pdf', label: 'PDF', widget: 'file', accept: 'application/pdf', media_folder: `/public/${folder}`, public_folder: `/${folder}`, choose_url: false,
  media_libraries: { all: { max_file_size: 25 * MB } }, hint: 'Opens when someone clicks the picture. Up to 25 MB.', ...options,
});
const described = (options: Options = {}) => text('description', 'What it shows', { hint: 'One short line. People who can’t see it, and Google, read this.', ...options });
const list = (name: string, label: string, one: string, fields: unknown[], options: Options = {}) => ({ name, label, label_singular: one, widget: 'list', collapsed: true, summary: '{{description}}', fields, ...options });
/** A list whose number of items is part of the page's layout. */
const fixed = (count: number) => ({ min: count, max: count, allow_add: false, allow_remove: false, hint: `This part of the page always shows ${count}. Open one to replace it, or drag to change the order.` });

const clip = (folder: string) => [
  video('video', 'Video', folder),
  image('cover', 'Cover picture', folder, { hint: 'Shown until the video plays. A screenshot from the video, in the same shape, works best.' }),
  described(),
];
const oneClip = (name: string, label: string, folder: string) => ({ name, label, widget: 'object', collapsed: true, summary: '{{description}}', fields: clip(folder) });
const shot = (folder: string) => [image('picture', 'Picture', folder), described()];
/** Videos and pictures in one list. */
const mixed = (name: string, label: string, folder: string, options: Options = {}) => ({
  name, label, label_singular: 'Item', widget: 'list', typeKey: 'type', collapsed: true, summary: '{{description}}',
  types: [
    { name: 'video', label: 'Video', summary: '{{description}}', fields: [...clip(folder), ...(options.wide ? [wide] : [])] },
    { name: 'picture', label: 'Picture', summary: '{{description}}', fields: [...shot(folder), ...(options.wide ? [wide] : [])] },
  ],
  ...Object.fromEntries(Object.entries(options).filter(([key]) => key !== 'wide')),
});
const wide = { name: 'wide', label: 'Wide', widget: 'boolean', required: false, hint: 'Belongs to the layout: the 2nd and 5th place are the wide ones.' };
const numbers = (options: Options = {}) => list('results', 'Results', 'Result', [text('number', 'Number', { hint: 'Such as +5M or 1st. Up to 8 characters.', pattern: ['^.{1,8}$', 'Up to 8 characters fit here.'] }), text('text', 'What it means')], { summary: '{{number}} {{text}}', max: 4, ...options });
const cards = (label: string, options: Options = {}) => list('cards', label, 'Card', [text('name', 'Title'), long('text', 'Text')], { summary: '{{name}}', max: 6, ...options });
const paragraphs = 'Leave an empty line to start a new paragraph.';

// ---- Search engines ----
const description = long('description', 'Short description', { hint: 'The text under the title on Google and in shared links. One or two sentences, up to 155 characters.', maxlength: 155 });
const searchTitle = text('searchTitle', 'Title for Google', { required: false, hint: 'Only if it should differ from the title above. Up to 60 characters. Put the words people search for first.', maxlength: 65 });
const draft = { name: 'draft', label: 'Draft', widget: 'boolean', required: false, default: true, hint: 'On: saved, but not on the live site. Turn it off when it is ready, then publish.' };
const date = { name: 'date', label: 'Date', widget: 'datetime', type: 'date', format: 'YYYY-MM-DD', default: '{{now}}' };

const plain = { editor: { preview: false } };
const file = (name: string, label: string, path: string, fields: unknown[], page: string) => ({ name, label, file: `src/content/${path}.json`, fields, preview_path: page, ...plain });

export const config = {
  backend,
  app_title: 'Hub Of Creators',
  logo: { src: '/icon-192.png' },
  media_folder: '/src/assets/blog',
  public_folder: '/src/assets/blog',
  media_libraries: {
    // Photos from a phone or camera are made ready for the web while they upload; large enough to stay sharp everywhere.
    all: { max_file_size: 40 * MB, slugify_filename: true, transformations: { raster_image: { format: 'webp', quality: 92, width: 3000, height: 3000 } } },
    stock_assets: false,
    image_creation: false,
  },
  editor: { assistant: false },
  output: { omit_empty_optional_fields: true },
  slug: { encoding: 'ascii', clean_accents: true, maxlength: 70 },

  collections: [
    {
      name: 'blog', label: 'Blog', label_singular: 'Article', icon: 'article', folder: 'src/content/blog', extension: 'md', format: 'yaml-frontmatter',
      description: 'Articles for the Blog page. The newest one is shown first, in large.',
      // Pictures inside the text are saved next to the other article pictures, with a path that fits the article's file.
      media_folder: '/src/assets/blog', public_folder: '../../assets/blog',
      slug: { template: '{{slug}}', editable: ['create'], hint: 'The end of the article’s web address. Short, with the most important words. It can’t be changed later.' },
      preview_path: 'blog/{{slug}}', summary: '{{title}}', sortable_fields: { fields: ['date', 'title'], default: { field: 'date', direction: 'descending' } },
      view_filters: [{ label: 'Drafts', field: 'draft', pattern: true }],
      fields: [
        text('title', 'Title', { hint: 'Say what the reader will learn. Around 60 characters.' }),
        draft,
        description,
        date,
        { name: 'category', label: 'Subject', widget: 'select', required: false, options: ['Branding', 'Content', 'Social media', 'Campaigns', 'Case notes', 'News'] },
        text('author', 'Written by', { required: false, hint: 'A person’s name. Left empty, Hub Of Creators counts as the author.' }),
        image('cover', 'Main picture', 'blog', { required: false, hint: 'Landscape, and at least 1600 pixels wide. Also shown when the article is shared.' }),
        text('coverAlt', 'What the main picture shows', { required: false }),
        {
          name: 'body', label: 'Article', widget: 'richtext', buttons: ['bold', 'italic', 'link', 'heading-two', 'heading-three', 'quote', 'bulleted-list', 'numbered-list'],
          editor_components: ['image', 'table'], linked_images: false, captioned_images: false, modes: ['rich_text', 'raw'], hint: 'Use Heading 2 for the main parts, so that readers and Google can find their way.',
        },
        searchTitle,
        { ...date, name: 'updated', label: 'Updated on', required: false, default: '', hint: 'Only after a real change to an older article.' },
      ],
    },
    {
      name: 'case-studies', label: 'New case studies', label_singular: 'Case study', icon: 'work', folder: 'src/content/case-studies', extension: 'json', format: 'json',
      description: 'Each one gets its own page and a line in the Case Studies menu. Parts left empty don’t show.',
      slug: { template: '{{slug}}', editable: ['create'], hint: 'The end of the page’s web address, such as the client’s name. It can’t be changed later.' },
      preview_path: 'case-studies/{{slug}}', summary: '{{title}}', ...plain,
      fields: [
        text('title', 'Client', { hint: 'The large title, and the line in the menu. Keep it short.' }),
        draft,
        description,
        { ...date, hint: 'Newer ones come first in the menu.' },
        image('banner', 'Large picture at the top', 'case-studies/added', { hint: 'Landscape, and at least 2400 pixels wide. The client’s name is written over the middle.' }),
        text('bannerAlt', 'What the large picture shows'),
        long('story', 'Brand story & what we do', { hint: paragraphs }),
        image('storyPicture', 'Picture beside the story', 'case-studies/added', { required: false }),
        text('storyAlt', 'What that picture shows', { required: false }),
        long('reelsText', 'Text above the reels', { required: false }),
        mixed('reels', 'Reels and pictures', 'case-studies/added', { required: false, max: 12, hint: 'Upright ones. Three or six look best.' }),
        long('contentText', 'About the content', { required: false, hint: `Shown beside the video below. ${paragraphs}` }),
        { ...oneClip('contentVideo', 'Video beside it', 'case-studies/added'), required: false },
        numbers({ required: false }),
        long('closing', 'Line under the results', { required: false }),
        text('cardsTitle', 'Title above the cards', { required: false, hint: 'Such as Campaigns.' }),
        cards('Cards', { required: false }),
        list('pictures', 'More pictures', 'Picture', shot('case-studies/added'), { required: false, thumbnail: 'picture' }),
        searchTitle,
      ],
    },
    {
      name: 'case-pages', label: 'First five case studies', icon: 'star', description: 'The texts, videos, pictures and numbers on the five specially designed pages.',
      files: [
        file('ananta', 'Ananta Hotel', 'case-pages/ananta', [
          long('story', 'Brand story', { hint: paragraphs }), long('reelsText', 'Text above the reels'), mixed('reels', 'Reels and pictures', 'case-studies/ananta', { ...fixed(6), wide: true }),
          long('contentText', 'Content Creation: text'), oneClip('contentVideo', 'Content Creation: video', 'case-studies/ananta'),
          long('festivalText', 'Food Festivals: text'), long('festivalNote', 'Food Festivals: second text'), list('festivalVideos', 'Food Festivals: videos', 'Video', clip('case-studies/ananta'), fixed(4)),
          numbers(), long('launchText', 'Ajabgarh launch: text'), oneClip('launchVideo', 'Ajabgarh launch: video', 'case-studies/ananta'),
        ], 'anantahotel'),
        file('neon-panda', 'Neon Panda', 'case-pages/neon-panda', [
          long('story', 'About the brand', { hint: paragraphs }), long('reelsText', 'Text above the reels'), mixed('reels', 'Reels', 'case-studies/neon-panda', fixed(6)),
          long('contentText', 'Hype Build: text'), oneClip('contentVideo', 'Hype Build: video', 'case-studies/neon-panda'),
          long('awarenessText', 'Awareness Campaigns: text'), long('awarenessNote', 'Awareness Campaigns: second text'), list('awarenessVideos', 'Awareness Campaigns: videos', 'Video', clip('case-studies/neon-panda'), fixed(4)),
          cards('Campaigns'), list('insights', 'Instagram insights', 'Screenshot', shot('case-studies/neon-panda'), { thumbnail: 'picture', max: 8 }),
        ], 'neonpanda'),
        file('mitti', 'Mitti Cafe', 'case-pages/mitti', [
          long('story', 'Story of Ankita', { hint: paragraphs }), long('reelsText', 'Text above the reels'), mixed('reels', 'Reels and pictures', 'case-studies/mitti', { ...fixed(6), wide: true }),
          long('contentText', 'Content Creation: text'), oneClip('contentVideo', 'Content Creation: video', 'case-studies/mitti'),
          long('awarenessText', 'Awareness Campaigns: text'), oneClip('awarenessVideo', 'Awareness Campaigns: video', 'case-studies/mitti'),
          long('launchText', 'Outlet launches: text'), list('launchVideos', 'Outlet launches: videos', 'Video', clip('case-studies/mitti'), fixed(2)),
          cards('Campaigns'), mixed('media', 'Videos and pictures under the campaigns', 'case-studies/mitti', fixed(5)),
        ], 'conceptualrestaurantmitti'),
        file('atelier-v', 'Atelier V (Cocktail Bar)', 'case-pages/atelier-v', [
          long('story', 'Brand story', { hint: paragraphs }), oneClip('storyVideo', 'Brand story: video', 'case-studies/atelier-v'), long('reelsText', 'Text above the reels'), mixed('reels', 'Reels and pictures', 'case-studies/atelier-v', { ...fixed(6), wide: true }),
          long('takeoverText', 'Bar Takeovers: text'), oneClip('takeoverVideo', 'Bar Takeovers: video', 'case-studies/atelier-v'), numbers(), long('closing', 'Line under the results'),
          cards('Collaterals & Design'), list('pictures', 'Content Creation: pictures', 'Picture', shot('case-studies/atelier-v'), { thumbnail: 'picture', min: 6 }),
        ], 'cocktailbar'),
        file('siolim', 'Siolim coffee', 'case-pages/siolim', [
          long('story', 'Brand story', { hint: paragraphs }), long('reelsText', 'Text above the reels'), mixed('reels', 'Reels and pictures', 'case-studies/siolim', { ...fixed(6), wide: true }),
          long('merchandiseText', 'Merchandising: text'), long('resultsText', 'Results: text'), list('products', 'Results: product pictures', 'Picture', shot('case-studies/siolim'), { thumbnail: 'picture' }),
          long('launchText', 'Product launches: text'), oneClip('launchVideo', 'Product launches: video', 'case-studies/siolim'),
        ], 'siolimcoffee'),
      ],
    },
    {
      name: 'portfolio', label: 'Portfolio', icon: 'photo_library', description: 'One entry for each tab of the Portfolio page. Drag to change the order.',
      files: [
        file('reels', 'Reels', 'portfolio/reels', [list('videos', 'Reels', 'Reel', clip('reels'), { thumbnail: 'cover', add_to_top: true })], 'portfolio-1'),
        file('creatives', 'Creatives', 'portfolio/creatives', [
          list('posts', 'Posts', 'Post', shot('creatives'), { thumbnail: 'picture', add_to_top: true, hint: 'Shown in rows of four, in the shape 4 : 5.' }),
          list('stories', 'Stories', 'Story', shot('creatives'), { thumbnail: 'picture', add_to_top: true, hint: 'Shown in rows of five, in the shape 9 : 16.' }),
        ], 'portfolio-1'),
        file('logos', 'Logos', 'portfolio/logos', [list('logos', 'Logos', 'Logo', [
          text('name', 'Client'), image('picture', 'Logo', 'portfolio-logos', { hint: 'A PNG with a see-through background, without empty space around it.' }),
          { name: 'width', label: 'Width on computers', widget: 'number', value_type: 'int', required: false, min: 60, max: 320, hint: 'Leave empty: a fitting size is chosen for you.' },
          { name: 'phoneWidth', label: 'Width on phones', widget: 'number', value_type: 'int', required: false, min: 40, max: 270, hint: 'Leave empty.' },
          { name: 'alone', label: 'Alone in its row on phones', widget: 'boolean', required: false },
        ], { summary: '{{name}}', thumbnail: 'picture' })], 'portfolio-1'),
        file('brand-books', 'Brand books', 'portfolio/brand-books', [list('items', 'Brand books', 'Brand book', [text('name', 'Brand'), image('picture', 'Cover', 'brand-books', { hint: 'Landscape. It is darkened, with the brand’s name over it.' }), pdf('brand-books')], { summary: '{{name}}', thumbnail: 'picture' })], 'portfolio-1'),
        file('packagings', 'Packaging', 'portfolio/packagings', [list('pictures', 'Packaging', 'Picture', shot('packagings'), { thumbnail: 'picture', hint: 'Shown in rows of three, in the shape 3 : 4.' })], 'portfolio-1'),
        file('merchandise', 'Merchandise', 'portfolio/merchandise', [list('pictures', 'Merchandise', 'Picture', [...shot('merchandise'), text('link', 'Link to the PDF', { type: 'url', required: false, hint: 'A Google Drive link that anyone can open.' })], { thumbnail: 'picture' })], 'portfolio-1'),
        file('menus', 'Menus', 'portfolio/menus', [list('items', 'Menus', 'Menu', [...shot('menus'), pdf('menus', { required: false })], { thumbnail: 'picture' })], 'portfolio-1'),
        file('landscape-videos', 'Landscape videos', 'portfolio/landscape-videos', [list('videos', 'Landscape videos', 'Video', clip('landscape'), { thumbnail: 'cover', add_to_top: true })], 'portfolio-1'),
        file('printables', 'Printables', 'portfolio/printables', [list('items', 'Printables', 'Printable', [...shot('printables'), pdf('printables', { required: false })], { thumbnail: 'picture' })], 'portfolio-1'),
      ],
    },
    {
      name: 'lists', label: 'Team & clients', icon: 'groups',
      files: [
        file('team', 'Our team', 'lists/team', [list('people', 'People', 'Person', [text('name', 'Name'), text('role', 'Role'), image('photo', 'Photo', 'team', { hint: 'Upright, with the face in the upper half, and at least 1000 pixels wide.' })], { summary: '{{name}}, {{role}}', thumbnail: 'photo' })], 'our-team-1'),
        file('client-logos', 'Client logos on the home page', 'lists/client-logos', [list('logos', 'Logos', 'Logo', [
          text('name', 'Client'), image('picture', 'Logo', 'clients', { hint: 'A PNG with a see-through background, without empty space around it. It is shown in grey.' }),
          { name: 'width', label: 'Width on computers', widget: 'number', value_type: 'int', required: false, min: 40, max: 240, hint: 'Leave empty: a fitting size is chosen for you.' },
          { name: 'phoneWidth', label: 'Width on phones', widget: 'number', value_type: 'int', required: false, min: 20, max: 110, hint: 'Leave empty.' },
        ], { summary: '{{name}}', thumbnail: 'picture' })], ''),
        file('testimonials', 'Testimonials', 'lists/testimonials', [list('reviews', 'Reviews', 'Review', [text('client', 'Client'), text('author', 'Written by'), long('review', 'Review', { hint: 'Word for word, up to about 450 characters.' })], { summary: '{{client}}', min: 1, max: 6, hint: 'Three look best. Only real reviews, with the client’s permission.' })], ''),
      ],
    },
    {
      name: 'search', label: 'Google & questions', icon: 'search',
      files: [
        file('search', 'Titles and descriptions for Google', 'lists/search', [list('pages', 'Pages', 'Page', [
          { name: 'page', label: 'Address', widget: 'hidden' }, { name: 'name', label: 'Page', widget: 'string', readonly: true },
          text('title', 'Title', { hint: 'The blue line on Google. Up to 60 characters. Put the words people search for first.', maxlength: 65 }), description,
        ], { summary: '{{name}}', allow_add: false, allow_remove: false, allow_reorder: false })], ''),
        file('questions', 'Questions and answers', 'lists/questions', [list('pages', 'Pages', 'Page', [
          { name: 'page', label: 'Address', widget: 'hidden' }, { name: 'name', label: 'Page', widget: 'string', readonly: true },
          list('questions', 'Questions', 'Question', [text('question', 'Question'), long('answer', 'Answer')], { summary: '{{question}}' }),
        ], { summary: '{{name}}', allow_add: false, allow_remove: false, allow_reorder: false })], ''),
      ],
    },
  ],
} as unknown as CmsConfig;

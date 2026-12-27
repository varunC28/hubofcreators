export interface Faq { question: string; answer: string }

/** Questions shown near the end of a page, by address. Search engines and AI assistants read them too.
 * Every fact here comes from elsewhere on the site, so change both places together. */
export const faqs: Record<string, Faq[]> = {
  '/': [
    {
      question: 'What is Hub Of Creators?',
      answer: 'Hub Of Creators (HoC) is a branding and marketing agency with offices in Indore in India, Chatswood in Australia and Pereybere in Mauritius. We build brands through clear positioning, visibility and measurable results, from the strategy and visual identity to the content, the campaigns and the monthly reports that follow.',
    },
    {
      question: 'What services does Hub Of Creators offer?',
      answer: 'We work in four areas. Branding covers visual, verbal and motion identity, typography, brand guidelines and packaging. Content creation covers brand, food, product, architecture and ad shoots, and AI creation. Marketing covers social media, TTL, ATL and BTL. Campaigns run online and offline, with influencers and user-generated content.',
    },
    {
      question: 'Which industries and brands does HoC work with?',
      answer: 'We work with hospitality, D2C, entertainment, manufacturing, finance and SaaS brands. Our case studies cover Ananta Group of Hotels, Neon Panda, Mitti Cafe, the cocktail bar Atelier V and Siolim Specialty Coffee Roasters. Our portfolio also includes Kotak, WazirX, Marriott, Radisson, Starbucks, Red Bull and BMW.',
    },
    {
      question: 'Where is Hub Of Creators, and how can I get in touch?',
      answer: 'We have offices in Indore, India; Chatswood, Australia; and Pereybere, Mauritius. Write to growth@hubofcreators.com, or call +91 80856 44647 for India and Mauritius or +61 470 301 133 for Australia. The full addresses, with the local time at each office, are on our contact page.',
    },
    {
      question: 'How do I start working with HoC?',
      answer: 'Start with a free brand audit. Use the “Get free Brand Audit Now!” button at the top of any page, or send us your question, inquiry or business proposal from the contact page. We begin with who you are, what you stand for and why you matter, and plan the visibility and the results from there.',
    },
  ],
  '/about': [
    {
      question: 'Who is behind Hub Of Creators?',
      answer: 'Hub Of Creators is a collective of creative designers, visualisers, content creators, and marketing and production people who live and breathe marketing. Many of us have travelled widely, which helps us think differently. We are a culture-driven company that values creativity, liberty and ideas that flow. You can meet everyone on our team page.',
    },
    {
      question: 'How does Hub Of Creators build a brand?',
      answer: 'In three steps. Positioning comes first: we define who you are, what you stand for and why you matter. Visibility is next: we combine creative storytelling with strategic distribution, so the right people see you. Results come last: we measure, optimise and scale what works, from leads and footfall to awareness and community growth.',
    },
  ],
  '/content-creation': [
    {
      question: 'What kind of content does Hub Of Creators make?',
      answer: 'We make photography, cinematography, ad shoots, video production, graphic design and branding. Our shoots cover brands, food, products and architecture, and we also create with AI. For each one we capture the essence of the brand, so that people can picture how appealing the product is in reality.',
    },
    {
      question: 'Why do pictures and reels matter for a brand?',
      answer: 'Pictures and reels are your sales machine online, because they do all the talking for a potential guest who has not met you yet. Showing a product at its best once is not enough: people need to see it many times before it holds their attention and convinces them.',
    },
    {
      question: 'Where can I see examples of your content?',
      answer: 'Our portfolio has reels, landscape videos, creatives, logos, brand books, packaging, merchandise, menus and printables. For the story behind the work, read our case studies on Ananta Group of Hotels, Neon Panda, Mitti Cafe, Atelier V and Siolim. They show the content together with the idea and the campaign it was made for.',
    },
  ],
  '/logos-brandbook-packaging': [
    {
      question: 'Why does a brand need a good logo?',
      answer: 'A logo represents the entire brand with only one symbol, typography or piece of abstract art. That makes it the most important part of branding, and creating it is the most important step in branding and marketing. Everything that follows, from the packaging to the social media page, carries it.',
    },
    {
      question: 'What is a brand book?',
      answer: 'A brand book describes how a brand looks, sounds and behaves. We treat a brand like a person who is trying to evolve and grow, so its brand book gives it a personality of its own. That helps the brand move forward in one particular direction, whoever is designing or writing for it.',
    },
    {
      question: 'Can I see brand books you have made?',
      answer: 'Yes. This page has one example each from lifestyle, hospitality, entertainment and D2C, and every one opens as a PDF. Our portfolio also holds the brand books we made for Blurb, Go Silly, One Communiti, The Saathh and Funiverse, along with logos, packaging and merchandise for many more brands.',
    },
  ],
  '/social-media-marketing': [
    {
      question: 'What does HoC do when it takes over a brand’s social media?',
      answer: 'We do everything, end to end. That means research on the brand and its competitors, a monthly strategy, a content calendar, shoots, design and editing, performance marketing, and online and offline campaigns. An account manager looks after the whole page, including postings, stories, highlights and insights, and we keep track of reviews.',
    },
    {
      question: 'What is in the monthly social media report?',
      answer: 'The report analyses the month’s insights, content, reach and engagement in detail. It shows how the content performed over the entire month and gives both you and us a clear direction for the next one. You can open two real examples on this page, for Ca Va Cafe and Neon Panda.',
    },
    {
      question: 'How does HoC plan a performance marketing budget?',
      answer: 'We divide the budget you allocate across different ads so that it is used as fully as possible, and set a daily budget for each campaign. The audience is built around your product and brand personality, using age, gender, interests and location. We then track the return through each ad’s analytics and the money spent on it.',
    },
  ],
};

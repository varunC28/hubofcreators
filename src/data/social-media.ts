import type { ImageMetadata } from 'astro';
import recognition from '../assets/social-media-marketing/help/recognition.svg';
import trust from '../assets/social-media-marketing/help/trust.svg';
import sales from '../assets/social-media-marketing/help/sales.svg';
import loyalty from '../assets/social-media-marketing/help/loyalty.svg';
import differentiation from '../assets/social-media-marketing/help/differentiation.svg';
import value from '../assets/social-media-marketing/help/value.svg';
import expansion from '../assets/social-media-marketing/help/expansion.svg';
import consistency from '../assets/social-media-marketing/help/consistency.svg';
import longTerm from '../assets/social-media-marketing/help/long-term.svg';
import adaptation from '../assets/social-media-marketing/help/adaptation.svg';
import calendar from '../assets/social-media-marketing/icons/calendar.svg';
import buy from '../assets/social-media-marketing/icons/buy.svg';
import manager from '../assets/social-media-marketing/icons/manager.svg';
import report from '../assets/social-media-marketing/icons/report.svg';
import research from '../assets/social-media-marketing/icons/research.svg';
import tick from '../assets/social-media-marketing/icons/tick.svg';
import write from '../assets/social-media-marketing/icons/write.svg';
import part1 from '../assets/social-media-marketing/part-1.jpg';
import part2 from '../assets/social-media-marketing/part-2.jpg';
import part4 from '../assets/social-media-marketing/part-4.jpg';
import part5 from '../assets/social-media-marketing/part-5.jpg';
import part6 from '../assets/social-media-marketing/part-6.jpg';

export interface MarketingItem {
  icon: typeof calendar;
  /** Shown in bold before the text. */
  name: string;
  text?: string;
  /** Starts the text on its own line. */
  textBelow?: boolean;
  /** Further paragraphs. */
  more?: string[];
  /** Buttons. about says which file it is, for screen readers. */
  links?: { label: string; about: string; href: string }[];
}

export interface MarketingPart {
  title: string;
  picture: ImageMetadata;
  /** Colour behind the picture, and how strongly the picture shows on it. */
  colour: string;
  strength: number;
  /** The picture stays still instead of settling while you scroll. */
  still?: boolean;
  items?: MarketingItem[];
  /** A plain list with dots, in place of items. */
  bullets?: string[];
}

/** The numbered parts of the Social Media Marketing page. The files are in public/social-media. */
export const marketingParts: MarketingPart[] = [
  {
    title: '1. Social Media Marketing', picture: part1, colour: 'rgb(0 79 123)', strength: 0.1,
    items: [
      { icon: write, name: 'Branding & Marketing' },
      { icon: research, name: 'Research & Development of Social Media', text: '- about the brand, the product, the field, the direct and indirect competitors' },
      { icon: manager, name: 'Account Manager', text: '- Who handles the entire social media page including postings, stories, updating highlights, looking into the insights and the overall look of the page.' },
      {
        icon: report, name: 'Monthly Report-', textBelow: true,
        text: 'This is a detailed report for each month which involves the analysis of the month’s insights, content, reach and engagement. It helps to audit the performance of the content for the entire months and also gives a clear direction to the client and us',
        links: [
          { label: 'View report', about: 'Ca Va Cafe (PDF)', href: '/social-media/report-ca-va.pdf' },
          { label: 'View report', about: 'Neon Panda (PDF)', href: '/social-media/report-neon-panda.pdf' },
        ],
      },
      {
        icon: calendar, name: 'Social Media Calendar',
        text: '- We prepare a complete social media calendar for each client with the content which is going to go live on their page each day focusing on the specific things we need to promote for the entire month.',
        links: [
          { label: 'View Calendar', about: 'Copper Kettle (picture)', href: '/social-media/calendar-copper-kettle.png' },
          { label: 'View Calendar', about: 'Sirena Moris (picture)', href: '/social-media/calendar-sirena-moris.png' },
        ],
      },
      { icon: buy, name: 'Digital reputation Management', text: '- in simple words it’s everything you do to make sure people see your brand the way you want to be seen on the internet. We do that by tracking the reviews, keeping an eye out for google reviews, and a general perspective on the brand.' },
    ],
  },
  {
    title: '2. Monthly Strategy', picture: part2, colour: '#000', strength: 0.18, still: true,
    items: [
      {
        icon: tick, name: 'Developing marketing plans and strategies for the SMM-',
        text: ' The marketing plan is made after a detailed discussion with the client regarding the targets for the specific month, it sometimes requires a lot of back and forth because strategies are not made just to post things on social media, but to actually create an impact through the content, to bring in sales, to promote the USP of the brand. We aim to build the most creative strategies which also generate leads and add in to the brand’s revenue. A detailed content map is made for each client on the basis of which the strategies are made.',
        links: [{ label: 'View Example of the mind map', about: '99 Kitchen & Co. (PDF)', href: '/social-media/mind-map-99-kitchen.pdf' }],
      },
      { icon: tick, name: 'Analysing market trends and competitor activities', text: '- As marketers we always need to be on our toes, and always look for the next big thing, be it trends, ideas or just ads, while we plan for the growth of our brands, we also observe and analyse what the market and competitors are doing and how can we stand out.' },
      { icon: tick, name: 'Identifying target audiences and customer segments', text: '- Each brand has a set of target audience. It is a very crucial thing to tap the target audience and keep the focus to them. And in today’s world where numerous generations co-exist with each other from Gen Alpha to Boomers, it is very necessary to have an understanding of the target market and to plan accordingly.' },
      { icon: tick, name: 'Determining positioning strategies', text: '- As a brand you should always be aware of how the market perceives you, majority brands in today’s generation skip this memo and focus on only virality and trend, but we try to achieve that in regards with the brand positioning.' },
      { icon: tick, name: 'Creating and executing promotional campaigns', text: '- We create campaigns that speak for themselves, but creating campaigns is never enough, we get real results only when the campaigns are executed well through shoots, copies, information and creativity.' },
    ],
  },
  {
    title: '3. Performance Marketing', picture: part1, colour: 'rgb(0 79 123)', strength: 0.1,
    items: [
      {
        icon: tick, name: 'Budget Management-',
        text: ' The budget allocated by the client is then carefully segregated on different ads focusing on maximum utilisation of the budget. Daily budget is decided for the ad run on the basis of the campaign.',
        links: [{ label: 'View Budget Sheet', about: 'Siolim (picture)', href: '/social-media/budget-sheet-siolim.jpg' }],
      },
      {
        icon: tick, name: 'Target Audience Analysis-',
        text: ' For each client a set of audience is made which is customized to the needs, the product, and the brand personality. It includes filters like age, gender, interests, location and it requires research on the target audience to set up the boosting audience.',
        links: [{ label: 'View', about: 'audience settings (picture)', href: '/social-media/audience.jpg' }],
      },
      { icon: tick, name: 'Ad Creatives Optimization-', text: ' The ad creatives are specially made for the purpose of boosting and the information in them is very crisp and on point to make the conversion rate better.' },
      { icon: tick, name: 'Ad Placement Strategy-', text: ' All the ads we run are strategically placed to the right audience, location and the correct positioning, for instance we are working with a brand named Organipaks which is B2B compostable cutlery, for which our target audience is cafe owners who are ready to switch to compostable cutlery, hence we focused on ads which target the issues faced by cafe owners and not regular customers.' },
      {
        icon: tick, name: 'ROI Tracking-', text: ' The ROI is tracked by tracking the analytics of each ad and the money spent on them',
        links: [
          // On Wix this one opens the audience settings too; probably a wrong link.
          { label: 'View Insights', about: 'audience settings (picture)', href: '/social-media/audience.jpg' },
          { label: 'View Insights', about: 'conversion rate (picture)', href: '/social-media/insights.jpg' },
        ],
      },
      { icon: tick, name: 'Competitor Analysis -', text: ' Which basically involves analysing the ads data and finding out which ads work best for the brand which gives us a further direction to create ads which add in to the revenue of the brand.' },
    ],
  },
  {
    title: '4. Online & Offline Campaigns', picture: part4, colour: 'rgb(0 145 225)', strength: 0.12,
    items: [
      {
        icon: tick, name: 'Ideation according to brand personality-',
        text: ' Marketing does not only include online marketing but there are also some offline factors involved, and as marketers it is necessary for us to have an understanding for the same, it is a critical aspect to plan for online and offline campaigns in regards to the brand’s personality.',
        more: [
          'Keeping the same ideology in mind we planned an offline activity for Siolim in which we had a collaboration with Kickstart community which is a running club and do various events around the town which are filled with energy and young minds.',
          'The event turned out to be a great success, it started with a run followed by breakfast, followed by yoga and ending to an extremely energetic coffee rave. The event gave Siolim the boost it needed and turned out to be a great event in terms of marketing and revenue.',
        ],
        links: [{ label: 'Kickstart x Siolim', about: 'event video', href: '/social-media/kickstart-siolim.mp4' }],
      },
      { icon: tick, name: 'Execution Strategy integrated with calendar-', text: ' The strategies we make are then integrated into the content calendar, it is very necessary to have a sync between online and the offline strategies.' },
    ],
  },
  {
    title: '5. Research & Development', picture: part5, colour: 'rgb(8 0 123)', strength: 0.26,
    bullets: [
      'Identify market trends and consumer preferences- Marketing does not only involve creating content and coming up with strategies but it also involves',
      'Conduct competitive analysis.', 'Evaluate product/service performance in the market.',
      'Gather data on customer satisfaction and feedback.', 'Innovate and develop new strategies or improve existing ones.',
    ],
  },
  {
    title: '6. Pre & Post Production', picture: part6, colour: 'rgb(33 33 33)', strength: 0.24, // numbered 5 twice on Wix
    bullets: [
      'Brand Asset Designing', 'Offline Printables', 'Posts, Stories & Reel (Individual Count)', 'Post Production', 'Color Grading',
      'Sequencing', 'Music Selection', 'Graphic Designing', 'Video Editing',
    ],
  },
];

/** The cards under "How It Will Help". */
export const benefits = [
  { icon: recognition, name: 'Brand Recognition', text: 'Establishing a strong brand through marketing efforts helps consumers recognize and remember your business, making it easier for them to choose your products or services over competitors.' },
  { icon: trust, name: 'Credibility and Trust', text: 'Effective branding and marketing can build credibility and trust with your audience, making them more likely to engage with your business and make purchases.' },
  { icon: sales, name: 'Increased Sales', text: 'Well-executed marketing campaigns can lead to increased sales and revenue, helping your business grow and succeed.' },
  { icon: loyalty, name: 'Customer Loyalty', text: 'Branding and marketing can create a loyal customer base, as customers tend to stick with brands they recognize and trust.' },
  { icon: differentiation, name: 'Differentiation', text: 'In a crowded market, branding helps you stand out by highlighting what makes your business unique. It can distinguish you from competitors and attract a specific target audience.' },
  { icon: value, name: 'Value Proposition', text: 'Marketing enables you to communicate the value your products or services bring to customers, making it clear why they should choose you.' },
  { icon: expansion, name: 'Market Expansion', text: 'Effective marketing allows you to reach new audiences and expand your market reach, helping you tap into previously untapped markets.' },
  { icon: consistency, name: 'Consistency', text: 'A strong brand ensures that your messaging, imagery, and values are consistent across all customer touchpoints, creating a unified and professional image.' },
  { icon: longTerm, name: 'Long-Term Success', text: 'Investing in branding and marketing is an investment in your business’s long-term success. It helps build a foundation for sustained growth and profitability.' },
  { icon: adaptation, name: 'Adaptation to Change', text: 'In a dynamic business environment, branding and marketing can help your business adapt to changing market conditions, consumer preferences, and technological advancements.' },
];

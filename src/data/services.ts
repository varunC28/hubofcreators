import Branding from '../assets/shapes/branding.svg';
import Campaigns from '../assets/shapes/campaigns.svg';
import ContentCreation from '../assets/shapes/content-creation.svg';
import Marketing from '../assets/shapes/marketing.svg';

/** Shape widths are in pixels; phone sizes are in 320ths of the screen. spin turns the shape on phones. */
export const services = [
  {
    name: 'Branding', Shape: Branding, width: 120, phoneWidth: 92, spin: true,
    items: ['Visual Identity', 'Verbal Identity', 'Motion Identity', 'Typography', 'Brand Guidelines', 'Packaging Design'],
  },
  {
    name: 'Content Creation', Shape: ContentCreation, width: 128, phoneWidth: 102, spin: true, phoneTitle: 24,
    items: ['Brand Shoot', 'Food Photography', 'ADS Shoot', 'Architect Photography', 'Product Shoot', 'AI Creation'],
  },
  {
    name: 'Marketing', Shape: Marketing, width: 120, phoneWidth: 80,
    items: ['TTL Marketing', 'ATL Marketing', 'BTL Marketing', 'Social Media Marketing'],
  },
  {
    name: 'Campaigns', Shape: Campaigns, width: 111, phoneWidth: 80,
    items: ['Online Campaigns', 'Offline Campaigns', 'UGC Campaigns', 'Multi Social Campaigns', 'Influencer Campaigns'],
  },
];

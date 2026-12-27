import dark from '../assets/brand/logo-dark.png';
import light from '../assets/brand/logo-light.png';

export const audit = { label: 'Get free Brand Audit Now!' };

export const social = [
  { name: 'Instagram', href: 'https://www.instagram.com/hubofcreators_hoc' },
  { name: 'Facebook', href: 'https://www.facebook.com/houseofcreator.hoc/' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/hub-of-creators/posts/?feedView=all' },
] as const;

export const logos = { dark, light };

export const contact = {
  /** The address visitors see. */
  email: 'growth@hubofcreators.com',
  /** Address of the sending service that both forms post to. Empty until one is connected;
   * until then the forms ask people to write to the address above instead.
   * Who receives the entries is set in that service. The address is in .env, which stays out of the public code. */
  formEndpoint: '',
};

/** Codes that prove the site is yours to Google Search Console and Bing Webmaster Tools.
 * Paste only the code between the quotes of content="…". Not needed if you verify through the domain's DNS. */
export const verification = { google: '', bing: '' };

import Australia from '../assets/flags/australia.svg';
import India from '../assets/flags/india.svg';
import Mauritius from '../assets/flags/mauritius.svg';
import { contact } from './site';

/** timeZone sets the live clock; summer time is handled by the browser. \n starts a new line in an address.
 * code, street and city repeat the address in parts, for search engines. */
export const offices = [
  { country: 'Australia', Flag: Australia, timeZone: 'Australia/Sydney', phone: '+61 470 301 133', email: contact.email, address: 'U1 552 Pacific Highway\nChatswood', code: 'AU', street: 'U1 552 Pacific Highway', city: 'Chatswood' },
  { country: 'India', Flag: India, timeZone: 'Asia/Kolkata', phone: '+91 80856 44647', email: contact.email, address: '75, New Agrawal Nagar, Sapna Sangeeta, Indore', code: 'IN', street: '75, New Agrawal Nagar, Sapna Sangeeta', city: 'Indore' },
  { country: 'Mauritius', Flag: Mauritius, timeZone: 'Indian/Mauritius', phone: '+91 80856 44647', email: contact.email, address: 'Old Mill Road, Lot 11 Orchid Villa, Pereybere', code: 'MU', street: 'Old Mill Road, Lot 11 Orchid Villa', city: 'Pereybere' },
];

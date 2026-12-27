import Australia from '../assets/flags/australia.svg';
import India from '../assets/flags/india.svg';
import Mauritius from '../assets/flags/mauritius.svg';
import { contact } from './site';

/** timeZone sets the live clock; summer time is handled by the browser. \n starts a new line in an address. */
export const offices = [
  { country: 'Australia', Flag: Australia, timeZone: 'Australia/Sydney', phone: '+61 470 301 133', email: contact.email, address: 'U1 552 Pacific Highway\nChatswood' },
  { country: 'India', Flag: India, timeZone: 'Asia/Kolkata', phone: '+91 80856 44647', email: contact.email, address: '75, New Agrawal Nagar, Sapna Sangeeta, Indore' },
  { country: 'Mauritius', Flag: Mauritius, timeZone: 'Indian/Mauritius', phone: '+91 80856 44647', email: contact.email, address: 'Old Mill Road, Lot 11 Orchid Villa, Pereybere' },
];

import { reviews } from '../content/lists/testimonials.json';

/** Client reviews, word for word. size sets shorter reviews in bigger type, so the cards fill evenly. */
export const testimonials = reviews.map((review) => ({
  ...review, size: review.review.length > 370 ? 'small' : review.review.length > 280 ? 'medium' : 'large',
}));

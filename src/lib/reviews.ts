import reviewsData from '../data/reviews.json';
import type { Review } from '../types/contentTypes';

// Reviews imported from the original site (see `src/data/reviews.json`), newest first.
// This is the seed for the D1 reviews table; until the backend exists the pages are built from this file.
export const REVIEWS: Review[] = [...(reviewsData as Review[])].sort((firstReview, secondReview) =>
  secondReview.date.localeCompare(firstReview.date),
);

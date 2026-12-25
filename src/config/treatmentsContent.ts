import { HOME_CAROUSEL_SLIDES } from '../lib/homeCarouselSlides';
import type { Treatment } from '../types/siteTypes';

// Page copy taken verbatim from the original page (https://www.time-for-you.be/index.php/behandelingen).
export const TREATMENTS_CONTENT = {
  pageHeading: 'Behandelingen',
  subheading: 'Ontdek onze behandelingen',
  readMoreLabel: 'Lees meer',
  priceLabel: 'Prijs',
};

// Fixed banner: the first home carousel photo (first by file name), so it follows the carousel folder.
// Undefined while the carousel folder is empty; the page then shows no banner.
const FIRST_CAROUSEL_SLIDE = HOME_CAROUSEL_SLIDES[0];

export const TREATMENTS_BANNER = FIRST_CAROUSEL_SLIDE && {
  image: FIRST_CAROUSEL_SLIDE.image,
  altText: FIRST_CAROUSEL_SLIDE.altText,
  // Keeps the head and the massaging hands in view when the photo is cropped to the banner strip
  focus: '50% 30%',
};

// The treatment cards, in the order and with the wording of the original page. Prices come from the original
// price list (https://www.time-for-you.be/prijzen, desktop version), which no longer has a page of its own.
// Photos live in `src/assets/images/behandelingen/` under `imageFileName`.
export const TREATMENTS: Treatment[] = [
  {
    title: 'Ontspanningsmassage',
    summary: 'Even ontspannen met warme olie.',
    priceInCents: 9000,
    detailSlug: 'ontspanningsmassage',
    imageFileName: '01-relaxation-massage.jpg',
    imageAltText: 'Ontspanningsmassage met warme olie',
  },
  {
    title: 'Zwangerschapsmassage',
    summary: 'Lomi style',
    priceInCents: 12000,
    detailSlug: 'zwangerschapsmassage',
    imageFileName: '02-pregnancy-massage.jpg',
    imageAltText: 'Zwangerschapsmassage',
  },
  {
    title: 'Lomi Lomi',
    summary: 'Hawaïaanse massage',
    priceInCents: 12500,
    detailSlug: 'lomi-lomi',
    imageFileName: '03-lomi-lomi.jpg',
    imageAltText: 'Hawaïaanse Lomi Lomi-massage',
  },
  {
    title: 'De-armouring',
    summary: 'De-armouring',
    priceInCents: 18000,
    detailSlug: 'de-armouring',
    imageFileName: '04-de-armouring.jpg',
    imageAltText: 'De-armouring-sessie',
  },
  {
    title: 'Kashmiri tantra',
    summary: 'Kashmiri',
    priceInCents: 18000,
    detailSlug: 'kashmiri-tantra',
    imageFileName: '05-kashmiri-tantra.jpg',
    imageAltText: 'Kashmiri tantra-massage',
  },
  {
    title: 'Tantra massage',
    summary: 'Tantrische massage',
    priceInCents: 18000,
    detailSlug: 'tantra-massage',
    imageFileName: '06-tantra-massage.jpg',
    imageAltText: 'Tantrische massage',
  },
  {
    title: 'Ademsessie',
    summary: 'Trauma releasend',
    priceInCents: 12000,
    imageFileName: '07-breathing-session.jpg',
    imageAltText: 'Ademsessie',
  },
  {
    title: 'Knuffelsessie',
    summary: 'Verbindend',
    priceInCents: 6000,
    detailSlug: 'knuffelsessie',
    imageFileName: '08-cuddle-session.png',
    imageAltText: 'Knuffelsessie',
  },
];

// Card photo: fills the whole card (portrait, 4:5). Rendered at 2x the widest card for sharp rendering.
export const TREATMENT_CARD_IMAGE = {
  width: 720,
  height: 900,
};

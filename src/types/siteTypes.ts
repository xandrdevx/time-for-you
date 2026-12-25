import type { ImageMetadata } from 'astro';

export interface NavigationItem {
  label: string;
  path: string;
}

export interface CarouselSlide {
  image: ImageMetadata;
  altText: string;
}

export interface Treatment {
  title: string;
  summary: string;
  priceInCents: number;
  // File name in `src/assets/images/behandelingen/`; the card renders without a photo while the file is missing
  imageFileName: string;
  imageAltText: string;
  // Slug of the treatment's own page in `src/data/treatmentPages.json`; without one "Lees meer" goes to the
  // contact page (on the original site Ademsessie has no page of its own either)
  detailSlug?: string;
}

export interface TreatmentCard extends Treatment {
  image?: ImageMetadata;
  readMorePath: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface ContactDetails {
  location: string;
  streetAddress: string;
  postalCodeAndCity: string;
  phone: string;
  phoneSpaced: string;
  phoneLink: string;
  email: string;
}

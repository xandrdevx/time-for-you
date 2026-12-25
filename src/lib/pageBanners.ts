import type { ImageMetadata } from 'astro';
import { PAGE_BANNER_PHOTOS, type PageBannerKey } from '../config/pageBannerConfig';
import { HOME_CAROUSEL_SLIDES } from './homeCarouselSlides';

export interface PageBannerPhoto {
  image: ImageMetadata;
  altText: string;
  focus?: string;
}

/**
 * Banner photo for a page: one of the home carousel photos, picked by the page's configured slide number.
 * The number wraps around, so removing carousel photos never breaks a page. Undefined while the carousel
 * folder is empty; the page then shows no banner.
 */
export function getPageBanner(pageKey: PageBannerKey): PageBannerPhoto | undefined {
  if (HOME_CAROUSEL_SLIDES.length === 0) {
    return undefined;
  }
  const { slideNumber, focus } = PAGE_BANNER_PHOTOS[pageKey];
  const slide = HOME_CAROUSEL_SLIDES[(slideNumber - 1) % HOME_CAROUSEL_SLIDES.length];
  return { image: slide.image, altText: slide.altText, focus };
}

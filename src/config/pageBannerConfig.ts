// Which home carousel photo (1 = first by file name) each page shows as its banner under the navbar, and
// which part of the photo stays in view when it is cropped to the banner strip (CSS object-position).
export const PAGE_BANNER_PHOTOS = {
  treatmentDetail: { slideNumber: 1, focus: '50% 30%' },
  contact: { slideNumber: 5, focus: '50% 40%' },
  shop: { slideNumber: 3, focus: '50% 50%' },
  giftVoucher: { slideNumber: 3, focus: '50% 50%' },
  reviews: { slideNumber: 4, focus: '50% 40%' },
  faq: { slideNumber: 2, focus: '50% 40%' },
} as const;

export type PageBannerKey = keyof typeof PAGE_BANNER_PHOTOS;

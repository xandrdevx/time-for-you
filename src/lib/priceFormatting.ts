import { SITE_CURRENCY, SITE_LOCALE } from '../config/siteConfig';

const CENTS_PER_EURO = 100;

const priceWithCentsFormatter = new Intl.NumberFormat(SITE_LOCALE, {
  style: 'currency',
  currency: SITE_CURRENCY,
});

const wholeEuroFormatter = new Intl.NumberFormat(SITE_LOCALE, {
  style: 'currency',
  currency: SITE_CURRENCY,
  maximumFractionDigits: 0,
});

/** Formats an amount in cents, e.g. 1350 -> "€ 13,50". */
export function formatPrice(priceInCents: number): string {
  return priceWithCentsFormatter.format(priceInCents / CENTS_PER_EURO);
}

/** Formats an amount in cents without decimals when it is a whole number of euros, e.g. 9000 -> "€ 90". */
export function formatRoundPrice(priceInCents: number): string {
  const isWholeEuroAmount = priceInCents % CENTS_PER_EURO === 0;
  return isWholeEuroAmount
    ? wholeEuroFormatter.format(priceInCents / CENTS_PER_EURO)
    : formatPrice(priceInCents);
}

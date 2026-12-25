import { SITE_LOCALE } from '../config/siteConfig';

const longDateFormatter = new Intl.DateTimeFormat(SITE_LOCALE, {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** Formats an ISO date (yyyy-mm-dd) as e.g. "5 augustus 2026". */
export function formatLongDate(isoDate: string): string {
  return longDateFormatter.format(new Date(isoDate));
}

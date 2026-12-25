import { CONTACT_DETAILS } from '../config/siteConfig';
import { buildSitePath } from './sitePaths';

// Placeholder used in the content data where the original site printed its (script-protected) e-mail address.
const CONTACT_EMAIL_PLACEHOLDER = '{{CONTACT_EMAIL}}';
const INTERNAL_LINK_PATTERN = /href="(\/[^"]*)"/g;

/** Prepares an inline HTML string from the content data for rendering: site base on links, e-mail filled in. */
export function prepareContentHtml(html: string): string {
  const emailLink = `<a href="mailto:${CONTACT_DETAILS.email}">${CONTACT_DETAILS.email}</a>`;
  return html
    .replace(INTERNAL_LINK_PATTERN, (_match, path: string) => `href="${buildSitePath(path)}"`)
    .replaceAll(CONTACT_EMAIL_PLACEHOLDER, emailLink);
}

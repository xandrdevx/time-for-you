import { BACKOFFICE_PATH, BACKOFFICE_SHOP_SEGMENT, BACKOFFICE_TEXTS_SEGMENT } from '../../config/backofficeConfig';

export const BACKOFFICE_SHOP_PATH = `${BACKOFFICE_PATH}/${BACKOFFICE_SHOP_SEGMENT}`;

export function buildBackofficeSectionPath(sectionSlug: string): string {
  return `${BACKOFFICE_PATH}/${BACKOFFICE_TEXTS_SEGMENT}/${sectionSlug}`;
}

/** True for the backoffice itself and everything below it (`sitePath` is the path without the site base). */
export function isBackofficePath(sitePath: string): boolean {
  return sitePath === BACKOFFICE_PATH || sitePath.startsWith(`${BACKOFFICE_PATH}/`);
}

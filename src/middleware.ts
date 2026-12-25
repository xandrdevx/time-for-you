import { defineMiddleware } from 'astro:middleware';
import { BACKOFFICE_CONTENT } from './config/backofficeConfig';
import { findAuthenticatedUser } from './lib/backoffice/accessAuthentication';
import { ACCESS_SETTINGS, SITE_DATABASE } from './lib/backoffice/backofficeEnvironment';
import { isBackofficePath } from './lib/backoffice/backofficePaths';
import { applyStoredContent } from './lib/editableContent/storedContent';
import { stripSiteBase } from './lib/sitePaths';

const HTTP_STATUS_FORBIDDEN = 403;

export const onRequest = defineMiddleware(async (context, next) => {
  // The backoffice needs a valid Cloudflare Access login. Local development has no Access in front of it.
  const needsLogin = isBackofficePath(stripSiteBase(context.url.pathname)) && !import.meta.env.DEV;
  if (needsLogin) {
    const authenticatedUser = await findAuthenticatedUser(context.request, ACCESS_SETTINGS);
    if (authenticatedUser === undefined) {
      return new Response(BACKOFFICE_CONTENT.accessDeniedMessage, { status: HTTP_STATUS_FORBIDDEN });
    }
  }

  // Every page shows the texts and prices saved in the backoffice: when it is prerendered at build time
  // (public pages) as well as when it is rendered on demand (backoffice).
  await applyStoredContent(SITE_DATABASE);
  return next();
});

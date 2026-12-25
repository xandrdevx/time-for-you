import { env } from 'cloudflare:workers';
import type { AccessSettings } from './accessAuthentication';

// Optional settings of the deployed Worker (set as variables/secrets in the Cloudflare dashboard):
// ACCESS_TEAM_DOMAIN and ACCESS_APPLICATION_AUDIENCE for the login, DEPLOY_HOOK_URL for the rebuild.
interface BackofficeVariables {
  ACCESS_TEAM_DOMAIN?: string;
  ACCESS_APPLICATION_AUDIENCE?: string;
  DEPLOY_HOOK_URL?: string;
}

const backofficeVariables = env as unknown as BackofficeVariables;

export const SITE_DATABASE: D1Database = env.DATABASE;

export const ACCESS_SETTINGS: AccessSettings = {
  teamDomain: backofficeVariables.ACCESS_TEAM_DOMAIN,
  applicationAudience: backofficeVariables.ACCESS_APPLICATION_AUDIENCE,
};

export const DEPLOY_HOOK_URL = backofficeVariables.DEPLOY_HOOK_URL;

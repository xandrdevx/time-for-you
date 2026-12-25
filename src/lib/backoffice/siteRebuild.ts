/**
 * Asks Cloudflare to build and publish the site again, so the prerendered public pages pick up what was
 * just saved. Does nothing while no deploy hook is configured (local development).
 * Returns true when a rebuild was requested.
 */
export async function requestSiteRebuild(deployHookUrl: string | undefined): Promise<boolean> {
  if (!deployHookUrl) {
    return false;
  }
  const response = await fetch(deployHookUrl, { method: 'POST' });
  return response.ok;
}

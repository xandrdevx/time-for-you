// The backoffice is protected by Cloudflare Access: Cloudflare shows its login page in front of /admin and
// adds a signed token (JWT) to every request that passed it. This module checks that token, so the
// backoffice stays closed when Access is missing or misconfigured.

const ACCESS_TOKEN_HEADER = 'Cf-Access-Jwt-Assertion';
const ACCESS_CERTIFICATES_PATH = '/cdn-cgi/access/certs';
const TOKEN_PART_COUNT = 3;
const MILLISECONDS_PER_SECOND = 1000;
const SIGNATURE_ALGORITHM = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' };

export interface AccessSettings {
  // e.g. "https://my-team.cloudflareaccess.com"
  teamDomain: string | undefined;
  // "Application Audience (AUD) Tag" of the Access application that protects the backoffice
  applicationAudience: string | undefined;
}

interface AccessTokenHeader {
  kid: string;
}

interface AccessTokenPayload {
  aud: string[] | string;
  exp: number;
  iss: string;
  email?: string;
}

interface AccessSigningKey extends JsonWebKey {
  kid: string;
}

function decodeBase64Url(encodedText: string): Uint8Array {
  const base64Text = encodedText.replaceAll('-', '+').replaceAll('_', '/');
  return Uint8Array.from(atob(base64Text), (character) => character.charCodeAt(0));
}

function decodeJsonPart<DecodedPart>(encodedPart: string): DecodedPart {
  return JSON.parse(new TextDecoder().decode(decodeBase64Url(encodedPart))) as DecodedPart;
}

async function fetchSigningKeys(teamDomain: string): Promise<AccessSigningKey[]> {
  const response = await fetch(`${teamDomain}${ACCESS_CERTIFICATES_PATH}`);
  if (!response.ok) {
    return [];
  }
  const { keys } = (await response.json()) as { keys: AccessSigningKey[] };
  return keys;
}

/**
 * Returns the e-mail address of the signed-in backoffice user, or undefined when the request carries no
 * valid Cloudflare Access token (also when the Access settings are not configured).
 */
export async function findAuthenticatedUser(request: Request, settings: AccessSettings): Promise<string | undefined> {
  const { teamDomain, applicationAudience } = settings;
  const token = request.headers.get(ACCESS_TOKEN_HEADER);
  if (!teamDomain || !applicationAudience || !token) {
    return undefined;
  }

  const tokenParts = token.split('.');
  if (tokenParts.length !== TOKEN_PART_COUNT) {
    return undefined;
  }
  const [encodedHeader, encodedPayload, encodedSignature] = tokenParts;

  try {
    const header = decodeJsonPart<AccessTokenHeader>(encodedHeader);
    const payload = decodeJsonPart<AccessTokenPayload>(encodedPayload);

    const signingKey = (await fetchSigningKeys(teamDomain)).find((key) => key.kid === header.kid);
    if (!signingKey) {
      return undefined;
    }
    const publicKey = await crypto.subtle.importKey('jwk', signingKey, SIGNATURE_ALGORITHM, false, ['verify']);
    const hasValidSignature = await crypto.subtle.verify(
      SIGNATURE_ALGORITHM,
      publicKey,
      decodeBase64Url(encodedSignature),
      new TextEncoder().encode(`${encodedHeader}.${encodedPayload}`),
    );

    const audiences = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
    const isExpired = payload.exp * MILLISECONDS_PER_SECOND <= Date.now();
    const isForThisApplication = audiences.includes(applicationAudience) && payload.iss === teamDomain;

    return hasValidSignature && !isExpired && isForThisApplication ? (payload.email ?? '') : undefined;
  } catch {
    // A malformed token is treated the same as no token
    return undefined;
  }
}

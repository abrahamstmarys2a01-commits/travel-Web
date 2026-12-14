export const ADMIN_COOKIE_NAME = 'ss_admin_session';
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function getSecretString() {
  const secret = process.env.ADMIN_JWT_SECRET?.trim();
  if (!secret) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('ADMIN_JWT_SECRET environment variable is required in production.');
    }
    return 'ss-holidays-local-dev-secret-change-me';
  }
  return secret;
}

async function getHmacKey(usage) {
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(getSecretString()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    [usage]
  );
}

function toBase64Url(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(str) {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(str.length / 4) * 4, '=');
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export async function createAdminToken(email) {
  const now = Math.floor(Date.now() / 1000);
  const header = toBase64Url(encoder.encode(JSON.stringify({ alg: 'HS256', typ: 'JWT' })));
  const payload = toBase64Url(
    encoder.encode(
      JSON.stringify({
        email,
        role: 'admin',
        iat: now,
        exp: now + SESSION_MAX_AGE_SECONDS,
      })
    )
  );
  const signingInput = `${header}.${payload}`;
  const key = await getHmacKey('sign');
  const sigBuffer = await crypto.subtle.sign('HMAC', key, encoder.encode(signingInput));
  const signature = toBase64Url(new Uint8Array(sigBuffer));
  return `${signingInput}.${signature}`;
}

export async function verifyAdminToken(token) {
  if (!token || typeof token !== 'string') return null;
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const [header, payload, signature] = parts;
    const signingInput = `${header}.${payload}`;

    const key = await getHmacKey('verify');
    const valid = await crypto.subtle.verify(
      'HMAC',
      key,
      fromBase64Url(signature),
      encoder.encode(signingInput)
    );
    if (!valid) return null;

    const decoded = JSON.parse(decoder.decode(fromBase64Url(payload)));
    const now = Math.floor(Date.now() / 1000);
    if (decoded?.role !== 'admin' || !decoded?.exp || decoded.exp < now) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

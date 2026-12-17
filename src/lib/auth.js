import { cookies } from 'next/headers';
import {
  ADMIN_COOKIE_NAME,
  SESSION_MAX_AGE_SECONDS,
  createAdminToken,
  verifyAdminToken,
} from './token';

export { ADMIN_COOKIE_NAME, createAdminToken, verifyAdminToken };

const DEFAULT_ADMIN_EMAIL = 'sstravels3636@gmail.com';
const DEFAULT_ADMIN_PASSWORD = 'SSholidays@123';

export function verifyAdminCredentials(email, password) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const normalizedPassword = String(password || '').trim();

  if (!normalizedEmail || !normalizedPassword) {
    return false;
  }

  const configuredEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const configuredPassword = process.env.ADMIN_PASSWORD?.trim();

  const matchesConfigured = Boolean(
    configuredEmail &&
      configuredPassword &&
      normalizedEmail === configuredEmail &&
      normalizedPassword === configuredPassword
  );

  const matchesPrimary =
    normalizedEmail === DEFAULT_ADMIN_EMAIL.toLowerCase() &&
    normalizedPassword === DEFAULT_ADMIN_PASSWORD;

  return matchesConfigured || matchesPrimary;
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminToken(token);
}

function isHttpsRequest(request) {
  if (!request) {
    return process.env.NODE_ENV === 'production';
  }
  const forwardedProto = request.headers?.get?.('x-forwarded-proto');
  if (forwardedProto) {
    return forwardedProto.split(',')[0].trim().toLowerCase() === 'https';
  }
  return request.nextUrl?.protocol === 'https:' || Boolean(request.url?.startsWith('https://'));
}

export function getSessionCookieOptions(request) {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttpsRequest(request),
    path: '/',
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}

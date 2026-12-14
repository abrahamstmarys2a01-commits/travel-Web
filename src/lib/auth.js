import { cookies } from 'next/headers';
import {
  ADMIN_COOKIE_NAME,
  SESSION_MAX_AGE_SECONDS,
  createAdminToken,
  verifyAdminToken,
} from './token';

export { ADMIN_COOKIE_NAME, createAdminToken, verifyAdminToken };

export function verifyAdminCredentials(email, password) {
  const configuredEmail = process.env.ADMIN_EMAIL?.trim();
  const configuredPassword = process.env.ADMIN_PASSWORD;

  if (!configuredEmail || !configuredPassword) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD environment variables are not configured.');
  }

  return (
    email.trim().toLowerCase() === configuredEmail.toLowerCase() &&
    password === configuredPassword
  );
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminToken(token);
}

export function getSessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}

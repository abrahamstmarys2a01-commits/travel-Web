import { NextResponse } from 'next/server';
import { ADMIN_COOKIE_NAME, getSessionCookieOptions } from '../../../../lib/auth';

export async function POST(request) {
  const response = NextResponse.json(
    { ok: true },
    { headers: { 'Cache-Control': 'no-store' } }
  );
  response.cookies.set(ADMIN_COOKIE_NAME, '', {
    ...getSessionCookieOptions(request),
    maxAge: 0,
    expires: new Date(0),
  });
  return response;
}

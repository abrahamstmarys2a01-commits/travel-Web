import { NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  createAdminToken,
  getSessionCookieOptions,
  verifyAdminCredentials,
} from '../../../../lib/auth';

export async function POST(request) {
  try {
    const body = await request.json();
    const email = String(body.email || '').trim();
    const password = String(body.password || '').trim();

    if (!email || !password) {
      return NextResponse.json(
        { ok: false, error: 'Email and password are required.' },
        { status: 400 }
      );
    }

    const isValid = verifyAdminCredentials(email, password);
    if (!isValid) {
      return NextResponse.json(
        { ok: false, error: 'Invalid admin email or password.' },
        { status: 401 }
      );
    }

    const token = await createAdminToken(email);
    const response = NextResponse.json(
      { ok: true, email },
      { headers: { 'Cache-Control': 'no-store' } }
    );
    response.cookies.set(ADMIN_COOKIE_NAME, token, getSessionCookieOptions(request));
    return response;
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Unable to sign in.' },
      { status: 500 }
    );
  }
}

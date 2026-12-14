import { NextResponse } from 'next/server';
import { ADMIN_COOKIE_NAME, verifyAdminToken } from './lib/token';

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  if (pathname === '/api/admin/login' || pathname === '/api/admin/logout') {
    return NextResponse.next();
  }

  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const session = await verifyAdminToken(token);

  if (pathname === '/admin/login') {
    if (session) {
      const res = NextResponse.redirect(new URL('/admin', request.url));
      res.headers.set('Cache-Control', 'no-store');
      return res;
    }
    const res = NextResponse.next();
    res.headers.set('Cache-Control', 'no-store');
    return res;
  }

  if (pathname.startsWith('/api/admin')) {
    if (!session) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.next();
  }

  if (pathname.startsWith('/admin')) {
    if (!session) {
      const res = NextResponse.redirect(new URL('/admin/login', request.url));
      res.headers.set('Cache-Control', 'no-store');
      return res;
    }
    const res = NextResponse.next();
    res.headers.set('Cache-Control', 'no-store');
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*'],
};

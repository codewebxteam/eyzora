import { NextResponse } from 'next/server';
import { SESSION_COOKIE_NAME, verifySessionToken } from './lib/session';

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = verifySessionToken(token);

  if (pathname.startsWith('/admin')) {
    if (!session) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (session.role !== 'admin') {
      return NextResponse.redirect(new URL('/account', request.url));
    }
  }

  if (pathname.startsWith('/account') || pathname.startsWith('/checkout')) {
    if (!session) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  if (pathname.startsWith('/login')) {
    if (session) {
      const target = session.role === 'admin' ? '/admin' : '/account';
      return NextResponse.redirect(new URL(target, request.url));
    }
  }

  const response = NextResponse.next();
  response.headers.set('Cache-Control', 'no-store, private, must-revalidate');
  return response;
}

export const config = {
  matcher: ['/admin/:path*', '/account/:path*', '/checkout/:path*', '/login'],
};

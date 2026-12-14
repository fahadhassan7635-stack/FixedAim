import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const host = (req.headers.get('host') || '').toLowerCase();
  const isVercelPreview = host.endsWith('.vercel.app');

  const withRobotsHeader = (res: NextResponse) => {
    if (isVercelPreview) {
      res.headers.set('X-Robots-Tag', 'noindex, nofollow');
    }
    return res;
  };

  // Skip Next internals, API routes, and static files with extensions
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    /\.[a-zA-Z0-9]+$/.test(pathname)
  ) {
    return withRobotsHeader(NextResponse.next());
  }

  const parts = pathname.split('/');
  const maybeLocale = parts[1];

  // Redirect /en or /en/... to root /... (canonical English URLs)
  if (maybeLocale === 'en') {
    const rest = '/' + parts.slice(2).join('/');
    const url = req.nextUrl.clone();
    url.pathname = rest === '' ? '/' : rest;
    return withRobotsHeader(NextResponse.redirect(url, 301));
  }

  return withRobotsHeader(NextResponse.next());
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};

import { NextResponse, type NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  if (pathname !== '/') {
    return NextResponse.next();
  }

  const host = (request.headers.get('x-forwarded-host') || request.headers.get('host') || '').toLowerCase();
  const isPlatformDomain = host.startsWith('hvac.unykorn.ai');
  const forceHomeownerView = searchParams.get('view') === 'homeowner';
  const forcePlatformView = searchParams.get('mode') === 'platform';

  if ((isPlatformDomain && !forceHomeownerView) || forcePlatformView) {
    const url = request.nextUrl.clone();
    url.pathname = '/platform';
    if (url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.hostname === '::1') {
      url.protocol = 'http:';
    }
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/'],
};

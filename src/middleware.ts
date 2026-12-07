import { NextResponse, type NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  if (pathname !== '/') {
    return NextResponse.next();
  }

  const host = (request.headers.get('host') || '').toLowerCase();
  const isPlatformDomain = host.startsWith('hvac.unykorn.ai');
  const forceHomeownerView = searchParams.get('view') === 'homeowner';
  const forcePlatformView = searchParams.get('mode') === 'platform';

  if ((isPlatformDomain && !forceHomeownerView) || forcePlatformView) {
    const url = request.nextUrl.clone();
    url.pathname = '/platform';
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/'],
};

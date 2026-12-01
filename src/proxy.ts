import { NextResponse, type NextRequest } from 'next/server';
import { isProductsHost } from '@/lib/products/host';

/**
 * On the products subdomain every page path maps into /packages, so
 * packages.visionsdesign.co.uk/success serves /packages/success. The workshop
 * and team pages are not reachable there. Other hosts are untouched.
 */
export function proxy(req: NextRequest) {
  if (!isProductsHost(req.headers.get('x-forwarded-host') ?? req.headers.get('host'))) return NextResponse.next();
  const { pathname } = req.nextUrl;
  const url = req.nextUrl.clone();
  if (pathname === '/packages' || pathname.startsWith('/packages/')) {
    url.pathname = pathname.slice('/packages'.length) || '/';
    return NextResponse.redirect(url, 308);
  }
  url.pathname = pathname === '/' ? '/packages' : `/packages${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Pages only: never API routes (the Stripe webhook), build files or public assets
  matcher: ['/((?!api/|_next/|img/|favicon|icon|apple-icon|opengraph-image|robots|sitemap).*)'],
};

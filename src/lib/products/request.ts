// Request helpers for the products pages (server only)
import { headers } from 'next/headers';
import { isProductsHost } from './host';

/** Path prefix for links inside the products page: '' on the subdomain, '/packages' elsewhere */
export async function productsBase(): Promise<string> {
  const h = await headers();
  return isProductsHost(h.get('x-forwarded-host') ?? h.get('host')) ? '' : '/packages';
}

export async function requestOrigin(): Promise<string> {
  const h = await headers();
  return `${h.get('x-forwarded-proto') ?? 'http'}://${h.get('x-forwarded-host') ?? h.get('host')}`;
}

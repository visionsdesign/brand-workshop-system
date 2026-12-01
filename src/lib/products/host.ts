// The products page is served on its own subdomain from this same app.
// packages.visionsdesign.co.uk/  →  /packages  (see src/proxy.ts)
// It also works at /packages on any host, which is handy locally.

/** Any packages.* host, or exactly PRODUCTS_HOST when that is set */
export function isProductsHost(host: string | null | undefined): boolean {
  if (!host) return false;
  const h = host.split(':')[0].toLowerCase();
  const configured = process.env.PRODUCTS_HOST?.toLowerCase();
  return configured ? h === configured : h.startsWith('packages.');
}

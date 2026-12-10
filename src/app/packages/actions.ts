'use server';

import { redirect } from 'next/navigation';
import { findPackage, onSale } from '@/lib/products/catalogue';
import { findBundle } from '@/lib/products/bundles';
import { createBundleCheckout, createProductCheckout, productsCanBuy } from '@/lib/products/checkout';
import { productsBase, requestOrigin } from '@/lib/products/request';
import { findPartner } from '@/lib/products/partners';

export interface BuyState {
  error?: string;
}

/** A Buy button: open Stripe Checkout for that package or bundle. Stripe collects the client's details. */
export async function buyPackage(_prev: BuyState | undefined, form: FormData): Promise<BuyState> {
  const id = String(form.get('package') ?? '');
  const pkg = findPackage(id);
  const bundle = pkg ? null : findBundle(id);
  if ((!pkg && !bundle) || (pkg && !onSale(pkg))) return { error: 'That package is no longer available.' };
  // Bought from the partner page: needs a partner code that still works
  const partnerCode = String(form.get('partner') ?? '');
  const partner = partnerCode ? findPartner(partnerCode) : null;
  if (partnerCode && (!partner || !pkg)) return { error: 'That partner code is not valid. Please check it with your partner.' };
  if (!productsCanBuy()) return { error: 'Online purchase is not open yet. Please get in touch.' };
  let url: string;
  try {
    const origin = await requestOrigin();
    const base = await productsBase();
    url = pkg ? await createProductCheckout(pkg, origin, base, partner) : await createBundleCheckout(bundle!, origin, base);
  } catch (err) {
    console.error('product checkout failed', err);
    return { error: 'We could not open the payment page. Please try again in a moment.' };
  }
  redirect(url);
}

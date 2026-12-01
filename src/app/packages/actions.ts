'use server';

import { redirect } from 'next/navigation';
import { findPackage } from '@/lib/products/catalogue';
import { createProductCheckout, productsCanBuy } from '@/lib/products/checkout';
import { productsBase, requestOrigin } from '@/lib/products/request';

export interface BuyState {
  error?: string;
}

/** A Buy button: open Stripe Checkout for that package. Stripe collects the client's details. */
export async function buyPackage(_prev: BuyState | undefined, form: FormData): Promise<BuyState> {
  const pkg = findPackage(String(form.get('package') ?? ''));
  if (!pkg) return { error: 'That package is no longer available.' };
  if (!productsCanBuy()) return { error: 'Online purchase is not open yet. Please get in touch.' };
  let url: string;
  try {
    url = await createProductCheckout(pkg, await requestOrigin(), await productsBase());
  } catch (err) {
    console.error('product checkout failed', err);
    return { error: 'We could not open the payment page. Please try again in a moment.' };
  }
  redirect(url);
}

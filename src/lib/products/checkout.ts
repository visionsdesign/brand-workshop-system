// Stripe Checkout for the products page.
//   Growth, Hosting   → a monthly subscription (12-month minimum in the T&Cs)
//   Web, Video, Brand → a one-off payment of the 25% deposit; the balance is invoiced later
// Payment methods come from the Stripe dashboard, so Bacs Direct Debit appears
// at checkout as soon as it is switched on there (Settings → Payment methods).
import type Stripe from 'stripe';
import { stripe, vatRateId } from '@/lib/portal/payments';
import {
  balancePence,
  categoryOf,
  depositPence,
  DEPOSIT_PERCENT,
  gbp,
  MIN_TERM_MONTHS,
  type Package,
} from './catalogue';

/** The page sells online when Stripe is configured; without it the Buy buttons say "coming soon" */
export const productsCanBuy = () => Boolean(process.env.STRIPE_SECRET_KEY);

/** Optional link to the T&Cs, shown at checkout */
const termsUrl = () => process.env.PRODUCTS_TERMS_URL || '';
/**
 * Stripe's own "I agree to the terms" tick box. Needs a Terms of Service URL
 * saved in Stripe (Settings → Public details) first, or Checkout refuses to open.
 */
const requireTerms = () => process.env.PRODUCTS_REQUIRE_TERMS === 'true';

export function billingNote(p: Package): string {
  return categoryOf(p).billing === 'monthly'
    ? `+ VAT, ${MIN_TERM_MONTHS}-month minimum`
    : `+ VAT. ${gbp(depositPence(p))} deposit today`;
}

export async function createProductCheckout(p: Package, origin: string, base: string): Promise<string> {
  const cat = categoryOf(p);
  const monthly = cat.billing === 'monthly';
  const name = `${cat.name}: ${p.name}`;
  const metadata: Stripe.MetadataParam = {
    source: 'products',
    package: p.id,
    billing: cat.billing,
    totalPence: String(p.pricePence),
    ...(monthly ? {} : { depositPence: String(depositPence(p)), balancePence: String(balancePence(p)) }),
  };
  const terms = termsUrl();
  const submitMessage = monthly
    ? `${gbp(p.pricePence)} + VAT a month on a ${MIN_TERM_MONTHS}-month minimum term, then monthly.`
    : `This is the ${DEPOSIT_PERCENT}% deposit that books your project. We'll invoice the balance (${gbp(balancePence(p))} + VAT before any discount) later.`;

  const common: Stripe.Checkout.SessionCreateParams = {
    billing_address_collection: 'required',
    // Codes are made in Stripe: Product catalogue → Coupons, then add a customer-facing promotion code
    allow_promotion_codes: true,
    tax_id_collection: { enabled: true },
    custom_fields: [
      { key: 'company', label: { type: 'custom', custom: 'Company or business name' }, type: 'text', text: { maximum_length: 120 } },
    ],
    custom_text: {
      submit: { message: submitMessage },
      ...(terms && requireTerms()
        ? { terms_of_service_acceptance: { message: `I agree to the [Visions Design terms](${terms}).` } }
        : {}),
    },
    ...(requireTerms() ? { consent_collection: { terms_of_service: 'required' as const } } : {}),
    metadata,
    success_url: `${origin}${base}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}${base}/?cancelled=${p.id}#${p.id}`,
  };

  const taxRate = await vatRateId(false);
  const session = monthly
    ? await stripe().checkout.sessions.create({
        ...common,
        mode: 'subscription',
        line_items: [
          {
            quantity: 1,
            tax_rates: [taxRate],
            price_data: {
              currency: 'gbp',
              unit_amount: p.pricePence,
              recurring: { interval: 'month' },
              product_data: { name, description: p.summary },
            },
          },
        ],
        subscription_data: { description: `${name}, ${MIN_TERM_MONTHS}-month minimum term`, metadata },
      })
    : await stripe().checkout.sessions.create({
        ...common,
        mode: 'payment',
        customer_creation: 'always', // the balance is invoiced to the same customer later
        line_items: [
          {
            quantity: 1,
            tax_rates: [taxRate],
            price_data: {
              currency: 'gbp',
              unit_amount: depositPence(p),
              product_data: {
                name: `${name} (${DEPOSIT_PERCENT}% deposit)`,
                description: `Deposit on a ${gbp(p.pricePence)} + VAT project. ${p.summary}`,
              },
            },
          },
        ],
        payment_intent_data: { description: `${name} deposit`, metadata },
        invoice_creation: { enabled: true, invoice_data: { description: `${name}: ${DEPOSIT_PERCENT}% deposit`, metadata } },
      });

  if (!session.url) throw new Error('Stripe did not return a checkout URL');
  return session.url;
}

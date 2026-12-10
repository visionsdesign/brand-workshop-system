// Stripe Checkout for the products page.
//   Growth, Hosting, Retainers → a monthly subscription (12-month minimum, 3 for Retainers)
//   Web, Video, Brand, Culture → a one-off payment of the 25% deposit; the balance is invoiced later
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
  minTerm,
  type Package,
} from './catalogue';
import {
  bundleBalancePence,
  bundleDepositPence,
  bundleMonthly,
  bundleMonthlyPence,
  bundleProjects,
  bundleTitle,
  type Bundle,
} from './bundles';
import { partnerCouponId, partnerPackage, type Partner } from './partners';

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
    ? `+ VAT, ${minTerm(p)}-month minimum`
    : `+ VAT. ${gbp(depositPence(p))} deposit today`;
}

export async function createProductCheckout(
  listed: Package,
  origin: string,
  base: string,
  partner?: Partner | null,
): Promise<string> {
  // From the partner page: charge the partner list price, less the partner discount
  const p = partner ? partnerPackage(listed) : listed;
  const cat = categoryOf(p);
  const monthly = cat.billing === 'monthly';
  const name = `${cat.name}: ${p.name}`;
  const metadata: Stripe.MetadataParam = {
    source: 'products',
    package: p.id,
    billing: cat.billing,
    totalPence: String(p.pricePence),
    ...(monthly ? {} : { depositPence: String(depositPence(p)), balancePence: String(balancePence(p)) }),
    ...(partner ? { partner: partner.code, partnerName: partner.name } : {}),
  };
  const submitMessage = monthly
    ? `${gbp(p.pricePence)} + VAT a month on a ${minTerm(p)}-month minimum term, then monthly.`
    : `This is the ${DEPOSIT_PERCENT}% deposit that books your project. We'll invoice the balance (${gbp(balancePence(p))} + VAT before any discount) later.`;

  const common = commonParams({
    metadata,
    submitMessage,
    origin,
    base,
    cancelPath: partner ? `partner?code=${encodeURIComponent(partner.code)}&cancelled=${p.id}` : p.id,
    coupon: partner ? await partnerCouponId() : undefined,
  });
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
        subscription_data: { description: `${name}, ${minTerm(p)}-month minimum term`, metadata },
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

/**
 * A bundle in one checkout: the deposit on the projects is charged today, and
 * the monthly plans are set up on a free period so the first monthly payment
 * comes around launch. Stored as a project purchase (deposit + balance).
 */
export async function createBundleCheckout(b: Bundle, origin: string, base: string): Promise<string> {
  const title = bundleTitle(b);
  const monthly = bundleMonthly(b);
  const projects = bundleProjects(b);
  const metadata: Stripe.MetadataParam = {
    source: 'products',
    package: b.id,
    bundle: 'true',
    billing: 'project',
    totalPence: String(b.projectPricePence),
    depositPence: String(bundleDepositPence(b)),
    balancePence: String(bundleBalancePence(b)),
    monthlyPence: String(bundleMonthlyPence(b)),
    monthlyStartDays: String(b.monthlyStartDays),
  };
  const submitMessage =
    `Today: the ${DEPOSIT_PERCENT}% deposit on the ${gbp(b.projectPricePence)} + VAT projects. ` +
    `Monthly plans (${gbp(bundleMonthlyPence(b))} + VAT) start after ${b.monthlyStartDays} days, around launch, on a ${MIN_TERM_MONTHS}-month minimum. ` +
    `We'll invoice the ${gbp(bundleBalancePence(b))} + VAT balance later.`;
  const taxRate = await vatRateId(false);
  const session = await stripe().checkout.sessions.create({
    ...commonParams({ metadata, submitMessage, origin, base, cancelPath: b.id }),
    mode: 'subscription',
    line_items: [
      {
        quantity: 1,
        tax_rates: [taxRate],
        price_data: {
          currency: 'gbp',
          unit_amount: bundleDepositPence(b),
          product_data: {
            name: `${title}: ${DEPOSIT_PERCENT}% deposit`,
            description: `Deposit on ${projects.map((p) => `${p.name} (${categoryOf(p).name})`).join(', ')}, ${gbp(b.projectPricePence)} + VAT in total.`,
          },
        },
      },
      ...monthly.map((p) => ({
        quantity: 1,
        tax_rates: [taxRate],
        price_data: {
          currency: 'gbp' as const,
          unit_amount: p.pricePence,
          recurring: { interval: 'month' as const },
          product_data: { name: `${categoryOf(p).name}: ${p.name}`, description: `Part of the ${title}. ${p.summary}` },
        },
      })),
    ],
    subscription_data: {
      description: `${title}: monthly plans, ${MIN_TERM_MONTHS}-month minimum term`,
      trial_period_days: b.monthlyStartDays,
      metadata,
    },
  });
  if (!session.url) throw new Error('Stripe did not return a checkout URL');
  return session.url;
}

function commonParams(o: {
  metadata: Stripe.MetadataParam;
  submitMessage: string;
  origin: string;
  base: string;
  cancelPath: string;
  /** Applied by us (partner checkouts). Stripe allows either this or the client's own code, not both. */
  coupon?: string;
}): Stripe.Checkout.SessionCreateParams {
  const terms = termsUrl();
  return {
    billing_address_collection: 'required',
    // Codes are made in Stripe: Product catalogue → Coupons, then add a customer-facing promotion code
    ...(o.coupon ? { discounts: [{ coupon: o.coupon }] } : { allow_promotion_codes: true }),
    tax_id_collection: { enabled: true },
    custom_fields: [
      { key: 'company', label: { type: 'custom', custom: 'Company or business name' }, type: 'text', text: { maximum_length: 120 } },
    ],
    custom_text: {
      submit: { message: o.submitMessage },
      ...(terms && requireTerms()
        ? { terms_of_service_acceptance: { message: `I agree to the [Visions Design terms](${terms}).` } }
        : {}),
    },
    ...(requireTerms() ? { consent_collection: { terms_of_service: 'required' as const } } : {}),
    metadata: o.metadata,
    success_url: `${o.origin}${o.base}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${o.origin}${o.base}/${o.cancelPath}${o.cancelPath.includes('?') ? '' : '?cancelled=1'}`,
  };
}

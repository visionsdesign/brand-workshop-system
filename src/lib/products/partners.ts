// Partner pricing for /partner: every package is listed 25% above the normal
// price. Each partner has their own code that takes 10% off for their clients,
// and the partner earns 10% of what the client pays once the job converts.
// So a client with a code pays about 12.5% over the normal price, and the
// partner's 10% comes out of that.
//
// The discount is a Stripe coupon with no customer-facing promotion code, so
// it can only be applied by our checkout on the partner page. Typing a partner
// code into Stripe's own "Add promotion code" box anywhere else does nothing.
import { DEPOSIT_PERCENT, type Package } from './catalogue';
import { stripe } from '@/lib/portal/payments';

export const PARTNER_MARKUP_PERCENT = 25;
export const PARTNER_DISCOUNT_PERCENT = 10;
/** The partner's reward: this share of what the client pays (ex VAT, after the discount) */
export const PARTNER_REWARD_PERCENT = 10;
/** Monthly plans: the reward is paid on this many months of payments */
export const PARTNER_REWARD_MONTHS = 12;
/** The Stripe coupon behind every partner code. Made on first use if it isn't there yet. */
const COUPON_ID = `visions-partner-${PARTNER_DISCOUNT_PERCENT}`;

export interface Partner {
  /** What the partner gives their clients, e.g. "OSEYO". Letters and numbers only. */
  code: string;
  /** Shown to the client ("Your code from Oseyo") and in the Slack purchase message */
  name: string;
  /** Works on a local dev server only */
  testOnly?: boolean;
}

/** Add a partner here and redeploy. Keep codes stable once given out. */
export const PARTNERS: Partner[] = [
  { code: 'KATHRYN10', name: 'Kathryn' },
  { code: 'TESTPARTNER', name: 'Test Partner', testOnly: true },
];

export function findPartner(code: string | null | undefined): Partner | null {
  const c = (code ?? '').trim().toUpperCase();
  if (!c) return null;
  const p = PARTNERS.find((x) => x.code.toUpperCase() === c);
  if (!p || (p.testOnly && process.env.NODE_ENV === 'production')) return null;
  return p;
}

/** To the nearest £10, so prices less 10% still come to whole pounds */
const tenPounds = (pence: number) => Math.round(pence / 1000) * 1000;
/** The partner list price: 25% above normal, to the nearest £10. £1,995 lists at £2,490. */
export const partnerPence = (pence: number) => tenPounds((pence * (100 + PARTNER_MARKUP_PERCENT)) / 100);
/** The partner's reward on an amount the client has paid */
export const rewardPence = (paidPence: number) => Math.round((paidPence * PARTNER_REWARD_PERCENT) / 100);
/** What a client pays with a partner code */
export const withCodePence = (pence: number) => Math.round((pence * (100 - PARTNER_DISCOUNT_PERCENT)) / 100);

/** A package at partner list prices, so deposits and balances work out the same way */
export const partnerPackage = (p: Package): Package => ({
  ...p,
  pricePence: partnerPence(p.pricePence),
  // 25% of the list price, to the nearest £10, so the deposit with a code is whole pounds too
  depositOverridePence: tenPounds((partnerPence(p.pricePence) * DEPOSIT_PERCENT) / 100),
  offer: p.offer ? { ...p.offer, wasPence: partnerPence(p.offer.wasPence) } : undefined,
});

/** The Stripe coupon id for partner checkouts, creating it the first time */
export async function partnerCouponId(): Promise<string> {
  try {
    await stripe().coupons.retrieve(COUPON_ID);
  } catch {
    await stripe().coupons.create({
      id: COUPON_ID,
      name: `Partner discount (${PARTNER_DISCOUNT_PERCENT}%)`,
      percent_off: PARTNER_DISCOUNT_PERCENT,
      duration: 'forever',
    });
  }
  return COUPON_ID;
}

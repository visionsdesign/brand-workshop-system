// Purchases from the products page. Recorded from the Stripe webhook or the
// success page, whichever comes first, and posted to Slack once.
// Supabase table `product_purchases` when configured, otherwise .data/product-purchases.json.
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { after } from 'next/server';
import type Stripe from 'stripe';
import { stripe } from '@/lib/portal/payments';
import { categoryOf, findPackage, gbp } from './catalogue';
import { bundleMonthly, bundleTitle, findBundle } from './bundles';
import { PARTNER_REWARD_MONTHS, PARTNER_REWARD_PERCENT, rewardPence } from './partners';

/** What was bought, in words: "Web: Business" or "Momentum bundle" */
export function productLabel(id: string): string | null {
  const pkg = findPackage(id);
  if (pkg) return `${categoryOf(pkg).name}: ${pkg.name}`;
  const b = findBundle(id);
  return b ? bundleTitle(b) : null;
}

export interface Purchase {
  id: string;
  stripeSessionId: string;
  packageId: string;
  billing: 'monthly' | 'project';
  company: string;
  contactName: string;
  contactEmail: string;
  /** Paid today (ex VAT is in totalPence; this is what Stripe charged, inc VAT) */
  amountPence: number;
  totalPence: number;
  balancePence: number | null;
  paymentStatus: string;
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  /** The discount code the client entered at checkout, if any */
  promoCode: string | null;
  /** Bought from the partner page with this partner's code (not stored, read from Stripe) */
  partnerName?: string | null;
  /** e.g. "10% off" or "£100 off, first 3 months" */
  discountLabel: string | null;
  /** Taken off today's payment, ex VAT */
  discountPence: number;
  /** Set for percentage codes, so the balance invoice can carry the same discount */
  discountPercent: number | null;
  /** Bundles: the monthly plans' total, ex VAT, and when they start (from Stripe, not stored) */
  bundleMonthlyPence?: number;
  bundleMonthlyStarts?: string;
  createdAt: string;
}

let db: SupabaseClient | null = null;
const supa = () => {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return (db ??= createClient(url, key, { auth: { persistSession: false } }));
};

const FILE = join(process.cwd(), '.data', 'product-purchases.json');
async function loadLocal(): Promise<Purchase[]> {
  try {
    return JSON.parse(await readFile(FILE, 'utf8'));
  } catch {
    return [];
  }
}
async function saveLocal(all: Purchase[]) {
  await mkdir(join(process.cwd(), '.data'), { recursive: true });
  await writeFile(FILE, JSON.stringify(all, null, 2));
}

const idOf = (v: string | { id: string } | null | undefined) => (typeof v === 'string' ? v : v?.id ?? null);

/** "10% off", "£100 off", plus how long it lasts on a subscription */
function describeCoupon(c: Stripe.Coupon | null, monthly: boolean): string | null {
  if (!c) return null;
  const off = c.percent_off ? `${c.percent_off}% off` : c.amount_off ? `${gbp(c.amount_off)} off` : c.name || 'Discount';
  if (!monthly) return off;
  if (c.duration === 'once') return `${off} the first month`;
  if (c.duration === 'repeating' && c.duration_in_months) return `${off} for ${c.duration_in_months} months`;
  return `${off} every month`;
}

function fromSession(s: Stripe.Checkout.Session): Purchase | null {
  const id = s.metadata?.package ?? '';
  const pkg = findPackage(id);
  const bundle = pkg ? null : findBundle(id);
  if (!pkg && !bundle) return null;
  const billing = pkg ? categoryOf(pkg).billing : 'project';
  const company = s.custom_fields?.find((f) => f.key === 'company')?.text?.value || s.customer_details?.name || '';
  const startDays = Number(s.metadata?.monthlyStartDays ?? 0);
  return {
    id: randomUUID(),
    stripeSessionId: s.id,
    packageId: id,
    billing,
    company,
    contactName: s.customer_details?.name || '',
    contactEmail: s.customer_details?.email || '',
    amountPence: s.amount_total ?? 0,
    // From the checkout, so partner prices are recorded as charged
    totalPence: Number(s.metadata?.totalPence) || (pkg ? pkg.pricePence : bundle!.projectPricePence),
    balancePence: s.metadata?.balancePence ? Number(s.metadata.balancePence) : null,
    paymentStatus: s.payment_status,
    stripeCustomerId: idOf(s.customer),
    stripeSubscriptionId: idOf(s.subscription),
    // A bundle's code is described against today's deposit, like a project
    ...discountOf(s, billing === 'monthly'),
    // Partner checkouts use a coupon, not a code the client typed: record the partner's code
    ...(s.metadata?.partner ? { promoCode: s.metadata.partner, partnerName: s.metadata.partnerName ?? null } : {}),
    ...(bundle
      ? {
          bundleMonthlyPence: Number(s.metadata?.monthlyPence ?? 0),
          bundleMonthlyStarts: new Date((s.created + startDays * 86400) * 1000).toISOString(),
        }
      : {}),
    createdAt: new Date().toISOString(),
  };
}

function discountOf(s: Stripe.Checkout.Session, monthly: boolean) {
  const d = s.discounts?.[0];
  const promo = d && typeof d.promotion_code === 'object' ? d.promotion_code : null;
  const coupon =
    d && typeof d.coupon === 'object' && d.coupon
      ? d.coupon
      : promo && typeof promo.promotion?.coupon === 'object'
        ? promo.promotion.coupon
        : null;
  return {
    promoCode: promo?.code ?? null,
    discountLabel: d ? describeCoupon(coupon, monthly) ?? 'Discount' : null,
    discountPence: s.total_details?.amount_discount ?? 0,
    discountPercent: coupon?.percent_off ?? null,
  };
}

const toRow = (p: Purchase) => ({
  id: p.id,
  stripe_session_id: p.stripeSessionId,
  package_id: p.packageId,
  billing: p.billing,
  company: p.company || null,
  contact_name: p.contactName || null,
  contact_email: p.contactEmail || null,
  amount_pence: p.amountPence,
  total_pence: p.totalPence,
  balance_pence: p.balancePence,
  payment_status: p.paymentStatus,
  stripe_customer_id: p.stripeCustomerId,
  stripe_subscription_id: p.stripeSubscriptionId,
  promo_code: p.promoCode,
  discount_label: p.discountLabel,
  discount_pence: p.discountPence,
});

/** Insert once per Checkout session. Returns true only for the call that created it. */
async function insertOnce(p: Purchase): Promise<boolean> {
  const s = supa();
  if (s) {
    const { data, error } = await s
      .from('product_purchases')
      .upsert(toRow(p), { onConflict: 'stripe_session_id', ignoreDuplicates: true })
      .select('id');
    if (error) throw error;
    return (data ?? []).length > 0;
  }
  const all = await loadLocal();
  if (all.some((x) => x.stripeSessionId === p.stripeSessionId)) return false;
  all.unshift(p);
  await saveLocal(all);
  return true;
}

async function setStatus(sessionId: string, status: string) {
  const s = supa();
  if (s) {
    const { error } = await s.from('product_purchases').update({ payment_status: status }).eq('stripe_session_id', sessionId);
    if (error) throw error;
    return;
  }
  const all = await loadLocal();
  const p = all.find((x) => x.stripeSessionId === sessionId);
  if (p) {
    p.paymentStatus = status;
    await saveLocal(all);
  }
}

/**
 * Record a completed Checkout session. Card payments arrive as "paid"; Bacs
 * Direct Debit arrives as "unpaid" (the mandate is set up, the money follows in
 * a few working days) and is updated by the async payment events.
 */
export async function recordPurchase(sessionId: string): Promise<Purchase | null> {
  const purchase = await purchaseFromStripe(sessionId);
  if (purchase && (await insertOnce(purchase))) notifyPurchase(purchase);
  return purchase;
}

/** A completed products-page Checkout session, read from Stripe (nothing stored) */
export async function purchaseFromStripe(sessionId: string): Promise<Purchase | null> {
  const session = await stripe().checkout.sessions.retrieve(sessionId, {
    expand: ['discounts.coupon', 'discounts.promotion_code.promotion.coupon'],
  });
  if (session.metadata?.source !== 'products' || session.status !== 'complete') return null;
  return fromSession(session);
}

export async function recordAsyncResult(sessionId: string, succeeded: boolean) {
  await recordPurchase(sessionId); // in case the completed event was missed
  await setStatus(sessionId, succeeded ? 'paid' : 'failed');
  if (!succeeded) notifyFailed(sessionId);
}

/** The project balance still to invoice, with a percentage code applied to it too */
export function balanceDue(p: Purchase): number | null {
  if (p.balancePence == null) return null;
  return p.discountPercent ? Math.round(p.balancePence * (1 - p.discountPercent / 100)) : p.balancePence;
}

// ---------- Slack ----------

const plain = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function slack(body: unknown) {
  const url = process.env.SLACK_WEBHOOK_URL;
  if (!url) return;
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(`Slack webhook returned ${res.status}`);
}

function notifyPurchase(p: Purchase) {
  const pkg = findPackage(p.packageId);
  const bundle = pkg ? null : findBundle(p.packageId);
  const what = productLabel(p.packageId) ?? p.packageId;
  const who = `*${plain(p.company || p.contactName || 'New client')}*`;
  const type = bundle
    ? [
        `Deposit paid. Balance to invoice: ${gbp(balanceDue(p) ?? 0)} + VAT`,
        `Monthly: ${bundleMonthly(bundle).map((m) => m.name).join(' + ')}, ${gbp(p.bundleMonthlyPence ?? 0)}/mo + VAT from ${ukDate(p.bundleMonthlyStarts)}`,
      ].join('\n')
    : p.billing === 'monthly'
      ? `Recurring, ${gbp(p.totalPence)}/mo + VAT`
      : `Deposit paid. Balance to invoice: ${gbp(balanceDue(p) ?? 0)} + VAT`;
  const status = p.paymentStatus === 'paid' ? 'Paid' : 'Direct Debit set up, payment pending';
  const text = `New purchase: ${who} bought ${what}`;
  const discount = p.discountLabel
    ? [
        `*Discount*\n${plain(p.promoCode ?? 'Code')}: ${plain(p.discountLabel)} (${gbp(p.discountPence)} off today)`,
        p.billing === 'project' && p.discountPercent
          ? `\nApply the same ${p.discountPercent}% to the balance invoice (${gbp(balanceDue(p) ?? 0)} + VAT).`
          : '',
      ].join('')
    : null;
  after(() =>
    slack({
      text,
      blocks: [
        { type: 'section', text: { type: 'mrkdwn', text: `:tada: ${text}` } },
        {
          type: 'section',
          fields: [
            { type: 'mrkdwn', text: `*Type*\n${type}` },
            { type: 'mrkdwn', text: `*Payment*\n${status}` },
            { type: 'mrkdwn', text: `*Contact*\n${plain([p.contactName, p.contactEmail].filter(Boolean).join(' · '))}` },
            ...(discount ? [{ type: 'mrkdwn', text: discount }] : []),
            ...(p.partnerName ? [{ type: 'mrkdwn', text: partnerLine(p) }] : []),
            ...(pkg?.internalNote ? [{ type: 'mrkdwn', text: `*To set up*\n${plain(pkg.internalNote)}` }] : []),
          ],
        },
      ],
    }).catch((err) => console.error('Slack purchase notification failed', err)),
  );
}

/** The partner's name, code and the 10% they earn on this sale */
function partnerLine(p: Purchase): string {
  const paid = Math.round((p.totalPence * (100 - (p.discountPercent ?? 0))) / 100);
  const reward = rewardPence(paid);
  const owed =
    p.billing === 'monthly'
      ? `${gbp(reward)} a month (${PARTNER_REWARD_PERCENT}% of ${gbp(paid)}/mo) for the first ${PARTNER_REWARD_MONTHS} months the client pays, up to ${gbp(reward * PARTNER_REWARD_MONTHS)}`
      : `${gbp(reward)} (${PARTNER_REWARD_PERCENT}% of the ${gbp(paid)} + VAT project), once the balance is paid`;
  return `*Partner reward*\n${plain(p.partnerName ?? '')} (${plain(p.promoCode ?? '')}): ${owed}`;
}

export const ukDate = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : 'launch';

function notifyFailed(sessionId: string) {
  after(() =>
    slack({ text: `:warning: A Direct Debit payment from the products page failed (Stripe session ${sessionId}). Check Stripe and contact the client.` })
      .catch((err) => console.error('Slack notification failed', err)),
  );
}

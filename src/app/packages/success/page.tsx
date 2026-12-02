import type { Metadata } from 'next';
import Link from 'next/link';
import { findPackage, gbp } from '@/lib/products/catalogue';
import { bundleTitle, findBundle } from '@/lib/products/bundles';
import { balanceDue, productLabel, purchaseFromStripe, recordPurchase, ukDate, type Purchase } from '@/lib/products/purchases';
import { productsBase } from '@/lib/products/request';
import '../packages.css';
import { ViviBubble } from '@/components/portal/ViviBubble';

export const dynamic = 'force-dynamic';

/** The client onboarding form (access details, brand assets, goals) */
const onboardingUrl = () => process.env.PRODUCTS_ONBOARDING_URL || 'https://form.visions.plus/start';
export const metadata: Metadata = { title: 'Thank you · Visions Design', robots: { index: false, follow: false } };

/** Stripe sends the client here after checkout. Records the purchase if the webhook hasn't yet. */
export default async function PackagesSuccess({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id } = await searchParams;
  const base = await productsBase();
  let purchase: Purchase | null = null;
  if (session_id && /^cs_[A-Za-z0-9_]+$/.test(session_id)) {
    try {
      purchase = await recordPurchase(session_id);
    } catch (err) {
      // The webhook retries the save; the client still sees what they bought
      console.error('recording purchase on success page failed', err);
      purchase = await purchaseFromStripe(session_id).catch(() => null);
    }
  }
  const pkg = purchase ? findPackage(purchase.packageId) : null;
  const bundle = purchase && !pkg ? findBundle(purchase.packageId) : null;
  const label = purchase ? productLabel(purchase.packageId) : null;
  const monthly = purchase?.billing === 'monthly';
  const pending = purchase && purchase.paymentStatus !== 'paid';

  return (
    <main className="pt pk">
      <header className="pt-bar pt-bar-solid">
        <Link href={base || '/'}>Visions Design · Packages</Link>
      </header>
      <div className="pk-done">
        <p className="pt-eyebrow">{label ?? 'Visions Design'}</p>
        <h1 className="pt-title">Thank you{purchase?.contactName ? `, ${purchase.contactName.split(' ')[0]}` : ''}.</h1>
        {pkg || bundle ? (
          <>
            <p className="pt-lede">
              {bundle
                ? pending
                  ? `Your deposit for the ${bundleTitle(bundle)} is on its way by Direct Debit, which takes a few working days. Your projects are booked.`
                  : `Your deposit for the ${bundleTitle(bundle)} is paid and your projects are booked.`
                : !pkg
                  ? ''
                  : monthly
                ? pending
                  ? `Your Direct Debit for ${pkg.name} is set up. The first payment of ${gbp(pkg.pricePence)} + VAT will be collected in the next few working days.`
                  : `Your ${pkg.name} plan has started at ${gbp(pkg.pricePence)} + VAT a month.`
                : pending
                  ? `Your deposit for ${pkg.name} is on its way by Direct Debit, which takes a few working days. Your project is booked.`
                  : `Your deposit for ${pkg.name} is paid and your project is booked.`}
            </p>
            {purchase!.discountLabel && (
              <p className="pk-discount">
                Discount applied{purchase!.promoCode ? <> with <strong>{purchase!.promoCode}</strong></> : null}:{' '}
                {purchase!.discountLabel}, {gbp(purchase!.discountPence)} + VAT off today.
              </p>
            )}
            <ol className="pk-steps">
              <li>Stripe has emailed your receipt{monthly ? '' : ' and VAT invoice'} to {purchase!.contactEmail || 'you'}.</li>
              <li>
                <span>
                  Fill in our onboarding form so we have your access details, brand assets and goals.
                  <a className="pt-btn pk-onboard" href={onboardingUrl()}>Start onboarding</a>
                </span>
              </li>
              <li>
                {monthly
                  ? 'Our team will be in touch shortly to start your first month.'
                  : `Our team will be in touch shortly to book your kickoff call${bundle ? 's' : ''}.`}
              </li>
              {bundle && (
                <li>
                  Your monthly plans ({gbp(purchase!.bundleMonthlyPence ?? 0)} + VAT a month) start on{' '}
                  {ukDate(purchase!.bundleMonthlyStarts)}, around when your new site launches. Nothing is taken for them before then.
                </li>
              )}
              {!monthly && balanceDue(purchase!) != null && (
                <li>We&apos;ll invoice the {gbp(balanceDue(purchase!)!)} + VAT balance later, as set out in our terms.</li>
              )}
            </ol>
          </>
        ) : (
          <p className="pt-lede">
            We couldn&apos;t confirm your payment just yet. If you were charged, it has gone through and our team will be in
            touch shortly. If you don&apos;t hear from us, reply to the email with your receipt and we&apos;ll sort it
            straight away.
          </p>
        )}
      </div>
      <footer className="pt-foot">© Visions Design</footer>
      <ViviBubble topic="packages" />
    </main>
  );
}

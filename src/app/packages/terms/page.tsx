import type { Metadata } from 'next';
import Link from 'next/link';
import { DEPOSIT_PERCENT, MIN_TERM_MONTHS, VAT_PERCENT } from '@/lib/products/catalogue';
import { productsBase } from '@/lib/products/request';
import '../packages.css';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Package terms · Visions Design', robots: { index: false, follow: false } };

/**
 * DRAFT. Written from the products page brief; every <Tbc> is a decision or
 * detail still to be confirmed. Have it reviewed (ideally by a solicitor)
 * before setting PRODUCTS_TERMS_URL or PRODUCTS_REQUIRE_TERMS on Netlify.
 * Set DRAFT to false once every <Tbc> is filled in and the terms are approved.
 */
const DRAFT = true;
const UPDATED = '1 December 2026';

/** A detail still to be confirmed: highlighted so it can't be missed in review */
function Tbc({ children }: { children: React.ReactNode }) {
  return <mark className="pk-tbc">[To confirm: {children}]</mark>;
}

export default async function PackageTerms() {
  const base = await productsBase();
  const privacy = process.env.PRODUCTS_PRIVACY_URL || 'https://www.visionsdesign.co.uk/pages/privacy-policy';

  return (
    <main className="pt pk">
      <header className="pt-bar pt-bar-solid">
        <Link href={base || '/'}>Visions Design · Packages</Link>
      </header>
      <article className="pk-terms">
        <p className="pt-eyebrow">Last updated {UPDATED}</p>
        <h1 className="pt-title">Package terms</h1>
        {DRAFT && (
          <p className="pt-note pk-draft">
            Draft for review. Highlighted items still need to be confirmed before these terms are used.
          </p>
        )}

        <p className="pk-terms-lead">
          These terms apply when you buy a fixed-price package from this page. They&apos;re written to be read: if
          anything isn&apos;t clear, ask us before you buy. Bespoke projects we quote for separately are covered by our
          terms of business instead.
        </p>

        <h2>1. Who we are</h2>
        <p>
          &ldquo;We&rdquo;, &ldquo;us&rdquo; and &ldquo;Visions&rdquo; mean <Tbc>company legal name</Tbc>, trading as
          Visions Design, a company registered in England and Wales (company number <Tbc>number</Tbc>), registered
          office <Tbc>address</Tbc>. &ldquo;You&rdquo; means the business buying the package. Our packages are sold to
          businesses, not to consumers.
        </p>

        <h2>2. What&apos;s included</h2>
        <ul>
          <li>Each package includes exactly what is listed on its card on this page when you buy it.</li>
          <li>Anything else is outside the package. We&apos;re happy to quote for it separately before doing it.</li>
          <li>
            Where a package lists a number of pages, articles, edits, revision rounds or hours, that is the limit.
            Extra work is charged at our hourly rate of <Tbc>hourly rate</Tbc> + VAT, agreed with you first.
          </li>
          <li>Timescales (for example &ldquo;around 6 weeks&rdquo;) are estimates and depend on you getting us what we need on time (section 6).</li>
        </ul>

        <h2>3. Prices and VAT</h2>
        <ul>
          <li>Prices are shown without VAT. VAT at the current rate (now {VAT_PERCENT}%) is added at checkout.</li>
          <li>Payments are taken by Stripe, by Direct Debit or card. We never see your full card or bank details.</li>
          <li>
            Discount codes apply only as described when you enter them, can&apos;t be exchanged for cash and can&apos;t
            be added after you&apos;ve paid.
          </li>
          <li>Third-party costs, such as Google Ads spend on Grow Plus, are billed separately and are not part of our fee.</li>
        </ul>

        <h2>4. Monthly packages (Growth and Hosting)</h2>
        <ul>
          <li>Monthly packages are paid monthly in advance, starting on the day you sign up.</li>
          <li>
            There is a minimum term of {MIN_TERM_MONTHS} months from your first payment. After that the package
            continues month to month until either of us gives <Tbc>notice period, for example 30 days</Tbc> written
            notice.
          </li>
          <li>
            If you cancel before the end of the minimum term, the fees for the rest of the minimum term are still due{' '}
            <Tbc>confirm early-exit terms</Tbc>.
          </li>
          <li>
            Monthly hours of changes (Care Plan and Dedicated Server) are used within that month and{' '}
            <Tbc>do or don&apos;t</Tbc> roll over.
          </li>
          <li>To cancel or change your package, contact us. Cancellations aren&apos;t taken through the payment portal.</li>
          <li>We may change monthly prices with at least <Tbc>notice, for example 30 days</Tbc> written notice, but not during your minimum term.</li>
        </ul>

        <h2>5. Projects (Web, Video and Branding)</h2>
        <ul>
          <li>A {DEPOSIT_PERCENT}% deposit, paid at checkout, books your project and confirms these terms.</li>
          <li>
            We invoice the remaining {100 - DEPOSIT_PERCENT}% <Tbc>when it is due, for example on sign-off before launch or delivery</Tbc>,
            payable within <Tbc>payment days</Tbc> days.
          </li>
          <li>
            Deposits are <Tbc>refundable or non-refundable, and in what circumstances</Tbc>.
          </li>
          <li>Revision rounds are as listed in your package. Further rounds are charged at our hourly rate.</li>
          <li>
            If a project is paused by you for more than <Tbc>number</Tbc> days, we may invoice for the work done so far
            and reschedule the rest.
          </li>
        </ul>

        <h2>6. What we need from you</h2>
        <ul>
          <li>Complete our onboarding form promptly after you buy, so we have your access details, brand assets and goals.</li>
          <li>Give us the access, content and feedback we ask for, on time. Delays on your side can move timescales.</li>
          <li>Make sure you have the rights to anything you give us to use, such as logos, images and text.</li>
        </ul>

        <h2>7. Ownership</h2>
        <p>
          Once you&apos;ve paid in full, you own the final deliverables we create for you, such as your logo files,
          website design and videos. <Tbc>confirm treatment of source files, stock assets, licensed music and our
          design framework</Tbc>. We may show the work in our portfolio unless you ask us not to.
        </p>

        <h2>8. Late or failed payments</h2>
        <p>
          If a payment fails or an invoice isn&apos;t paid on time, we&apos;ll let you know. If it stays unpaid, we may
          pause work, and for hosting, suspend the service, until it&apos;s paid. <Tbc>late payment interest or fees, if any</Tbc>
        </p>

        <h2>9. Our liability</h2>
        <p>
          <Tbc>liability wording to be supplied by a solicitor, for example a cap at the fees paid in the previous 12
          months, and exclusion of indirect or consequential loss</Tbc>. Nothing in these terms limits liability that
          can&apos;t be limited by law.
        </p>

        <h2>10. Hosting</h2>
        <p>
          We aim to keep hosted sites online and backed up, but can&apos;t guarantee uninterrupted service.{' '}
          <Tbc>uptime commitment and backup retention, if any</Tbc>. Response times are as listed in your package.
        </p>

        <h2>11. Your data</h2>
        <p>
          We use your details to provide your package and to contact you about it, as set out in our{' '}
          <a href={privacy}>privacy policy</a>.
        </p>

        <h2>12. General</h2>
        <ul>
          <li>We may update these terms. The version that applies is the one shown when you bought your package.</li>
          <li>These terms are governed by the law of England and Wales.</li>
          <li>Questions about these terms: <Tbc>contact email</Tbc>.</li>
        </ul>
      </article>
      <footer className="pt-foot">© Visions Design</footer>
    </main>
  );
}

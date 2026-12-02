import type { Metadata } from 'next';
import Link from 'next/link';
import { CATEGORIES, DEPOSIT_PERCENT, findPackage, gbp, MIN_TERM_MONTHS, packagesIn } from '@/lib/products/catalogue';
import { billingNote } from '@/lib/products/checkout';
import { productsBase } from '@/lib/products/request';
import { generalFaqs, privacyUrl, termsUrl } from './faqs';
import { ViviBubble } from '@/components/portal/ViviBubble';
import './packages.css';

export const dynamic = 'force-dynamic';

// Unlisted: the team sends the link after a call. Kept out of search engines.
export const metadata: Metadata = {
  title: 'Packages · Visions Design',
  description: 'Fixed-price growth, hosting, web, video and branding packages from Visions Design.',
  robots: { index: false, follow: false },
};

export default async function Packages({ searchParams }: { searchParams: Promise<{ cancelled?: string }> }) {
  const { cancelled } = await searchParams;
  const cancelledPkg = cancelled ? findPackage(cancelled) : null;
  const base = await productsBase();
  const care = findPackage('care-plan')!;
  const essential = findPackage('essential-hosting')!;

  return (
    <main className="pt pk">
      <section className="pt-hero pk-hero">
        <img className="pt-hero-bg pt-bg-drift" src="/img/web/bg-title.jpg" alt="" />
        <img className="pt-hero-bg pt-bg-drift pt-bg-fade" src="/img/web/bg-voice.jpg" alt="" />
        <header className="pt-bar">
          <span>Visions Design</span>
          <span>Packages</span>
        </header>
        <div className="pt-hero-copy">
          <p className="pt-eyebrow">Fixed-price packages</p>
          <h1>Pick a package. <br className="pt-br-wide" />We&apos;ll take it from&nbsp;there.</h1>
          <p className="pt-lede">
            Clear prices for the work we do every day. Monthly services are paid by Direct Debit. Projects start with a{' '}
            {DEPOSIT_PERCENT}% deposit. All prices are shown without VAT.
          </p>
        </div>
      </section>

      <nav className="pk-nav" aria-label="Categories">
        {CATEGORIES.map((c) => (
          <a key={c.id} href={`#${c.id}`}>{c.name}</a>
        ))}
      </nav>

      {cancelledPkg && (
        <p className="pt-note pk-cancelled" role="status">
          Payment cancelled for {cancelledPkg.name}. Nothing has been charged, so you can try again whenever you&apos;re ready.
        </p>
      )}

      {CATEGORIES.map((c) => (
        <section className="pk-cat" id={c.id} key={c.id} aria-labelledby={`${c.id}-h`}>
          <div className="pk-cat-head">
            <h2 id={`${c.id}-h`}>{c.name}</h2>
            <p>{c.lead}</p>
            <span className="pt-pill">
              {c.billing === 'monthly' ? `Monthly · ${MIN_TERM_MONTHS}-month minimum` : `Project · ${DEPOSIT_PERCENT}% deposit`}
            </span>
          </div>
          <div className="pk-cards">
            {packagesIn(c.id).map((p) => (
              <article className="pt-tier pk-card" id={p.id} key={p.id}>
                <div className="pk-card-top">
                  <h3>
                    <Link href={`${base}/${p.id}`}>{p.name}</Link>
                  </h3>
                  {p.tag && <span className="pk-tag">{p.tag}</span>}
                </div>
                <p className="pt-tier-lead">{p.summary}</p>
                <p className="pk-price">
                  {gbp(p.pricePence)}
                  {c.billing === 'monthly' && <span>/mo</span>}
                </p>
                <p className="pk-billing">{billingNote(p)}</p>
                <ul>
                  {p.inclusions.slice(0, 3).map((i) => <li key={i}>{i}</li>)}
                  {p.inclusions.length > 3 && <li className="pk-more">+ {p.inclusions.length - 3} more included</li>}
                </ul>
                <Link className="pt-btn pk-details-btn" href={`${base}/${p.id}`} aria-label={`See details: ${p.name}`}>
                  See details
                </Link>
              </article>
            ))}
          </div>
          {c.id === 'hosting' && (
            <div className="pk-compare">
              <h3>Which hosting is right for you?</h3>
              <p>
                <strong>{essential.name}</strong> keeps your site online, backed up and secure, and suits sites you look
                after yourself. Any changes we make are billed at our hourly rate.
              </p>
              <p>
                <strong>{care.name}</strong> is better value for most businesses: for{' '}
                {gbp(care.pricePence - essential.pricePence)} more a month, we keep everything updated, watch for
                security problems and make an hour of changes for you every month.
              </p>
              <p>
                <strong>Dedicated Server</strong> is for busy or business-critical sites that need their own server, a
                staging site and same-day support.
              </p>
            </div>
          )}
        </section>
      ))}

      <section className="pk-faq" aria-labelledby="faq-h">
        <h2 id="faq-h">Questions</h2>
        {generalFaqs().map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <footer className="pt-foot pk-foot">
        <span>© Visions Design</span>
        {termsUrl() && <a href={termsUrl()}>Terms &amp; conditions</a>}
        {privacyUrl() && <a href={privacyUrl()}>Privacy policy</a>}
      </footer>
      <ViviBubble topic="packages" />
    </main>
  );
}

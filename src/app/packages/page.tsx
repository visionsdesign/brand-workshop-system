import type { Metadata } from 'next';
import {
  CATEGORIES,
  depositPence,
  DEPOSIT_PERCENT,
  findPackage,
  gbp,
  MIN_TERM_MONTHS,
  packagesIn,
  VAT_PERCENT,
} from '@/lib/products/catalogue';
import { billingNote, productsCanBuy } from '@/lib/products/checkout';
import { BuyButton } from './BuyButton';
import { ViviBubble } from '@/components/portal/ViviBubble';
import './packages.css';

export const dynamic = 'force-dynamic';

// Unlisted: the team sends the link after a call. Kept out of search engines.
export const metadata: Metadata = {
  title: 'Packages · Visions Design',
  description: 'Fixed-price growth, hosting, web, video and branding packages from Visions Design.',
  robots: { index: false, follow: false },
};

const callUrl = () => process.env.PRODUCTS_CALL_URL || '';
const termsUrl = () => process.env.PRODUCTS_TERMS_URL || '';
const privacyUrl = () => process.env.PRODUCTS_PRIVACY_URL || '';

function faqs(): { q: string; a: React.ReactNode }[] {
  const call = callUrl();
  return [
    {
      q: 'How does payment work?',
      a: (
        <>
          Growth and Hosting are monthly, collected by Direct Debit (or card if you prefer). Web, Video and Branding
          projects are booked with a {DEPOSIT_PERCENT}% deposit today, and we invoice the balance later. Every payment
          goes through Stripe, so we never see your card or bank details.
        </>
      ),
    },
    {
      q: 'Is there a minimum term?',
      a: (
        <>
          Monthly packages run for at least {MIN_TERM_MONTHS} months, then carry on month to month until you ask us to
          stop. The full terms are in our T&amp;Cs.
        </>
      ),
    },
    {
      q: 'Can I cancel?',
      a: (
        <>
          After the first {MIN_TERM_MONTHS} months, yes. Just let us know. Cancelling inside the minimum term is
          covered in our T&amp;Cs, so please read those before you sign up.
        </>
      ),
    },
    {
      q: 'What happens after I pay?',
      a: (
        <>
          You&apos;ll get a receipt straight away and a link to our onboarding form, which collects your access
          details, brand assets and goals. Our team will then be in touch: for monthly packages we start your first
          month&apos;s work; for projects we book a kickoff call.
        </>
      ),
    },
    {
      q: 'I have a discount code. Where do I use it?',
      a: (
        <>
          Press Buy on your package, then choose &ldquo;Add promotion code&rdquo; (&ldquo;Add code&rdquo; on a phone)
          on the payment page. The discount shows before you pay. On projects, a percentage code also comes off the balance we invoice later.
        </>
      ),
    },
    {
      q: 'Do prices include VAT?',
      a: <>No. Prices are shown without VAT, and {VAT_PERCENT}% VAT is added at checkout. You&apos;ll get a VAT invoice by email.</>,
    },
    {
      q: 'Not sure which package is right?',
      a: call ? (
        <>
          <a href={call}>Book a quick call</a> and we&apos;ll point you to the right one, or shape something around you.
        </>
      ) : (
        <>Reply to the email we sent you with this link, and we&apos;ll point you to the right one or shape something around you.</>
      ),
    },
  ];
}

export default async function Packages({ searchParams }: { searchParams: Promise<{ cancelled?: string }> }) {
  const { cancelled } = await searchParams;
  const cancelledPkg = cancelled ? findPackage(cancelled) : null;
  const canBuy = productsCanBuy();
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
                  <h3>{p.name}</h3>
                  {p.tag && <span className="pk-tag">{p.tag}</span>}
                </div>
                <p className="pt-tier-lead">{p.summary}</p>
                <p className="pk-price">
                  {gbp(p.pricePence)}
                  {c.billing === 'monthly' && <span>/mo</span>}
                </p>
                <p className="pk-billing">{billingNote(p)}</p>
                <ul>{p.inclusions.map((i) => <li key={i}>{i}</li>)}</ul>
                <BuyButton
                  packageId={p.id}
                  enabled={canBuy}
                  label={c.billing === 'monthly' ? 'Start monthly plan' : `Pay ${gbp(depositPence(p))} deposit`}
                />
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
        {faqs().map((f) => (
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

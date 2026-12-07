import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  balancePence,
  categoryOf,
  depositPence,
  findPackage,
  gbp,
  minTerm,
  offerEnds,
  onSale,
  packagesIn,
  type Package,
} from '@/lib/products/catalogue';
import { billingNote, productsCanBuy } from '@/lib/products/checkout';
import { CATEGORY_FAQS, DETAILS, PROCESS, SUGGESTIONS } from '@/lib/products/details';
import { caseStudiesFor, testimonialsFor } from '@/lib/products/proof';
import { productsBase } from '@/lib/products/request';
import { ViviBubble } from '@/components/portal/ViviBubble';
import { ScrollReveal } from '../ScrollReveal';
import { CustomEnquiry } from '../CustomEnquiry';
import { OfferBanner } from '../OfferBanner';
import { BuyButton } from '../BuyButton';
import { BundlePage } from './BundlePage';
import { bundleTitle, findBundle } from '@/lib/products/bundles';
import { generalFaqs, privacyUrl, termsUrl } from '../faqs';
import '../packages.css';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ cancelled?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = findPackage(id);
  const b = p ? null : findBundle(id);
  return {
    title: p ? `${p.name} · ${categoryOf(p).name} · Visions Design` : b ? `${bundleTitle(b)} · Visions Design` : 'Packages · Visions Design',
    description: p?.summary ?? b?.summary,
    robots: { index: false, follow: false },
  };
}

const buyLabel = (p: Package) =>
  categoryOf(p).billing === 'monthly' ? 'Start monthly plan' : `Pay ${gbp(depositPence(p))} deposit`;

function Price({ p }: { p: Package }) {
  return (
    <p className="pk-price">
      {p.offer && <s className="pk-was" aria-label={`Usually ${gbp(p.offer.wasPence)}`}>{gbp(p.offer.wasPence)}</s>}
      {gbp(p.pricePence)}
      {categoryOf(p).billing === 'monthly' && <span>/mo</span>}
    </p>
  );
}

export default async function PackagePage({ params, searchParams }: Props) {
  const { id } = await params;
  const { cancelled } = await searchParams;
  const found = findPackage(id);
  // A deal that has ended is no longer on the page
  const p = found && onSale(found) ? found : null;
  if (!p) {
    const bundle = findBundle(id);
    if (!bundle) notFound();
    return <BundlePage bundle={bundle} base={await productsBase()} cancelled={Boolean(cancelled)} />;
  }
  const c = categoryOf(p);
  const monthly = c.billing === 'monthly';
  const base = await productsBase();
  const home = base || '/';
  const canBuy = productsCanBuy();
  const detail = DETAILS[p.id];
  const steps = PROCESS[c.id] ?? [];
  const quotes = testimonialsFor(p.id, c.id);
  const cases = caseStudiesFor(p.id, c.id);
  const faqs = [...(detail?.faqs ?? []), ...(CATEGORY_FAQS[c.id] ?? [])];
  const siblings = packagesIn(c.id);
  const pairs = (SUGGESTIONS[p.id] ?? [])
    .map((sg) => ({ ...sg, pkg: findPackage(sg.id) }))
    .filter((sg): sg is typeof sg & { pkg: Package } => sg.pkg !== null);

  return (
    <main className="pt pk pk-pkg">
      <OfferBanner base={base} />
      <header className="pt-bar pt-bar-solid pk-pkg-bar">
        <Link href={`${base}/#${c.id}`}>← All packages</Link>
        <Link href={home}>Visions Design</Link>
      </header>

      {cancelled && (
        <p className="pt-note pk-cancelled" role="status">
          Payment cancelled. Nothing has been charged, so you can try again whenever you&apos;re ready.
        </p>
      )}

      <section className="pk-pkg-top">
        <div className="pk-pkg-intro">
          <p className="pt-eyebrow">
            <Link href={`${base}/#${c.id}`}>{c.name}</Link>
            <span aria-hidden> · </span>
            {monthly ? `Monthly, ${minTerm(p)}-month minimum` : 'One-off project'}
          </p>
          <div className="pk-pkg-title">
            <h1>{p.name}</h1>
            {p.tag && <span className="pk-tag">{p.tag}</span>}
          </div>
          <p className="pk-pkg-summary">{p.summary}</p>
          {detail?.forWho && (
            <div className="pk-for">
              <h2>Who it&apos;s for</h2>
              <p>{detail.forWho}</p>
            </div>
          )}
        </div>

        <aside className="pt-tier pk-buybox" aria-label="Price and purchase">
          <Price p={p} />
          <p className="pk-billing">{billingNote(p)}</p>
          {p.offer && <p className="pk-offer-ends">{p.offer.label} price, ends {offerEnds(p.offer)}</p>}
          <BuyButton packageId={p.id} enabled={canBuy} label={buyLabel(p)} />
          <ul className="pk-assure">
            {monthly ? (
              <>
                <li>Pay by Direct Debit or card</li>
                <li>{minTerm(p)}-month minimum, then month to month</li>
              </>
            ) : (
              <>
                <li>{gbp(depositPence(p))} deposit today books your project</li>
                <li>Balance of {gbp(balancePence(p))} + VAT invoiced later</li>
              </>
            )}
            <li>Secure checkout by Stripe</li>
            <li>Discount code? Add it on the payment page</li>
          </ul>
        </aside>
      </section>

      <section className="pk-sec" aria-labelledby="incl-h">
        <h2 id="incl-h">What&apos;s included</h2>
        <ul className="pk-incl">
          {p.inclusions.map((i) => <li key={i}>{i}</li>)}
        </ul>
      </section>

      {steps.length > 0 && (
        <section className="pk-sec" aria-labelledby="how-h">
          <h2 id="how-h">How it works</h2>
          <ol className="pk-process">
            {steps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {pairs.length > 0 && (
        <section className="pk-sec" aria-labelledby="pair-h">
          <h2 id="pair-h">Goes well with</h2>
          <div className="pk-pairs">
            {pairs.map(({ pkg, why }) => (
              <Link key={pkg.id} href={`${base}/${pkg.id}`} className="pk-pair">
                <span className="pk-pair-cat">{categoryOf(pkg).name}</span>
                <span className="pk-pair-name">{pkg.name}</span>
                <span className="pk-pair-why">{why}</span>
                <span className="pk-pair-price">
                  {gbp(pkg.pricePence)}
                  {categoryOf(pkg).billing === 'monthly' ? '/mo' : ''} + VAT
                  <span aria-hidden> · </span>
                  <u>See details</u>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {quotes.length > 0 && (
        <section className="pk-sec" aria-labelledby="said-h">
          <h2 id="said-h">What clients say</h2>
          <div className="pk-quotes">
            {quotes.map((t) => (
              <figure key={t.quote} className="pk-quote">
                <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                  {t.source && <span className="pk-quote-src">{t.source}</span>}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {cases.length > 0 && (
        <section className="pk-sec" aria-labelledby="work-h">
          <h2 id="work-h">Recent work</h2>
          <div className="pk-cases">
            {cases.map((cs) => (
              <article key={cs.client + cs.title} className="pk-case">
                {cs.image && <img src={cs.image} alt="" loading="lazy" />}
                <div>
                  <p className="pk-case-client">{cs.client}</p>
                  <h3>{cs.title}</h3>
                  <p>{cs.summary}</p>
                  {cs.result && <p className="pk-case-result">{cs.result}</p>}
                  {cs.url && <a href={cs.url} target="_blank" rel="noopener">Read the case study</a>}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="pk-faq" aria-labelledby="faq-h">
        <h2 id="faq-h">Questions</h2>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
        {generalFaqs().filter((g) => !faqs.some((f) => f.q === g.q)).map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <section className="pk-sec pk-others" aria-labelledby="others-h">
        <h2 id="others-h">Compare {c.name.toLowerCase()}{c.name.endsWith('s') ? '' : ' packages'}</h2>
        <div className="pk-mini">
          {siblings.map((s) =>
            s.id === p.id ? (
              <div key={s.id} className="pk-mini-card is-current" aria-current="page">
                <span className="pk-mini-name">{s.name}</span>
                <Price p={s} />
                <span className="pk-mini-note">You&apos;re viewing this</span>
              </div>
            ) : (
              <Link key={s.id} href={`${base}/${s.id}`} className="pk-mini-card">
                <span className="pk-mini-name">{s.name}</span>
                <Price p={s} />
                <span className="pk-mini-note">{s.summary}</span>
              </Link>
            ),
          )}
        </div>
        <p className="pk-back">
          <Link href={`${base}/#${c.id}`}>See all packages</Link>
        </p>
      </section>

      <CustomEnquiry from={p.id} />

      <footer className="pt-foot pk-foot">
        <span>© Visions Design</span>
        {termsUrl() && <a href={termsUrl()}>Terms &amp; conditions</a>}
        {privacyUrl() && <a href={privacyUrl()}>Privacy policy</a>}
      </footer>

      {/* Phones: the price and buy button stay in reach while reading */}
      <div className="pk-stickybuy">
        <div>
          <span className="pk-stickybuy-name">{c.name}: {p.name}</span>
          <span className="pk-stickybuy-price">
            {gbp(p.pricePence)}
            {monthly ? '/mo' : ''} + VAT
          </span>
        </div>
        <BuyButton packageId={p.id} enabled={canBuy} label={monthly ? 'Start plan' : 'Pay deposit'} />
      </div>

      <ScrollReveal />
      <ViviBubble topic="packages" packageId={p.id} />
    </main>
  );
}

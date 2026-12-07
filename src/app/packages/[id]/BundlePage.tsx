import Link from 'next/link';
import { categoryOf, DEPOSIT_PERCENT, gbp, MIN_TERM_MONTHS } from '@/lib/products/catalogue';
import {
  BUNDLES,
  bundleBalancePence,
  bundleDepositPence,
  bundleListPence,
  bundleMonthly,
  bundleMonthlyPence,
  bundlePackages,
  bundlePriceLine,
  bundleProjects,
  bundleSavingPence,
  bundleTitle,
  type Bundle,
} from '@/lib/products/bundles';
import { productsCanBuy } from '@/lib/products/checkout';
import type { Faq, Step } from '@/lib/products/details';
import { caseStudiesFor, testimonialsFor } from '@/lib/products/proof';
import { ViviBubble } from '@/components/portal/ViviBubble';
import { ScrollReveal } from '../ScrollReveal';
import { CustomEnquiry } from '../CustomEnquiry';
import { BuyButton } from '../BuyButton';
import { generalFaqs, privacyUrl, termsUrl } from '../faqs';
import { OfferBanner } from '../OfferBanner';

function steps(b: Bundle): Step[] {
  const monthly = bundleMonthly(b);
  return [
    { title: 'Book', text: `Pay the ${DEPOSIT_PERCENT}% deposit on the projects. Your monthly plans are set up now but not charged yet.` },
    { title: 'Onboarding and kickoff', text: 'Share your content, brand assets and goals, then we meet to plan the projects together.' },
    { title: 'Brand, then website', text: 'We create your brand first, then design and build the website around it.' },
    {
      title: 'Launch and monthly',
      text: monthly.length
        ? `Your site goes live and your monthly plans begin, ${b.monthlyStartDays} days after you book. The balance is invoiced as set out in our terms.`
        : 'Your site goes live. The balance is invoiced as set out in our terms.',
    },
  ];
}

function faqs(b: Bundle): Faq[] {
  return [
    {
      q: 'When do the monthly payments start?',
      a: `${b.monthlyStartDays} days after you book, which is around when your new site launches. Nothing is taken for the monthly plans before then. They run for at least ${MIN_TERM_MONTHS} months, then month to month.`,
    },
    {
      q: 'What do I pay today?',
      a: `A ${gbp(bundleDepositPence(b))} + VAT deposit, which is ${DEPOSIT_PERCENT}% of the ${gbp(b.projectPricePence)} bundle price for the projects. We invoice the ${gbp(bundleBalancePence(b))} + VAT balance later, as set out in our terms.`,
    },
    {
      q: 'Where does the saving come from?',
      a: `Bought separately, the projects in this bundle cost ${gbp(bundleListPence(b))} + VAT. In the bundle they cost ${gbp(b.projectPricePence)}, a saving of ${gbp(bundleSavingPence(b))}. Monthly plans stay at their usual price.`,
    },
    {
      q: 'Can I swap something in the bundle?',
      a: 'Talk to us before you buy and we will tell you what we can do. Each package can also be bought on its own from this page.',
    },
  ];
}

export function BundlePage({ bundle: b, base, cancelled }: { bundle: Bundle; base: string; cancelled: boolean }) {
  const canBuy = productsCanBuy();
  const monthly = bundleMonthly(b);
  const quotes = testimonialsFor(b.proofFrom, '');
  const cases = caseStudiesFor(b.proofFrom, '');
  const questions = faqs(b);
  const general = generalFaqs().filter((g) => !questions.some((f) => f.q === g.q));
  const title = bundleTitle(b);

  return (
    <main className="pt pk pk-pkg">
      <OfferBanner base={base} />
      <header className="pt-bar pt-bar-solid pk-pkg-bar">
        <Link href={`${base}/#bundles`}>← All packages</Link>
        <Link href={base || '/'}>Visions Design</Link>
      </header>

      {cancelled && (
        <p className="pt-note pk-cancelled" role="status">
          Payment cancelled. Nothing has been charged, so you can try again whenever you&apos;re ready.
        </p>
      )}

      <section className="pk-pkg-top">
        <div className="pk-pkg-intro">
          <p className="pt-eyebrow">
            <Link href={`${base}/#bundles`}>Bundles</Link>
            <span aria-hidden> · </span>
            {bundlePackages(b).length} packages in one
          </p>
          <div className="pk-pkg-title">
            <h1>{b.name}</h1>
            {b.tag && <span className="pk-tag">{b.tag}</span>}
          </div>
          <p className="pk-pkg-summary">{b.summary}</p>
          <div className="pk-for">
            <h2>Who it&apos;s for</h2>
            <p>{b.forWho}</p>
          </div>
        </div>

        <aside className="pt-tier pk-buybox" aria-label="Price and purchase">
          <p className="pk-price">{gbp(b.projectPricePence)}</p>
          <p className="pk-billing">
            + VAT for the projects
            {monthly.length > 0 && <>, then {gbp(bundleMonthlyPence(b))}/mo + VAT after launch</>}
          </p>
          <p className="pk-save">Save {gbp(bundleSavingPence(b))} on the projects</p>
          <BuyButton packageId={b.id} enabled={canBuy} label={`Pay ${gbp(bundleDepositPence(b))} deposit`} />
          <ul className="pk-assure">
            <li>{gbp(bundleDepositPence(b))} deposit today books your projects</li>
            {monthly.length > 0 && <li>Monthly plans start after {b.monthlyStartDays} days, {MIN_TERM_MONTHS}-month minimum</li>}
            <li>Balance of {gbp(bundleBalancePence(b))} + VAT invoiced later</li>
            <li>Secure checkout by Stripe</li>
            <li>Discount code? Add it on the payment page</li>
          </ul>
        </aside>
      </section>

      <section className="pk-sec" aria-labelledby="incl-h">
        <h2 id="incl-h">What&apos;s in the bundle</h2>
        <div className="pk-bundle-parts">
          {bundlePackages(b).map((p) => {
            const c = categoryOf(p);
            return (
              <article key={p.id} className="pk-bundle-part">
                <div className="pk-bundle-part-head">
                  <span className="pk-pair-cat">{c.name}{c.billing === 'monthly' ? ' · monthly' : ''}</span>
                  <h3>
                    <Link href={`${base}/${p.id}`}>{p.name}</Link>
                  </h3>
                  <p>
                    {c.billing === 'monthly' ? `${gbp(p.pricePence)}/mo + VAT, from launch` : `Usually ${gbp(p.pricePence)} + VAT`}
                  </p>
                </div>
                <ul className="pk-incl">
                  {p.inclusions.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section className="pk-sec" aria-labelledby="how-h">
        <h2 id="how-h">How it works</h2>
        <ol className="pk-process">
          {steps(b).map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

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
                  {cs.url && <a href={cs.url} target="_blank" rel="noopener">Read the case study</a>}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="pk-faq" aria-labelledby="faq-h">
        <h2 id="faq-h">Questions</h2>
        {[...questions, ...general].map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <section className="pk-sec pk-others" aria-labelledby="others-h">
        <h2 id="others-h">Compare bundles</h2>
        <div className="pk-mini">
          {BUNDLES.map((o) =>
            o.id === b.id ? (
              <div key={o.id} className="pk-mini-card is-current" aria-current="page">
                <span className="pk-mini-name">{o.name}</span>
                <span className="pk-mini-price">{bundlePriceLine(o)}</span>
                <span className="pk-mini-note">You&apos;re viewing this</span>
              </div>
            ) : (
              <Link key={o.id} href={`${base}/${o.id}`} className="pk-mini-card">
                <span className="pk-mini-name">{o.name}</span>
                <span className="pk-mini-price">{bundlePriceLine(o)}</span>
                <span className="pk-mini-note">{bundleProjects(o).map((p) => p.name).join(', ')}</span>
              </Link>
            ),
          )}
        </div>
        <p className="pk-back">
          <Link href={`${base}/#bundles`}>See all packages</Link>
        </p>
      </section>

      <CustomEnquiry from={b.id} />

      <footer className="pt-foot pk-foot">
        <span>© Visions Design</span>
        {termsUrl() && <a href={termsUrl()}>Terms &amp; conditions</a>}
        {privacyUrl() && <a href={privacyUrl()}>Privacy policy</a>}
      </footer>

      <div className="pk-stickybuy">
        <div>
          <span className="pk-stickybuy-name">{title}</span>
          <span className="pk-stickybuy-price">{gbp(bundleDepositPence(b))} deposit today + VAT</span>
        </div>
        <BuyButton packageId={b.id} enabled={canBuy} label="Pay deposit" />
      </div>

      <ScrollReveal />
      <ViviBubble topic="packages" packageId={b.id} />
    </main>
  );
}

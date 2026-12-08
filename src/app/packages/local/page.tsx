import type { Metadata } from 'next';
import Link from 'next/link';
import { DEPOSIT_PERCENT, depositPence, gbp, packagesIn } from '@/lib/products/catalogue';
import { billingNote } from '@/lib/products/checkout';
import { productsBase } from '@/lib/products/request';
import { ViviBubble } from '@/components/portal/ViviBubble';
import { ScrollReveal } from '../ScrollReveal';
import { CustomEnquiry } from '../CustomEnquiry';
import { OfferBanner } from '../OfferBanner';
import { privacyUrl, termsUrl } from '../faqs';
import '../packages.css';

export const dynamic = 'force-dynamic';

// A page for local and independent businesses: the main site shows bigger
// clients and budgets, so this one introduces the web packages on their own.
export const metadata: Metadata = {
  title: 'Websites for local businesses · Visions Design',
  description: 'Fixed-price websites for local and independent businesses, from the Visions Design team.',
  robots: { index: false, follow: false },
};

/** Local businesses we work with. Screenshots of their homepages, in /public/img/local. */
const LOCAL_CLIENTS = [
  {
    name: 'Sextons Village Bakery',
    place: 'Lymm, Cheshire',
    what: 'A sixth-generation family bakery, baking bread and handmade treats since 1969, with catering and an ice cream parlour.',
    image: '/img/local/sextons-bakery.jpg',
    url: 'https://sextonsbakery.co.uk/',
  },
  {
    name: 'Origin Medspa',
    place: 'Grappenhall, Warrington',
    what: 'A nurse-led medical aesthetics clinic offering tailored treatments for natural, refined results.',
    image: '/img/local/origin-medspa.jpg',
    url: 'https://originmedspa.co.uk/',
  },
];

/**
 * Decorative photo of Lymm Dam, from Wikimedia Commons (CC BY-SA 2.0). The licence
 * needs the photographer credited somewhere on the page: that's the small line in the footer.
 */
const PHOTO = {
  image: '/img/local/lymm-dam.jpg',
  credit: 'Matt Harrop',
  source: 'https://commons.wikimedia.org/wiki/File:Fishing_Jetties,_Lymm_Dam_-_geograph.org.uk_-_5716206.jpg',
};
const CC_BY_SA = 'https://creativecommons.org/licenses/by-sa/2.0/';

const WHY: { title: string; text: string; link?: { href: string; label: string } }[] = [
  {
    title: 'Clear, fixed prices',
    text: 'You know what you are paying before we start. No day rates, no surprise invoices.',
  },
  {
    title: `${DEPOSIT_PERCENT}% to get started`,
    text: 'A small deposit books your project. The balance is invoiced later, so you are not paying everything up front.',
  },
  {
    title: 'The same team, the same care',
    text: 'Your site is designed and built by the same people who work on our bigger projects, just scoped for the size of your business.',
  },
  {
    title: 'Visions Cares',
    text: 'We offer discounts to local charities, and a few lucky ones get their project for free.',
    link: { href: '?charity=1#custom', label: 'Tell us about your charity' },
  },
];

export default async function LocalPage({ searchParams }: { searchParams: Promise<{ charity?: string }> }) {
  const { charity } = await searchParams;
  const base = await productsBase();
  const web = packagesIn('web');

  return (
    <main className="pt pk pk-local">
      <OfferBanner base={base} />
      <section className="pt-hero pk-hero">
        <img className="pt-hero-bg pt-bg-drift" src="/img/web/bg-title.jpg" alt="" />
        <img className="pt-hero-bg pt-bg-drift pt-bg-fade" src="/img/web/bg-voice.jpg" alt="" />
        <header className="pt-bar">
          <span>Visions Design</span>
          <Link href={base || '/'}>All packages</Link>
        </header>
        <div className="pt-hero-copy">
          <p className="pt-eyebrow">For local businesses</p>
          <h1>From one local <br className="pt-br-wide" />to&nbsp;another.</h1>
          <p className="pt-lede">
            We&apos;re all for helping local businesses reach their potential. A website as good as the big names, without
            the hefty price tag.
          </p>
          <a className="pk-hero-custom" href="#web">See the website packages</a>
        </div>
      </section>

      <section className="pk-sec pk-split" aria-labelledby="why-h">
        <h2 id="why-h">Why we do this</h2>
        <div>
          <p className="pk-local-intro">
            Over the last 15 years, we&apos;ve supported businesses across the globe, from SMEs to blue-chip companies, with
            a range of budgets.
          </p>
          <p className="pk-local-intro">
            But the projects we often enjoy most are for the independent businesses that make a place feel like home.
            There&apos;s no place like home.
          </p>
        </div>
      </section>

      <section className="pk-sec pk-split" aria-labelledby="stack-h">
        <h2 id="stack-h">Built smarter, priced fairer</h2>
        <div>
          <p className="pk-local-intro">
            We&apos;ve changed the way we build websites. A modern set of tools and a streamlined process mean we can offer
            far more competitive prices, without compromising on design, quality or care.
          </p>
        </div>
      </section>

      <section className="pk-sec" aria-labelledby="get-h">
        <h2 id="get-h">What do you get?</h2>
        <ol className="pk-process">
          {WHY.map((w) => (
            <li key={w.title}>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
              {w.link && <Link className="pk-process-link" href={w.link.href}>{w.link.label} →</Link>}
            </li>
          ))}
        </ol>
      </section>

      <section className="pk-sec" aria-labelledby="local-h">
        <h2 id="local-h">Local businesses we work with</h2>
        <div className="pk-cases">
          {LOCAL_CLIENTS.map((c) => (
            <article key={c.name} className="pk-case">
              <img src={c.image} alt={`The ${c.name} website`} loading="lazy" />
              <div>
                <p className="pk-case-client">{c.place}</p>
                <h3>{c.name}</h3>
                <p>{c.what}</p>
                <a href={c.url} target="_blank" rel="noopener">Visit the website</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pk-cat" id="web" aria-labelledby="web-h">
        <div className="pk-cat-head">
          <h2 id="web-h">Website packages</h2>
          <p>Three ways to get a website that works as hard as you do. All prices are shown without VAT.</p>
          <span className="pt-pill">Project · {DEPOSIT_PERCENT}% deposit</span>
        </div>
        <div className="pk-cards">
          {web.map((p) => (
            <article className="pt-tier pk-card" id={p.id} key={p.id}>
              <div className="pk-card-top">
                <h3>
                  <Link href={`${base}/${p.id}`}>{p.name}</Link>
                </h3>
                {p.tag && <span className="pk-tag">{p.tag}</span>}
              </div>
              <p className="pt-tier-lead">{p.summary}</p>
              <p className="pk-price">{gbp(p.pricePence)}</p>
              <p className="pk-billing">{billingNote(p)}</p>
              <ul>
                {p.inclusions.map((i) => <li key={i}>{i}</li>)}
              </ul>
              <Link className="pt-btn pk-details-btn" href={`${base}/${p.id}`} aria-label={`See details: ${p.name}`}>
                See details and book for {gbp(depositPence(p))}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <img className="pk-local-photo" src={PHOTO.image} alt="" loading="lazy" />

      <section className="pk-sec" aria-label="More ways we can help">
        <div className="pk-levelup">
          <Link className="pk-levelup-card is-light" href={`${base}/#growth`}>
            <p className="pt-eyebrow">Already have a website?</p>
            <h2>Level up</h2>
            <p>If you want to attract more visitors and be easier to find online, our Growth packages are made for you.</p>
            <span className="pk-levelup-cta">See the Growth packages →</span>
          </Link>
          <Link className="pk-levelup-card" href={`${base}/#branding`}>
            <p className="pt-eyebrow">Branding</p>
            <h2>Branding just got easier</h2>
            <p>Has your brand been on an evolution, or does it simply need a refresh? Talk to us about our branding packages too.</p>
            <span className="pk-levelup-cta">See the Branding packages →</span>
          </Link>
        </div>
      </section>

      <section className="pk-sec">
        <div className="pk-charity">
          <div>
            <p className="pt-eyebrow">Local charities</p>
            <h2>Visions Cares</h2>
            <p>
              Giving back to those who need it most. We offer discounts to local charities, and a few lucky ones get their
              project for free. If your charity&apos;s brand or website needs a new look, or you need a hand getting found
              online, let us help.
            </p>
          </div>
          <Link className="pt-btn pk-charity-btn" href="?charity=1#custom">
            Get in touch now
          </Link>
        </div>
      </section>

      <CustomEnquiry from={charity ? 'local-charity' : 'local'} charity={Boolean(charity)} />

      <footer className="pt-foot pk-foot">
        <span>© Visions Design</span>
        {termsUrl() && <a href={termsUrl()}>Terms &amp; conditions</a>}
        {privacyUrl() && <a href={privacyUrl()}>Privacy policy</a>}
        <small className="pk-credits">
          Photo: <a href={PHOTO.source} target="_blank" rel="noopener">{PHOTO.credit}</a>{' '}
          (<a href={CC_BY_SA} target="_blank" rel="noopener license">CC BY-SA 2.0</a>)
        </small>
      </footer>

      <ScrollReveal />
      <ViviBubble topic="packages" />
    </main>
  );
}

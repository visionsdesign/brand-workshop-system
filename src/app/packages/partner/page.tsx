import type { Metadata } from 'next';
import { CATEGORIES, DEPOSIT_PERCENT, depositPence, findPackage, gbp, minTermOfCategory, packagesIn } from '@/lib/products/catalogue';
import { billingNote, productsCanBuy } from '@/lib/products/checkout';
import {
  findPartner,
  PARTNER_DISCOUNT_PERCENT,
  PARTNER_REWARD_MONTHS,
  PARTNER_REWARD_PERCENT,
  partnerPackage,
  withCodePence,
} from '@/lib/products/partners';
import { ScrollReveal } from '../ScrollReveal';
import { CustomEnquiry } from '../CustomEnquiry';
import { BuyButton } from '../BuyButton';
import { callUrl, privacyUrl, termsUrl } from '../faqs';
import '../packages.css';

export const dynamic = 'force-dynamic';

// For agencies, consultants and advisors who refer clients to us, and for the
// clients they send. Prices are partner list prices (see partners.ts); a
// partner's code takes 10% off, and the partner earns 10% when the job converts.
export const metadata: Metadata = {
  title: 'Partner with Visions Design',
  description: 'Branding, websites, growth and hosting for your clients, delivered by the Visions Design team.',
  robots: { index: false, follow: false },
};

const STATS = [
  { value: '5.0', label: 'From 69 Clutch reviews' },
  { value: '100+', label: 'Awards won' },
  { value: '2010', label: 'Partnering since' },
];

const WHY = [
  {
    title: 'Fill the gaps in your offering',
    text: 'Branding, web design, development, hosting and support, without the cost or commitment of growing your team.',
  },
  {
    title: 'Your relationships stay yours',
    text: 'You have built your clients’ trust. We work alongside you and protect it.',
  },
  {
    title: `${PARTNER_REWARD_PERCENT}% of every job that converts`,
    text: `Your clients get ${PARTNER_DISCOUNT_PERCENT}% off with your code, and you earn ${PARTNER_REWARD_PERCENT}% of what they pay once the job converts.`,
  },
  {
    title: 'Recommend us with confidence',
    text: '15+ years of proof, 100+ awards and a strong portfolio. Your clients get an established, award-winning team.',
  },
];

const STEPS = [
  { title: 'Get your code', text: 'Every partner has their own code. It’s free to join and there’s no minimum: refer one client, or fifty.' },
  {
    title: 'Share it with your clients',
    text: `Your clients choose a package below and enter your code. It takes ${PARTNER_DISCOUNT_PERCENT}% off, and it’s how we know they came from you.`,
  },
  {
    title: 'We take it from there',
    text: `We look after the project from start to finish and keep you in the loop. When the job converts, you earn ${PARTNER_REWARD_PERCENT}%.`,
  },
];

const FAQS = [
  {
    q: 'Who can partner with us?',
    a: 'Agencies, consultants, platforms and individuals who work with businesses that need branding, web design or marketing, and who don’t want to build it themselves.',
  },
  { q: 'Is there a cost to join?', a: 'No. The partnership programme is free to join.' },
  {
    q: 'How does the partner code work?',
    a: `Your client enters it on this page before they book. It takes ${PARTNER_DISCOUNT_PERCENT}% off every package, on the deposit and the balance for projects, and on every month for monthly plans. It only works here.`,
  },
  {
    q: 'How do I get rewarded?',
    a: `You earn ${PARTNER_REWARD_PERCENT}% of what your client pays us, before VAT, once the job converts. On monthly plans, that's ${PARTNER_REWARD_PERCENT}% of the first ${PARTNER_REWARD_MONTHS} months. We can pay it in cash or as credit against your own projects, whichever suits you.`,
  },
  { q: 'How involved do I need to be?', a: 'As much or as little as you like. Some partners stay close to every project, others just make the introduction.' },
];

export default async function PartnerPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string; cancelled?: string }>;
}) {
  const { code, cancelled } = await searchParams;
  const partner = findPartner(code);
  const badCode = Boolean(code?.trim()) && !partner;
  const cancelledPkg = cancelled ? findPackage(cancelled) : null;
  const canBuy = productsCanBuy();
  const call = callUrl();

  return (
    <main className="pt pk pk-partner">
      <section className="pt-hero pk-hero">
        <img className="pt-hero-bg pt-bg-drift" src="/img/web/bg-title.jpg" alt="" />
        <img className="pt-hero-bg pt-bg-drift pt-bg-fade" src="/img/web/bg-voice.jpg" alt="" />
        <header className="pt-bar">
          <span>Visions Design</span>
          <span>Partners</span>
        </header>
        <div className="pt-hero-copy">
          <p className="pt-eyebrow">Partner with Visions</p>
          <h1>Your expertise. <br className="pt-br-wide" />Extended.</h1>
          <p className="pt-lede">
            Partner with an award-winning creative and digital team to deliver more for your clients, unlock new revenue
            and grow together.
          </p>
          <span className="pk-hero-links">
            <a className="pk-hero-custom" href="#code">Have a partner code? See your prices</a>
            <a className="pk-hero-custom" href="#custom">Become a partner</a>
          </span>
        </div>
      </section>

      <section className="pk-sec" aria-label="Visions in numbers">
        <ul className="pk-stats">
          {STATS.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="pk-sec pk-split" aria-labelledby="fewer-h">
        <h2 id="fewer-h">Fewer partners, better relationships.</h2>
        <div>
          <p className="pk-local-intro">
            We work with agencies that don&apos;t build websites themselves, trusted advisors like accountants and
            fractional CMOs, and specialists in security, compliance and IT whose clients need a better-built site.
          </p>
          <p className="pk-local-intro">
            If you have clients who need branding, a website or help getting found, and no one to send them to,
            let&apos;s talk.
          </p>
        </div>
      </section>

      <section className="pk-sec" aria-labelledby="why-h">
        <h2 id="why-h">Why partner with us</h2>
        <ol className="pk-process">
          {WHY.map((w) => (
            <li key={w.title}>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="pk-sec" aria-labelledby="how-h">
        <h2 id="how-h">How it works</h2>
        <ol className="pk-process pk-process-3">
          {STEPS.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="pk-sec" id="code" aria-labelledby="code-h">
        <div className="pk-code">
          <div>
            <p className="pt-eyebrow">Partner code</p>
            {partner ? (
              <>
                <h2 id="code-h">Your code from {partner.name}</h2>
                <p>
                  <strong>{partner.code}</strong> is applied: {PARTNER_DISCOUNT_PERCENT}% off every package below. Choose
                  a package and book online, and the discount comes off at checkout.
                </p>
              </>
            ) : (
              <>
                <h2 id="code-h">Have a partner code?</h2>
                <p>Enter it to see your prices and book online. Your code takes {PARTNER_DISCOUNT_PERCENT}% off every package.</p>
              </>
            )}
          </div>
          <form className="pk-code-form" action="#code" method="get">
            <label htmlFor="partner-code" className="pk-visually-hidden">Partner code</label>
            <input
              id="partner-code"
              name="code"
              defaultValue={partner?.code ?? code ?? ''}
              placeholder="Your partner code"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              maxLength={40}
            />
            <button className="pt-btn" type="submit">{partner ? 'Change code' : 'Apply code'}</button>
            {badCode && (
              <p className="pt-error" role="alert">
                We don&apos;t recognise that code. Please check it with your partner, or get in touch below.
              </p>
            )}
          </form>
        </div>
      </section>

      {cancelledPkg && (
        <p className="pt-note pk-cancelled" role="status">
          Payment cancelled for {cancelledPkg.name}. Nothing has been charged, so you can try again whenever you&apos;re ready.
        </p>
      )}

      <nav className="pk-nav" aria-label="Categories">
        {CATEGORIES.map((c) => (
          <a key={c.id} href={`#${c.id}`}>{c.name}</a>
        ))}
        <a href="#custom">Custom</a>
      </nav>

      {CATEGORIES.map((c) => (
        <section className="pk-cat" id={c.id} key={c.id} aria-labelledby={`${c.id}-h`}>
          <div className="pk-cat-head">
            <h2 id={`${c.id}-h`}>{c.name}</h2>
            <p>{c.lead}</p>
            <span className="pt-pill">
              {c.billing === 'monthly' ? `Monthly · ${minTermOfCategory(c)}-month minimum` : `Project · ${DEPOSIT_PERCENT}% deposit`}
            </span>
          </div>
          <div className="pk-cards">
            {packagesIn(c.id).map((listed) => {
              const p = partnerPackage(listed);
              const monthly = c.billing === 'monthly';
              return (
                <article className={`pt-tier pk-card${p.offer ? ' is-offer' : ''}`} id={p.id} key={p.id}>
                  <div className="pk-card-top">
                    <h3>{p.name}</h3>
                    {p.tag && <span className="pk-tag">{p.tag}</span>}
                  </div>
                  <p className="pt-tier-lead">{p.summary}</p>
                  <p className="pk-price">
                    {(partner || p.offer) && (
                      <s className="pk-was">{gbp(partner ? p.pricePence : p.offer!.wasPence)}</s>
                    )}
                    {gbp(partner ? withCodePence(p.pricePence) : p.pricePence)}
                    {monthly && <span>/mo</span>}
                  </p>
                  <p className="pk-billing">
                    {partner
                      ? monthly
                        ? `+ VAT with your code, ${minTermOfCategory(c)}-month minimum`
                        : `+ VAT with your code. ${gbp(withCodePence(depositPence(p)))} deposit today`
                      : billingNote(p)}
                  </p>
                  <ul>
                    {p.inclusions.map((i) => <li key={i}>{i}</li>)}
                  </ul>
                  {partner ? (
                    <BuyButton
                      packageId={p.id}
                      partner={partner.code}
                      enabled={canBuy}
                      label={monthly ? `Start ${p.name}` : `Book for ${gbp(withCodePence(depositPence(p)))} deposit`}
                    />
                  ) : (
                    <a className="pt-btn pt-btn-ghost pk-details-btn" href="#code">Enter a partner code to book</a>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      ))}

      <CustomEnquiry from="partner" partner />

      <section className="pk-faq" aria-labelledby="faq-h">
        <h2 id="faq-h">Questions</h2>
        {FAQS.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <footer className="pt-foot pk-foot">
        <span>© Visions Design</span>
        <a href="tel:+441925759669">+44 (0) 1925 759 669</a>
        <a href="mailto:info@visionsdesign.co.uk">info@visionsdesign.co.uk</a>
        {call && <a href={call} target="_blank" rel="noopener">Book a meeting</a>}
        {termsUrl() && <a href={termsUrl()}>Terms &amp; conditions</a>}
        {privacyUrl() && <a href={privacyUrl()}>Privacy policy</a>}
      </footer>

      <ScrollReveal />
    </main>
  );
}

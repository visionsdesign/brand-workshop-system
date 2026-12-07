import Link from 'next/link';
import { gbp, liveOffers, offerEnds } from '@/lib/products/catalogue';
import './OfferBanner.css';

/**
 * A scrolling strip across the top of the packages pages while a deal is on.
 * Hidden after the deal's last day. Holds still for people who prefer reduced motion.
 */
export function OfferBanner({ base, only, inline }: { base: string; only?: string; inline?: boolean }) {
  // `only`: just this package's deal. `inline`: a rounded strip inside the page, not across the top.
  const offers = liveOffers().filter((p) => !only || p.id === only);
  if (offers.length === 0) return null;
  const items = offers.map((p) => ({
    id: p.id,
    text: `${p.offer!.label}: ${p.name} for ${gbp(p.pricePence)}/mo, usually ${gbp(p.offer!.wasPence)}. Ends ${offerEnds(p.offer!)}`,
  }));
  // The track holds the message several times over so the loop never shows a gap
  const run = Array.from({ length: 4 }, () => items).flat();
  return (
    <Link className={`pk-offer-banner${inline ? ' is-inline' : ''}`} href={`${base}/${items[0].id}`} aria-label={`${items.map((i) => i.text).join('. ')}. See the deal`}>
      <span className="pk-offer-track" aria-hidden>
        {[0, 1].map((half) => (
          <span className="pk-offer-run" key={half}>
            {run.map((i, n) => (
              <span className="pk-offer-item" key={n}>
                <strong>{i.text}</strong>
                <span className="pk-offer-cta">See the deal →</span>
              </span>
            ))}
          </span>
        ))}
      </span>
    </Link>
  );
}

// The Visions products page: 15 fixed packages, 5 categories × 3 tiers.
// Change a name, price or inclusion here and redeploy. Prices are pence, ex VAT.
// Source: "Visions Design Products Page — Team Brief" (prices still to be approved by Dan).

export type Billing = 'monthly' | 'project';

export interface Category {
  id: string;
  name: string;
  billing: Billing;
  lead: string;
  /** Monthly categories: overrides MIN_TERM_MONTHS */
  minTermMonths?: number;
}

export interface Package {
  /** Used in links (#web-launch) and Stripe metadata. Keep stable once live. */
  id: string;
  category: string;
  name: string;
  /** Monthly fee for recurring packages, full project price for one-offs */
  pricePence: number;
  summary: string;
  inclusions: string[];
  /** Shown as a small tag on the card */
  tag?: string;
  /** A limited-time deal: pricePence is the deal price, shown against wasPence until endsOn */
  offer?: Offer;
  /** Partner prices only: the deposit, kept in step with the normal deposit (see partners.ts) */
  depositOverridePence?: number;
  /** For the team only (Slack purchase message). Never shown to clients or given to Vivi. */
  internalNote?: string;
}

export interface Offer {
  /** e.g. "Christmas deal" */
  label: string;
  /** The usual price, shown crossed out */
  wasPence: number;
  /** Last day of the deal (UK date, YYYY-MM-DD). After it the package leaves the page and can't be bought. */
  endsOn: string;
}

/** Recurring packages run for at least this many months, unless their category sets its own */
export const MIN_TERM_MONTHS = 12;
/** Retainers have a shorter minimum term */
export const RETAINER_MIN_TERM_MONTHS = 3;
/** One-off projects are booked with this share of the price */
export const DEPOSIT_PERCENT = 25;
export const VAT_PERCENT = 20;

export const CATEGORIES: Category[] = [
  { id: 'growth', name: 'Growth', billing: 'monthly', lead: 'Get found, get chosen. Monthly SEO, content and ads to bring in more of the right enquiries.' },
  { id: 'hosting', name: 'Hosting', billing: 'monthly', lead: 'Fast, secure UK hosting for your website, with as much or as little looking after as you need.' },
  { id: 'retainers', name: 'Retainers', billing: 'monthly', minTermMonths: RETAINER_MIN_TERM_MONTHS, lead: 'Your design and development team on standby: a set number of hours every month for whatever your brand and website need next.' },
  { id: 'web', name: 'Web', billing: 'project', lead: 'A new website, designed and built by our team, from a sharp five-page site to a full bespoke build.' },
  { id: 'video', name: 'Video', billing: 'project', lead: 'Video that people watch to the end, from a half-day social shoot to a scripted brand film.' },
  { id: 'branding', name: 'Branding', billing: 'project', lead: 'A brand that looks and sounds like you, from a logo and palette to the full Brand DNA.' },
  { id: 'culture', name: 'Culture', billing: 'project', lead: 'Your brand on the inside: mission, values, culture and onboarding in one private online space your team can reach from anywhere. Made for remote and hybrid teams.' },
];

export const PACKAGES: Package[] = [
  // Growth
  // Christmas deal. Fulfilled by the team through Soro (trysoro.com), white-labelled:
  // never name Soro in anything a client sees (copy, checkout, emails, Vivi).
  {
    id: 'content-autopilot', category: 'growth', name: 'Content Autopilot', pricePence: 14900, tag: 'Christmas deal',
    offer: { label: 'Christmas deal', wasPence: 24900, endsOn: '2026-12-24' },
    summary: 'Fresh, search-ready articles published to your website every day, set up and looked after by our team.',
    inclusions: [
      'We set everything up and connect it to your website',
      'Keyword research for your business and market',
      'Up to 30 SEO articles a month, written in your brand voice',
      'Published for you, with images, meta titles and internal links',
      'Written to be found on Google and in AI search like ChatGPT',
      'Christmas deal price kept for as long as you stay on the plan',
    ],
    internalNote: 'Set up via Soro (trysoro.com) under the Visions account: add the client site, brand voice and CMS connection. White-label, do not mention Soro to the client.',
  },
  {
    id: 'grow-local', category: 'growth', name: 'Grow Local', pricePence: 39500,
    summary: 'Show up when people nearby search for what you do.',
    inclusions: ['Google Business Profile management', 'Local SEO on up to 5 key pages', 'Monthly technical health check', '1 article a month', 'Monthly report'],
  },
  {
    id: 'grow', category: 'growth', name: 'Grow', pricePence: 79500, tag: 'Most popular',
    summary: 'Site-wide SEO and fresh content to grow steadily, month after month.',
    inclusions: ['Everything in Grow Local', 'Site-wide on-page SEO', '2 articles a month', '1 new landing page a quarter', 'Conversion tweaks', 'Quarterly strategy call'],
  },
  {
    id: 'grow-plus', category: 'growth', name: 'Grow Plus', pricePence: 149500,
    summary: 'SEO, content and paid search working together.',
    inclusions: ['Everything in Grow', 'Google Ads management (ad spend billed separately)', '4 articles a month', 'AI search visibility tracking', 'Monthly strategy call'],
  },

  // Hosting
  {
    id: 'essential-hosting', category: 'hosting', name: 'Essential Hosting', pricePence: 3900,
    summary: 'Reliable hosting for a site you look after yourself.',
    inclusions: ['Shared UK server', 'SSL certificate', 'Daily backups', 'Uptime monitoring', 'Changes billed at our hourly rate'],
  },
  {
    id: 'care-plan', category: 'hosting', name: 'Care Plan', pricePence: 9900, tag: 'Best value',
    summary: 'Hosting plus updates, security and an hour of changes every month.',
    inclusions: ['Everything in Essential Hosting', '1 hour of changes a month', 'Core and plugin updates', 'Security monitoring', 'Client portal access', 'Next-working-day response'],
  },
  {
    id: 'dedicated-server', category: 'hosting', name: 'Dedicated Server', pricePence: 24900,
    summary: 'Your own server, a staging site and priority support.',
    inclusions: ['Your own dedicated server', '2 hours of changes a month', 'Staging site', 'Performance tuning', 'Same-day priority response'],
  },

  // Retainers: design and development hours each month (prices proposed, to be approved by Dan)
  {
    id: 'retainer-5', category: 'retainers', name: 'Retainer 5', pricePence: 42500,
    summary: '5 hours of design or development every month, for regular small jobs.',
    inclusions: ['5 hours of design or development a month', 'One team for design and development', 'Requests by email, scheduled in each month', 'Next-working-day response', 'Monthly summary of hours used'],
  },
  {
    id: 'retainer-10', category: 'retainers', name: 'Retainer 10', pricePence: 79500, tag: 'Most popular',
    summary: '10 hours a month with a monthly planning call, so we can plan ahead with you.',
    inclusions: ['10 hours of design or development a month', 'Monthly planning call', 'Priority scheduling', 'Next-working-day response', 'Monthly summary of hours used'],
  },
  {
    id: 'retainer-20', category: 'retainers', name: 'Retainer 20', pricePence: 149500,
    summary: '20 hours a month: a creative and development team working alongside yours.',
    inclusions: ['20 hours of design or development a month', 'Fortnightly planning call', 'Priority scheduling', 'Same-day response', 'Monthly summary of hours used'],
  },

  // Web
  {
    id: 'web-launch', category: 'web', name: 'Launch', pricePence: 199500,
    summary: 'A sharp, mobile-ready site to get you online properly.',
    inclusions: ['Up to 5 pages on our design framework', 'CMS so you can update your own content', 'Mobile-ready', 'Contact form', 'Basic SEO setup', '2 rounds of revisions', 'Around 4 weeks'],
  },
  {
    id: 'web-business', category: 'web', name: 'Business', pricePence: 399500, tag: 'Most popular',
    summary: 'A custom-designed site you can update yourself.',
    inclusions: ['Up to 10 pages, custom design', 'Copy support', 'Blog and CMS, with training', 'Analytics and Search Console setup', 'Around 6 weeks'],
  },
  {
    id: 'web-pro', category: 'web', name: 'Pro', pricePence: 699500,
    summary: 'A bespoke build with an integration or a simple shop.',
    inclusions: ['Up to 20 pages, bespoke design', 'One integration (CRM or booking) or a shop of up to 50 products', 'Conversion copywriting', 'Around 8 to 10 weeks'],
  },

  // Video
  {
    id: 'video-social', category: 'video', name: 'Social Pack', pricePence: 79500,
    summary: 'Short vertical videos ready for your social channels.',
    inclusions: ['Half-day shoot', '3 vertical edits (30 to 60 seconds)', 'Captions', 'Licensed music'],
  },
  {
    id: 'video-brand-film', category: 'video', name: 'Brand Film', pricePence: 199500, tag: 'Most popular',
    summary: 'A hero film for your website, plus cut-downs for social.',
    inclusions: ['Full-day shoot', '60 to 90 second hero film', '3 social cut-downs', 'Light scripting', 'Licensed music'],
  },
  {
    id: 'video-pro', category: 'video', name: 'Video Pro', pricePence: 399500,
    summary: 'A fully scripted production with motion graphics.',
    inclusions: ['Full scripting and storyboard', '2 shoot days', 'Hero film plus 6 cut-downs', 'Motion graphics', '2 rounds of revisions'],
  },

  // Branding
  {
    id: 'brand-starter', category: 'branding', name: 'Brand Starter', pricePence: 99500,
    summary: 'The essentials to look consistent from day one.',
    inclusions: ['Logo with variations', 'Colour palette', 'Typography', 'One-page brand sheet'],
  },
  {
    id: 'brand-identity', category: 'branding', name: 'Brand Identity', pricePence: 249500, tag: 'Most popular',
    summary: 'A complete visual identity, built on a half-day Brand DNA workshop.',
    inclusions: ['Brand DNA workshop (half day)', 'Logo suite', 'Visual identity', 'Brand guidelines', 'Social media templates'],
  },
  {
    id: 'brand-dna', category: 'branding', name: 'Brand DNA', pricePence: 499500,
    summary: 'The full Brand DNA: strategy, voice and identity.',
    inclusions: ['Full Brand DNA workshop and playbook', 'Positioning', 'Tone of voice', 'Full identity and guidelines', 'Stationery and templates'],
  },

  // Culture: an internal brand and culture deck, online and protected (prices proposed, to be approved by Dan)
  {
    id: 'culture-essentials', category: 'culture', name: 'Culture Essentials', pricePence: 149500,
    summary: 'The basics of who you are, in one private online page for your team.',
    inclusions: ['Mission, vision and values', 'A welcome from the founders', 'Up to 3 onboarding videos hosted', 'Password protected', 'Copy shaped by us from what you give us', 'Update the text yourself', 'Around 3 weeks'],
  },
  {
    id: 'culture-deck', category: 'culture', name: 'Culture Deck', pricePence: 299500, tag: 'Most popular',
    summary: 'A full online brand and culture deck to welcome, onboard and align your team.',
    inclusions: ['Everything in Culture Essentials', 'Culture workshop (half day, remote)', 'Ethos, ways of working and remote culture', 'Benefits and perks', 'Meet the team', 'Onboarding section with up to 10 videos', 'Links to your handbook and policies', 'Copywriting throughout', 'Around 5 weeks'],
  },
  {
    id: 'culture-hub', category: 'culture', name: 'Culture Hub', pricePence: 549500,
    summary: 'Your culture deck and full staff handbook together, with a login for every team member.',
    inclusions: ['Everything in Culture Deck', 'Culture workshop (full day)', 'Staff handbook written and designed online', 'A login for each team member', 'Step-by-step onboarding for new starters', 'Up to 25 videos hosted', 'Training so your team can keep it up to date', 'Around 8 weeks'],
  },
];

export const categoryOf = (p: Package) => CATEGORIES.find((c) => c.id === p.category)!;
/** The minimum term for a monthly category or package, in months */
export const minTermOfCategory = (c: Category) => c.minTermMonths ?? MIN_TERM_MONTHS;
export const minTerm = (p: Package) => minTermOfCategory(categoryOf(p));
export const findPackage = (id: string) => PACKAGES.find((p) => p.id === id) ?? null;
/** Packages on sale now (a deal disappears after its last day) */
export const packagesIn = (categoryId: string) => PACKAGES.filter((p) => p.category === categoryId && onSale(p));

/** Today's date in the UK, YYYY-MM-DD */
const ukToday = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/London' });
/** False once a deal has ended */
export const onSale = (p: Package) => !p.offer || ukToday() <= p.offer.endsOn;
/** Deals running today */
export const liveOffers = () => PACKAGES.filter((p) => p.offer && onSale(p));
/** "14 December" */
export const offerEnds = (o: Offer) =>
  new Date(`${o.endsOn}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'Europe/London' });

/** 25% of the project price, rounded to whole pounds so the card and checkout read cleanly */
export const depositPence = (p: Package) =>
  p.depositOverridePence ?? Math.round((p.pricePence * DEPOSIT_PERCENT) / 100 / 100) * 100;
export const balancePence = (p: Package) => p.pricePence - depositPence(p);

export function gbp(pence: number): string {
  return (pence / 100).toLocaleString('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: pence % 100 ? 2 : 0,
  });
}

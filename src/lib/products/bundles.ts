// Bundles: packages sold together at a saving on the project parts.
// One checkout takes the deposit on the projects today and sets up the monthly
// plans to start later, around when the new site launches.
// Prices are proposals (about 10% off the project parts): to be approved by Dan.
import {
  categoryOf,
  DEPOSIT_PERCENT,
  findPackage,
  gbp,
  type Package,
} from './catalogue';

export interface Bundle {
  /** Used in links and Stripe metadata. Keep stable once live. */
  id: string;
  name: string;
  tag?: string;
  summary: string;
  forWho: string;
  /** Package ids, projects first */
  packages: string[];
  /** The bundle price for the project parts, ex VAT. Monthly plans stay at their usual price. */
  projectPricePence: number;
  /** Monthly plans start this many days after purchase, around launch */
  monthlyStartDays: number;
  /** Package used to choose testimonials and case studies */
  proofFrom: string;
}

export const BUNDLES: Bundle[] = [
  {
    id: 'foundation-bundle',
    name: 'Foundation',
    summary: 'A logo, a website and hosting: everything a new business needs to look professional online.',
    forWho: 'New and smaller businesses that want to get set up properly from day one, in one go.',
    packages: ['brand-starter', 'web-launch', 'essential-hosting'],
    projectPricePence: 269500,
    monthlyStartDays: 30,
    proofFrom: 'web-launch',
  },
  {
    id: 'momentum-bundle',
    name: 'Momentum',
    tag: 'Most popular',
    summary: 'A full identity, a custom website, then monthly care and local SEO to keep the enquiries coming.',
    forWho: 'Established businesses ready to refresh their brand and website, and keep growing after launch.',
    packages: ['brand-identity', 'web-business', 'care-plan', 'grow-local'],
    projectPricePence: 584500,
    monthlyStartDays: 45,
    proofFrom: 'web-business',
  },
  {
    id: 'scale-bundle',
    name: 'Scale',
    summary: 'Strategy, a bespoke website, a brand film and monthly growth, all working together.',
    forWho: 'Businesses repositioning or scaling up that want their brand, website, video and marketing joined up.',
    packages: ['brand-dna', 'web-pro', 'video-brand-film', 'dedicated-server', 'grow'],
    projectPricePence: 1259500,
    monthlyStartDays: 60,
    proofFrom: 'brand-dna',
  },
];

export const findBundle = (id: string) => BUNDLES.find((b) => b.id === id) ?? null;

export const bundlePackages = (b: Bundle): Package[] => b.packages.map((id) => findPackage(id)!).filter(Boolean);
export const bundleProjects = (b: Bundle) => bundlePackages(b).filter((p) => categoryOf(p).billing === 'project');
export const bundleMonthly = (b: Bundle) => bundlePackages(b).filter((p) => categoryOf(p).billing === 'monthly');

/** What the projects would cost bought separately */
export const bundleListPence = (b: Bundle) => bundleProjects(b).reduce((t, p) => t + p.pricePence, 0);
export const bundleSavingPence = (b: Bundle) => bundleListPence(b) - b.projectPricePence;
export const bundleMonthlyPence = (b: Bundle) => bundleMonthly(b).reduce((t, p) => t + p.pricePence, 0);
/** 25% of the bundle's project price, rounded to whole pounds */
export const bundleDepositPence = (b: Bundle) => Math.round((b.projectPricePence * DEPOSIT_PERCENT) / 100 / 100) * 100;
export const bundleBalancePence = (b: Bundle) => b.projectPricePence - bundleDepositPence(b);

/** Bundle names read as "Momentum bundle" everywhere */
export const bundleTitle = (b: Bundle) => `${b.name} bundle`;

/** One-line price, e.g. "£5,845 + £494/mo" */
export const bundlePriceLine = (b: Bundle) =>
  `${gbp(b.projectPricePence)}${bundleMonthly(b).length ? ` + ${gbp(bundleMonthlyPence(b))}/mo` : ''}`;

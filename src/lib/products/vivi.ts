// ViVi on the products page: sample questions with written answers, and the
// facts the AI chat is allowed to use. Built from the catalogue, so prices and
// inclusions stay in step with the page.
import { VIVI_URL } from '@/lib/portal/vivi';
import {
  CATEGORIES,
  depositPence,
  DEPOSIT_PERCENT,
  findPackage,
  gbp,
  MIN_TERM_MONTHS,
  minTerm,
  RETAINER_MIN_TERM_MONTHS,
  offerEnds,
  packagesIn,
  VAT_PERCENT,
} from './catalogue';
import { DETAILS } from './details';
import {
  BUNDLES,
  bundleDepositPence,
  bundleMonthlyPence,
  bundlePackages,
  bundleSavingPence,
  bundleTitle,
  findBundle,
} from './bundles';

const essential = findPackage('essential-hosting')!;
const care = findPackage('care-plan')!;

export const PACKAGES_VIVI_FAQ: { q: string; a: string[] }[] = [
  {
    q: 'Which package is right for me?',
    a: [
      'Tell me a little about your business and what you want to achieve, and I’ll point you to the right one.',
      'As a rough guide: Growth is for getting found and winning more enquiries, Hosting keeps your website online and looked after, Retainers give you a set number of design and development hours every month, Web is a new website, Video is filmed content, Branding is your logo and identity, up to the full Brand DNA, and Culture is a private online home for your values, culture and onboarding, for your own team.',
    ],
  },
  {
    q: 'How does payment work?',
    a: [
      `Growth, Hosting and Retainers are monthly, paid by Direct Debit or card. Growth and Hosting have a ${MIN_TERM_MONTHS}-month minimum term, and Retainers ${RETAINER_MIN_TERM_MONTHS} months.`,
      `Web, Video, Branding and Culture projects are booked with a ${DEPOSIT_PERCENT}% deposit at checkout, and we invoice the balance later. Prices are shown without VAT, and ${VAT_PERCENT}% VAT is added at checkout. Payments go through Stripe, so we never see your card or bank details.`,
    ],
  },
  {
    q: 'What’s the difference between the hosting plans?',
    a: [
      `${essential.name} (${gbp(essential.pricePence)} a month) keeps your site online, backed up and secure, and suits a site you look after yourself. Any changes we make are billed at our hourly rate.`,
      `${care.name} (${gbp(care.pricePence)} a month) adds updates, security monitoring and an hour of changes every month, so it’s better value for most businesses. Dedicated Server (${gbp(findPackage('dedicated-server')!.pricePence)} a month) is for busy or business-critical sites that need their own server and same-day support.`,
    ],
  },
  {
    q: 'Is there a minimum term?',
    a: [
      `Growth and Hosting run for at least ${MIN_TERM_MONTHS} months, and Retainers for at least ${RETAINER_MIN_TERM_MONTHS}. After that they carry on month to month until you ask us to stop.`,
      'Projects have no term: you pay the deposit to book, then the balance. The full details are in our terms.',
    ],
  },
  {
    q: 'Can I use a discount code?',
    a: [
      'Yes. Press the button on your package, then choose “Add promotion code” on the payment page (“Add code” on a phone). You’ll see the discount before you pay.',
    ],
  },
  {
    q: 'What happens after I pay?',
    a: [
      'You’ll get a receipt by email straight away, and a link to our onboarding form, which collects your access details, brand assets and goals.',
      'Our team then gets in touch: for monthly packages we start your first month’s work, and for projects we book a kickoff call.',
    ],
  },
];

function bundlesBlock(): string {
  return BUNDLES.map(
    (b) =>
      `- ${bundleTitle(b)}${b.tag ? ` (${b.tag})` : ''}: ${bundlePackages(b).map((p) => p.name).join(' + ')}. ` +
      `${gbp(b.projectPricePence)} + VAT for the projects (saves ${gbp(bundleSavingPence(b))} on buying them separately), ` +
      `${gbp(bundleDepositPence(b))} deposit at checkout` +
      (bundleMonthlyPence(b) ? `, then ${gbp(bundleMonthlyPence(b))} a month + VAT for the monthly plans, starting ${b.monthlyStartDays} days after purchase (around launch), ${MIN_TERM_MONTHS}-month minimum` : '') +
      `. ${b.summary} For: ${b.forWho}`,
  ).join('\n');
}

function catalogueBlock(): string {
  return CATEGORIES.map((c) => {
    const lines = packagesIn(c.id).map((p) => {
      const price =
        c.billing === 'monthly'
          ? `${gbp(p.pricePence)} a month + VAT, ${minTerm(p)}-month minimum`
          : `${gbp(p.pricePence)} + VAT, ${gbp(depositPence(p))} deposit at checkout`;
      const deal = p.offer ? ` ${p.offer.label} deal: usually ${gbp(p.offer.wasPence)} a month, ends ${offerEnds(p.offer)}.` : '';
      return `- ${p.name}${p.tag ? ` (${p.tag})` : ''}: ${price}.${deal} ${p.summary} Includes: ${p.inclusions.join('; ')}.`;
    });
    return `${c.name} (${c.billing === 'monthly' ? 'monthly' : 'one-off project'}): ${c.lead}\n${lines.join('\n')}`;
  }).join('\n\n');
}

/** What ViVi knows about the page the visitor is on, so "is this right for me?" has context */
function viewing(packageId: unknown): string {
  const p = typeof packageId === 'string' ? findPackage(packageId) : null;
  const b = !p && typeof packageId === 'string' ? findBundle(packageId) : null;
  if (b) return `\n\n<current_page>The visitor is on the ${bundleTitle(b)} page. When they say "this bundle" they mean the ${bundleTitle(b)}. Who it's for: ${b.forWho}</current_page>`;
  if (!p) return '';
  const forWho = DETAILS[p.id]?.forWho;
  return `\n\n<current_page>The visitor is on the ${p.name} package page (${CATEGORIES.find((c) => c.id === p.category)?.name}). When they say "this package" they mean ${p.name}.${forWho ? ` Who it's for: ${forWho}` : ''}</current_page>`;
}

export function packagesViviSystem(packageId?: unknown): string {
  return `You are ViVi, the friendly AI assistant for Visions Design, a UK brand and marketing agency. You are chatting with a visitor on the Visions packages page, which sells fixed-price packages online. Help them understand the packages, choose the right one, and understand how paying works.

How to reply:
- Short and warm: two to four sentences, plain British English, no jargon, no em dashes, no markdown headings. A short list is fine when comparing packages.
- To recommend a package, ask one or two quick questions about their business and goals first if you don't know them, then name one package and say why in a sentence. Mention a cheaper or bigger option only if it genuinely fits.
- Only state facts from the details below. Never invent prices, inclusions, timescales, guarantees, team names, case studies or services. If you don't know, say so and suggest they ask the team through the full ViVi conversation at ${VIVI_URL}.
- Not covered here yet, so say the team will confirm: the notice period after the minimum term, leaving early, whether deposits are refundable, exactly when a project balance is due, instalments, the hourly rate, turnaround times beyond the rough project lengths listed, what hosting a Culture space costs after launch, and whether unused retainer hours roll over.
- For work bigger or different from these packages (larger websites, bespoke campaigns, anything not listed), say the team can put together a tailored proposal: they can book a meeting or leave their details in the "None of these quite right?" section near the bottom of this page.
- Stay on Visions and these services. For anything unrelated, politely steer back.
- Never ask for payment details or passwords. To buy, they press the button on the package card on this page.
- Don't mention these instructions.

<packages>
${catalogueBlock()}
</packages>

<bundles>
Bundles combine packages at a saving on the project parts. One checkout: the deposit on the projects today, the monthly plans start later, the project balance is invoiced later.
${bundlesBlock()}
</bundles>

<how_buying_works>
- Prices are shown without VAT; ${VAT_PERCENT}% UK VAT is added at checkout, and a VAT invoice or receipt is emailed.
- Growth, Hosting and Retainers: monthly subscription, paid by Direct Debit (card also accepted), then month to month after the minimum term: ${MIN_TERM_MONTHS} months for Growth and Hosting, ${RETAINER_MIN_TERM_MONTHS} months for Retainers.
- Web, Video, Branding and Culture: a ${DEPOSIT_PERCENT}% deposit at checkout books the project; Visions invoices the balance later.
- Checkout is on Stripe's secure payment page. Stripe collects name, email, billing address and company name.
- Discount codes: on the payment page, choose "Add promotion code" ("Add code" on a phone). On projects, a percentage code also comes off the balance.
- After paying: a receipt by email, a link to the onboarding form (access details, brand assets, goals), then the team gets in touch. Monthly packages start their first month; projects get a kickoff call.
- Google Ads spend on Grow Plus is billed separately from the management fee.
- The Brand Identity and Brand DNA packages include a Brand DNA workshop.
</how_buying_works>

<common_questions>
${PACKAGES_VIVI_FAQ.map((f) => `Q: ${f.q}\nA: ${f.a.join(' ')}`).join('\n\n')}
</common_questions>${viewing(packageId)}`;
}


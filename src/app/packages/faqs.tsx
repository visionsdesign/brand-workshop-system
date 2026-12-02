import { DEPOSIT_PERCENT, MIN_TERM_MONTHS, RETAINER_MIN_TERM_MONTHS, VAT_PERCENT } from '@/lib/products/catalogue';

// Questions that apply to every package, shown on the overview and on each package page.

export const callUrl = () => process.env.PRODUCTS_CALL_URL || 'https://www.visionsdesign.co.uk/book-a-meeting';
export const termsUrl = () => process.env.PRODUCTS_TERMS_URL || '';
export const privacyUrl = () => process.env.PRODUCTS_PRIVACY_URL || '';

export function generalFaqs(): { q: string; a: React.ReactNode }[] {
  const call = callUrl();
  return [
    {
      q: 'How does payment work?',
      a: (
        <>
          Growth, Hosting and Retainers are monthly, collected by Direct Debit (or card if you prefer). Web, Video, Branding and Culture
          projects are booked with a {DEPOSIT_PERCENT}% deposit today, and we invoice the balance later. Every payment
          goes through Stripe, so we never see your card or bank details.
        </>
      ),
    },
    {
      q: 'Is there a minimum term?',
      a: (
        <>
          Growth and Hosting run for at least {MIN_TERM_MONTHS} months, and Retainers for at least{' '}
          {RETAINER_MIN_TERM_MONTHS}. After that they carry on month to month until you ask us to stop. The full terms
          are in our T&amp;Cs.
        </>
      ),
    },
    {
      q: 'Can I cancel?',
      a: (
        <>
          After the minimum term ({MIN_TERM_MONTHS} months, or {RETAINER_MIN_TERM_MONTHS} for Retainers), yes. Just let
          us know. Cancelling inside the minimum term is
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
          Press the buy button on your package page, then choose &ldquo;Add promotion code&rdquo; (&ldquo;Add code&rdquo; on a phone)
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

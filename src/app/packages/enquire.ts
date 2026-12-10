'use server';

import { createHash } from 'node:crypto';
import { headers } from 'next/headers';
import { CATEGORIES } from '@/lib/products/catalogue';
import { addEnquiry } from '@/lib/portal/enquiries';
import { notifyEnquiry } from '@/lib/portal/notify';
import { hit } from '@/lib/portal/ratelimit';
import { productLabel } from '@/lib/products/purchases';

export interface CustomState {
  ok?: boolean;
  error?: string;
  values?: Record<string, string>;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * "None of these are quite right": save the visitor's details as an enquiry
 * (team area, HubSpot and Slack, the same as brand workshop enquiries).
 */
export async function enquireCustom(_prev: CustomState | undefined, form: FormData): Promise<CustomState> {
  const get = (k: string, max: number) => String(form.get(k) ?? '').trim().slice(0, max);
  const values = {
    name: get('name', 120), email: get('email', 200), phone: get('phone', 40), company: get('company', 160),
    message: get('message', 2000), contactBy: get('contactBy', 10),
  };
  // Bots fill in the hidden field; pretend it worked
  if (get('website', 200)) return { ok: true };
  if (!values.name || !values.email) return { error: 'Please add your name and email.', values };
  if (!EMAIL.test(values.email)) return { error: 'That email address does not look right.', values };
  if (values.contactBy === 'phone' && !values.phone) return { error: 'Add a phone number, or choose email.', values };

  // A few per visitor per hour, and a ceiling per day for the whole site
  const h = await headers();
  const ip = h.get('x-nf-client-connection-ip') ?? h.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  const visitor = createHash('sha256').update(`${process.env.SESSION_SECRET ?? ''}|${ip}`).digest('hex').slice(0, 24);
  const hour = new Date().toISOString().slice(0, 13);
  if ((await hit(`enq:${visitor}:${hour}`)) > 5 || (await hit(`enq:all:${hour.slice(0, 10)}`)) > 200) {
    return { error: 'We have had a lot of messages just now. Please try again a little later, or book a call.', values };
  }

  // What they ticked and where they were, written above their message for the team
  const areas = CATEGORIES.filter((c) => form.getAll('areas').includes(c.id)).map((c) => c.name);
  const fromId = get('from', 60);
  const charity = fromId === 'local-charity';
  const from =
    fromId === 'local' || charity ? 'local businesses' : fromId === 'partner' ? 'partner' : productLabel(fromId);
  const context = [
    charity ? 'CHARITY: asked about our charity discount or free work' : '',
    areas.length ? `Interested in: ${areas.join(', ')}` : '',
    from ? `Sent from the ${from} page` : 'Sent from the packages page',
  ].filter(Boolean);

  const enquiry = {
    name: values.name, email: values.email, phone: values.phone, company: values.company,
    interest: 'custom_package' as const,
    message: [context.join('\n'), values.message].filter(Boolean).join('\n\n'),
    contactBy: (values.contactBy === 'phone' ? 'phone' : 'email') as 'phone' | 'email',
  };
  try {
    await addEnquiry(enquiry);
    notifyEnquiry(enquiry);
  } catch (err) {
    console.error('saving custom package enquiry failed', err);
    return { error: 'That did not send. Please try again, or book a call instead.', values };
  }
  return { ok: true };
}

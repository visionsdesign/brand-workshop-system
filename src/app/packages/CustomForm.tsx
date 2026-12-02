'use client';

import { useActionState } from 'react';
import { CATEGORIES } from '@/lib/products/catalogue';
import { enquireCustom } from './enquire';

/** The "something custom" contact form. `from` is the package or bundle page it was sent from. */
export function CustomForm({ from }: { from?: string }) {
  const [state, action, pending] = useActionState(enquireCustom, undefined);
  const v = state?.values ?? {};
  if (state?.ok) {
    return (
      <div className="pt-enquiry-done pk-custom-done" role="status">
        <strong>Thank you, we&apos;ve got your details.</strong>
        <p>Someone from our team will be in touch soon to talk through what you need.</p>
      </div>
    );
  }
  return (
    <form className="pt-form pk-custom-form" action={action}>
      <input type="hidden" name="from" value={from ?? ''} />
      <div className="pt-form-row">
        <label>
          Your name
          <input name="name" defaultValue={v.name} autoComplete="name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" defaultValue={v.email} autoComplete="email" required />
        </label>
      </div>
      <div className="pt-form-row">
        <label>
          <span>Company <em>(optional)</em></span>
          <input name="company" defaultValue={v.company} autoComplete="organization" />
        </label>
        <label>
          <span>Phone <em>(optional)</em></span>
          <input name="phone" type="tel" defaultValue={v.phone} autoComplete="tel" />
        </label>
      </div>
      <fieldset className="pk-areas">
        <legend>
          What are you interested in? <em>(optional)</em>
        </legend>
        <div>
          {CATEGORIES.map((c) => (
            <label key={c.id} className="pk-chip">
              <input type="checkbox" name="areas" value={c.id} />
              <span>{c.name}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        <span>Tell us a little about what you need <em>(optional)</em></span>
        <textarea
          name="message"
          rows={3}
          defaultValue={v.message}
          maxLength={2000}
          placeholder="What you're hoping to achieve, rough timings or budget, anything that didn't fit the packages…"
        />
      </label>
      <label>
        Best way to reach you
        <select name="contactBy" defaultValue={v.contactBy || 'email'}>
          <option value="email">Email</option>
          <option value="phone">Phone</option>
        </select>
      </label>
      {/* Left empty by people; bots tend to fill it in */}
      <label className="pt-hp" aria-hidden>
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      {state?.error && <p className="pt-error" role="alert">{state.error}</p>}
      <p className="pt-hint">We&apos;ll only use your details to talk to you about your project.</p>
      <button className="pt-btn" disabled={pending}>{pending ? 'Sending…' : 'Ask the team to get in touch'}</button>
    </form>
  );
}

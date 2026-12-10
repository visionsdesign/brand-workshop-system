import { callUrl } from './faqs';
import { CustomForm } from './CustomForm';

/**
 * "None of these quite right?": book a meeting, or leave details for the team.
 * On the overview (id="custom") and at the foot of every package and bundle page.
 */
export function CustomEnquiry({ from, charity, partner }: { from?: string; charity?: boolean; partner?: boolean }) {
  const call = callUrl();
  if (partner) {
    return (
      <section className="pk-custom" id="custom" aria-labelledby="custom-h">
        <div className="pk-custom-copy">
          <p className="pt-eyebrow">Become a partner</p>
          <h2 id="custom-h">Let&apos;s make it official.</h2>
          <p>
            Every good partnership starts with a conversation. Tell us a little about you and how you work with your
            clients, and we&apos;ll set you up with your own partner code.
          </p>
          {call && (
            <a className="pt-btn pk-custom-call" href={call} target="_blank" rel="noopener">
              Book a partnership call
            </a>
          )}
        </div>
        <div className="pk-custom-form-wrap">
          <CustomForm from={from} />
        </div>
      </section>
    );
  }
  if (charity) {
    return (
      <section className="pk-custom" id="custom" aria-labelledby="custom-h">
        <div className="pk-custom-copy">
          <p className="pt-eyebrow">Visions Cares</p>
          <h2 id="custom-h">Tell us about your charity</h2>
          <p>
            We offer discounts to local charities, and a few lucky ones get their project for free. Tell us a little
            about your charity and what you need, and we&apos;ll be in touch.
          </p>
          {call && (
            <a className="pt-btn pk-custom-call" href={call} target="_blank" rel="noopener">
              Book a meeting
            </a>
          )}
        </div>
        <div className="pk-custom-form-wrap">
          <CustomForm from={from} />
        </div>
      </section>
    );
  }
  return (
    <section className="pk-custom" id="custom" aria-labelledby="custom-h">
      <div className="pk-custom-copy">
        <p className="pt-eyebrow">Something custom</p>
        <h2 id="custom-h">None of these quite right?</h2>
        <p>
          Every business is different. If you need more than a package covers, a mix of things, or something we haven&apos;t
          listed, we&apos;ll shape a proposal around you.
        </p>
        <p>Book a meeting with the team, or leave your details and we&apos;ll get back to you.</p>
        {call && (
          <a className="pt-btn pk-custom-call" href={call} target="_blank" rel="noopener">
            Book a meeting
          </a>
        )}
      </div>
      <div className="pk-custom-form-wrap">
        <CustomForm from={from} />
      </div>
    </section>
  );
}

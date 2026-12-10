'use client';

import { useActionState } from 'react';
import { buyPackage } from './actions';

export function BuyButton({
  packageId,
  label,
  enabled,
  partner,
}: {
  packageId: string;
  label: string;
  enabled: boolean;
  /** A partner code, from the partner page */
  partner?: string;
}) {
  const [state, action, pending] = useActionState(buyPackage, undefined);
  if (!enabled) {
    return (
      <button className="pt-btn pt-btn-ghost" disabled title="Online purchase opens soon">
        Buy online (coming soon)
      </button>
    );
  }
  return (
    <form action={action} className="pk-buy">
      <input type="hidden" name="package" value={packageId} />
      {partner && <input type="hidden" name="partner" value={partner} />}
      <button className="pt-btn" disabled={pending}>{pending ? 'Opening secure checkout…' : label}</button>
      {state?.error && <p className="pt-error" role="alert">{state.error}</p>}
    </form>
  );
}

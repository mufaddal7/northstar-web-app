"use client";

import { useActionState } from "react";

type ResetState = { error?: string; success?: string };

export function BackOfficePasswordResetForm({
  mode,
  token,
  action,
}: {
  mode: "request" | "reset";
  token?: string;
  action: (state: ResetState, formData: FormData) => Promise<ResetState>;
}) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} className="mt-7 grid gap-5">
      {mode === "request" ? (
        <div>
          <label htmlFor="reset-email" className="text-sm font-bold">Account email</label>
          <input id="reset-email" name="email" type="email" required autoComplete="email" className="mt-2 min-h-12 w-full rounded-sm border border-border bg-surface px-4 text-foreground" />
        </div>
      ) : (
        <>
          {token ? <input type="hidden" name="token" value={token} /> : null}
          <div>
            <label htmlFor="new-password" className="text-sm font-bold">New password</label>
            <input id="new-password" name="password" type="password" required minLength={16} autoComplete="new-password" className="mt-2 min-h-12 w-full rounded-sm border border-border bg-surface px-4 text-foreground" />
          </div>
          <div>
            <label htmlFor="confirm-password" className="text-sm font-bold">Confirm new password</label>
            <input id="confirm-password" name="confirmPassword" type="password" required minLength={16} autoComplete="new-password" className="mt-2 min-h-12 w-full rounded-sm border border-border bg-surface px-4 text-foreground" />
          </div>
        </>
      )}
      {state.error ? <p role="alert" className="text-sm font-semibold text-status-error">{state.error}</p> : null}
      {state.success ? <p role="status" className="text-sm font-semibold text-status-success">{state.success}</p> : null}
      <button type="submit" disabled={pending} className="min-h-12 rounded-sm bg-brand-gold px-5 py-3 text-sm font-bold text-brand-navy hover:bg-brand-gold-light">
        {pending ? "Please wait..." : mode === "request" ? "Email reset link" : "Set new password"}
      </button>
    </form>
  );
}

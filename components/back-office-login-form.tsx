"use client";

import { useActionState } from "react";

type LoginState = { error?: string };

export function BackOfficeLoginForm({
  action,
}: {
  action: (state: LoginState, formData: FormData) => Promise<LoginState>;
}) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} className="mt-8 grid gap-5">
      <div>
        <label htmlFor="email" className="text-sm font-bold">
          Work email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          className="mt-2 min-h-12 w-full rounded-sm border border-border bg-surface px-4 text-foreground"
        />
      </div>
      <div>
        <label htmlFor="password" className="text-sm font-bold">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="mt-2 min-h-12 w-full rounded-sm border border-border bg-surface px-4 text-foreground"
        />
      </div>
      {state.error ? (
        <p role="alert" className="text-sm font-semibold text-status-error">
          {state.error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="min-h-12 rounded-sm bg-brand-gold px-5 py-3 text-sm font-bold text-brand-navy hover:bg-brand-gold-light"
      >
        {pending ? "Checking access..." : "Sign in"}
      </button>
    </form>
  );
}

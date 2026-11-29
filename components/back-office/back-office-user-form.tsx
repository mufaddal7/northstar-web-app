"use client";

import { useActionState } from "react";
import type { BackOfficeRole } from "@/lib/back-office/rbac";

type UserFormState = { error?: string; success?: string };

export function BackOfficeUserForm({
  action,
  roles,
}: {
  action: (state: UserFormState, formData: FormData) => Promise<UserFormState>;
  roles: Array<{ name: BackOfficeRole; label: string }>;
}) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} className="grid gap-4">
      <div>
        <label htmlFor="user-name" className="text-sm font-bold">Name</label>
        <input id="user-name" name="name" required maxLength={100} className="mt-2 min-h-11 w-full rounded-sm border border-border bg-surface px-3 text-foreground" />
      </div>
      <div>
        <label htmlFor="user-email" className="text-sm font-bold">Work email</label>
        <input id="user-email" name="email" type="email" required maxLength={254} className="mt-2 min-h-11 w-full rounded-sm border border-border bg-surface px-3 text-foreground" />
      </div>
      <div>
        <label htmlFor="user-password" className="text-sm font-bold">Temporary password</label>
        <input id="user-password" name="password" type="password" required minLength={16} autoComplete="new-password" className="mt-2 min-h-11 w-full rounded-sm border border-border bg-surface px-3 text-foreground" />
        <p className="mt-1 text-xs text-muted">At least 16 characters. Share it through a secure channel.</p>
      </div>
      <div>
        <label htmlFor="user-role" className="text-sm font-bold">Role</label>
        <select id="user-role" name="role" defaultValue="operator" className="mt-2 min-h-11 w-full rounded-sm border border-border bg-surface px-3 text-foreground">
          {roles.map((role) => <option key={role.name} value={role.name}>{role.label}</option>)}
        </select>
      </div>
      {state.error ? <p role="alert" className="text-sm font-semibold text-status-error">{state.error}</p> : null}
      {state.success ? <p role="status" className="text-sm font-semibold text-status-success">{state.success}</p> : null}
      <button type="submit" disabled={pending} className="min-h-11 rounded-sm bg-brand-gold px-4 py-2 text-sm font-bold text-brand-navy">
        {pending ? "Creating user..." : "Create user"}
      </button>
    </form>
  );
}

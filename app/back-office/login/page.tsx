import { redirect } from "next/navigation";
import { BackOfficeLoginForm } from "@/components/back-office-login-form";
import { authenticateBackOfficeUser, recordBackOfficeAudit } from "@/lib/back-office/rbac";
import { establishBackOfficeSession, getCurrentBackOfficeUser } from "@/lib/back-office/session";

export default async function BackOfficeLoginPage() {
  const currentUser = await getCurrentBackOfficeUser();
  if (currentUser) {
    redirect(currentUser.mustResetPassword ? "/back-office/reset-password" : "/back-office");
  }

  async function login(
    _state: { error?: string },
    formData: FormData,
  ): Promise<{ error?: string }> {
    "use server";
    const email = String(formData.get("email") || "");
    const password = String(formData.get("password") || "");
    if (!email || !password) return { error: "Enter your email and password." };
    let user;
    try {
      user = await authenticateBackOfficeUser(email, password);
      if (!user) return { error: "Those credentials could not be verified." };
      await establishBackOfficeSession(user.id);
      await recordBackOfficeAudit(user.id, "session.created");
    } catch (error) {
      console.error("[back-office] Login failed:", error);
      return { error: "The back office is unavailable right now." };
    }
    redirect(user.mustResetPassword ? "/back-office/reset-password" : "/back-office");
  }

  return (
    <main className="min-h-screen bg-surface-muted px-5 py-16 text-foreground sm:px-8">
      <div className="mx-auto max-w-md rounded-sm border border-border bg-surface p-7 shadow-sm sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
          Restricted access
        </p>
        <h1 className="mt-4 font-display text-4xl tracking-[-0.03em]">
          Northstar back office
        </h1>
        <p className="mt-4 text-sm leading-7 text-muted">
          Monitor incoming leads, maturity scans, inquiries and newsletter activity.
        </p>
        <BackOfficeLoginForm action={login} />
        <a href="/back-office/reset-password" className="mt-5 inline-block text-sm font-semibold text-muted underline underline-offset-4">
          Forgot or reset your password?
        </a>
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { BackOfficePasswordResetForm } from "@/components/back-office-password-reset-form";
import { createBackOfficePasswordResetToken, consumeBackOfficePasswordResetToken, recordBackOfficeAudit, resetBackOfficePassword } from "@/lib/back-office/rbac";
import { establishBackOfficeSession, getCurrentBackOfficeUser } from "@/lib/back-office/session";
import { createBackOfficePasswordResetEmail } from "@/lib/emails/back-office-access";
import { sendEmail } from "@/lib/email-service";

export const metadata: Metadata = {
  title: "Reset back-office password",
  robots: { index: false, follow: false },
};

export default async function BackOfficeResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const token = (await searchParams).token?.trim();
  const currentUser = await getCurrentBackOfficeUser();

  async function requestReset(
    _state: { error?: string; success?: string },
    formData: FormData,
  ) {
    "use server";
    const email = String(formData.get("email") || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { error: "Enter the email used for your back-office account." };
    }
    try {
      const request = await createBackOfficePasswordResetToken(email);
      if (request) {
        await sendEmail({
          to: request.email,
          ...createBackOfficePasswordResetEmail({ name: request.name, token: request.token }),
        });
      }
    } catch (error) {
      console.error("[back-office] Password reset email failed:", error);
    }
    return {
      success: "If that email belongs to an active back-office account, a reset link has been sent to it.",
    };
  }

  async function resetPassword(
    _state: { error?: string; success?: string },
    formData: FormData,
  ) {
    "use server";
    const password = String(formData.get("password") || "");
    const confirmPassword = String(formData.get("confirmPassword") || "");
    const submittedToken = String(formData.get("token") || "").trim();
    if (password.length < 16) return { error: "Passwords must be at least 16 characters." };
    if (password !== confirmPassword) return { error: "The passwords do not match." };

    let userId: string | undefined;
    let currentUserId: string | undefined;
    if (submittedToken) {
      userId = await consumeBackOfficePasswordResetToken(submittedToken);
      if (!userId) return { error: "This reset link is invalid or has expired." };
    } else {
      const user = await getCurrentBackOfficeUser();
      userId = user?.id;
      currentUserId = user?.id;
      if (!userId) return { error: "Your reset session is no longer valid. Request a new reset link." };
    }

    await resetBackOfficePassword(userId, password);
    if (currentUserId === userId) {
      await establishBackOfficeSession(userId);
      await recordBackOfficeAudit(userId, "password.reset");
      redirect("/back-office");
    }
    redirect("/back-office/login");
  }

  const isForcedReset = Boolean(currentUser && !token && currentUser.mustResetPassword);
  const isResetForm = Boolean(token || currentUser);
  return (
    <main className="min-h-screen bg-surface-muted px-5 py-16 text-foreground sm:px-8">
      <div className="mx-auto max-w-md rounded-sm border border-border bg-surface p-7 shadow-sm sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
          {isForcedReset ? "Action required" : "Account recovery"}
        </p>
        <h1 className="mt-4 font-display text-4xl tracking-[-0.03em]">
          {isForcedReset || token ? "Set a new password" : "Reset your password"}
        </h1>
        <p className="mt-4 text-sm leading-7 text-muted">
          {isForcedReset
            ? "Your temporary password must be replaced before you can access the back office."
            : isResetForm
              ? "Choose a new password for your Northstar back-office account."
              : "Enter your account email. If it belongs to an active back-office user, we will send a single-use reset link to that address."}
        </p>
        <BackOfficePasswordResetForm
          mode={isResetForm ? "reset" : "request"}
          token={token}
          action={isResetForm ? resetPassword : requestReset}
        />
        <a href="/back-office/login" className="mt-6 inline-block text-sm font-semibold text-muted underline underline-offset-4">
          Return to sign in
        </a>
      </div>
    </main>
  );
}

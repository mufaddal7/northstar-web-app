import { revalidatePath } from "next/cache";
import { BackOfficeUserForm } from "@/components/back-office";
import { Card, Shell } from "@/components/ui";
import { GmailEmailLink } from "@/components/back-office";
import { requireBackOfficePermission } from "@/lib/back-office/guards";
import {
  BACK_OFFICE_ROLES,
  createBackOfficeUser,
  listBackOfficeUsers,
  PERMISSIONS,
  recordBackOfficeAudit,
  type BackOfficeRole,
} from "@/lib/back-office/rbac";
import { createBackOfficeWelcomeEmail } from "@/lib/emails/back-office-access";
import { sendEmail } from "@/lib/email-service";

export default async function BackOfficeUsersPage() {
  await requireBackOfficePermission(PERMISSIONS.usersView);
  const users = await listBackOfficeUsers();

  async function createUser(
    _state: { error?: string; success?: string },
    formData: FormData,
  ) {
    "use server";
    const actor = await requireBackOfficePermission(PERMISSIONS.usersManage, {
      fresh: true,
    });
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim().toLowerCase();
    const password = String(formData.get("password") || "");
    const role = String(formData.get("role") || "operator");
    if (!name || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { error: "Enter a valid name and work email." };
    }
    if (password.length < 16) return { error: "Passwords must be at least 16 characters." };
    if (!BACK_OFFICE_ROLES.some((item) => item.name === role)) {
      return { error: "Choose a valid role." };
    }
    try {
      await createBackOfficeUser({ name, email, password, role: role as BackOfficeRole });
      await sendEmail({
        to: email,
        ...createBackOfficeWelcomeEmail({
          name,
          email,
          temporaryPassword: password,
        }),
      });
      await recordBackOfficeAudit(actor.id, "user.created", email);
      revalidatePath("/back-office/users");
      return { success: "User created. Access instructions and the temporary password were emailed." };
    } catch (error) {
      console.error("[back-office] User creation failed:", error);
      return { error: "The account may have been created, but its email could not be sent. Verify the account before retrying." };
    }
  }

  return (
    <Shell width="medium" className="px-5 py-12 sm:px-8 lg:px-12">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">Administration</p>
      <h1 className="mt-3 font-display text-5xl tracking-[-0.04em]">Back-office users</h1>
      <p className="mt-4 max-w-2xl leading-7 text-muted">
        Create named accounts with the least role access needed for their work.
      </p>
      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_1.2fr]">
        <Card>
          <h2 className="font-display text-2xl">Add a user</h2>
          <p className="mt-2 text-sm leading-7 text-muted">Passwords are hashed before storage and are never displayed again.</p>
          <div className="mt-6">
            <BackOfficeUserForm action={createUser} roles={BACK_OFFICE_ROLES} />
          </div>
        </Card>
        <Card>
          <h2 className="font-display text-2xl">Current accounts</h2>
          <div className="mt-5 divide-y divide-border">
            {users.map((user) => (
              <div key={user.id} className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0">
                <div>
                  <p className="font-semibold">{user.name}</p>
                  <p className="text-sm"><GmailEmailLink email={user.email} /></p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-gold">{user.roles.join(", ")}</p>
                  <p className="mt-1 text-xs text-muted">{user.status}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Shell>
  );
}

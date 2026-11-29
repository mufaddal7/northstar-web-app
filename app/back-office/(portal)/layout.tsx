import { redirect } from "next/navigation";
import { BackOfficeShell } from "@/components/back-office-shell";
import { getCurrentBackOfficeUser } from "@/lib/back-office/session";

export default async function BackOfficePortalLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getCurrentBackOfficeUser();
  if (!user) redirect("/back-office/login");
  if (user.mustResetPassword) redirect("/back-office/reset-password");

  return (
    <BackOfficeShell user={user}>{children}</BackOfficeShell>
  );
}

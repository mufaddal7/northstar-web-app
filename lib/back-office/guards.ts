import { redirect } from "next/navigation";
import { getCurrentBackOfficeUser } from "@/lib/back-office/session";
import { hasPermission, type Permission } from "@/lib/back-office/rbac";

export async function requireBackOfficePermission(
  permission: Permission,
  options?: { fresh?: boolean },
) {
  const user = await getCurrentBackOfficeUser(options?.fresh ?? false);
  if (!user) redirect("/back-office/login");
  if (!hasPermission(user, permission)) redirect("/back-office");
  return user;
}

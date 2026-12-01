import { cookies } from "next/headers";
import { cache } from "react";
import {
  createBackOfficeSession,
  getBackOfficeUserBySession,
  revokeBackOfficeSession,
  type BackOfficeUser,
} from "@/lib/back-office/rbac";

const SESSION_COOKIE =
  process.env.NODE_ENV === "production"
    ? "__Host-northstar-back-office"
    : "northstar-back-office";

export async function establishBackOfficeSession(userId: string) {
  const token = await createBackOfficeSession(userId);
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
}

export const getCurrentBackOfficeUser = cache(
  async (): Promise<BackOfficeUser | undefined> => {
    const token = (await cookies()).get(SESSION_COOKIE)?.value;
    if (!token) return undefined;
    return getBackOfficeUserBySession(token);
  },
);

export async function clearBackOfficeSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (token) await revokeBackOfficeSession(token);
  cookieStore.delete(SESSION_COOKIE);
}

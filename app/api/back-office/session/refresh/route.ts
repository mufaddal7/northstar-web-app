import { NextResponse } from "next/server";
import {
  getCurrentBackOfficeUser,
  setBackOfficeAccessToken,
} from "@/lib/back-office/session";

export async function POST() {
  const user = await getCurrentBackOfficeUser(true);
  if (!user) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  await setBackOfficeAccessToken(user);
  return NextResponse.json(
    { authenticated: true },
    { headers: { "Cache-Control": "no-store" } },
  );
}

import { NextResponse } from "next/server";
import { clearBackOfficeSession } from "@/lib/back-office/session";

export async function POST(request: Request) {
  await clearBackOfficeSession();
  return NextResponse.redirect(new URL("/back-office/login", request.url), 303);
}

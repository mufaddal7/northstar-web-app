import { createHmac, timingSafeEqual } from "node:crypto";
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
const ACCESS_COOKIE =
  process.env.NODE_ENV === "production"
    ? "__Host-northstar-back-office-access"
    : "northstar-back-office-access";
const ACCESS_TOKEN_TTL_SECONDS = 120;
const ACCESS_TOKEN_ISSUER = "northstar-back-office";

type AccessTokenClaims = BackOfficeUser & {
  sub: string;
  iat: number;
  exp: number;
  iss: string;
};

function getAccessTokenSecret() {
  const secret =
    process.env.BACK_OFFICE_JWT_SECRET?.trim() ||
    process.env.DATABASE_URL?.trim() ||
    process.env.POSTGRES_URL?.trim();
  if (!secret) {
    throw new Error(
      "BACK_OFFICE_JWT_SECRET or a database URL is required for back-office access tokens.",
    );
  }
  return secret;
}

function encodeSegment(value: string) {
  return Buffer.from(value).toString("base64url");
}

function decodeSegment(value: string) {
  return Buffer.from(value, "base64url").toString("utf8");
}

function signAccessToken(payload: AccessTokenClaims) {
  const header = encodeSegment(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = encodeSegment(JSON.stringify(payload));
  const signature = createHmac("sha256", getAccessTokenSecret())
    .update(`${header}.${body}`)
    .digest("base64url");
  return `${header}.${body}.${signature}`;
}

function verifyAccessToken(token: string): BackOfficeUser | undefined {
  const [header, body, signature] = token.split(".");
  if (!header || !body || !signature) return undefined;

  const expectedSignature = createHmac("sha256", getAccessTokenSecret())
    .update(`${header}.${body}`)
    .digest();
  const actualSignature = Buffer.from(signature, "base64url");
  if (
    actualSignature.length !== expectedSignature.length ||
    !timingSafeEqual(actualSignature, expectedSignature)
  ) {
    return undefined;
  }

  try {
    const parsedHeader = JSON.parse(decodeSegment(header)) as {
      alg?: string;
      typ?: string;
    };
    const claims = JSON.parse(decodeSegment(body)) as Partial<AccessTokenClaims>;
    const now = Math.floor(Date.now() / 1000);
    if (
      parsedHeader.alg !== "HS256" ||
      parsedHeader.typ !== "JWT" ||
      claims.iss !== ACCESS_TOKEN_ISSUER ||
      typeof claims.sub !== "string" ||
      claims.sub.length === 0 ||
      typeof claims.iat !== "number" ||
      typeof claims.exp !== "number" ||
      claims.exp <= now ||
      !claims.email ||
      !claims.name ||
      !Array.isArray(claims.roles) ||
      !Array.isArray(claims.permissions) ||
      typeof claims.mustResetPassword !== "boolean"
    ) {
      return undefined;
    }
    return {
      id: claims.sub,
      email: claims.email,
      name: claims.name,
      roles: claims.roles,
      permissions: claims.permissions,
      mustResetPassword: claims.mustResetPassword,
    };
  } catch {
    return undefined;
  }
}

export async function setBackOfficeAccessToken(user: BackOfficeUser) {
  const now = Math.floor(Date.now() / 1000);
  const token = signAccessToken({
    ...user,
    sub: user.id,
    iat: now,
    exp: now + ACCESS_TOKEN_TTL_SECONDS,
    iss: ACCESS_TOKEN_ISSUER,
  });
  (await cookies()).set(ACCESS_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: ACCESS_TOKEN_TTL_SECONDS,
  });
}

export async function establishBackOfficeSession(
  userId: string,
  user?: BackOfficeUser,
) {
  const token = await createBackOfficeSession(userId);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  if (user) {
    await setBackOfficeAccessToken(user);
  } else {
    cookieStore.set(ACCESS_COOKIE, "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 0,
    });
  }
}

export const getCurrentBackOfficeUser = cache(
  async (fresh = false): Promise<BackOfficeUser | undefined> => {
    const cookieStore = await cookies();
    if (!fresh) {
      const accessToken = cookieStore.get(ACCESS_COOKIE)?.value;
      if (accessToken) {
        const user = verifyAccessToken(accessToken);
        if (user) return user;
      }
    }
    const token = cookieStore.get(SESSION_COOKIE)?.value;
    if (!token) return undefined;
    return getBackOfficeUserBySession(token);
  },
);

export async function clearBackOfficeSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (token) await revokeBackOfficeSession(token);
  cookieStore.delete(SESSION_COOKIE);
  cookieStore.delete(ACCESS_COOKIE);
}

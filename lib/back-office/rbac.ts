import {
  createHash,
  randomBytes,
  randomUUID,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import { neon } from "@neondatabase/serverless";

export const PERMISSIONS = {
  dashboardView: "back_office.dashboard.view",
  leadsView: "back_office.leads.view",
  leadsAcknowledge: "back_office.leads.acknowledge",
  scansView: "back_office.scans.view",
  newsletterView: "back_office.newsletter.view",
  inquiriesView: "back_office.inquiries.view",
  usersView: "back_office.users.view",
  usersManage: "back_office.users.manage",
  rolesManage: "back_office.roles.manage",
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];
export type BackOfficeRole = "owner" | "administrator" | "operator" | "viewer";

export const PERMISSION_DESCRIPTIONS: Record<Permission, string> = {
  [PERMISSIONS.dashboardView]: "View the operations overview.",
  [PERMISSIONS.leadsView]: "Open the lead workspace.",
  [PERMISSIONS.leadsAcknowledge]: "Acknowledge and route leads.",
  [PERMISSIONS.scansView]: "View maturity scan records.",
  [PERMISSIONS.newsletterView]: "View newsletter subscriptions.",
  [PERMISSIONS.inquiriesView]: "View contact inquiries.",
  [PERMISSIONS.usersView]: "View back-office users.",
  [PERMISSIONS.usersManage]: "Create and manage back-office users.",
  [PERMISSIONS.rolesManage]: "Manage roles and permission assignments.",
};

const rolePermissions: Record<BackOfficeRole, readonly Permission[]> = {
  owner: Object.values(PERMISSIONS),
  administrator: [
    PERMISSIONS.dashboardView,
    PERMISSIONS.leadsView,
    PERMISSIONS.leadsAcknowledge,
    PERMISSIONS.scansView,
    PERMISSIONS.newsletterView,
    PERMISSIONS.inquiriesView,
    PERMISSIONS.usersView,
    PERMISSIONS.usersManage,
    PERMISSIONS.rolesManage,
  ],
  operator: [
    PERMISSIONS.dashboardView,
    PERMISSIONS.leadsView,
    PERMISSIONS.leadsAcknowledge,
    PERMISSIONS.scansView,
    PERMISSIONS.newsletterView,
    PERMISSIONS.inquiriesView,
  ],
  viewer: [
    PERMISSIONS.dashboardView,
    PERMISSIONS.leadsView,
    PERMISSIONS.scansView,
    PERMISSIONS.newsletterView,
    PERMISSIONS.inquiriesView,
  ],
};

export const BACK_OFFICE_ROLES: Array<{
  name: BackOfficeRole;
  label: string;
  description: string;
}> = [
  { name: "owner", label: "Owner", description: "Full control of the back-office portal." },
  { name: "administrator", label: "Administrator", description: "Manage users and monitor all lead channels." },
  { name: "operator", label: "Operator", description: "Monitor and acknowledge incoming leads." },
  { name: "viewer", label: "Viewer", description: "Read-only access to back-office records." },
];

let sql: ReturnType<typeof neon<false, false>> | undefined;
let schemaReady: Promise<void> | undefined;

function getSql() {
  const databaseUrl =
    process.env.DATABASE_URL?.trim() || process.env.POSTGRES_URL?.trim();
  if (!databaseUrl) {
    throw new Error(
      "DATABASE_URL or POSTGRES_URL is required for back-office authentication.",
    );
  }
  sql ??= neon(databaseUrl);
  return sql;
}

export async function ensureBackOfficeSchema() {
  if (!schemaReady) {
    schemaReady = (async () => {
      const db = getSql();
      await Promise.all([
        db`
          CREATE TABLE IF NOT EXISTS back_office_users (
            id UUID PRIMARY KEY,
            email TEXT NOT NULL UNIQUE,
            name TEXT NOT NULL,
            password_hash TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'disabled')),
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
          )
        `,
        db`
          CREATE TABLE IF NOT EXISTS back_office_roles (
            name TEXT PRIMARY KEY,
            label TEXT NOT NULL,
            description TEXT NOT NULL
          )
        `,
        db`
          CREATE TABLE IF NOT EXISTS back_office_permissions (
            key TEXT PRIMARY KEY,
            description TEXT NOT NULL
          )
        `,
      ]);
      await Promise.all([
        db`
          ALTER TABLE back_office_users
          ADD COLUMN IF NOT EXISTS must_reset_password BOOLEAN NOT NULL DEFAULT FALSE
        `,
        db`
          CREATE TABLE IF NOT EXISTS back_office_role_permissions (
            role_name TEXT NOT NULL REFERENCES back_office_roles(name) ON DELETE CASCADE,
            permission_key TEXT NOT NULL REFERENCES back_office_permissions(key) ON DELETE CASCADE,
            PRIMARY KEY (role_name, permission_key)
          )
        `,
        db`
          CREATE TABLE IF NOT EXISTS back_office_user_roles (
            user_id UUID NOT NULL REFERENCES back_office_users(id) ON DELETE CASCADE,
            role_name TEXT NOT NULL REFERENCES back_office_roles(name) ON DELETE RESTRICT,
            PRIMARY KEY (user_id, role_name)
          )
        `,
        db`
          CREATE TABLE IF NOT EXISTS back_office_sessions (
            token_hash TEXT PRIMARY KEY,
            user_id UUID NOT NULL REFERENCES back_office_users(id) ON DELETE CASCADE,
            expires_at TIMESTAMPTZ NOT NULL,
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            last_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
          )
        `,
        db`
          CREATE TABLE IF NOT EXISTS back_office_audit_log (
            id UUID PRIMARY KEY,
            user_id UUID REFERENCES back_office_users(id) ON DELETE SET NULL,
            action TEXT NOT NULL,
            target TEXT,
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
          )
        `,
        db`
          CREATE TABLE IF NOT EXISTS back_office_password_reset_tokens (
            token_hash TEXT PRIMARY KEY,
            user_id UUID NOT NULL REFERENCES back_office_users(id) ON DELETE CASCADE,
            expires_at TIMESTAMPTZ NOT NULL,
            used_at TIMESTAMPTZ,
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
          )
        `,
      ]);
      await db`
        CREATE INDEX IF NOT EXISTS back_office_sessions_user_id_idx
          ON back_office_sessions(user_id)
      `;
      await seedBackOfficeRegistry();
    })()
      .then(async () => {
        await bootstrapOwner();
      })
      .then(() => undefined)
      .catch((error: unknown) => {
        schemaReady = undefined;
        throw error;
      });
  }
  await schemaReady;
}

async function seedBackOfficeRegistry() {
  const db = getSql();
  await Promise.all([
    ...BACK_OFFICE_ROLES.map(({ name, label, description }) => db`
      INSERT INTO back_office_roles (name, label, description)
      VALUES (${name}, ${label}, ${description})
      ON CONFLICT (name) DO UPDATE SET label = EXCLUDED.label, description = EXCLUDED.description
    `),
    ...Object.values(PERMISSIONS).map((permission) => db`
      INSERT INTO back_office_permissions (key, description)
      VALUES (${permission}, ${permission})
      ON CONFLICT (key) DO NOTHING
    `),
  ]);
  await Promise.all(
    Object.entries(rolePermissions).flatMap(([role, permissions]) =>
      permissions.map((permission) => db`
        INSERT INTO back_office_role_permissions (role_name, permission_key)
        VALUES (${role}, ${permission})
        ON CONFLICT DO NOTHING
      `),
    ),
  );
}

async function bootstrapOwner() {
  const email = process.env.BACK_OFFICE_BOOTSTRAP_EMAIL?.trim().toLowerCase();
  const password = process.env.BACK_OFFICE_BOOTSTRAP_PASSWORD;
  if (!email || !password) return;
  if (password.length < 16) {
    throw new Error("BACK_OFFICE_BOOTSTRAP_PASSWORD must be at least 16 characters.");
  }
  const db = getSql();
  const existing = await db`SELECT id FROM back_office_users LIMIT 1`;
  if (existing.length) return;
  const userId = randomUUID();
  await db`
    INSERT INTO back_office_users (id, email, name, password_hash)
    VALUES (${userId}::uuid, ${email}, 'Northstar owner', ${hashPassword(password)})
  `;
  await db`
    INSERT INTO back_office_user_roles (user_id, role_name)
    VALUES (${userId}::uuid, 'owner')
  `;
}

function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${derived}`;
}

function verifyPassword(password: string, stored: string) {
  const [algorithm, salt, expected] = stored.split("$");
  if (algorithm !== "scrypt" || !salt || !expected) return false;
  const actual = scryptSync(password, salt, 64);
  const expectedBuffer = Buffer.from(expected, "hex");
  return actual.length === expectedBuffer.length && timingSafeEqual(actual, expectedBuffer);
}

export type BackOfficeUser = {
  id: string;
  email: string;
  name: string;
  roles: BackOfficeRole[];
  permissions: Permission[];
  mustResetPassword: boolean;
};

export async function authenticateBackOfficeUser(email: string, password: string) {
  await ensureBackOfficeSchema();
  const rows = await getSql()`
    SELECT
      u.id,
      u.email,
      u.name,
      u.password_hash,
      u.status,
      u.must_reset_password,
      COALESCE(array_agg(DISTINCT ur.role_name) FILTER (WHERE ur.role_name IS NOT NULL), '{}') AS roles,
      COALESCE(array_agg(DISTINCT rp.permission_key) FILTER (WHERE rp.permission_key IS NOT NULL), '{}') AS permissions
    FROM back_office_users u
    LEFT JOIN back_office_user_roles ur ON ur.user_id = u.id
    LEFT JOIN back_office_role_permissions rp ON rp.role_name = ur.role_name
    WHERE u.email = ${email.trim().toLowerCase()}
    GROUP BY u.id
    LIMIT 1
  `;
  const user = rows[0] as
    | (BackOfficeUser & {
        password_hash: string;
        status: string;
        must_reset_password: boolean;
      })
    | undefined;
  if (!user || user.status !== "active" || !verifyPassword(password, user.password_hash)) {
    return undefined;
  }
  return normalizeUser(user);
}

function normalizeUser(user: {
  id: string;
  email: string;
  name: string;
  roles: string[];
  permissions: string[];
  must_reset_password?: boolean;
}): BackOfficeUser {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    roles: user.roles.filter(isRole),
    permissions: user.permissions.filter(isPermission),
    mustResetPassword: user.must_reset_password ?? false,
  };
}

function isRole(value: string): value is BackOfficeRole {
  return value in rolePermissions;
}

function isPermission(value: string): value is Permission {
  return Object.values(PERMISSIONS).includes(value as Permission);
}

export async function createBackOfficeSession(userId: string) {
  await ensureBackOfficeSchema();
  const token = randomBytes(32).toString("base64url");
  const tokenHash = createHash("sha256").update(token).digest("hex");
  await getSql()`
    INSERT INTO back_office_sessions (token_hash, user_id, expires_at)
    VALUES (${tokenHash}, ${userId}::uuid, NOW() + INTERVAL '8 hours')
  `;
  return token;
}

export async function getBackOfficeUserBySession(token: string) {
  await ensureBackOfficeSchema();
  const tokenHash = createHash("sha256").update(token).digest("hex");
  const rows = await getSql()`
    SELECT
      u.id,
      u.email,
      u.name,
      u.must_reset_password,
      COALESCE(array_agg(DISTINCT ur.role_name) FILTER (WHERE ur.role_name IS NOT NULL), '{}') AS roles,
      COALESCE(array_agg(DISTINCT rp.permission_key) FILTER (WHERE rp.permission_key IS NOT NULL), '{}') AS permissions
    FROM back_office_sessions s
    JOIN back_office_users u ON u.id = s.user_id AND u.status = 'active'
    LEFT JOIN back_office_user_roles ur ON ur.user_id = u.id
    LEFT JOIN back_office_role_permissions rp ON rp.role_name = ur.role_name
    WHERE s.token_hash = ${tokenHash} AND s.expires_at > NOW()
    GROUP BY u.id
    LIMIT 1
  `;
  if (!rows.length) return undefined;
  await getSql()`
    UPDATE back_office_sessions SET last_seen_at = NOW()
    WHERE token_hash = ${tokenHash}
  `;
  return normalizeUser(rows[0] as BackOfficeUser & { must_reset_password: boolean });
}

export async function revokeBackOfficeSession(token: string) {
  await ensureBackOfficeSchema();
  const tokenHash = createHash("sha256").update(token).digest("hex");
  await getSql()`DELETE FROM back_office_sessions WHERE token_hash = ${tokenHash}`;
}

export async function recordBackOfficeAudit(
  userId: string,
  action: string,
  target?: string,
) {
  await ensureBackOfficeSchema();
  await getSql()`
    INSERT INTO back_office_audit_log (id, user_id, action, target)
    VALUES (${randomUUID()}::uuid, ${userId}::uuid, ${action}, ${target || null})
  `;
}

export function hasPermission(user: BackOfficeUser, permission: Permission) {
  return user.permissions.includes(permission);
}

export async function createBackOfficeUser({
  name,
  email,
  password,
  role,
}: {
  name: string;
  email: string;
  password: string;
  role: BackOfficeRole;
}) {
  await ensureBackOfficeSchema();
  const userId = randomUUID();
  await getSql()`
    INSERT INTO back_office_users (id, email, name, password_hash, must_reset_password)
    VALUES (${userId}::uuid, ${email.trim().toLowerCase()}, ${name.trim()}, ${hashPassword(password)}, TRUE)
  `;
  await getSql()`
    INSERT INTO back_office_user_roles (user_id, role_name)
    VALUES (${userId}::uuid, ${role})
  `;
  return { id: userId, email: email.trim().toLowerCase(), name: name.trim() };
}

export async function listBackOfficeUsers() {
  await ensureBackOfficeSchema();
  const rows = await getSql()`
    SELECT u.id, u.email, u.name, u.status, u.created_at, u.must_reset_password,
      COALESCE(array_agg(DISTINCT ur.role_name) FILTER (WHERE ur.role_name IS NOT NULL), '{}') AS roles
    FROM back_office_users u
    LEFT JOIN back_office_user_roles ur ON ur.user_id = u.id
    GROUP BY u.id
    ORDER BY u.created_at DESC
  `;
  return rows as Array<{
    id: string;
    email: string;
    name: string;
    status: "active" | "disabled";
    created_at: string;
    must_reset_password: boolean;
    roles: string[];
  }>;
}

export async function createBackOfficePasswordResetToken(email: string) {
  await ensureBackOfficeSchema();
  const rows = await getSql()`
    SELECT id, email, name
    FROM back_office_users
    WHERE email = ${email.trim().toLowerCase()} AND status = 'active'
    LIMIT 1
  `;
  if (!rows.length) return undefined;

  const token = randomBytes(32).toString("base64url");
  const tokenHash = createHash("sha256").update(token).digest("hex");
  await getSql()`
    DELETE FROM back_office_password_reset_tokens
    WHERE user_id = ${rows[0].id}::uuid OR expires_at <= NOW()
  `;
  await getSql()`
    INSERT INTO back_office_password_reset_tokens (token_hash, user_id, expires_at)
    VALUES (${tokenHash}, ${rows[0].id}::uuid, NOW() + INTERVAL '30 minutes')
  `;
  return { token, id: rows[0].id as string, email: rows[0].email as string, name: rows[0].name as string };
}

export async function resetBackOfficePassword(userId: string, password: string) {
  await ensureBackOfficeSchema();
  await getSql()`
    UPDATE back_office_users
    SET password_hash = ${hashPassword(password)},
        must_reset_password = FALSE,
        updated_at = NOW()
    WHERE id = ${userId}::uuid
  `;
  await getSql()`
    DELETE FROM back_office_password_reset_tokens WHERE user_id = ${userId}::uuid
  `;
  await getSql()`
    DELETE FROM back_office_sessions WHERE user_id = ${userId}::uuid
  `;
}

export async function consumeBackOfficePasswordResetToken(token: string) {
  await ensureBackOfficeSchema();
  const tokenHash = createHash("sha256").update(token).digest("hex");
  const rows = await getSql()`
    UPDATE back_office_password_reset_tokens
    SET used_at = NOW()
    WHERE token_hash = ${tokenHash}
      AND used_at IS NULL
      AND expires_at > NOW()
    RETURNING user_id
  `;
  return (rows[0]?.user_id as string | undefined) ?? undefined;
}

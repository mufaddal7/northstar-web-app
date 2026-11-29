import { neon } from "@neondatabase/serverless";
import type { ContactSubmission } from "@/lib/contact-submission";

let sql: ReturnType<typeof neon<false, false>> | undefined;
let tableReady: Promise<void> | undefined;

function getSql() {
  const databaseUrl =
    process.env.DATABASE_URL?.trim() || process.env.POSTGRES_URL?.trim();
  if (!databaseUrl) {
    throw new Error(
      "DATABASE_URL or POSTGRES_URL is required for contact storage.",
    );
  }

  sql ??= neon(databaseUrl);
  return sql;
}

export async function ensureContactTable() {
  if (!tableReady) {
    tableReady = getSql()`
      CREATE TABLE IF NOT EXISTS contact_inquiries (
        request_id UUID PRIMARY KEY,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        record TEXT NOT NULL
      )
    `
      .then(() => undefined)
      .catch((error: unknown) => {
        tableReady = undefined;
        throw error;
      });
  }
  await tableReady;
}

export async function saveContactSubmission(
  values: ContactSubmission,
  requestId: string,
) {
  await ensureContactTable();

  const record = [
    `Request ID: ${requestId}`,
    `Received at: ${new Date().toISOString()}`,
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Company: ${values.company || "Not provided"}`,
    `Interest: ${values.interest}`,
    `Source: ${values.source || "contact_form"}`,
    `Page: ${values.pagePath || "Not provided"}`,
    "",
    "Message:",
    values.challenge || "Not provided",
  ].join("\n");

  await getSql()`
    INSERT INTO contact_inquiries (request_id, record)
    VALUES (${requestId}::uuid, ${record})
  `;
}

export async function listContactSubmissions(limit = 100) {
  await ensureContactTable();
  const rows = await getSql()`
    SELECT request_id, created_at, record
    FROM contact_inquiries
    ORDER BY created_at DESC
    LIMIT ${Math.min(Math.max(limit, 1), 200)}
  `;
  return rows as Array<{
    request_id: string;
    created_at: string;
    record: string;
  }>;
}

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

async function ensureTable() {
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
  await ensureTable();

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

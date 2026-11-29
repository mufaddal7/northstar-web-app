import { neon } from "@neondatabase/serverless";
import { ensureContactTable } from "@/lib/contact-store";
import { ensureMaturityScanTable } from "@/lib/maturity-scan-store";
import { ensureNewsletterTable } from "@/lib/newsletter-store";

export const leadMetricRanges = [
  { key: "today", label: "Today" },
  { key: "7d", label: "Last 7 days" },
  { key: "1m", label: "1 month" },
  { key: "3m", label: "3 months" },
  { key: "all", label: "All time" },
] as const;

export type LeadMetricRange = (typeof leadMetricRanges)[number]["key"];

function getSql() {
  const databaseUrl =
    process.env.DATABASE_URL?.trim() || process.env.POSTGRES_URL?.trim();
  if (!databaseUrl) {
    throw new Error("DATABASE_URL or POSTGRES_URL is required for lead metrics.");
  }
  return neon(databaseUrl);
}

export async function getLeadMetrics(range: LeadMetricRange) {
  await Promise.all([
    ensureContactTable(),
    ensureMaturityScanTable(),
    ensureNewsletterTable(),
  ]);

  const cutoff = getCutoff(range);
  const rows = cutoff
    ? await getSql()`
        SELECT
          (SELECT COUNT(*)::int FROM contact_inquiries WHERE created_at >= ${cutoff}) AS inquiries,
          (SELECT COUNT(*)::int FROM maturity_scan_records WHERE (record->>'createdAt')::timestamptz >= ${cutoff}) AS maturity_scans,
          (SELECT COUNT(*)::int FROM newsletter_subscribers WHERE subscribed_at >= ${cutoff}) AS newsletter_subscribers
      `
    : await getSql()`
        SELECT
          (SELECT COUNT(*)::int FROM contact_inquiries) AS inquiries,
          (SELECT COUNT(*)::int FROM maturity_scan_records) AS maturity_scans,
          (SELECT COUNT(*)::int FROM newsletter_subscribers) AS newsletter_subscribers
      `;

  return rows[0] as {
    inquiries: number;
    maturity_scans: number;
    newsletter_subscribers: number;
  };
}

function getCutoff(range: LeadMetricRange) {
  if (range === "all") return undefined;
  const now = new Date();
  if (range === "today") {
    return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  }
  const days = range === "7d" ? 7 : range === "1m" ? 30 : 90;
  return new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
}

export function isLeadMetricRange(value: string | undefined): value is LeadMetricRange {
  return leadMetricRanges.some((range) => range.key === value);
}

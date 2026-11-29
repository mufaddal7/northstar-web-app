import Link from "next/link";
import { Card, Shell } from "@/components/ui";
import { GmailEmailLink } from "@/components/gmail-email-link";
import { requireBackOfficePermission } from "@/lib/back-office/guards";
import { PERMISSIONS } from "@/lib/back-office/rbac";
import { listContactSubmissions } from "@/lib/contact-store";
import { listMaturityScans } from "@/lib/maturity-scan-store";
import { listNewsletterSubscribers } from "@/lib/newsletter-store";

export default async function BackOfficeLeadsPage() {
  await requireBackOfficePermission(PERMISSIONS.leadsView);
  const [inquiries, scans, subscribers] = await Promise.all([
    listContactSubmissions(5),
    listMaturityScans(5),
    listNewsletterSubscribers(5),
  ]);

  return (
    <Shell width="medium" className="px-5 py-10 sm:px-8 lg:px-12">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">Lead inbox</p>
      <h1 className="mt-3 font-display text-5xl tracking-[-0.04em]">Website signals</h1>
      <p className="mt-4 max-w-2xl leading-7 text-muted">
        Inquiries, maturity scans and newsletter subscriptions are the lead sources captured by
        the Northstar website.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <SummaryCard label="Inquiries" value={inquiries.length} href="/back-office/inquiries" />
        <SummaryCard label="Maturity scans" value={scans.length} href="/back-office/maturity-scans" />
        <SummaryCard label="Subscribers" value={subscribers.length} href="/back-office/newsletter" />
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <RecentCard title="Latest inquiries" href="/back-office/inquiries">
          {inquiries.slice(0, 3).map((item) => {
            const fields = parseContactRecord(item.record);
            return (
              <div key={item.request_id} className="border-b border-border py-3 last:border-0">
                <p className="font-semibold">{fields.Name || "Unnamed inquiry"}</p>
                <p className="text-xs text-muted">{fields.Interest || "General inquiry"}</p>
              </div>
            );
          })}
        </RecentCard>
        <RecentCard title="Latest scans" href="/back-office/maturity-scans">
          {scans.slice(0, 3).map((scan) => (
            <div key={scan.scanId} className="border-b border-border py-3 last:border-0">
              <p className="font-semibold">{scan.company}</p>
              <p className="text-xs text-muted">{scan.result.level} · {scan.result.score}%</p>
            </div>
          ))}
        </RecentCard>
        <RecentCard title="Latest subscribers" href="/back-office/newsletter">
          {subscribers.slice(0, 3).map((subscriber) => (
            <div key={subscriber.email} className="border-b border-border py-3 last:border-0">
              <p className="break-all font-semibold"><GmailEmailLink email={subscriber.email} /></p>
              <p className="text-xs text-muted">{subscriber.source}</p>
            </div>
          ))}
        </RecentCard>
      </div>
    </Shell>
  );
}

function SummaryCard({ label, value, href }: { label: string; value: number; href: string }) {
  return (
    <Link href={href} className="rounded-sm border border-border bg-surface p-5 transition-colors hover:border-brand-gold">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">{label}</p>
      <p className="mt-3 font-display text-4xl">{value}</p>
    </Link>
  );
}

function RecentCard({
  title,
  href,
  children,
}: {
  title: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-2xl">{title}</h2>
        <Link href={href} className="text-xs font-bold text-brand-gold underline-offset-4 hover:underline">
          View all
        </Link>
      </div>
      <div className="mt-4">
        {children || <p className="text-sm text-muted">No records yet.</p>}
      </div>
    </Card>
  );
}

function parseContactRecord(record: string) {
  return Object.fromEntries(
    record
      .split("\n")
      .filter((line) => line.includes(": "))
      .map((line) => {
        const separator = line.indexOf(": ");
        return [line.slice(0, separator), line.slice(separator + 2)];
      }),
  );
}

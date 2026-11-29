import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { Card, Shell } from "@/components/ui";
import { PERMISSIONS } from "@/lib/back-office/rbac";
import { requireBackOfficePermission } from "@/lib/back-office/guards";
import {
  getLeadMetrics,
  isLeadMetricRange,
  leadMetricRanges,
  type LeadMetricRange,
} from "@/lib/back-office/metrics";

const monitoringCards = [
  {
    title: "Lead workspace",
    description: "Review and acknowledge website inquiries, scans and newsletter subscriptions.",
    href: "/back-office/leads",
    permission: PERMISSIONS.leadsView,
    action: "Open workspace",
  },
  {
    title: "Maturity scans",
    description: "Review completed modernization scans and identify follow-up opportunities.",
    href: "/back-office/maturity-scans",
    permission: PERMISSIONS.scansView,
    action: "View scans",
  },
  {
    title: "Inquiries",
    description: "Monitor contact submissions and keep ownership of the next response clear.",
    href: "/back-office/inquiries",
    permission: PERMISSIONS.inquiriesView,
    action: "View inquiries",
  },
  {
    title: "Newsletter",
    description: "See the newsletter audience and subscription activity from the public site.",
    href: "/back-office/newsletter",
    permission: PERMISSIONS.newsletterView,
    action: "View subscribers",
  },
];

export default async function BackOfficeDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string }>;
}) {
  const user = await requireBackOfficePermission(PERMISSIONS.dashboardView);
  const params = await searchParams;
  const range: LeadMetricRange = isLeadMetricRange(params.range) ? params.range : "7d";
  const metrics = await getLeadMetrics(range);
  const visibleCards = monitoringCards.filter((card) =>
    user.permissions.includes(card.permission),
  );

  return (
    <div>
      <header className="border-b border-border bg-surface px-5 py-10 sm:px-8 lg:px-12">
        <Shell width="medium" className="!px-0">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
            Operations overview
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.4rem,4vw,4.5rem)] leading-tight tracking-[-0.04em]">
            Keep the next response visible.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            Welcome back, {user.name}. This workspace brings Northstar&apos;s website signals
            together so the team can acknowledge leads without losing context.
          </p>
        </Shell>
      </header>
      <Shell width="medium" className="px-5 py-10 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Website leads</p>
            <p className="mt-1 text-sm text-muted">Captured during the selected period</p>
          </div>
          <nav aria-label="Lead date range" className="flex flex-wrap gap-2">
            {leadMetricRanges.map((option) => (
              <Link
                key={option.key}
                href={`/back-office?range=${option.key}`}
                aria-current={range === option.key ? "page" : undefined}
                className={`rounded-sm border px-3 py-2 text-xs font-bold transition-colors ${
                  range === option.key
                    ? "border-brand-gold bg-brand-gold text-brand-navy"
                    : "border-border bg-surface text-muted hover:border-brand-gold hover:text-foreground"
                }`}
              >
                {option.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <MetricCard label="Inquiries" value={metrics.inquiries} />
          <MetricCard label="Maturity scans" value={metrics.maturity_scans} />
          <MetricCard label="Newsletter subscribers" value={metrics.newsletter_subscribers} />
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {visibleCards.map((card) => (
            <Card key={card.title} className="flex min-h-56 flex-col justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">
                  Monitoring
                </p>
                <h2 className="mt-3 font-display text-3xl tracking-[-0.03em]">{card.title}</h2>
                <p className="mt-3 max-w-md text-sm leading-7 text-muted">{card.description}</p>
              </div>
              <Link
                href={card.href}
                className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-brand-gold underline-offset-4 hover:underline"
              >
                {card.action}
                <ArrowUpRight />
              </Link>
            </Card>
          ))}
        </div>
        <section className="mt-10 rounded-sm bg-brand-navy p-7 text-white sm:p-9">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold-light">
            Access model
          </p>
          <h2 className="mt-3 font-display text-3xl">Permission registry RBAC</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/70">
            Access is granted through named permissions assigned to roles, not hard-coded
            screen checks. Every request revalidates the database-backed session and permission.
          </p>
          <Link
            href="/back-office/permissions"
            className="mt-6 inline-flex min-h-11 items-center rounded-sm border border-white/30 px-4 py-2 text-sm font-bold hover:bg-white/10"
          >
            Review roles and permissions
          </Link>
        </section>
      </Shell>
    </div>
  );
}

function MetricCard({ label, value }: { label: string; value: number }) {
  return (
    <Card>
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">{label}</p>
      <p className="mt-3 font-display text-4xl">{value}</p>
    </Card>
  );
}

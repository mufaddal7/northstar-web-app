import Link from "next/link";
import { BackOfficeCell, BackOfficeTable, BackOfficeTableRow } from "@/components/back-office-records";
import { GmailEmailLink } from "@/components/gmail-email-link";
import { requireBackOfficePermission } from "@/lib/back-office/guards";
import { PERMISSIONS } from "@/lib/back-office/rbac";
import { listMaturityScans } from "@/lib/maturity-scan-store";

export default async function MaturityScansPage() {
  await requireBackOfficePermission(PERMISSIONS.scansView);
  const scans = await listMaturityScans();
  return (
    <div className="px-5 py-10 sm:px-8 lg:px-12">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">Monitoring</p>
      <h1 className="mt-3 font-display text-5xl tracking-[-0.04em]">Maturity scans</h1>
      <p className="mt-4 max-w-2xl leading-7 text-muted">Completed business modernization assessments captured by the website.</p>
      <div className="mt-8">
        <BackOfficeTable headers={["Completed", "Contact", "Company", "Score", "Level", "Email status", ""]} empty="No maturity scans have been completed yet.">
          {scans.map((scan) => (
            <BackOfficeTableRow key={scan.scanId}>
              <BackOfficeCell muted>{formatDate(scan.createdAt)}</BackOfficeCell>
              <BackOfficeCell><Link className="font-semibold underline underline-offset-4" href={`/back-office/maturity-scans/${scan.scanId}`}>{scan.name}</Link><br /><span className="text-xs"><GmailEmailLink email={scan.email} /></span></BackOfficeCell>
              <BackOfficeCell>{scan.company}</BackOfficeCell>
              <BackOfficeCell><span className="font-semibold">{scan.result.score}%</span></BackOfficeCell>
              <BackOfficeCell muted>{scan.result.level}</BackOfficeCell>
              <BackOfficeCell muted>{scan.reportEmailStatus === "sent" ? "Sent" : "Pending"}</BackOfficeCell>
              <BackOfficeCell>
                <Link
                  className="inline-flex min-h-10 items-center rounded-sm border border-border px-3 py-2 text-sm font-bold text-foreground transition-colors hover:border-brand-gold hover:bg-surface-muted"
                  href={`/back-office/maturity-scans/${scan.scanId}`}
                >
                  View scan
                </Link>
              </BackOfficeCell>
            </BackOfficeTableRow>
          ))}
        </BackOfficeTable>
      </div>
    </div>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

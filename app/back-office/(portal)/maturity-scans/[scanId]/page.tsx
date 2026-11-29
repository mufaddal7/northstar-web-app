import Link from "next/link";
import { notFound } from "next/navigation";
import { MaturityScanReport } from "@/components/maturity-scan-report";
import { requireBackOfficePermission } from "@/lib/back-office/guards";
import { PERMISSIONS } from "@/lib/back-office/rbac";
import { getMaturityScan } from "@/lib/maturity-scan-store";

const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default async function MaturityScanDetailPage({
  params,
}: {
  params: Promise<{ scanId: string }>;
}) {
  await requireBackOfficePermission(PERMISSIONS.scansView);
  const { scanId } = await params;
  if (!uuidPattern.test(scanId)) notFound();

  const scan = await getMaturityScan(scanId);
  if (!scan) notFound();

  return (
    <div className="bg-surface-muted px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-5xl">
        <Link
          className="text-sm font-semibold text-muted underline underline-offset-4 hover:text-foreground"
          href="/back-office/maturity-scans"
        >
          Back to maturity scans
        </Link>
        <div className="mt-8">
          <MaturityScanReport
            company={scan.company}
            completedAt={scan.createdAt}
            result={scan.result}
          />
        </div>
      </div>
    </div>
  );
}

import { BackOfficeCell, BackOfficeTable, BackOfficeTableRow, parseContactRecord } from "@/components/back-office-records";
import { GmailEmailLink } from "@/components/gmail-email-link";
import { requireBackOfficePermission } from "@/lib/back-office/guards";
import { PERMISSIONS } from "@/lib/back-office/rbac";
import { listContactSubmissions } from "@/lib/contact-store";

export default async function InquiriesPage() {
  await requireBackOfficePermission(PERMISSIONS.inquiriesView);
  const inquiries = await listContactSubmissions();
  return (
    <PageFrame
      eyebrow="Monitoring"
      title="Inquiries"
      description="Contact submissions captured from the Northstar website."
    >
      <BackOfficeTable headers={["Received", "Name", "Email", "Company", "Interest"]} empty="No contact inquiries have been received yet.">
        {inquiries.map((inquiry) => {
          const fields = parseContactRecord(inquiry.record);
          return (
            <BackOfficeTableRow key={inquiry.request_id}>
              <BackOfficeCell muted>{formatDate(inquiry.created_at)}</BackOfficeCell>
              <BackOfficeCell><span className="font-semibold">{fields.Name || "Not provided"}</span></BackOfficeCell>
              <BackOfficeCell>{fields.Email ? <GmailEmailLink email={fields.Email} /> : "Not provided"}</BackOfficeCell>
              <BackOfficeCell muted>{fields.Company || "Not provided"}</BackOfficeCell>
              <BackOfficeCell muted>{fields.Interest || "Not provided"}</BackOfficeCell>
            </BackOfficeTableRow>
          );
        })}
      </BackOfficeTable>
    </PageFrame>
  );
}

function PageFrame({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="px-5 py-10 sm:px-8 lg:px-12">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">{eyebrow}</p>
      <h1 className="mt-3 font-display text-5xl tracking-[-0.04em]">{title}</h1>
      <p className="mt-4 max-w-2xl leading-7 text-muted">{description}</p>
      <div className="mt-8">{children}</div>
    </div>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

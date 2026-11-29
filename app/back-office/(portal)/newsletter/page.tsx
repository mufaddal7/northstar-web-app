import { BackOfficeCell, BackOfficeTable, BackOfficeTableRow } from "@/components/back-office-records";
import { CopyEmailsButton } from "@/components/copy-emails-button";
import { GmailEmailLink } from "@/components/gmail-email-link";
import { requireBackOfficePermission } from "@/lib/back-office/guards";
import { PERMISSIONS } from "@/lib/back-office/rbac";
import { listNewsletterSubscribers } from "@/lib/newsletter-store";

export default async function NewsletterPage() {
  await requireBackOfficePermission(PERMISSIONS.newsletterView);
  const subscribers = await listNewsletterSubscribers(10000);
  return (
    <div className="px-5 py-10 sm:px-8 lg:px-12">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">Monitoring</p>
      <h1 className="mt-3 font-display text-5xl tracking-[-0.04em]">Newsletter</h1>
      <p className="mt-4 max-w-2xl leading-7 text-muted">Subscribers who opted in to receive Northstar updates.</p>
      <div className="mt-5">
        <CopyEmailsButton emails={subscribers.map((subscriber) => subscriber.email)} />
      </div>
      <div className="mt-8">
        <BackOfficeTable headers={["Subscribed", "Email", "Source", "Consent", "Welcome email"]} empty="No newsletter subscribers have been recorded yet.">
          {subscribers.map((subscriber) => (
            <BackOfficeTableRow key={subscriber.email}>
              <BackOfficeCell muted>{formatDate(subscriber.subscribed_at)}</BackOfficeCell>
              <BackOfficeCell><GmailEmailLink email={subscriber.email} /></BackOfficeCell>
              <BackOfficeCell muted>{subscriber.source}</BackOfficeCell>
              <BackOfficeCell muted>{formatDate(subscriber.consented_at)}</BackOfficeCell>
              <BackOfficeCell muted>{subscriber.welcome_email_sent_at ? "Sent" : "Pending"}</BackOfficeCell>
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

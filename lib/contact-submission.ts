import { sendEmail } from "@/lib/email-service";
import { saveContactSubmission } from "@/lib/contact-store";
import { createContactNotificationEmail } from "@/lib/emails/contact-notification";

export type ContactSubmission = {
  name: string;
  email: string;
  company: string;
  interest: string;
  challenge: string;
  source?: string;
  pagePath?: string;
};

export type ContactSubmissionResult =
  | { success: true }
  | { success: false; status: 500 | 502 };

export async function saveAndNotifyContactSubmission(
  values: ContactSubmission,
  requestId: string,
): Promise<ContactSubmissionResult> {
  try {
    await saveContactSubmission(values, requestId);

    if (!isNewsletterSubscription(values)) {
      try {
        await sendEmail({
          to:
            process.env.CONTACT_NOTIFICATION_EMAIL?.trim() ||
            "burhanuddin@northstar53.com",
          ...createContactNotificationEmail(values),
        });
      } catch (error) {
        console.error(
          `[contact:${requestId}] Internal contact notification failed:`,
          error,
        );
      }
    }

    return { success: true };
  } catch (error) {
    console.error(`[contact:${requestId}] Contact storage failed:`, error);
    return { success: false, status: 500 };
  }
}

function isNewsletterSubscription(values: ContactSubmission) {
  return values.challenge
    .split(/\r?\n/, 1)[0]
    .trim()
    .startsWith("News Letter Subscription");
}

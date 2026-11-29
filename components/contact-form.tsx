"use client";

import { FormEvent, useId, useState } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm({
  initialInterest = "",
  source = "contact_form",
  submitLabel = "Start the conversation",
  compact = false,
}: {
  initialInterest?: string;
  source?: string;
  submitLabel?: string;
  compact?: boolean;
}) {
  const formId = useId();
  const pathname = usePathname();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    const form = event.currentTarget;
    const data = {
      ...Object.fromEntries(new FormData(form)),
      source,
      pagePath: pathname,
    };
    trackEvent("contact_form_start", { source, page_path: pathname });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await response.json()) as {
        message?: string;
        requestId?: string;
        acknowledgementSent?: boolean;
      };
      if (!response.ok) {
        console.error("[contact-form] Contact API request failed.", {
          status: response.status,
          requestId: body.requestId,
        });
        throw new Error(body.message || "Something went wrong.");
      }
      console.info("[contact-form] Contact API accepted the submission.", {
        requestId: body.requestId,
      });
      trackEvent("generate_lead", { method: source, page_path: pathname });
      trackEvent("contact_form_success", { source, page_path: pathname });
      form.reset();
      setStatus("success");
      setMessage(
        body.acknowledgementSent === false
          ? "Your message has been received. We couldn’t send the confirmation email, but the team will be in touch."
          : "Your message has been received. A confirmation email is on its way, and the team will be in touch.",
      );
    } catch (error) {
      if (!(error instanceof Error && error.message === "Unable to submit your inquiry right now.")) {
        console.error("[contact-form] Could not reach the contact API.", error);
      }
      setStatus("error");
      trackEvent("contact_form_error", { source, page_path: pathname });
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to send your message. Please email hello@northstar53.com.",
      );
    }
  }
  return (
    <form className={compact ? "space-y-3.5" : "space-y-5"} onSubmit={submit}>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Website</label>
        <input
          id={`${formId}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field
          id={`${formId}-name`}
          label="Name"
          name="name"
          autoComplete="name"
          required
        />
        <Field
          id={`${formId}-email`}
          label="Work email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
        <Field
          id={`${formId}-company`}
          label="Company"
          name="company"
          autoComplete="organization"
          required={!compact}
          optional={compact}
        />
      </div>
      <div className="grid gap-2">
        <label className="text-sm font-semibold" htmlFor={`${formId}-interest`}>What would you like help with?</label>
        <select className="min-h-12 w-full rounded-sm border border-border bg-surface px-3 text-foreground outline-none transition focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20" id={`${formId}-interest`} name="interest" required defaultValue={initialInterest}>
          <option value="" disabled>
            Select an option
          </option>
          <option>ERP implementation</option>
          <option>CRM implementation</option>
          <option>ERPNext implementation</option>
          <option>ERP & Business Systems</option>
          <option>Modernize existing systems</option>
          <option>Data & Analytics</option>
          <option>AI & Automation</option>
          <option>Build a digital product</option>
          <option>Technology Strategy</option>
          <option>Something else</option>
        </select>
      </div>
      <div className="grid gap-2">
        <label className="text-sm font-semibold" htmlFor={`${formId}-challenge`}>
          Tell us about your challenge{compact ? " (optional)" : ""}
        </label>
        <textarea
          className="w-full rounded-sm border border-border bg-surface px-3 py-2.5 text-foreground outline-none transition focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
          id={`${formId}-challenge`}
          name="challenge"
          rows={compact ? 3 : 6}
          maxLength={2000}
          placeholder={compact ? "A sentence is enough to get started." : undefined}
          required={!compact}
        />
      </div>
      <button
        className="inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-brand-gold px-5 py-3 text-sm font-bold text-brand-navy transition-colors hover:bg-brand-gold-light disabled:cursor-wait disabled:opacity-70 sm:w-auto"
        type="submit"
        disabled={status === "loading" || status === "success"}
      >
        {status === "loading"
          ? "Sending…"
          : status === "success"
            ? "Message sent"
            : submitLabel}
      </button>
      {message ? (
        <p className={`text-sm ${status === "error" ? "text-status-error" : "text-status-success"}`} role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}

function Field({
  id,
  label,
  name,
  type = "text",
  autoComplete,
  required,
  optional = false,
}: {
  id: string;
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  optional?: boolean;
}) {
  return (
    <div className="grid gap-2">
      <label className="text-sm font-semibold" htmlFor={id}>
        {label}
        {optional ? <span className="ml-1 font-normal text-muted">(optional)</span> : null}
      </label>
      <input
        className="min-h-12 w-full rounded-sm border border-border bg-surface px-3 text-foreground outline-none transition focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        maxLength={120}
        required={required}
      />
    </div>
  );
}

"use client";

import { useState } from "react";

export function CopyEmailsButton({ emails }: { emails: string[] }) {
  const [status, setStatus] = useState<string>("");

  async function copyEmails() {
    try {
      await navigator.clipboard.writeText(emails.join(", "));
      setStatus(`${emails.length} email${emails.length === 1 ? "" : "s"} copied`);
    } catch (error) {
      console.error("[back-office] Could not copy newsletter emails:", error);
      setStatus("Copy failed. Select the emails manually.");
    }
  }

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={copyEmails}
        disabled={!emails.length}
        className="min-h-10 rounded-sm bg-brand-gold px-4 py-2 text-xs font-bold text-brand-navy hover:bg-brand-gold-light disabled:cursor-not-allowed disabled:opacity-50"
      >
        Copy all emails
      </button>
      {status ? <span role="status" className="text-xs text-muted">{status}</span> : null}
    </div>
  );
}

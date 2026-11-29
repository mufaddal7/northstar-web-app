"use client";

import { useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ContactForm } from "@/components/contact-form";
import { trackEvent } from "@/lib/analytics";

export function ContactDialog({
  label = "Start an inquiry",
  className = "",
  initialInterest = "",
  secondary = false,
}: {
  label?: string;
  className?: string;
  initialInterest?: string;
  secondary?: boolean;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const dialogId = useId();
  const titleId = useId();
  const descriptionId = useId();
  const [formKey, setFormKey] = useState(0);

  function openDialog() {
    setFormKey((key) => key + 1);
    dialogRef.current?.showModal();
    trackEvent("inquiry_cta_click", {
      label,
      page_path: pathname,
      interest: initialInterest || undefined,
    });
  }

  return (
    <>
      <button
        className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-bold transition-colors focus-visible:outline-offset-4 ${secondary ? "border border-current text-current hover:bg-white/10" : "bg-brand-gold text-brand-navy hover:bg-brand-gold-light"} ${className}`}
        aria-controls={dialogId}
        aria-haspopup="dialog"
        type="button"
        onClick={openDialog}
      >
        {label}
      </button>
      <dialog
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="m-auto max-h-[calc(100dvh-1rem)] w-[calc(100vw-1rem)] max-w-[44rem] overscroll-contain overflow-y-auto rounded-sm border border-border bg-surface p-0 text-foreground shadow-2xl backdrop:bg-brand-navy/75 backdrop:backdrop-blur-sm"
        id={dialogId}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        ref={dialogRef}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-border bg-surface/95 px-4 py-4 backdrop-blur sm:gap-5 sm:px-8">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">
              A useful first conversation
            </p>
            <h2 className="mt-1 break-words font-display text-xl sm:text-2xl" id={titleId}>
              Tell us what you want to improve.
            </h2>
          </div>
          <button
            aria-label="Close inquiry form"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-border text-lg transition-colors hover:bg-surface-muted"
            onClick={() => dialogRef.current?.close()}
            type="button"
          >
            ×
          </button>
        </div>
        <div className="p-4 sm:p-8">
          <p className="mb-5 text-sm leading-6 text-muted" id={descriptionId}>
            Start with your goal. Name, email and one area of focus are enough;
            context is welcome but optional.
          </p>
          <ContactForm
            compact
            initialInterest={initialInterest}
            key={formKey}
            source="inquiry_dialog"
            submitLabel="Send my inquiry"
          />
        </div>
      </dialog>
    </>
  );
}

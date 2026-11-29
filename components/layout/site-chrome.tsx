"use client";

import { usePathname } from "next/navigation";
import { AnalyticsTracker } from "@/components/layout";
import { Breadcrumbs } from "@/components/layout";
import { InquiryPrompt } from "@/components/lead-capture";
import { NewsletterPrompt } from "@/components/lead-capture";
import { ServiceWorker } from "@/components/layout";
import { SiteFooter } from "@/components/layout";
import { SiteHeader } from "@/components/layout";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isBackOffice = pathname.startsWith("/back-office");

  if (isBackOffice) {
    return <main id="main-content">{children}</main>;
  }

  return (
    <>
      <SiteHeader />
      <Breadcrumbs />
      <main id="main-content">{children}</main>
      <SiteFooter />
      <InquiryPrompt />
      <NewsletterPrompt />
      <AnalyticsTracker />
      <ServiceWorker />
    </>
  );
}

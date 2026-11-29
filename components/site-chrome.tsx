"use client";

import { usePathname } from "next/navigation";
import { AnalyticsTracker } from "@/components/analytics-tracker";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { InquiryPrompt } from "@/components/inquiry-prompt";
import { NewsletterPrompt } from "@/components/newsletter-prompt";
import { ServiceWorker } from "@/components/service-worker";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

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

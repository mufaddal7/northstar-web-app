import type { MetadataRoute } from "next";
import {
  allServices,
  insightArticles,
  pillars,
  SITE_URL,
} from "@/lib/site-data";
import { newsStories } from "@/lib/news-content";
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/erp",
    "/erp/fundamentals/what-is-erp",
    "/erp/fundamentals/erp-vs-crm",
    "/erp/implementation",
    "/erp/implementation/erpnext",
    "/erp/modules",
    "/erp/modules/periodic-table",
    "/erp/glossary",
    "/erp/architecture/reference",
    "/erp/architecture/data-security",
    "/compare",
    "/agentic-ai-comparison",
    "/ai-agent-vs-agentic-ai",
    "/erp/comparisons",
    "/erp/comparisons/netsuite-vs-oracle-fusion-erp",
    "/erp/comparisons/odoo-vs-netsuite",
    "/what-we-do",
    "/how-we-work",
    "/maturity-scan",
    "/industries",
    "/case-studies",
    "/case-studies/agentic-ai-workflows",
    "/case-studies/manufacturing-closed-loop",
    "/insights",
    "/news",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ];
  return [
    ...staticPaths.map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: "monthly" as const,
      priority:
        path === ""
          ? 1
          : path === "/erp/implementation"
            ? 0.9
            : path === "/erp/fundamentals/erp-vs-crm"
              ? 0.8
              : 0.7,
    })),
    ...pillars.map(({ slug }) => ({
      url: `${SITE_URL}/what-we-do/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...allServices.map(({ pillar, slug }) => ({
      url: `${SITE_URL}/what-we-do/${pillar.slug}/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...insightArticles.map(({ slug }) => ({
      url: `${SITE_URL}/insights/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...newsStories.map(({ slug, publishedAt, updatedAt }) => ({
      url: `${SITE_URL}/news/${slug}`,
      lastModified: updatedAt ?? publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}

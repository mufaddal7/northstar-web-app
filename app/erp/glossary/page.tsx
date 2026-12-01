import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { CtaBand } from "@/components/sections";
import { ErpGlossary } from "@/components/erp";
import {
  ButtonLink,
  Eyebrow,
  PageHero,
  Section,
  Shell,
} from "@/components/ui";
import glossaryData from "@/lib/erp-glossary-data.json";
import { pageMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site-data";

const pagePath = "/erp/glossary";
const pageTitle = "ERP Glossary: 413 Terms, Acronyms and Definitions";
const pageDescription =
  "Search a practical ERP glossary covering finance, procurement, inventory, manufacturing, analytics, implementation, security and AI terms with clear examples.";

export const metadata: Metadata = pageMetadata(
  pageTitle,
  pageDescription,
  pagePath,
);

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "DefinedTermSet",
      name: pageTitle,
      description: pageDescription,
      url: `${SITE_URL}${pagePath}`,
      inLanguage: "en",
      hasDefinedTerm: glossaryData.map((entry) => ({
        "@type": "DefinedTerm",
        name: entry.term,
        description: entry.definition,
        termCode: entry.term,
        inDefinedTermSet: `${SITE_URL}${pagePath}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ERP", item: `${SITE_URL}/erp` },
        {
          "@type": "ListItem",
          position: 2,
          name: "ERP glossary",
          item: `${SITE_URL}${pagePath}`,
        },
      ],
    },
  ],
};

export default function ErpGlossaryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <PageHero
        dark
        eyebrow="ERP reference library"
        title={
          <>
            ERP terms, explained{" "}
            <span className="text-brand-gold">for the people using them.</span>
          </>
        }
        description="Search clear, vendor-neutral definitions for ERP abbreviations, concepts and capabilities. Each entry includes a practical example so teams can connect the language to real business work."
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/erp/fundamentals/what-is-erp">
            Start with ERP fundamentals <ArrowUpRight />
          </ButtonLink>
          <ButtonLink
            href="/erp/modules"
            secondary
            className="border-white/30 text-white hover:bg-white/10"
          >
            Browse ERP modules <ArrowUpRight />
          </ButtonLink>
        </div>
      </PageHero>

      <Section tone="muted" className="!py-8 sm:!py-10">
        <Shell>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ["413", "glossary entries"],
              ["14", "knowledge domains"],
              ["3", "complexity levels"],
            ].map(([value, label]) => (
              <div className="border-l-2 border-brand-gold pl-4" key={label}>
                <p className="font-display text-3xl text-foreground">{value}</p>
                <p className="mt-1 text-sm text-muted">{label}</p>
              </div>
            ))}
          </div>
        </Shell>
      </Section>

      <Section>
        <Shell>
          <div className="mb-10 max-w-3xl">
            <Eyebrow>How to use this glossary</Eyebrow>
            <h2 className="mt-2 font-display text-3xl leading-tight sm:text-5xl">
              Find the term behind the workflow.
            </h2>
            <p className="mt-4 leading-7 text-muted">
              ERP products use different labels for similar capabilities. Use
              the glossary to understand the shared language, then validate
              how a specific platform, edition or jurisdiction defines the
              process.
            </p>
          </div>
          <ErpGlossary />
        </Shell>
      </Section>

      <Section tone="muted">
        <Shell className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <Eyebrow>Continue learning</Eyebrow>
            <h2 className="mt-2 font-display text-3xl leading-tight">
              Connect terminology to ERP capability planning.
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-muted">
              Definitions are useful when they help teams make better scope,
              process, data and implementation decisions.
            </p>
          </div>
          <Link
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-border px-5 py-3 text-sm font-bold transition-colors hover:border-brand-gold hover:bg-surface"
            href="/erp/implementation"
          >
            Explore ERP implementation <ArrowUpRight />
          </Link>
        </Shell>
      </Section>

      <CtaBand title="Need help translating ERP terms into a practical roadmap?" />
    </>
  );
}

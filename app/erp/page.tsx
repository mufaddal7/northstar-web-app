import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { CtaBand } from "@/components/sections";
import {
  ButtonLink,
  Card,
  Eyebrow,
  PageHero,
  Section,
  SectionHeading,
  Shell,
} from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site-data";

const pageTitle = "Getting Started with ERP";
const pageDescription =
  "Explore Northstar's practical ERP documentation covering what ERP means, modules, implementation, ERPNext, architecture, security and product comparisons.";
const pagePath = "/erp";

export const metadata: Metadata = pageMetadata(
  pageTitle,
  pageDescription,
  pagePath,
);

type GuideLink = {
  title: string;
  description: string;
  href: string;
  label: string;
};

type GuideSection = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  links: GuideLink[];
};

const guideSections: GuideSection[] = [
  {
    id: "fundamentals",
    eyebrow: "01 · Fundamentals",
    title: "Understand what an ERP does",
    description:
      "Start with the concepts, connected workflows and practical boundaries that make ERP decisions easier to evaluate.",
    links: [
      {
        title: "What is ERP?",
        description:
          "A detailed guide to ERP meaning, modules, benefits, examples, implementation stages and selection questions.",
        href: "/erp/fundamentals/what-is-erp",
        label: "Read the ERP guide",
      },
      {
        title: "ERP vs CRM",
        description:
          "Understand how ERP and CRM differ, where they overlap and how connected systems support the full customer-to-cash process.",
        href: "/erp/fundamentals/erp-vs-crm",
        label: "Compare ERP and CRM",
      },
    ],
  },
  {
    id: "implementation",
    eyebrow: "02 · Implementation",
    title: "Plan an ERP implementation",
    description:
      "Move from business requirements to a practical delivery path with clear scope, trusted data and user adoption built in.",
    links: [
      {
        title: "ERP implementation services",
        description:
          "Explore process discovery, platform fit, data migration, integrations, testing, training and phased delivery.",
        href: "/erp/implementation",
        label: "Explore implementation",
      },
      {
        title: "ERPNext implementation",
        description:
          "See how ERPNext can support connected finance, operations, inventory, projects and reporting workflows.",
        href: "/erp/implementation/erpnext",
        label: "Explore ERPNext",
      },
    ],
  },
  {
    id: "architecture",
    eyebrow: "03 · Architecture and security",
    title: "Design a connected ERP foundation",
    description:
      "Use architecture and security guidance to make integration, environment, access and data decisions before delivery begins.",
    links: [
      {
        title: "ERP reference architecture",
        description:
          "Explore a conceptual blueprint for the ERP core, connected plugins, platform services and experience channels.",
        href: "/erp/architecture/reference",
        label: "View the reference architecture",
      },
      {
        title: "ERP architecture and data security",
        description:
          "Review practical controls for identity, environment isolation, encryption, integration boundaries and operational risk.",
        href: "/erp/architecture/data-security",
        label: "Review architecture and security",
      },
    ],
  },
  {
    id: "modules",
    eyebrow: "04 · Modules and capabilities",
    title: "Map ERP capabilities to business work",
    description:
      "Use module references to connect software capabilities with the processes, owners and outcomes your business needs.",
    links: [
      {
        title: "ERP modules",
        description:
          "Browse standard ERP module categories, capability definitions and the questions that should shape scope.",
        href: "/erp/modules",
        label: "Browse ERP modules",
      },
      {
        title: "ERP periodic table",
        description:
          "Explore ERP capabilities visually and see how core modules and connected capabilities fit together.",
        href: "/erp/modules/periodic-table",
        label: "Explore the periodic table",
      },
    ],
  },
  {
    id: "comparisons",
    eyebrow: "05 · Comparisons and decisions",
    title: "Compare ERP options with context",
    description:
      "Use comparison pages to evaluate trade-offs against workflows, data, integrations, governance and total cost rather than feature lists alone.",
    links: [
      {
        title: "ERP comparisons",
        description:
          "Open the comparison index for practical guides to ERP products and selection decisions.",
        href: "/erp/comparisons",
        label: "Browse ERP comparisons",
      },
      {
        title: "NetSuite vs Oracle Fusion Cloud ERP",
        description:
          "Compare two enterprise ERP options across fit, implementation factors, operating model and cost assumptions.",
        href: "/erp/comparisons/netsuite-vs-oracle-fusion-erp",
        label: "Read the comparison",
      },
      {
        title: "Odoo vs NetSuite",
        description:
          "Compare platform fit, scope, flexibility, implementation effort and the questions to validate before choosing.",
        href: "/erp/comparisons/odoo-vs-netsuite",
        label: "Read the comparison",
      },
    ],
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: pageTitle,
  description: pageDescription,
  url: `${SITE_URL}${pagePath}`,
  isPartOf: {
    "@type": "WebSite",
    name: "Northstar",
    url: SITE_URL,
  },
  about: {
    "@type": "Thing",
    name: "Enterprise resource planning",
  },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: guideSections.flatMap((section, sectionIndex) =>
      section.links.map((link, linkIndex) => ({
        "@type": "ListItem",
        position: sectionIndex * 10 + linkIndex + 1,
        name: link.title,
        url: `${SITE_URL}${link.href}`,
      })),
    ),
  },
};

export default function ErpDocumentationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <PageHero
        dark
        eyebrow="Getting started with ERP"
        title={
          <>
            ERP decisions, explained{" "}
            <span className="text-brand-gold">from the ground up.</span>
          </>
        }
        description="A practical reference for understanding ERP, mapping modules to business work, planning implementation and comparing platforms with the right context."
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/erp/fundamentals/what-is-erp">
            Start with the fundamentals <ArrowUpRight />
          </ButtonLink>
          <ButtonLink
            href="/erp/implementation"
            secondary
            className="border-white/30 text-white hover:bg-white/10"
          >
            Plan an implementation <ArrowUpRight />
          </ButtonLink>
        </div>
      </PageHero>

      <Section tone="muted" className="!py-8 sm:!py-10">
        <Shell>
          <nav aria-label="ERP documentation sections" className="flex flex-wrap gap-2">
            {guideSections.map((section) => (
              <a
                className="rounded-full border border-border px-4 py-2 text-sm font-semibold transition-colors hover:border-brand-gold hover:bg-surface hover:text-brand-gold"
                href={`#${section.id}`}
                key={section.id}
              >
                {section.title}
              </a>
            ))}
          </nav>
        </Shell>
      </Section>

      <Section>
        <Shell className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Eyebrow>How to use this guide</Eyebrow>
            <h2 className="font-display text-3xl leading-tight sm:text-5xl">
              Start with the question your business needs to answer.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              [
                "01",
                "Understand",
                "Learn the language, scope and connected workflows before comparing products.",
              ],
              [
                "02",
                "Map",
                "Connect modules and architecture choices to real processes, data and owners.",
              ],
              [
                "03",
                "Decide",
                "Use implementation and comparison guidance to make the next step specific.",
              ],
            ].map(([number, title, description]) => (
              <Card className="p-5 sm:p-6" key={number}>
                <span className="text-xs font-bold tracking-widest text-brand-gold">
                  {number}
                </span>
                <h3 className="mt-5 font-display text-2xl">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  {description}
                </p>
              </Card>
            ))}
          </div>
        </Shell>
      </Section>

      {guideSections.map((section) => (
        <Section
          id={section.id}
          key={section.id}
          tone={section.id === "architecture" || section.id === "comparisons" ? "muted" : "default"}
        >
          <Shell>
            <SectionHeading
              eyebrow={section.eyebrow}
              title={section.title}
              copy={section.description}
            />
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {section.links.map((link) => (
                <Link
                  className="group block rounded-sm focus-visible:outline-offset-4"
                  href={link.href}
                  key={link.href}
                >
                  <Card className="flex h-full flex-col transition-colors group-hover:border-brand-gold">
                    <h3 className="font-display text-2xl leading-tight transition-colors group-hover:text-brand-gold">
                      {link.title}
                    </h3>
                    <p className="mt-4 text-sm leading-6 text-muted">
                      {link.description}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-bold text-brand-gold">
                      {link.label} <ArrowUpRight />
                    </span>
                  </Card>
                </Link>
              ))}
            </div>
          </Shell>
        </Section>
      ))}

      <Section tone="navy">
        <Shell className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <Eyebrow inverse>Make the next step practical</Eyebrow>
            <h2 className="max-w-3xl font-display text-3xl leading-tight text-white sm:text-5xl">
              Documentation is useful when it helps you decide what to do next.
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-white/70">
              Northstar can help you connect ERP requirements to a practical
              implementation path, with clear scope, ownership and measurable
              outcomes.
            </p>
          </div>
          <ButtonLink href="/contact">Talk through your ERP plans</ButtonLink>
        </Shell>
      </Section>

      <CtaBand title="Need help turning ERP research into a practical plan?" />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { CtaBand } from "@/components/sections";
import {
  Eyebrow,
  PageHero,
  Section,
  SectionHeading,
  Shell,
} from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Technology Comparisons for Business Leaders",
  "Compare AI architecture patterns, ERP platforms and business systems by fit, capability, control and implementation needs.",
  "/compare",
);

const comparisonGroups = [
  {
    eyebrow: "AI architecture",
    title: "Choose the right level of AI responsibility.",
    description:
      "Understand when retrieval is enough, when tools add useful action, and when a controlled agentic workflow is justified.",
    comparisons: [
      {
        href: "/agentic-ai-comparison",
        title: "RAG chatbots, tool-augmented chatbots and agentic AI",
        summary:
          "Compare retrieval, tools, planning, proactivity and human control across three common AI system patterns.",
      },
      {
        href: "/ai-agent-vs-agentic-ai",
        title: "AI agent vs agentic AI",
        summary:
          "Separate the software component from the wider system pattern, then see how agents, tools and workflow controls fit together.",
      },
    ],
  },
  {
    eyebrow: "ERP and business systems",
    title: "Evaluate platforms against the way work gets done.",
    description:
      "Move beyond feature lists to compare product fit, operating scale, integration needs, ownership and implementation effort.",
    comparisons: [
      {
        href: "/erp/comparisons",
        title: "ERP platform comparisons",
        summary:
          "Explore practical comparisons of NetSuite, Oracle Fusion Cloud ERP and Odoo for different operating models.",
      },
      {
        href: "/erp/fundamentals/erp-vs-crm",
        title: "ERP vs CRM",
        summary:
          "Understand how ERP and CRM support different work, where their responsibilities meet and when connecting both makes sense.",
      },
    ],
  },
] as const;

export default function ComparePage() {
  return (
    <>
      <PageHero
        dark
        eyebrow="Northstar comparisons"
        title={
          <>
            Make technology choices with{" "}
            <span className="text-brand-gold-light">more clarity.</span>
          </>
        }
        description="Use practical comparisons to understand trade-offs, choose an appropriate level of capability and plan the next step around your business context."
      />

      <Section>
        <Shell>
          <SectionHeading
            eyebrow="Explore the comparison library"
            title="Start with the decision in front of you."
            copy="The best technology choice depends on the work, risk, scale and change your organization can support. Begin with the comparison closest to your question."
          />
          <div className="mt-10 space-y-12">
            {comparisonGroups.map((group) => (
              <section key={group.eyebrow}>
                <div className="max-w-3xl">
                  <Eyebrow>{group.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
                    {group.title}
                  </h2>
                  <p className="mt-3 leading-7 text-muted">
                    {group.description}
                  </p>
                </div>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {group.comparisons.map((comparison) => (
                    <Link
                      className="group rounded-sm border border-border p-5 transition-colors hover:border-brand-gold focus-visible:outline-offset-4 sm:p-7"
                      href={comparison.href}
                      key={comparison.href}
                    >
                      <h3 className="font-display text-2xl leading-tight group-hover:text-brand-gold sm:text-3xl">
                        {comparison.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-muted">
                        {comparison.summary}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-gold">
                        Read the comparison{" "}
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </Shell>
      </Section>

      <CtaBand
        title="Need to compare more than product features?"
        copy="Map the workflows, data, integrations and change effort behind the decision before committing to a platform or architecture."
      />
    </>
  );
}

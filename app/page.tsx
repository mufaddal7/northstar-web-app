import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { AgenticAiSection } from "@/components/agentic-ai-section";
import { ContactDialog } from "@/components/contact-dialog";
import { CtaBand } from "@/components/cta-band";
import { ErpPeriodicTablePromo } from "@/components/erp-periodic-table-promo";
import { HomeBulletin } from "@/components/home-bulletin";
import { ImplementationJourney } from "@/components/implementation-journey";
import {
  ButtonLink,
  Eyebrow,
  Section,
  SectionHeading,
  Shell,
} from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { industries, pillars, processSteps } from "@/lib/site-data";

const pageTitle = "Business Transformation & Technology Services";
const pageDescription =
  "Northstar helps growing businesses modernize operations, turn data into decisions, apply AI responsibly and build digital capabilities that move the business forward.";

export const metadata: Metadata = pageMetadata(pageTitle, pageDescription, "/");

const serviceSummaries = [
  {
    slug: "modernize",
    label: "01",
    title: "Modernize the way work gets done.",
    description:
      "Connect operations, customer workflows and technology foundations so teams can work with less friction.",
    link: "Explore modernization",
  },
  {
    slug: "intelligence",
    label: "02",
    title: "Turn business data into decisions.",
    description:
      "Create trusted reporting, useful insights and well-scoped automation that helps people act with confidence.",
    link: "Explore data and intelligence",
  },
  {
    slug: "build",
    label: "03",
    title: "Build what the business needs next.",
    description:
      "Shape technology strategy, digital products and experiences around the opportunity in front of you.",
    link: "Explore digital solutions",
  },
] as const;

const focusAreas = [
  {
    title: "Operations are harder to coordinate than they should be",
    copy: "We help connect systems, processes and ownership across the work that keeps the business moving.",
  },
  {
    title: "Leaders cannot get a clear answer quickly",
    copy: "We bring useful data together and shape reporting around the decisions people actually need to make.",
  },
  {
    title: "The next digital idea feels difficult to start",
    copy: "We turn an opportunity into a practical roadmap, product or modernized platform without unnecessary disruption.",
  },
] as const;

const turningPoints = [
  {
    title: "Work is split across too many tools",
    copy: "Teams repeat data entry, reconcile different versions and lose time to handoffs between disconnected systems.",
  },
  {
    title: "You cannot see what is happening soon enough",
    copy: "Important questions about orders, stock, cash or delivery take too long to answer with confidence.",
  },
  {
    title: "The business has outgrown its old processes",
    copy: "Spreadsheets and workarounds helped you get here, but they make the next stage harder to manage.",
  },
] as const;

const selectedIndustries = industries.slice(0, 4);

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-brand-navy py-[clamp(4.5rem,9vw,8.5rem)] text-white">
        <div
          aria-hidden="true"
          className="absolute -right-52 -top-56 -z-10 h-[42rem] w-[42rem] rounded-full border border-white/10 sm:right-[-8rem]"
        >
          <div className="absolute inset-16 rounded-full border border-brand-gold/20" />
          <div className="absolute inset-32 rounded-full border border-brand-gold/30" />
          <div className="absolute inset-48 rounded-full border border-brand-gold/40" />
        </div>
        <Shell className="grid items-end gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div className="max-w-3xl">
            <Eyebrow inverse>Northstar · Business transformation</Eyebrow>
            <h1 className="font-display text-[clamp(3rem,7vw,6.75rem)] leading-[0.98] tracking-[-0.055em]">
              Make the next move{" "}
              <span className="text-brand-gold-light">clearer.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
              We help businesses modernize how they work, use data and AI with
              purpose, and build digital capabilities that support growth.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ContactDialog
                label="Talk through your priorities"
                className="min-h-14 px-6"
              />
              <ButtonLink
                href="#services"
                secondary
                className="min-h-14 border-white/35"
              >
                See what we do <ArrowUpRight />
              </ButtonLink>
            </div>
          </div>
          <div className="border-l border-brand-gold/50 pl-6 sm:pl-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold-light">
              One partner, three connected capabilities
            </p>
            <p className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
              Start with the business outcome, not a software category.
            </p>
            <p className="mt-5 max-w-md text-sm leading-6 text-white/60">
              Whether the answer involves systems, data, AI, strategy or a
              digital product, we help you find the right sequence of change.
            </p>
          </div>
        </Shell>
      </section>

      <Section tone="muted" className="py-7 sm:py-9">
        <Shell className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold">Useful change has three parts:</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <span>Clear priorities</span>
            <span>Practical delivery</span>
            <span>Teams ready to use it</span>
          </div>
        </Shell>
      </Section>

      <Section id="services">
        <Shell>
          <SectionHeading
            eyebrow="What we do"
            title="The capabilities to move your business forward."
            copy="Choose the starting point that matches your challenge. Our services connect when the work needs more than one discipline."
          />
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {serviceSummaries.map((service) => {
              const pillar = pillars.find(({ slug }) => slug === service.slug);
              return (
                <article
                  className="flex flex-col rounded-sm border border-border p-6 sm:p-8"
                  key={service.slug}
                >
                  <span className="text-xs font-bold tracking-[0.16em] text-brand-gold">
                    {service.label}
                  </span>
                  <h2 className="mt-6 font-display text-2xl leading-tight sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-sm leading-6 text-muted">
                    {service.description}
                  </p>
                  <ul className="mt-7 flex-1 divide-y divide-border border-y border-border">
                    {pillar?.services.map((item) => (
                      <li key={item.slug}>
                        <Link
                          className="group flex items-center justify-between gap-3 py-3 text-sm font-semibold transition-colors hover:text-brand-gold"
                          href={`/what-we-do/${service.slug}/${item.slug}`}
                        >
                          {item.title}
                          <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-gold hover:underline"
                    href={`/what-we-do/${service.slug}`}
                  >
                    {service.link} <ArrowUpRight />
                  </Link>
                </article>
              );
            })}
          </div>
        </Shell>
      </Section>

      <Section tone="navy">
        <Shell>
          <SectionHeading
            inverse
            eyebrow="Where to begin"
            title="A practical answer to a practical challenge."
            copy="You do not need a finished requirements document. Start with the part of the business that feels hardest to manage."
          />
          <div className="mt-10 grid gap-3 md:grid-cols-3">
            {focusAreas.map((area, index) => (
              <article
                className="rounded-sm border border-white/15 bg-white/[0.04] p-6 sm:p-7"
                key={area.title}
              >
                <span className="text-xs font-bold tracking-widest text-brand-gold-light">
                  0{index + 1}
                </span>
                <h2 className="mt-5 font-display text-2xl leading-tight">
                  {area.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-white/65">
                  {area.copy}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-white/65">
              Not sure which capability fits? Take the six-question maturity
              scan.
            </p>
            <ButtonLink href="/maturity-scan">
              Start the scan <ArrowUpRight />
            </ButtonLink>
          </div>
        </Shell>
      </Section>

      <Section>
        <Shell>
          <SectionHeading
            eyebrow="A familiar turning point"
            title="When growth outpaces the systems behind it."
            copy="If routine work depends on manual follow-up and disconnected information, it may be time to rethink how the operation fits together."
          />
          <div className="mt-10 grid gap-3 md:grid-cols-3">
            {turningPoints.map((point, index) => (
              <article
                className="rounded-sm border border-border p-6 sm:p-7"
                key={point.title}
              >
                <span className="text-xs font-bold tracking-widest text-brand-gold">
                  0{index + 1}
                </span>
                <h2 className="mt-5 font-display text-2xl leading-tight">
                  {point.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted">
                  {point.copy}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-4 rounded-sm border border-brand-gold/35 bg-surface-muted p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-gold">
                Business maturity
              </p>
              <h2 className="mt-2 font-display text-2xl">
                Get a clearer view of where to focus first.
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
                Take our six-question modernization scan for a practical view
                of your strengths, priorities and next steps.
              </p>
            </div>
            <Link
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-sm bg-brand-gold px-5 py-3 text-sm font-bold text-brand-navy transition-colors hover:bg-brand-gold-light"
              href="/maturity-scan"
            >
              Run the scan <ArrowUpRight />
            </Link>
          </div>
        </Shell>
      </Section>

      <Section id="implementation-process" tone="navy">
        <Shell>
          <SectionHeading
            inverse
            eyebrow="A practical implementation"
            title="A clear path from today’s process to a better one."
            copy="Change runs more smoothly when people understand the decisions, dependencies and next steps, not just the technology."
          />
          <div className="mt-12 rounded-sm bg-surface p-5 text-foreground sm:p-8 lg:p-10">
            <ImplementationJourney />
          </div>
          <Link
            className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-brand-gold-light hover:underline"
            href="/how-we-work"
          >
            See how we work <ArrowUpRight />
          </Link>
        </Shell>
      </Section>

      <AgenticAiSection />
      <Section tone="muted">
        <Shell className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
          <div>
            <Eyebrow>AI agent comparison</Eyebrow>
            <h2 className="font-display text-3xl leading-tight sm:text-4xl">
              Choosing between a chatbot, tools and an AI agent?
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-muted">
              Compare RAG, tool-augmented and agentic AI patterns by planning,
              proactivity, tools and human control.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <ButtonLink href="/agentic-ai-comparison" secondary>
              Compare AI patterns <ArrowUpRight />
            </ButtonLink>
            <Link
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-gold hover:underline"
              href="/ai-agent-vs-agentic-ai"
            >
              AI agent vs agentic AI <ArrowUpRight />
            </Link>
          </div>
        </Shell>
      </Section>

      <Section id="how-we-work">
        <Shell className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="How we work"
              title="From a messy question to a useful next step."
              copy="We bring business context, technology judgment and delivery discipline together so change stays understandable."
            />
            <Link
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-brand-gold hover:underline"
              href="/how-we-work"
            >
              See our approach <ArrowUpRight />
            </Link>
          </div>
          <ol className="divide-y divide-border border-y border-border">
            {processSteps.map(([number, title, description]) => (
              <li className="grid gap-3 py-5 sm:grid-cols-[4rem_9rem_1fr] sm:items-start sm:gap-5" key={number}>
                <span className="text-xs font-bold tracking-widest text-brand-gold">
                  {number}
                </span>
                <h2 className="font-display text-2xl">{title}</h2>
                <p className="text-sm leading-6 text-muted">{description}</p>
              </li>
            ))}
          </ol>
        </Shell>
      </Section>

      <Section tone="muted">
        <Shell>
          <ErpPeriodicTablePromo />
        </Shell>
      </Section>

      <Section id="industries" tone="muted">
        <Shell>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Industries"
              title="Context matters to good transformation."
              copy="We start with how your industry actually operates, then shape the right technology response."
            />
            <Link
              className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-bold text-brand-gold hover:underline"
              href="/industries"
            >
              View all industries <ArrowUpRight />
            </Link>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {selectedIndustries.map((industry) => (
              <Link
                className="group rounded-sm border border-border bg-surface p-5 transition-colors hover:border-brand-gold sm:p-6"
                href={`/industries#${industry.slug}`}
                key={industry.slug}
              >
                <h2 className="font-display text-xl leading-tight transition-colors group-hover:text-brand-gold">
                  {industry.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted">
                  {industry.summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-gold">
                  Explore <ArrowUpRight />
                </span>
              </Link>
            ))}
          </div>
        </Shell>
      </Section>

      <HomeBulletin />

      <CtaBand
        title="Make the next decision with more clarity."
        copy="Tell us what is getting in the way. We will help you identify the most useful place to begin, without forcing a predetermined technology answer."
      />
    </>
  );
}

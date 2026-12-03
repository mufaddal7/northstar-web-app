import { ArticleToc } from "@/components/articles";

const tocItems = [
  { id: "what", label: "What is Amazon Ergo?" },
  { id: "comparison", label: "Model comparisons" },
  { id: "groundbreaking", label: "Why it is groundbreaking" },
  { id: "impact", label: "What it means for us" },
  { id: "use", label: "How to use it" },
  { id: "practices", label: "Best practices" },
  { id: "takeaway", label: "The takeaway" },
  { id: "data", label: "Supporting data" },
  { id: "sources", label: "Useful links" },
];

const specifications = [
  ["Total parameters", "1.1 trillion"],
  ["Active parameters", "55 billion"],
  ["Architecture", "Mixture of Experts (MoE)"],
  ["Context window", "1 million tokens"],
  ["Maximum output", "128K tokens"],
  ["Input cost", "$1 per million tokens"],
  ["Output cost", "$3 per million tokens"],
  ["Advertised speed", "Over 400 tokens/second on AWS"],
  ["Model weights", "Open"],
  ["Self-hosting", "Supported"],
  ["Fine-tuning", "Supported"],
  ["Primary focus", "Coding and AI agents"],
  ["Modality", "Text"],
];

const benchmarks = [
  ["DeepSWE", "74.2", "71.3", "71.2", "77.9"],
  ["AutomationBench-AA", "70.0", "69.5", "68.5", "73.3"],
  ["FrontierSWE v2", "31.5", "62.3", "65.5", "29.3"],
  ["Internal AI SWE", "65.4", "85.3", "80.8", "58.6"],
  ["Ultra Long Horizon", "20.5", "60.1", "44.9", "13.1"],
];

const adoptionPaths = [
  ["Amazon Bedrock", "Managed enterprise AI applications"],
  ["Coding agents", "Software engineering and automation"],
  ["Amazon SageMaker", "Model customisation and fine-tuning"],
  ["Self-hosting", "Greater infrastructure and deployment control"],
];

const practices = [
  ["Adopt a multi-model strategy", "Use economical models for suitable workloads and more capable reasoning models for complex or high-risk decisions."],
  ["Use AI only where AI is needed", "Deterministic activities should continue to rely on scripts, APIs, rules and conventional automation. AI should complement predictable software systems, not unnecessarily replace them."],
  ["Build an AI evaluation framework", "Evaluate models against actual organisational tasks instead of relying exclusively on public benchmarks."],
  ["Measure cost per successful task", "Monitor accuracy, execution time, token consumption, retries, human intervention and successful task completion."],
  ["Introduce human approval gates", "Sensitive operations such as production deployments, financial transactions, infrastructure modifications and security changes should require appropriate approval."],
  ["Implement security by design", "Apply least-privilege permissions, isolated execution environments, secrets management, audit trails and protection against prompt injection."],
  ["Leverage prompt caching", "Reuse repository context, system instructions and organisational knowledge where appropriate to reduce repetitive processing costs."],
  ["Start with managed infrastructure", "Begin with Amazon Bedrock. Consider self-hosting only when workload volume, data sovereignty, customisation or infrastructure economics justify it."],
  ["Avoid model-level vendor lock-in", "Build applications using model abstraction layers, allowing different AI providers to be selected according to task requirements."],
  ["Design for outcomes, not AI consumption", "The objective should be to improve productivity, quality, reliability and business outcomes, not to maximise the number of AI agents or tokens consumed."],
];

function ArticleHeading({
  id,
  number,
  children,
}: {
  id: string;
  number?: string;
  children: React.ReactNode;
}) {
  return (
    <h2
      className="mt-14 border-t border-border pt-7 font-display text-3xl leading-tight tracking-[-0.025em] text-foreground sm:text-4xl"
      id={id}
    >
      {number ? `${number}. ` : ""}
      {children}
    </h2>
  );
}

function DataTable({
  label,
  headers,
  rows,
  comparison = false,
}: {
  label: string;
  headers: string[];
  rows: string[][];
  comparison?: boolean;
}) {
  return (
    <div
      aria-label={label}
      className="my-6 overflow-x-auto rounded-sm border border-border"
      role="region"
      tabIndex={0}
    >
      <table className={`w-full border-collapse text-sm leading-6 ${comparison ? "min-w-[650px]" : "min-w-[520px]"}`}>
        <thead className="bg-brand-navy text-left text-white">
          <tr>
            {headers.map((header) => (
              <th className="px-4 py-3 font-semibold" key={header} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr className="even:bg-surface-muted" key={row[0]}>
              {row.map((cell, index) =>
                index === 0 ? (
                  <th
                    className="border-b border-border px-4 py-3 text-left font-semibold text-foreground"
                    key={cell}
                    scope="row"
                  >
                    {cell}
                  </th>
                ) : (
                  <td
                    className={`border-b border-border px-4 py-3 text-muted ${comparison && index === 1 ? "bg-brand-gold/15 font-bold text-foreground" : ""}`}
                    key={cell}
                  >
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BarChart({
  title,
  unit,
  bars,
  savings,
  caption,
}: {
  title: string;
  unit: string;
  bars: { label: string; value: string; width: string; highlighted?: boolean }[];
  savings?: { value: string; label: string }[];
  caption: string;
}) {
  return (
    <figure className="my-7 rounded-sm border border-border p-5 sm:p-6">
      <h3 className="font-display text-2xl text-foreground">{title}</h3>
      <p className="mt-1 text-sm text-muted">{unit}</p>
      <div className="mt-6 space-y-4">
        {bars.map((bar) => (
          <div key={bar.label}>
            <div className="mb-1 flex items-baseline justify-between gap-3 text-sm text-foreground">
              <span>{bar.label}</span>
              <strong>{bar.value}</strong>
            </div>
            <div aria-hidden="true" className="h-4 overflow-hidden rounded-sm bg-surface-muted">
              <div
                className={`h-full rounded-sm ${bar.highlighted ? "bg-brand-gold" : "bg-brand-slate"}`}
                style={{ width: bar.width }}
              />
            </div>
          </div>
        ))}
      </div>
      {savings ? (
        <div className="mt-6 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
          {savings.map((item) => (
            <div key={item.label}>
              <strong className="font-display text-3xl text-brand-gold">{item.value}</strong>
              <span className="mt-1 block text-xs leading-5 text-muted">{item.label}</span>
            </div>
          ))}
        </div>
      ) : null}
      <figcaption className="mt-5 text-xs leading-5 text-muted">{caption}</figcaption>
    </figure>
  );
}

export function AmazonErgoArticle() {
  return (
    <div className="grid gap-10 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16">
      <ArticleToc items={tocItems} />
      <article className="min-w-0 max-w-3xl text-base leading-7 text-muted">
        <p className="text-lg leading-8 text-foreground sm:text-xl sm:leading-9">
          For the past few years, the AI race has largely revolved around intelligence. Every new model release has been accompanied by benchmark comparisons, reasoning capabilities and claims of outperforming competitors.
        </p>
        <p>Amazon is now challenging that narrative.</p>
        <p>
          On December 1, 2026, at AWS re:Invent, Amazon introduced <strong>Ergo</strong>, an open-weight AI model specifically engineered for software development, enterprise automation and agentic workflows.
        </p>
        <p>Instead of simply building another intelligent chatbot, Amazon is addressing a more fundamental problem:</p>
        <blockquote className="my-6 border-l-4 border-brand-gold bg-surface-muted p-5 font-display text-2xl leading-relaxed text-foreground sm:p-6 sm:text-3xl">
          How do we make AI economical enough to become an integral part of every business process?
        </blockquote>
        <div className="my-7 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-brand-gold/30 bg-brand-gold/30 sm:grid-cols-4">
          {[
            ["1.1T", "Total parameters"],
            ["1M", "Token context window"],
            ["400+", "Output tokens/sec, AWS claim"],
            ["$3", "Per million output tokens"],
          ].map(([value, label]) => (
            <div className="bg-surface-muted p-4 sm:p-5" key={label}>
              <strong className="block font-display text-3xl leading-tight text-foreground">{value}</strong>
              <span className="mt-2 block text-xs leading-5 text-muted">{label}</span>
            </div>
          ))}
        </div>

        <ArticleHeading id="what" number="01">What is Amazon Ergo?</ArticleHeading>
        <p>Amazon Ergo is an agentic reasoning model developed by Amazon Frontier Model Research. It is designed to execute complex tasks, reason through problems, use external tools and independently verify its work.</p>
        <DataTable label="Amazon Ergo specifications" headers={["Specification", "Amazon Ergo"]} rows={specifications} />
        <p className="text-xs leading-5 text-muted">
          Sources:{" "}
          <a className="text-brand-gold underline-offset-4 hover:underline" href="https://www.aboutamazon.com/amazon-ergo" rel="noopener noreferrer" target="_blank">Amazon launch announcement</a>{" "}
          and{" "}
          <a className="text-brand-gold underline-offset-4 hover:underline" href="https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html" rel="noopener noreferrer" target="_blank">Bedrock model card</a>.
        </p>
        <p>Ergo is not simply another addition to Amazon&apos;s Nova portfolio. It represents a significant strategic shift towards making powerful AI models available beyond proprietary API ecosystems.</p>

        <ArticleHeading id="comparison" number="02">How does Ergo compare with other AI models?</ArticleHeading>
        <p>Amazon&apos;s published launch benchmarks reveal an interesting picture.</p>
        <DataTable
          comparison
          label="Scrollable AI benchmark comparison"
          headers={["Benchmark", "Ergo", "Claude Opus 5.5", "GPT-6 Astra", "Kimi K3.1 Pro"]}
          rows={benchmarks}
        />
        <p className="text-xs leading-5 text-muted">Source: <a className="text-brand-gold underline-offset-4 hover:underline" href="https://www.aboutamazon.com/amazon-ergo" rel="noopener noreferrer" target="_blank">Amazon Frontier Model Research launch evaluations</a>, December 2026. Higher scores are better. Includes results from independent public leaderboards as reported by Amazon.</p>
        <p>Ergo outperforms some leading proprietary models on selected software engineering benchmarks, but it still trails them on several complex reasoning and long-horizon tasks.</p>
        <p>Independent evaluations reinforce this distinction. Ergo is competitive among open-weight models, but it is not yet the world&apos;s most intelligent AI model.</p>
        <h3 className="mt-8 font-display text-2xl text-foreground">The real differentiator: Economics</h3>
        <p>Ergo&apos;s standard API pricing is considerably lower than that of several premium proprietary models. However, cheaper tokens do not automatically translate into cheaper tasks. Models that generate excessive reasoning tokens or require multiple attempts can ultimately cost more.</p>
        <p>The most meaningful comparison is therefore not intelligence alone or token price alone, but the <strong>cost of successfully completing a task.</strong></p>

        <ArticleHeading id="groundbreaking" number="03">Why is Amazon Ergo groundbreaking?</ArticleHeading>
        {[
          ["A. Open weights change the ownership equation", "Most leading proprietary AI models are accessible through provider-controlled APIs. Ergo allows organisations to download its weights, customise the model and deploy it on infrastructure of their choice, subject to its licence. This creates opportunities for greater control, portability and reduced dependency on individual AI providers."],
          ["B. Intelligence becomes more economical", "AI agents consume significantly more tokens than conventional chatbots. They must inspect information, reason, execute actions, validate results and sometimes repeat the entire process. Lower inference costs could make previously uneconomical automation projects commercially viable."],
          ["C. Speed enables a different class of applications", "Amazon advertises generation speeds exceeding 400 output tokens per second on its Trainium3 infrastructure. For agentic workloads, faster inference could mean shorter development cycles, quicker troubleshooting and more responsive automation. Actual end-to-end performance will depend on the workload, infrastructure, reasoning requirements and external tool execution."],
          ["D. Enterprise AI becomes more customisable", "With downloadable weights and fine-tuning capabilities, businesses can explore models adapted to their own domains."],
          ["E. Amazon controls more of the AI infrastructure stack", "Amazon now has a combination of its own AI models, custom AI accelerators, cloud infrastructure, managed inference services and developer tools. This vertical integration could give AWS significant flexibility in optimising the economics and performance of enterprise AI."],
        ].map(([heading, copy]) => (
          <section key={heading}>
            <h3 className="mt-8 font-display text-2xl text-foreground">{heading}</h3>
            <p>{copy}</p>
            {heading.startsWith("D.") ? (
              <ul className="mt-3 list-disc space-y-2 pl-6 marker:text-brand-gold">
                {["Organisation-specific software engineering standards", "Industry-specific terminology and workflows", "Internal operational procedures", "Legacy application modernisation", "Specialised enterprise AI assistants"].map((item) => <li key={item}>{item}.</li>)}
              </ul>
            ) : null}
          </section>
        ))}

        <ArticleHeading id="impact" number="04">What does this mean for us?</ArticleHeading>
        {[
          ["For software engineers", "AI can increasingly move beyond autocomplete and code generation towards executing complete engineering tasks. Developers could delegate repository analysis, test generation, documentation, dependency upgrades, code refactoring and bug resolution."],
          ["For DevOps and platform engineering teams", "Ergo presents opportunities in Jenkins to GitHub Actions migrations, Infrastructure-as-Code generation, CI/CD pipeline modernisation, Kubernetes troubleshooting, legacy repository analysis, automated remediation proposals, developer self-service platforms and large-scale technology migrations. A model with economical inference and a large context window could help automate repetitive engineering activities across hundreds or thousands of repositories."],
          ["For enterprises", "The opportunity extends beyond technology teams. Businesses could build specialised agents for finance, procurement, ERP, CRM, customer support, compliance and operational intelligence. The commercial viability of these applications improves as the cost of intelligence decreases, provided reliability and governance remain strong."],
          ["For technology consulting companies", "The competitive advantage will increasingly come from how effectively companies integrate AI into business processes, rather than simply providing access to an AI model. The real value lies in understanding workflows, orchestrating systems, integrating enterprise data and delivering measurable business outcomes."],
        ].map(([heading, copy]) => (
          <section key={heading}>
            <h3 className="mt-8 font-display text-2xl text-foreground">{heading}</h3>
            <p>{copy}</p>
          </section>
        ))}

        <ArticleHeading id="use" number="05">How can we use Amazon Ergo?</ArticleHeading>
        <p>There are four primary adoption paths.</p>
        <DataTable label="Amazon Ergo adoption paths" headers={["Approach", "Best suited for"]} rows={adoptionPaths} />
        <p>Ergo is compatible with popular coding tools, including Claude Code, Codex CLI, Kiro and OpenCode. Developers can access Ergo through Amazon Bedrock APIs using the inference profile:</p>
        <p><code className="rounded-sm bg-surface-muted px-2 py-1 text-sm text-foreground">global.amazon.ergo-1.0</code></p>
        <p>Organisations can also download the model weights from Hugging Face and deploy them independently. However, open weights do not mean that the model is practical to run on an ordinary laptop. Its size requires substantial infrastructure, even with quantisation.</p>

        <ArticleHeading id="practices" number="06">Best practices for adopting Ergo</ArticleHeading>
        <ol className="mt-5 space-y-0">
          {practices.map(([heading, copy], index) => (
            <li className="relative border-b border-border py-4 pl-11" key={heading}>
              <span className="absolute left-0 top-4 text-sm font-bold text-brand-gold">{String(index + 1).padStart(2, "0")}</span>
              <strong className="block text-foreground">{heading}</strong>
              <span>{copy}</span>
            </li>
          ))}
        </ol>

        <ArticleHeading id="takeaway" number="07">The takeaway</ArticleHeading>
        <p>Amazon Ergo may not be the most intelligent AI model available today, but it could be one of the more consequential releases for enterprise AI adoption.</p>
        <p>The AI industry is gradually moving through three phases:</p>
        <ul className="list-disc space-y-2 pl-6 marker:text-brand-gold">
          <li><strong>AI as an assistant</strong> - helping humans perform tasks.</li>
          <li><strong>AI as an agent</strong> - independently executing tasks.</li>
          <li><strong>AI as infrastructure</strong> - becoming an integral part of everyday business operations.</li>
        </ul>
        <p>Ergo strengthens the foundation for the third phase. The future will not necessarily belong to organisations that have access to the most powerful AI model. It will belong to organisations that know how to combine intelligence, automation, engineering, economics and governance effectively.</p>
        <div className="my-7 rounded-sm bg-brand-navy p-6 text-white sm:p-8">
          <strong className="font-display text-2xl leading-tight text-brand-gold-light sm:text-3xl">The next frontier of AI is not just intelligence. It is affordable intelligence at scale.</strong>
        </div>

        <ArticleHeading id="data">Supporting data</ArticleHeading>
        <BarChart
          title="API pricing comparison"
          unit="Cost per million output tokens · USD"
          bars={[
            { label: "Amazon Ergo", value: "$3", width: "7.5%", highlighted: true },
            { label: "Claude Opus 5.5", value: "$20", width: "50%" },
            { label: "GPT-6.2 Astra", value: "$40", width: "100%" },
          ]}
          savings={[
            { value: "85%", label: "Lower output token price than Opus 5.5" },
            { value: "92.5%", label: "Lower output token price than GPT-6.2 Astra" },
          ]}
          caption="Standard listed prices; excludes caching and long-context pricing variations. Sources: AWS pricing, Claude Opus 5.5 and GPT-6.2 Astra pricing."
        />
        <BarChart
          title="Independent intelligence comparison"
          unit="Artificial Analysis Intelligence Index v5.0.2 · Higher is better"
          bars={[
            { label: "GPT-6.2 Astra (Max)", value: "62", width: "100%" },
            { label: "Claude Opus 5.5 (Max)", value: "59", width: "95.16%" },
            { label: "Kimi K3.1 Pro", value: "47", width: "75.81%" },
            { label: "Amazon Ergo", value: "38", width: "61.29%", highlighted: true },
          ]}
          caption="Early independent evaluations as of December 3, 2026. Sources: Artificial Analysis model pages and leaderboard."
        />
        <p>An important distinction: while Ergo has substantially lower token prices, independent testing found that GPT-6.2 Astra at low reasoning effort achieved a higher intelligence score at a lower average cost per benchmark task. This is why Ergo is best positioned as an important economic and architectural development rather than an outright replacement for existing frontier models.</p>

        <ArticleHeading id="sources">Useful links</ArticleHeading>
        <ul className="space-y-3">
          {[
            ["Official Amazon Ergo announcement", "https://www.aboutamazon.com/amazon-ergo"],
            ["Amazon Ergo on AWS", "https://aws.amazon.com/products/ergo/"],
            ["Download model weights - Hugging Face", "https://huggingface.co/Amazon-FMR/Ergo"],
            ["Integrate Ergo with coding tools", "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0-coding-tools.html"],
            ["AWS pricing", "https://aws.amazon.com/products/ergo/pricing/"],
            ["Independent performance benchmarks", "https://artificialanalysis.ai/models/amazon-ergo"],
          ].map(([label, href]) => (
            <li key={href}>
              <a className="text-brand-gold underline-offset-4 hover:underline" href={href} rel="noopener noreferrer" target="_blank">{label}</a>
            </li>
          ))}
        </ul>
        <aside className="mt-7 border-l-4 border-brand-gold bg-surface-muted p-5 text-sm leading-6">
          <strong className="text-foreground">Editorial note:</strong> As of December 3, 2026, Ergo is only two days old. This article distinguishes Amazon&apos;s launch claims from independent evaluations. It is open-weight, not unrestricted open-source software, and its custom licence and cross-region inference requirements should be reviewed before enterprise adoption.
        </aside>
      </article>
    </div>
  );
}

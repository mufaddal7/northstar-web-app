"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Eyebrow } from "@/components/ui";
import type { MaturityScanResult } from "@/lib/maturity-scan";

export function MaturityScanReport({
  result,
  company,
  completedAt,
}: {
  result: MaturityScanResult;
  company: string;
  completedAt: string;
}) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    let frame = 0;
    frame = requestAnimationFrame(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setAnimatedScore(result.score);
        return;
      }

      const startedAt = performance.now();
      const duration = 1100;
      const animate = (now: number) => {
        const progress = Math.min((now - startedAt) / duration, 1);
        setAnimatedScore(Math.round(result.score * progress));
        if (progress < 1) frame = requestAnimationFrame(animate);
      };
      setAnimatedScore(0);
      frame = requestAnimationFrame(animate);
    });
    return () => cancelAnimationFrame(frame);
  }, [result.score]);

  return (
    <div className="maturity-scan-report space-y-8">
      <div className="maturity-scan-meta grid gap-3 rounded-sm border border-border bg-surface p-4 sm:grid-cols-[minmax(0,1.4fr)_1fr_1fr] sm:items-center sm:gap-6">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-brand-gold">
            Northstar report
          </p>
          <h2 className="mt-1 font-display text-lg leading-tight sm:text-xl">
            Business modernization maturity scan
          </h2>
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
            Company
          </p>
          <p className="mt-1 break-words text-sm font-semibold">{company}</p>
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
            Completed
          </p>
          <time className="mt-1 block text-sm font-semibold" dateTime={completedAt}>
            {new Intl.DateTimeFormat(undefined, {
              dateStyle: "medium",
              timeStyle: "short",
            }).format(new Date(completedAt))}
          </time>
        </div>
      </div>

      <section className="maturity-scan-score-card grid gap-7 overflow-hidden rounded-sm bg-brand-navy p-6 text-white sm:p-9 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-10">
        <div
          aria-label={`Modernization score: ${result.score} percent`}
          className="relative mx-auto flex h-44 w-44 items-center justify-center"
          role="img"
        >
          <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox="0 0 112 112">
            <circle className="maturity-scan-score-track stroke-white/15" cx="56" cy="56" fill="none" r="45" strokeWidth="8" />
            <circle
              className="maturity-scan-score-progress stroke-brand-gold transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none print:hidden"
              cx="56"
              cy="56"
              fill="none"
              r="45"
              strokeDasharray={Math.PI * 90}
              strokeDashoffset={Math.PI * 90 * (1 - animatedScore / 100)}
              strokeLinecap="round"
              strokeWidth="8"
              transform="rotate(-90 56 56)"
            />
            <circle
              className="maturity-scan-score-progress hidden print:inline"
              cx="56"
              cy="56"
              fill="none"
              r="45"
              strokeDasharray={Math.PI * 90}
              strokeDashoffset={Math.PI * 90 * (1 - result.score / 100)}
              strokeLinecap="round"
              strokeWidth="8"
              transform="rotate(-90 56 56)"
            />
          </svg>
          <div className="text-center">
            <div className="font-display text-5xl leading-none">
              <span className="print:hidden">{animatedScore}</span>
              <span className="hidden print:inline">{result.score}</span>
              <span className="text-2xl">%</span>
            </div>
            <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-white/65">
              Modernization
            </p>
          </div>
        </div>
        <div className="text-center lg:text-left">
          <Eyebrow inverse>Your business snapshot</Eyebrow>
          <h2 className="font-display text-3xl sm:text-4xl">{result.level}</h2>
          <p className="mx-auto mt-4 max-w-3xl leading-7 text-white/75 lg:mx-0">
            {result.summary}
          </p>
          <p className="mt-4 text-xs leading-5 text-white/55">
            This is a self-assessment based on your responses, not an audited
            benchmark, third-party ranking or Gartner assessment.
          </p>
        </div>
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        <ResultList
          heading="What is working"
          intro="Signals of capability already present in your answers."
          items={result.strengths}
        />
        <ResultList
          heading="Where to focus"
          intro="Areas where a practical change may reduce friction or risk."
          items={result.focusAreas}
        />
      </div>

      <section>
        <div className="mb-5">
          <Eyebrow>Your next steps</Eyebrow>
          <h2 className="font-display text-3xl sm:text-4xl">
            A practical move for each area
          </h2>
        </div>
        <div className="grid gap-4">
          {result.dimensions.map((dimension, index) => (
            <article
              className="rounded-sm border border-border bg-surface p-5 sm:p-6"
              key={dimension.id}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.13em] text-brand-gold">
                    Area {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl">
                    {dimension.dimension}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    aria-label={`${dimension.dimension} signal strength`}
                    aria-valuemax={4}
                    aria-valuemin={0}
                    aria-valuenow={dimension.score}
                    className="h-2 w-20 overflow-hidden rounded-full bg-surface-muted"
                    role="meter"
                  >
                    <div
                      className={`maturity-signal-fill h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none ${signalColor(dimension.score)}`}
                      style={{ width: `${(dimension.score / 4) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold">{dimension.score}/4</span>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-muted">
                <span className="font-semibold text-foreground">Your answer: </span>
                {dimension.answer}
              </p>
              <div className="mt-4 grid gap-4 border-t border-border pt-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted">
                    What this suggests
                  </p>
                  <p className="mt-2 text-sm leading-6">{dimension.evidence}</p>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {dimension.exposure}
                  </p>
                </div>
                <div className="rounded-sm bg-surface-muted p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted">
                    Suggested next step
                  </p>
                  <p className="mt-2 text-sm leading-6">{dimension.nextStep}</p>
                  <Link
                    className="mt-3 inline-flex text-sm font-bold text-brand-gold underline underline-offset-4"
                    href={dimension.serviceHref}
                  >
                    Explore {dimension.serviceLabel}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function ResultList({
  heading,
  intro,
  items,
}: {
  heading: string;
  intro: string;
  items: MaturityScanResult["strengths"];
}) {
  return (
    <section className="rounded-sm border border-border bg-surface p-5 sm:p-6">
      <h2 className="font-display text-2xl">{heading}</h2>
      <p className="mt-2 text-sm leading-6 text-muted">{intro}</p>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li className="border-t border-border pt-3" key={item.id}>
            <h3 className="font-semibold">{item.dimension}</h3>
            <p className="mt-1 text-sm leading-6 text-muted">{item.evidence}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function signalColor(score: number) {
  if (score <= 1) return "bg-rose-500";
  if (score === 2) return "bg-amber-500";
  if (score === 3) return "bg-sky-500";
  return "bg-emerald-500";
}

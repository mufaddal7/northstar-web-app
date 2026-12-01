"use client";

import { useMemo, useState } from "react";
import glossaryData from "@/lib/erp-glossary-data.json";

type GlossaryLevel = "Beginner" | "Intermediate" | "Advanced";

export type ErpGlossaryEntry = {
  term: string;
  full: string;
  category: string;
  level: GlossaryLevel;
  definition: string;
  example: string;
};

const entries = glossaryData as ErpGlossaryEntry[];
const levels: GlossaryLevel[] = ["Beginner", "Intermediate", "Advanced"];
const alphabet = ["All", "0–9", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
const levelRank: Record<GlossaryLevel, number> = {
  Beginner: 0,
  Intermediate: 1,
  Advanced: 2,
};

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function compact(value: string) {
  return normalize(value).replace(/ /g, "");
}

export function ErpGlossary() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [level, setLevel] = useState("all");
  const [sort, setSort] = useState("az");
  const [letter, setLetter] = useState("");

  const categories = useMemo(
    () => [...new Set(entries.map((entry) => entry.category))].sort(),
    [],
  );

  const filteredEntries = useMemo(() => {
    const words = normalize(query).split(" ").filter(Boolean);
    const queryCompact = compact(query);

    const visible = entries.filter((entry) => {
      const searchableText = normalize(
        [
          entry.term,
          entry.full,
          entry.category,
          entry.definition,
          entry.example,
        ].join(" "),
      );
      const matchesQuery =
        words.length === 0 ||
        words.every((word) => searchableText.includes(word)) ||
        compact(entry.term).includes(queryCompact) ||
        compact(entry.full).includes(queryCompact);
      const matchesLetter =
        !letter ||
        (letter === "0–9"
          ? /^[0-9]/.test(entry.term)
          : entry.term.toUpperCase().startsWith(letter));

      return (
        matchesQuery &&
        (category === "all" || entry.category === category) &&
        (level === "all" || entry.level === level) &&
        matchesLetter
      );
    });

    const compareTerms = (a: ErpGlossaryEntry, b: ErpGlossaryEntry) =>
      a.term.localeCompare(b.term, undefined, { sensitivity: "base" }) ||
      a.full.localeCompare(b.full, undefined, { sensitivity: "base" });

    return visible.sort((a, b) => {
      if (sort === "za") return compareTerms(b, a);
      if (sort === "level") {
        return levelRank[a.level] - levelRank[b.level] || compareTerms(a, b);
      }
      if (sort === "category") {
        return (
          a.category.localeCompare(b.category, undefined, {
            sensitivity: "base",
          }) || compareTerms(a, b)
        );
      }
      return compareTerms(a, b);
    });
  }, [category, level, letter, query, sort]);

  const hasFilters =
    query.length > 0 ||
    category !== "all" ||
    level !== "all" ||
    sort !== "az" ||
    letter.length > 0;

  function clearFilters() {
    setQuery("");
    setCategory("all");
    setLevel("all");
    setSort("az");
    setLetter("");
  }

  return (
    <div>
      <div className="rounded-xl border border-border bg-surface p-4 shadow-sm sm:p-5">
        <div>
          <label
            className="text-xs font-bold uppercase tracking-[0.14em] text-brand-gold"
            htmlFor="erp-glossary-search"
          >
            Search the glossary
          </label>
          <input
            autoComplete="off"
            className="mt-2 min-h-12 w-full rounded-md border border-border bg-surface-muted px-4 text-base text-foreground placeholder:text-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-gold"
            id="erp-glossary-search"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try accounts payable, BOM, inventory or AI"
            type="search"
            value={query}
          />
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div>
            <label
              className="text-xs font-semibold text-foreground"
              htmlFor="erp-glossary-category"
            >
              Knowledge domain
            </label>
            <select
              className="mt-1 min-h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-gold"
              id="erp-glossary-category"
              onChange={(event) => setCategory(event.target.value)}
              value={category}
            >
              <option value="all">All domains</option>
              {categories.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              className="text-xs font-semibold text-foreground"
              htmlFor="erp-glossary-level"
            >
              Complexity
            </label>
            <select
              className="mt-1 min-h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-gold"
              id="erp-glossary-level"
              onChange={(event) => setLevel(event.target.value)}
              value={level}
            >
              <option value="all">All levels</option>
              {levels.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              className="text-xs font-semibold text-foreground"
              htmlFor="erp-glossary-sort"
            >
              Sort by
            </label>
            <select
              className="mt-1 min-h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-gold"
              id="erp-glossary-sort"
              onChange={(event) => setSort(event.target.value)}
              value={sort}
            >
              <option value="az">Term A–Z</option>
              <option value="za">Term Z–A</option>
              <option value="level">Beginner to advanced</option>
              <option value="category">Category</option>
            </select>
          </div>
        </div>

        <nav
          aria-label="Glossary letter index"
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {alphabet.map((option) => {
            const value = option === "All" ? "" : option;
            const active = letter === value;
            return (
              <button
                aria-pressed={active}
                className={`min-h-8 min-w-8 rounded border px-2 text-xs font-bold transition-colors ${
                  active
                    ? "border-brand-navy bg-brand-navy text-white"
                    : "border-border bg-surface text-muted hover:border-brand-gold hover:text-foreground"
                }`}
                key={option}
                onClick={() => setLetter(value)}
                type="button"
              >
                {option}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 py-5">
        <p aria-live="polite" className="text-sm text-muted">
          Showing{" "}
          <span className="font-semibold text-foreground">
            {filteredEntries.length}
          </span>{" "}
          of {entries.length} glossary entries
        </p>
        <button
          className="text-sm font-semibold text-brand-gold underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:opacity-50"
          disabled={!hasFilters}
          onClick={clearFilters}
          type="button"
        >
          Clear filters
        </button>
      </div>

      <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-4">
        {filteredEntries.map((entry) => (
          <article
            className="scroll-mt-32 rounded-lg border border-border bg-surface p-5"
            key={`${entry.term}-${entry.full}`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-xl leading-tight">
                  {entry.term}
                </h2>
                {entry.full !== entry.term ? (
                  <p className="mt-1 text-sm font-semibold text-muted">
                    {entry.full}
                  </p>
                ) : null}
              </div>
              <span className="rounded-full border border-border px-2 py-1 text-[0.65rem] font-bold text-muted">
                {entry.level}
              </span>
            </div>
            <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-brand-gold">
              {entry.category}
            </p>
            <p className="mt-3 text-sm leading-6 text-foreground">
              {entry.definition}
            </p>
            <p className="mt-3 border-l-2 border-brand-gold pl-3 text-sm leading-6 text-muted">
              <span className="font-semibold text-foreground">Example: </span>
              {entry.example}
            </p>
          </article>
        ))}
        {filteredEntries.length === 0 ? (
          <p className="col-span-full rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted">
            No matching terms. Try another keyword or clear the filters.
          </p>
        ) : null}
      </div>
    </div>
  );
}

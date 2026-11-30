"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { erpDocGroups } from "@/lib/erp-docs";

function isActive(pathname: string, href: string) {
  return pathname === href;
}

function Navigation({ pathname }: { pathname: string }) {
  const activeLinkRef = useRef<HTMLAnchorElement>(null);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(
    () =>
      Object.fromEntries(
        erpDocGroups.map((group) => [group.label, true]),
      ),
  );
  const activeGroupLabel = erpDocGroups.find((group) =>
    group.links.some((link) => link.href === pathname),
  )?.label;

  useEffect(() => {
    activeLinkRef.current?.scrollIntoView({
      block: "nearest",
      behavior: "smooth",
    });
  }, [expandedGroups, pathname]);

  return (
    <nav aria-label="ERP documentation">
      {erpDocGroups.map((group, groupIndex) => {
        const expanded =
          expandedGroups[group.label] || group.label === activeGroupLabel;
        return (
          <div
            className={`pb-3 ${groupIndex > 0 ? "border-t border-border/60 pt-3" : ""}`}
            key={group.label}
          >
            <button
            aria-controls={`erp-doc-group-${groupIndex}`}
            aria-expanded={expanded}
            className="flex w-full items-center justify-between gap-3 rounded-sm px-3 py-1.5 text-left text-sm font-semibold text-foreground transition-colors hover:bg-surface"
            onClick={() =>
              setExpandedGroups((current) => ({
                ...current,
                [group.label]: !current[group.label],
              }))
            }
            type="button"
          >
            <span className="flex items-center gap-2">
              <span className="font-mono text-xs text-brand-gold">
                {String(groupIndex + 1).padStart(2, "0")}
              </span>
              {group.label}
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${
                expanded ? "rotate-180" : ""
              }`}
            />
            </button>
            <div
              aria-hidden={!expanded}
              className={`grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none ${
                expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
              id={`erp-doc-group-${groupIndex}`}
            >
              <div className="min-h-0 overflow-hidden">
                <ul className="mt-1 space-y-1">
                  {group.links.map((link) => {
                    const active = isActive(pathname, link.href);
                    return (
                      <li key={link.href}>
                        <Link
                          aria-current={active ? "page" : undefined}
                          className={`block rounded-md border px-3 py-1.5 text-[0.8rem] leading-5 transition-colors ${
                            active
                              ? "border-brand-gold/70 bg-brand-navy font-bold text-white"
                              : "border-transparent text-foreground/80 hover:border-brand-gold/50 hover:bg-surface hover:text-foreground"
                          }`}
                          href={link.href}
                          ref={active ? activeLinkRef : undefined}
                        >
                          {link.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </nav>
  );
}

function ChevronDown({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 20 20"
    >
      <path
        d="m5 7.5 5 5 5-5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function ChevronSide({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 20 20"
    >
      <path
        d="m12.5 5-5 5 5 5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function ErpDocsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="border-b border-border bg-surface">
      <div className="w-full lg:flex">
        <aside
          className={`h-fit overflow-hidden border-r border-border bg-surface-muted/60 px-3 py-0 transition-[width] duration-300 ease-out motion-reduce:transition-none sm:px-4 lg:sticky lg:top-24 lg:self-start lg:shrink-0 lg:px-4 ${
            sidebarOpen ? "lg:w-60" : "lg:w-14"
          }`}
        >
          <div className="border-b border-border/60 px-3 py-3">
            <div className="flex items-center justify-between gap-2">
              <div
                className={`min-w-0 transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none ${
                  sidebarOpen
                    ? "opacity-100"
                    : "pointer-events-none -translate-x-2 opacity-0 lg:absolute"
                }`}
              >
                <p className="whitespace-nowrap text-sm font-bold text-foreground">
                  ERP
                </p>
                <p className="mt-1 whitespace-nowrap text-xs text-muted">
                  Documentation index
                </p>
              </div>
              <button
                aria-expanded={sidebarOpen}
                aria-label={
                  sidebarOpen
                    ? "Collapse documentation sidebar"
                    : "Expand documentation sidebar"
                }
                className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-muted transition-colors hover:border-brand-gold hover:text-foreground lg:inline-flex"
                onClick={() => setSidebarOpen((open) => !open)}
                title={
                  sidebarOpen
                    ? "Collapse documentation sidebar"
                    : "Expand documentation sidebar"
                }
                type="button"
              >
                <ChevronSide
                  className={`h-4 w-4 transition-transform duration-300 motion-reduce:transition-none ${
                    sidebarOpen ? "" : "rotate-180"
                  }`}
                />
              </button>
            </div>
          </div>
          <div
            aria-hidden={!sidebarOpen}
            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none lg:block ${
              sidebarOpen
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0 lg:pointer-events-none"
            }`}
          >
            <div className="min-h-0 overflow-hidden">
              <details className="rounded-xl lg:hidden">
                <summary className="cursor-pointer list-none px-3 py-2 text-sm font-bold">
                  Browse documentation
                </summary>
                <div className="mt-2 border-t border-border/60 pt-3">
                  <Navigation pathname={pathname} />
                </div>
              </details>
              <div className="hidden lg:block">
                <Navigation pathname={pathname} />
              </div>
            </div>
          </div>
          <p
            className={`mt-3 hidden px-2 text-[0.68rem] leading-5 text-muted lg:block ${
              sidebarOpen ? "" : "lg:hidden"
            }`}
          >
            A practical guide to ERP concepts, implementation, architecture and
            platform decisions.
          </p>
        </aside>
        <div className="min-w-0 flex-1 px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
          {children}
        </div>
      </div>
    </div>
  );
}

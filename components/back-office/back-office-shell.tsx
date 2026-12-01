"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CompassMark } from "@/components/icons";
import { backOfficeNav } from "@/lib/back-office/navigation";
import type { BackOfficeUser } from "@/lib/back-office/rbac";
import { hasPermission } from "@/lib/back-office/rbac";

export function BackOfficeShell({
  user,
  children,
}: {
  user: BackOfficeUser;
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const refresh = () => {
      void fetch("/api/back-office/session/refresh", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
      }).catch((error: unknown) => {
        console.error("[back-office] Session refresh failed:", error);
      });
    };
    const interval = window.setInterval(refresh, 90_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-surface-muted text-foreground">
      {mobileOpen ? (
        <button
          type="button"
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-brand-navy/60 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      ) : null}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-brand-navy text-white shadow-xl transition-[transform,width] duration-200 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } ${collapsed ? "lg:w-[4.75rem]" : "lg:w-72"}`}
      >
        <div className="flex min-h-16 items-center justify-end border-b border-white/10 px-4">
          <button
            type="button"
            aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
            aria-expanded={!collapsed}
            className="hidden min-h-10 min-w-10 items-center justify-center rounded-sm text-white/70 hover:bg-white/10 hover:text-white lg:inline-flex"
            onClick={() => setCollapsed((value) => !value)}
          >
            <span aria-hidden="true" className="text-xl leading-none">
              {collapsed ? "›" : "‹"}
            </span>
          </button>
        </div>
        <nav aria-label="Back-office navigation" className="flex-1 overflow-y-auto px-3 py-5">
          {backOfficeNav.map((group) => {
            const items = group.items.filter(
              (item) => !item.permission || hasPermission(user, item.permission),
            );
            return (
              <div key={group.label} className="mb-6">
                <p className={`px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-brand-gold-light ${collapsed ? "lg:hidden" : ""}`}>
                  {group.label}
                </p>
                <div className="mt-2 grid gap-1">
                  {items.map((item) => {
                    const href = item.href;
                    const active =
                      href === "/back-office"
                        ? pathname === href
                        : pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.label}
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                        title={collapsed ? item.label : undefined}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-10 items-center rounded-sm px-3 text-sm transition-colors focus-visible:outline-offset-2 ${
                          collapsed ? "lg:justify-center" : ""
                        } ${active ? "bg-white/15 font-semibold text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}`}
                        onClick={() => setMobileOpen(false)}
                      >
                        <span className={collapsed ? "lg:sr-only" : ""}>{item.label}</span>
                        {active ? <span className="ml-auto h-1.5 w-1.5 rounded-full bg-brand-gold" /> : null}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>
      </aside>
      <div className={`min-h-screen transition-[padding] duration-200 ${collapsed ? "lg:pl-[4.75rem]" : "lg:pl-72"}`}>
        <header className="sticky top-0 z-20 flex min-h-16 items-center justify-between gap-4 border-b border-border bg-surface/95 px-4 backdrop-blur sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              aria-label="Open navigation"
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-sm border border-border text-lg lg:hidden"
              onClick={() => setMobileOpen(true)}
            >
              ☰
            </button>
            <Link href="/back-office" className="flex items-center gap-2 font-display text-xl">
              <CompassMark className="h-5 w-5 text-brand-gold" />
              <span className="hidden sm:inline">Northstar</span>
              <span className="text-muted">/ Back office</span>
            </Link>
          </div>
          <div className="flex min-w-0 items-center gap-4">
            <div className="min-w-0 text-right">
              <p className="truncate text-sm font-semibold">{user.name}</p>
              <p className="hidden truncate text-xs text-muted sm:block">{user.email}</p>
            </div>
            <Link href="/back-office/reset-password" className="hidden text-xs font-bold text-muted underline underline-offset-4 hover:text-foreground md:inline">
              Reset password
            </Link>
            <form action="/api/back-office/logout" method="post">
              <button className="text-xs font-bold text-brand-gold underline underline-offset-4 hover:text-brand-gold-light">
                Logout
              </button>
            </form>
          </div>
        </header>
        <main className="min-h-screen">{children}</main>
      </div>
    </div>
  );
}

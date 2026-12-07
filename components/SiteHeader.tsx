"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { EXTRA_TOOLS_NAV, PRIMARY_NAV, SITE_NAME } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-header-bar sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-lg px-1 py-1 text-base font-bold tracking-tight text-[var(--text)] no-underline"
        >
          <span
            aria-hidden="true"
            className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--brand)] text-sm font-extrabold text-[var(--brand-fg)]"
          >
            P
          </span>
          <span>{SITE_NAME}</span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-2">
          <ul className="hidden items-center gap-1 lg:flex">
            {PRIMARY_NAV.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex min-h-10 items-center rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors ${
                      active
                        ? "bg-[var(--accent-soft)] font-semibold text-[var(--brand)] underline decoration-2 underline-offset-4"
                        : "text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex min-h-10 min-w-10 items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm font-medium text-[var(--text)] hover:bg-[var(--surface-muted)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Menu</span>
          </button>
        </nav>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="max-h-[78dvh] overflow-y-auto border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3 lg:hidden"
        >
          <nav aria-label="Mobile menu">
            <ul className="grid grid-cols-2 gap-1.5">
              {[...PRIMARY_NAV, ...EXTRA_TOOLS_NAV].map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-11 items-center rounded-xl border px-3 py-2 text-xs font-semibold sm:text-sm ${
                        active
                          ? "border-[var(--brand)] bg-[var(--accent-soft)] text-[var(--brand)]"
                          : "border-[var(--border)] bg-[var(--surface-muted)]/60 text-[var(--text)] hover:border-[var(--brand)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}

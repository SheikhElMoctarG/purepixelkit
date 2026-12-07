"use client";

import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

type SchemeState = "light dark" | "light" | "dark";

const SCHEME_EVENT = "purepixelkit-scheme-change";

function readMetaScheme(): SchemeState {
  if (typeof document === "undefined") return "light dark";
  const val = document.querySelector('meta[name="color-scheme"]')?.getAttribute("content");
  if (val === "light" || val === "dark") return val;
  return "light dark";
}

function subscribeScheme(onChange: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === "color-scheme") {
      const next: SchemeState =
        e.newValue === "light" || e.newValue === "dark" ? e.newValue : "light dark";
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) meta.setAttribute("content", next);
      onChange();
    }
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(SCHEME_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(SCHEME_EVENT, onChange);
  };
}

function subscribeSystemDark(onChange: () => void): () => void {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getSystemDark(): boolean {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function ThemeToggle() {
  const scheme = useSyncExternalStore<SchemeState>(
    subscribeScheme,
    readMetaScheme,
    () => "light dark",
  );
  const systemDark = useSyncExternalStore(subscribeSystemDark, getSystemDark, () => false);

  const isDarkRendered = scheme === "dark" || (scheme === "light dark" && systemDark);

  const cycleTheme = () => {
    const target: "light" | "dark" = isDarkRendered ? "light" : "dark";
    const matchesSystem = target === (systemDark ? "dark" : "light");
    const nextContent: SchemeState = matchesSystem ? "light dark" : target;

    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute("content", nextContent);

    try {
      if (matchesSystem) {
        localStorage.removeItem("color-scheme");
      } else {
        localStorage.setItem("color-scheme", target);
      }
    } catch {
      // Ignore storage failures in locked-down privacy contexts
    }
    window.dispatchEvent(new Event(SCHEME_EVENT));
  };

  return (
    <button
      type="button"
      onClick={cycleTheme}
      className="inline-flex min-h-10 min-w-10 items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-muted)]"
      aria-label={
        scheme === "light dark"
          ? `Auto theme (system: ${systemDark ? "dark" : "light"}) — switch to ${isDarkRendered ? "light" : "dark"} mode`
          : scheme === "dark"
            ? "Dark theme — switch to light or system mode"
            : "Light theme — switch to dark or system mode"
      }
    >
      {scheme === "light dark" ? (
        <Monitor className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : isDarkRendered ? (
        <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : (
        <Sun className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      <span className="hidden sm:inline">
        {scheme === "light dark" ? "Auto" : scheme === "dark" ? "Dark" : "Light"}
      </span>
    </button>
  );
}

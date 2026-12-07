"use client";

import type { ReactNode } from "react";
import { useRef } from "react";

export interface ToolTabItem<T extends string = string> {
  id: T;
  label: string;
  icon?: ReactNode;
}

export function ToolTabs<T extends string>({
  tabs,
  activeId,
  onChange,
  ariaLabel = "Tool mode selector",
}: {
  tabs: ToolTabItem<T>[];
  activeId: T;
  onChange: (id: T) => void;
  ariaLabel?: string;
}) {
  const listRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next = -1;
    if (e.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;

    if (next >= 0) {
      e.preventDefault();
      onChange(tabs[next].id);
      const btns = listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
      btns?.[next]?.focus();
    }
  };

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={ariaLabel}
      className="flex flex-nowrap gap-1.5 overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-1.5 [scrollbar-width:none]"
    >
      {tabs.map((tab, idx) => {
        const selected = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`relative inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap transition-all sm:flex-1 sm:text-sm ${
              selected
                ? "bg-[var(--surface)] text-[var(--brand)] shadow-xs after:pointer-events-none after:absolute after:inset-x-4 after:bottom-1 after:border-b-2 after:border-[var(--brand)] after:content-['']"
                : "text-[var(--text-muted)] hover:bg-[var(--surface)]/60 hover:text-[var(--text)]"
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

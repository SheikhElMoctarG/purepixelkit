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
      className="flex flex-nowrap gap-1 overflow-x-auto border-b border-[var(--border)] pb-px"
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
            className={`relative inline-flex min-h-11 shrink-0 items-center gap-2 rounded-t-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors ${
              selected
                ? "text-[var(--brand)] after:absolute after:inset-x-0 after:bottom-0 after:border-b-[3px] after:border-[var(--brand)] after:content-['']"
                : "text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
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

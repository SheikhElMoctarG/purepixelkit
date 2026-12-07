"use client";

import { useSyncExternalStore, type ReactNode } from "react";

export interface CustomSelectOption {
  value: string;
  label: string;
  description?: string;
  badge?: string;
  icon?: ReactNode;
}

const subscribeNoop = () => () => {};

function getSupportsBaseSelect(): boolean {
  if (typeof CSS === "undefined" || typeof CSS.supports !== "function") return false;
  return CSS.supports("appearance", "base-select");
}

/**
 * Accessible, brand-styled custom select built on progressive enhancement
 * (`appearance: base-select` with standard native `<select>` fallback).
 */
export function CustomSelect({
  id,
  name,
  ariaLabel,
  value,
  onChange,
  options,
  className = "",
}: {
  id?: string;
  name?: string;
  ariaLabel?: string;
  value: string;
  onChange: (value: string) => void;
  options: CustomSelectOption[];
  className?: string;
}) {
  const supportsBaseSelect = useSyncExternalStore(
    subscribeNoop,
    getSupportsBaseSelect,
    () => false,
  );

  return (
    <select
      key={supportsBaseSelect ? "rich-base-select" : "native-select"}
      id={id}
      name={name}
      aria-label={ariaLabel}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`ppk-select ${className}`.trim()}
    >
      {supportsBaseSelect && (
        <button type="button">
          {/* Native customizable-select mirror element */}
          {/* @ts-expect-error -- <selectedcontent> is a standardized customizable <select> element not yet in @types/react */}
          <selectedcontent />
        </button>
      )}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {supportsBaseSelect ? (
            <>
              {opt.icon && (
                <span aria-hidden="true" className="ppk-opt-icon shrink-0 text-[var(--brand)]">
                  {opt.icon}
                </span>
              )}
              <span className="ppk-opt-body">
                <span className="ppk-opt-title-row">
                  <span className="ppk-opt-main ppk-opt-title">{opt.label}</span>
                  {opt.badge && <span className="ppk-opt-badge">{opt.badge}</span>}
                </span>
                {opt.description && (
                  <span className="ppk-opt-desc">
                    <span className="visually-hidden">. </span>
                    {opt.description}
                  </span>
                )}
              </span>
            </>
          ) : opt.badge ? (
            `${opt.label} (${opt.badge})`
          ) : (
            opt.label
          )}
        </option>
      ))}
    </select>
  );
}

"use client";

import { useId, useRef, useState } from "react";
import { ShieldCheck, Sparkles, Upload } from "lucide-react";

export function Dropzone({
  accept = "image/*",
  multiple = true,
  onFilesSelected,
  onTrySample,
  label = "Drop images here or browse files",
  hint = "Supports JPG, PNG, WebP, AVIF, SVG & BMP — 100% processed inside your browser",
  busy = false,
}: {
  accept?: string;
  multiple?: boolean;
  onFilesSelected: (files: File[]) => void;
  onTrySample?: () => void;
  label?: string;
  hint?: string;
  busy?: boolean;
}) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFiles = (list: FileList | null) => {
    if (!list || list.length === 0) return;
    const files = Array.from(list);
    onFilesSelected(multiple ? files : [files[0]]);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        handleFiles(e.dataTransfer.files);
      }}
      className={`surface-card relative rounded-2xl border-2 border-dashed p-6 text-center transition-colors sm:p-8 ${
        dragging
          ? "border-[var(--brand)] bg-[var(--accent-soft)]/50"
          : "border-[var(--border)] bg-[var(--surface)]"
      }`}
    >
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={accept}
        multiple={multiple}
        className="visually-hidden"
        onChange={(e) => {
          handleFiles(e.target.files);
          e.currentTarget.value = "";
        }}
      />

      <div className="mx-auto flex max-w-xl flex-col items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--brand)]">
          <Upload className="h-6 w-6" aria-hidden="true" />
        </div>

        <div className="space-y-1">
          <p className="text-base font-semibold text-[var(--text)] sm:text-lg">{label}</p>
          <p className="text-sm text-[var(--text-muted)]">{hint}</p>
        </div>

        <div className="mt-1 flex flex-wrap items-center justify-center gap-3">
          <label
            htmlFor={inputId}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-fg)] transition-colors hover:bg-[var(--brand-hover)]"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>{busy ? "Processing..." : multiple ? "Choose Images" : "Choose Image"}</span>
          </label>

          {onTrySample && (
            <button
              type="button"
              disabled={busy}
              onClick={onTrySample}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--brand)] disabled:opacity-60"
            >
              <Sparkles className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" />
              <span>Try Sample Image</span>
            </button>
          )}
        </div>

        <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
          <ShieldCheck className="h-4 w-4 text-[var(--success)]" aria-hidden="true" />
          <span>Zero server uploads — files stay privately in your browser memory</span>
        </p>
      </div>
    </div>
  );
}

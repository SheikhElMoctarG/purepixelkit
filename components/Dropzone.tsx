"use client";

import { useId, useRef, useState } from "react";
import { Plus, ShieldCheck, Sparkles, Upload } from "lucide-react";

export function Dropzone({
  accept = "image/*",
  multiple = true,
  onFilesSelected,
  onTrySample,
  label = "Drop images here or click to browse files",
  hint = "Supports JPG, PNG, WebP, AVIF, HEIC, SVG & BMP — 100% processed inside your browser",
  busy = false,
  compact = false,
}: {
  accept?: string;
  multiple?: boolean;
  onFilesSelected: (files: File[]) => void;
  onTrySample?: () => void;
  label?: string;
  hint?: string;
  busy?: boolean;
  compact?: boolean;
}) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const dragDepthRef = useRef(0);
  const [dragging, setDragging] = useState(false);

  const handleFiles = (list: FileList | null) => {
    if (!list || list.length === 0) return;
    const files = Array.from(list);
    onFilesSelected(multiple ? files : [files[0]]);
  };

  const openFilePicker = () => {
    if (busy) return;
    inputRef.current?.click();
  };

  const defaultBtnLabel = accept.includes(".pdf")
    ? multiple
      ? "Choose PDFs"
      : "Choose PDF"
    : accept === ".svg,image/svg+xml"
      ? "Choose SVG"
      : compact
        ? "Add More Files"
        : multiple
          ? "Choose Images"
          : "Choose Image";

  return (
    <div
      onClick={openFilePicker}
      onDragEnter={(e) => {
        e.preventDefault();
        dragDepthRef.current += 1;
        setDragging(true);
      }}
      onDragOver={(e) => {
        e.preventDefault();
      }}
      onDragLeave={(e) => {
        e.preventDefault();
        dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
        if (dragDepthRef.current === 0) {
          setDragging(false);
        }
      }}
      onDrop={(e) => {
        e.preventDefault();
        dragDepthRef.current = 0;
        setDragging(false);
        if (!busy) {
          handleFiles(e.dataTransfer.files);
        }
      }}
      onPaste={(e) => {
        if (busy) return;
        const pastedFiles = e.clipboardData?.files;
        if (pastedFiles && pastedFiles.length > 0) {
          e.preventDefault();
          handleFiles(pastedFiles);
        }
      }}
      className={`surface-card relative rounded-2xl border-2 border-dashed transition-colors ${
        compact ? "px-4 py-3.5 text-left" : "p-5 text-center sm:p-8"
      } ${
        busy
          ? "cursor-wait opacity-90"
          : "cursor-pointer hover:border-[var(--brand)] hover:bg-[var(--accent-soft)]/20"
      } ${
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
        tabIndex={-1}
        aria-hidden="true"
        className="visually-hidden"
        onChange={(e) => {
          handleFiles(e.target.files);
          e.currentTarget.value = "";
        }}
      />

      {compact ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--brand)]">
              <Plus className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--text)]">
                {busy ? "Processing files..." : "Drop more files or click to add"}
              </p>
              <p className="text-xs text-[var(--text-muted)]">Zero server uploads · Paste with Ctrl+V</p>
            </div>
          </div>

          <button
            type="button"
            disabled={busy}
            onClick={(e) => {
              e.stopPropagation();
              openFilePicker();
            }}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl bg-[var(--brand)] px-4 py-2 text-xs font-semibold text-[var(--brand-fg)] transition-colors hover:bg-[var(--brand-hover)] disabled:cursor-wait disabled:opacity-60 sm:text-sm"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>{busy ? "Working..." : defaultBtnLabel}</span>
          </button>
        </div>
      ) : (
        <div className="mx-auto flex max-w-xl flex-col items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--brand)]">
            <Upload className="h-6 w-6" aria-hidden="true" />
          </div>

          <div className="space-y-1">
            <p className="text-base font-semibold text-[var(--text)] sm:text-lg">{label}</p>
            <p className="text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">{hint}</p>
          </div>

          <div className="mt-1 flex w-full flex-col items-stretch justify-center gap-2.5 sm:w-auto sm:flex-row sm:items-center">
            <button
              type="button"
              disabled={busy}
              onClick={(e) => {
                e.stopPropagation();
                openFilePicker();
              }}
              className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-fg)] transition-colors hover:bg-[var(--brand-hover)] disabled:cursor-wait disabled:opacity-60"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>{busy ? "Processing..." : defaultBtnLabel}</span>
            </button>

            {onTrySample && (
              <button
                type="button"
                disabled={busy}
                onClick={(e) => {
                  e.stopPropagation();
                  onTrySample();
                }}
                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--brand)] disabled:cursor-wait disabled:opacity-60"
              >
                <Sparkles className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" />
                <span>Try Sample Image</span>
              </button>
            )}
          </div>

          <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--success)]" aria-hidden="true" />
            <span>Zero server uploads — files stay privately in your browser memory</span>
          </p>
        </div>
      )}
    </div>
  );
}

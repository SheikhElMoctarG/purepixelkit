"use client";

import { useState } from "react";
import { Archive, CheckCircle2, Download, Eye, Trash2, AlertTriangle } from "lucide-react";
import { createZipArchive, formatBytes, type ProcessedImage } from "@/lib/image-engine";
import { triggerDownload } from "@/lib/download";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

export function ProcessedResultsList({
  results,
  onClear,
  onRemoveItem,
}: {
  results: ProcessedImage[];
  onClear: () => void;
  onRemoveItem: (id: string) => void;
}) {
  const [inspectId, setInspectId] = useState<string | null>(null);
  const [zipBusy, setZipBusy] = useState(false);

  if (results.length === 0) return null;

  const totalOrig = results.reduce((sum, r) => sum + r.originalSize, 0);
  const totalOut = results.reduce((sum, r) => sum + r.outputSize, 0);
  const savedBytes = totalOrig - totalOut;
  const savedPct = totalOrig > 0 ? Math.round((savedBytes / totalOrig) * 100) : 0;

  const handleDownloadZip = async () => {
    setZipBusy(true);
    try {
      const zip = await createZipArchive(
        results.map((r) => ({ name: r.outputName, blob: r.blob })),
      );
      triggerDownload(zip, `purepixelkit-batch-${results.length}.zip`);
    } finally {
      setZipBusy(false);
    }
  };

  return (
    <section aria-live="polite" className="mt-6 space-y-4">
      <div className="surface-card flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-0.5">
          <p className="text-sm font-semibold text-[var(--text)]">
            {results.length} {results.length === 1 ? "image" : "images"} ready
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            Total: {formatBytes(totalOrig)} →{" "}
            <strong className="text-[var(--text)]">{formatBytes(totalOut)}</strong>{" "}
            {savedBytes >= 0 ? (
              <span className="font-semibold text-[var(--success)]">
                (Saved {formatBytes(savedBytes)} · {savedPct}%)
              </span>
            ) : (
              <span>(+{formatBytes(Math.abs(savedBytes))} lossless format change)</span>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {results.length > 1 && (
            <button
              type="button"
              disabled={zipBusy}
              onClick={handleDownloadZip}
              className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-[var(--brand-fg)] hover:bg-[var(--brand-hover)] disabled:opacity-60"
            >
              <Archive className="h-4 w-4" aria-hidden="true" />
              <span>{zipBusy ? "Zipping..." : "Download All (ZIP)"}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onClear}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 py-2 text-sm font-medium text-[var(--text)] hover:border-[var(--danger)]"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      <ul className="space-y-3">
        {results.map((item) => {
          const delta = item.originalSize - item.outputSize;
          const pct = item.originalSize > 0 ? Math.round((delta / item.originalSize) * 100) : 0;
          const isInspecting = inspectId === item.id;

          return (
            <li
              key={item.id}
              className="surface-card rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="checkerboard-bg h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[var(--border)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.previewUrl}
                      alt={`Preview of ${item.outputName}`}
                      width={64}
                      height={64}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 space-y-1">
                    <p className="truncate text-sm font-semibold text-[var(--text)]">
                      {item.outputName}
                    </p>
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[var(--text-muted)]">
                      <span>
                        {item.originalWidth}×{item.originalHeight} → {item.outputWidth}×
                        {item.outputHeight} px
                      </span>
                      <span aria-hidden="true">•</span>
                      <span>
                        {formatBytes(item.originalSize)} →{" "}
                        <strong className="text-[var(--text)]">
                          {formatBytes(item.outputSize)}
                        </strong>
                      </span>
                      {delta >= 0 && (
                        <span className="inline-flex items-center gap-1 font-semibold text-[var(--success)]">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          -{pct}%
                        </span>
                      )}
                    </p>
                    {item.note && (
                      <p className="inline-flex items-center gap-1 text-xs text-[var(--warning)]">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{item.note}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setInspectId(isInspecting ? null : item.id)}
                    aria-expanded={isInspecting}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2 text-xs font-medium text-[var(--text)] hover:border-[var(--brand)]"
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>{isInspecting ? "Hide Compare" : "Compare"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => triggerDownload(item.blob, item.outputName)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-[var(--brand)] px-3.5 py-2 text-xs font-semibold text-[var(--brand-fg)] hover:bg-[var(--brand-hover)]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    aria-label={`Remove ${item.outputName}`}
                    className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--danger)]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {isInspecting && (
                <div className="mt-4 border-t border-[var(--border)] pt-4">
                  <BeforeAfterSlider
                    beforeUrl={item.originalUrl}
                    afterUrl={item.previewUrl}
                    beforeLabel={formatBytes(item.originalSize)}
                    afterLabel={formatBytes(item.outputSize)}
                    width={item.outputWidth}
                    height={item.outputHeight}
                  />
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

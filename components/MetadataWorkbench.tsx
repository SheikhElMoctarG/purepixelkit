"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Download, ShieldAlert, ShieldCheck } from "lucide-react";
import { inspectImageMetadata, type MetadataEntry } from "@/lib/exif-parser";
import {
  compressOrConvertImage,
  formatBytes,
  generateSampleImageFile,
  type OutputFormat,
  type ProcessedImage,
} from "@/lib/image-engine";
import { triggerDownload } from "@/lib/download";
import { CustomSelect } from "./CustomSelect";
import { METADATA_EXPORT_OPTIONS } from "@/lib/select-options";
import { Dropzone } from "./Dropzone";

export function MetadataWorkbench() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [entries, setEntries] = useState<MetadataEntry[]>([]);
  const [cleaned, setCleaned] = useState<ProcessedImage | null>(null);
  const [outputFormat, setOutputFormat] = useState<OutputFormat>("original");
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const inspectAndPrepare = async (files: File[], fmt: OutputFormat = outputFormat) => {
    const file = files[0];
    if (!file) return;
    setSourceFile(file);
    setBusy(true);
    setErrorMsg(null);
    try {
      if (cleaned) {
        URL.revokeObjectURL(cleaned.previewUrl);
        URL.revokeObjectURL(cleaned.originalUrl);
      }
      const parsed = await inspectImageMetadata(file);
      const stripped = await compressOrConvertImage(file, {
        outputFormat: fmt,
        quality: 0.95,
        suffix: "-clean-no-exif",
      });
      setEntries(parsed);
      setCleaned(stripped);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Could not inspect image metadata.");
    } finally {
      setBusy(false);
    }
  };

  const handleFormatChange = (val: string) => {
    const next = val as OutputFormat;
    setOutputFormat(next);
    if (sourceFile) {
      void inspectAndPrepare([sourceFile], next);
    }
  };

  const handleSample = async () => {
    const sample = await generateSampleImageFile("sample-camera-check.png", 1200, 800);
    await inspectAndPrepare([sample]);
  };

  const sensitiveCount = entries.filter((e) => e.sensitive).length;

  return (
    <div className="space-y-5">
      <Dropzone
        compact={!!cleaned}
        multiple={false}
        busy={busy}
        onFilesSelected={(files) => void inspectAndPrepare(files)}
        onTrySample={() => void handleSample()}
        label="Drop a JPEG, PNG, or WebP to inspect & strip hidden metadata"
        hint="Inspects camera model, GPS coordinates, timestamps, and strips all headers locally"
      />

      <div className="surface-card flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="space-y-0.5">
          <p className="text-sm font-semibold text-[var(--text)]">Clean Export Format</p>
          <p className="text-xs text-[var(--text-muted)]">
            Re-encodes pure pixels onto a fresh canvas to permanently purge EXIF, GPS &amp; XMP blocks.
          </p>
        </div>
        <div className="w-full sm:w-64">
          <CustomSelect
            name="metadata-export-format"
            ariaLabel="Clean export image format"
            value={outputFormat}
            onChange={handleFormatChange}
            options={METADATA_EXPORT_OPTIONS}
          />
        </div>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border border-[var(--danger)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--danger)]"
        >
          {errorMsg}
        </div>
      )}

      {cleaned && (
        <div aria-live="polite" className="space-y-4">
          <div className="surface-card flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              {sensitiveCount > 0 ? (
                <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-[var(--warning)]" aria-hidden="true" />
              ) : (
                <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[var(--success)]" aria-hidden="true" />
              )}
              <div>
                <p className="text-base font-bold text-[var(--text)]">
                  Clean Metadata-Free Copy Ready
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {sensitiveCount > 0
                    ? `${sensitiveCount} sensitive metadata tag(s) detected in original and stripped from export.`
                    : "No camera GPS tags detected; file re-encoded cleanly without hidden chunks."}{" "}
                  ({formatBytes(cleaned.originalSize)} → {formatBytes(cleaned.outputSize)})
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => triggerDownload(cleaned.blob, cleaned.outputName)}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-fg)] hover:bg-[var(--brand-hover)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Clean Image</span>
            </button>
          </div>

          <div className="surface-card overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="border-b border-[var(--border)] px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                Metadata Found in Original File ({entries.length} entries)
              </caption>
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-muted)] text-xs text-[var(--text-muted)]">
                  <th scope="col" className="px-5 py-2.5 font-semibold">Category</th>
                  <th scope="col" className="px-5 py-2.5 font-semibold">Tag</th>
                  <th scope="col" className="px-5 py-2.5 font-semibold">Value</th>
                  <th scope="col" className="px-5 py-2.5 font-semibold">Privacy Status</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry, idx) => (
                  <tr
                    key={`${entry.group}-${entry.tag}-${idx}`}
                    className="border-b border-[var(--border)] last:border-b-0"
                  >
                    <td className="px-5 py-2.5 font-medium text-[var(--text)]">{entry.group}</td>
                    <td className="px-5 py-2.5 text-[var(--text-muted)]">{entry.tag}</td>
                    <td className="px-5 py-2.5 font-mono text-xs text-[var(--text)]">{entry.value}</td>
                    <td className="px-5 py-2.5">
                      {entry.sensitive ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--warning)]">
                          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Removed in clean copy</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs text-[var(--success)]">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Safe attribute</span>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

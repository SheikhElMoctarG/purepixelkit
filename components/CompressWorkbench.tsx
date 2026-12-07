"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import {
  compressOrConvertImage,
  generateSampleImageFile,
  type OutputFormat,
  type ProcessedImage,
} from "@/lib/image-engine";
import { revokeProcessedUrls } from "@/lib/download";
import { COMPRESSION_MODE_OPTIONS, COMPRESS_FORMAT_OPTIONS } from "@/lib/select-options";
import { CustomSelect } from "./CustomSelect";
import { Dropzone } from "./Dropzone";
import { ProcessedResultsList } from "./ProcessedResultsList";

export function CompressWorkbench({
  initialTargetKb,
  initialFormat = "image/webp",
}: {
  initialTargetKb?: number;
  initialFormat?: OutputFormat;
}) {
  const [sourceFiles, setSourceFiles] = useState<File[]>([]);
  const [mode, setMode] = useState<"target" | "quality">(initialTargetKb ? "target" : "quality");
  const [targetKb, setTargetKb] = useState<number>(initialTargetKb ?? 100);
  const [quality, setQuality] = useState<number>(80);
  const [outputFormat, setOutputFormat] = useState<OutputFormat>(initialFormat);
  const [maxWidth, setMaxWidth] = useState<string>("");
  const [results, setResults] = useState<ProcessedImage[]>([]);
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const resultsRef = useRef<ProcessedImage[]>([]);
  const skipAutoRunRef = useRef(true);

  const modeId = useId();
  const targetId = useId();
  const qualityId = useId();
  const formatId = useId();
  const maxWidthId = useId();

  useEffect(() => {
    resultsRef.current = results;
  }, [results]);

  useEffect(() => {
    return () => revokeProcessedUrls(resultsRef.current);
  }, []);

  const processFiles = useCallback(
    async (files: File[]) => {
      if (files.length === 0) return;
      setBusy(true);
      setErrorMsg(null);
      try {
        const parsedMaxW = maxWidth.trim() ? Math.max(32, parseInt(maxWidth, 10)) : undefined;
        const processed = await Promise.all(
          files.map((file) =>
            compressOrConvertImage(file, {
              outputFormat,
              quality: quality / 100,
              targetBytes: mode === "target" ? Math.max(5, targetKb) * 1024 : undefined,
              maxWidth: Number.isFinite(parsedMaxW) ? parsedMaxW : undefined,
              suffix: mode === "target" ? `-${targetKb}kb` : "-compressed",
            }),
          ),
        );
        revokeProcessedUrls(resultsRef.current);
        setResults(processed);
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : "Failed to process one or more files.");
      } finally {
        setBusy(false);
      }
    },
    [maxWidth, mode, outputFormat, quality, targetKb],
  );

  // Auto-reprocess cleanly when user adjusts settings after files are loaded
  useEffect(() => {
    if (skipAutoRunRef.current) {
      skipAutoRunRef.current = false;
      return;
    }
    if (sourceFiles.length === 0) return;
    const timer = setTimeout(() => {
      void processFiles(sourceFiles);
    }, 240);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, targetKb, quality, outputFormat, maxWidth]);

  const handleNewFiles = (files: File[]) => {
    skipAutoRunRef.current = false;
    const merged = [...sourceFiles, ...files];
    setSourceFiles(merged);
    void processFiles(merged);
  };

  const handleSample = async () => {
    setBusy(true);
    try {
      const sample = await generateSampleImageFile("sample-photo.png", 1600, 1000);
      const merged = [...sourceFiles, sample];
      setSourceFiles(merged);
      await processFiles(merged);
    } finally {
      setBusy(false);
    }
  };

  const handleClear = () => {
    revokeProcessedUrls(results);
    setResults([]);
    setSourceFiles([]);
    setErrorMsg(null);
  };

  const handleRemove = (id: string) => {
    const idx = results.findIndex((r) => r.id === id);
    if (idx === -1) return;
    revokeProcessedUrls([results[idx]]);
    setResults((prev) => prev.filter((r) => r.id !== id));
    setSourceFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const hasFiles = sourceFiles.length > 0;

  const settingsCard = (
    <section
      aria-label="Compression Settings"
      className="surface-card rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--text)] sm:text-base">
          <SlidersHorizontal className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" />
          <span>Compression Options</span>
        </h2>
        {hasFiles && (
          <span className="text-[11px] font-semibold text-[var(--brand)]">
            {busy ? "Updating..." : "Live auto-update"}
          </span>
        )}
      </div>

      <div className={`grid gap-3.5 ${hasFiles ? "grid-cols-1" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
        <div className="space-y-1.5">
          <label htmlFor={modeId} className="block text-xs font-semibold text-[var(--text)]">
            Compression Mode
          </label>
          <CustomSelect
            id={modeId}
            name="compression-mode"
            value={mode}
            onChange={(val) => setMode(val as "target" | "quality")}
            options={COMPRESSION_MODE_OPTIONS}
          />
        </div>

        {mode === "target" ? (
          <div className="space-y-1.5">
            <label htmlFor={targetId} className="block text-xs font-semibold text-[var(--text)]">
              Target Max Size (KB)
            </label>
            <input
              id={targetId}
              type="number"
              min={5}
              max={10240}
              value={targetKb}
              onChange={(e) => setTargetKb(Number(e.target.value) || 50)}
              className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm text-[var(--text)]"
            />
          </div>
        ) : (
          <div className="space-y-1.5">
            <label htmlFor={qualityId} className="block text-xs font-semibold text-[var(--text)]">
              Quality ({quality}%)
            </label>
            <input
              id={qualityId}
              type="range"
              min={10}
              max={100}
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="w-full"
            />
          </div>
        )}

        <div className="space-y-1.5">
          <label htmlFor={formatId} className="block text-xs font-semibold text-[var(--text)]">
            Output Format
          </label>
          <CustomSelect
            id={formatId}
            name="compress-output-format"
            value={outputFormat}
            onChange={(val) => setOutputFormat(val as OutputFormat)}
            options={COMPRESS_FORMAT_OPTIONS}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor={maxWidthId} className="block text-xs font-semibold text-[var(--text)]">
            Max Width (px, optional)
          </label>
          <input
            id={maxWidthId}
            type="number"
            min={64}
            max={8000}
            placeholder="e.g. 1600"
            value={maxWidth}
            onChange={(e) => setMaxWidth(e.target.value)}
            className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm text-[var(--text)]"
          />
        </div>
      </div>

      {mode === "target" && (
        <div className="mt-3.5 flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible sm:pb-0">
          <span className="shrink-0 text-xs font-medium text-[var(--text-muted)]">Presets:</span>
          {[20, 50, 100, 200, 500, 1024].map((kb) => (
            <button
              key={kb}
              type="button"
              aria-pressed={targetKb === kb}
              onClick={() => setTargetKb(kb)}
              className={`min-h-9 shrink-0 rounded-xl border px-3 text-xs font-semibold transition-colors ${
                targetKb === kb
                  ? "border-[var(--brand)] bg-[var(--accent-soft)] text-[var(--brand)]"
                  : "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text)] hover:border-[var(--brand)]"
              }`}
            >
              {kb >= 1024 ? "1 MB" : `${kb} KB`}
            </button>
          ))}
        </div>
      )}
    </section>
  );

  if (!hasFiles) {
    return (
      <div className="space-y-4">
        <Dropzone
          busy={busy}
          onFilesSelected={handleNewFiles}
          onTrySample={handleSample}
          label={
            mode === "target"
              ? `Drop images to compress under ${targetKb >= 1024 ? "1 MB" : `${targetKb} KB`}`
              : "Drop images to compress with your quality preset"
          }
        />

        {errorMsg && (
          <div
            role="alert"
            className="rounded-xl border border-[var(--danger)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--danger)]"
          >
            {errorMsg}
          </div>
        )}

        {settingsCard}
      </div>
    );
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-12">
      <div className="space-y-4 lg:order-2 lg:col-span-8">
        {errorMsg && (
          <div
            role="alert"
            className="rounded-xl border border-[var(--danger)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--danger)]"
          >
            {errorMsg}
          </div>
        )}

        <ProcessedResultsList
          results={results}
          onClear={handleClear}
          onRemoveItem={handleRemove}
        />

        <Dropzone
          compact
          busy={busy}
          onFilesSelected={handleNewFiles}
        />
      </div>

      <div className="lg:sticky lg:top-20 lg:order-1 lg:col-span-4">
        {settingsCard}
      </div>
    </div>
  );
}

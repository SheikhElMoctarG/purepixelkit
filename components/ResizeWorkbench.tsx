"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Maximize2 } from "lucide-react";
import {
  generateSampleImageFile,
  resizeImageExact,
  type OutputFormat,
  type ProcessedImage,
} from "@/lib/image-engine";
import { revokeProcessedUrls } from "@/lib/download";
import { RESIZE_FIT_OPTIONS, RESIZE_FORMAT_OPTIONS } from "@/lib/select-options";
import { CustomSelect } from "./CustomSelect";
import { Dropzone } from "./Dropzone";
import { ProcessedResultsList } from "./ProcessedResultsList";

const QUICK_PRESETS = [
  { label: "YouTube 1280×720", w: 1280, h: 720 },
  { label: "IG Square 1080×1080", w: 1080, h: 1080 },
  { label: "IG Portrait 1080×1350", w: 1080, h: 1350 },
  { label: "Reels / Story 1080×1920", w: 1080, h: 1920 },
  { label: "LinkedIn 1584×396", w: 1584, h: 396 },
  { label: "Open Graph 1200×630", w: 1200, h: 630 },
  { label: "Shopify 2048×2048", w: 2048, h: 2048 },
  { label: "US Passport 600×600", w: 600, h: 600 },
];

export function ResizeWorkbench({
  initialWidth = 1280,
  initialHeight = 720,
  initialFit = "cover",
  initialFormat = "image/jpeg",
}: {
  initialWidth?: number;
  initialHeight?: number;
  initialFit?: "cover" | "contain" | "stretch";
  initialFormat?: OutputFormat;
}) {
  const [sourceFiles, setSourceFiles] = useState<File[]>([]);
  const [width, setWidth] = useState(initialWidth);
  const [height, setHeight] = useState(initialHeight);
  const [fit, setFit] = useState<"cover" | "contain" | "stretch">(initialFit);
  const [outputFormat, setOutputFormat] = useState<OutputFormat>(initialFormat);
  const [quality, setQuality] = useState(90);
  const [bgColor, setBgColor] = useState("#ffffff");
  const [results, setResults] = useState<ProcessedImage[]>([]);
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const resultsRef = useRef<ProcessedImage[]>([]);
  const skipAutoRunRef = useRef(true);

  const wId = useId();
  const hId = useId();
  const fitId = useId();
  const fmtId = useId();
  const bgId = useId();

  useEffect(() => {
    resultsRef.current = results;
  }, [results]);

  useEffect(() => {
    return () => revokeProcessedUrls(resultsRef.current);
  }, []);

  const runResize = useCallback(
    async (files: File[]) => {
      if (files.length === 0) return;
      setBusy(true);
      setErrorMsg(null);
      try {
        const processed = await Promise.all(
          files.map((file) =>
            resizeImageExact(file, {
              width: Math.max(16, Math.min(6000, width)),
              height: Math.max(16, Math.min(6000, height)),
              fit,
              outputFormat,
              quality: quality / 100,
              backgroundColor: bgColor,
            }),
          ),
        );
        revokeProcessedUrls(resultsRef.current);
        setResults(processed);
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : "Failed to resize images.");
      } finally {
        setBusy(false);
      }
    },
    [bgColor, fit, height, outputFormat, quality, width],
  );

  useEffect(() => {
    if (skipAutoRunRef.current) {
      skipAutoRunRef.current = false;
      return;
    }
    if (sourceFiles.length === 0) return;
    const timer = setTimeout(() => {
      void runResize(sourceFiles);
    }, 240);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width, height, fit, outputFormat, quality, bgColor]);

  const handleNewFiles = (files: File[]) => {
    skipAutoRunRef.current = false;
    const merged = [...sourceFiles, ...files];
    setSourceFiles(merged);
    void runResize(merged);
  };

  const handleSample = async () => {
    setBusy(true);
    try {
      const sample = await generateSampleImageFile("sample-banner.png", 1600, 1000);
      const merged = [...sourceFiles, sample];
      setSourceFiles(merged);
      await runResize(merged);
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
      aria-label="Resize Dimensions and Fit Settings"
      className="surface-card rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--text)] sm:text-base">
          <Maximize2 className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" />
          <span>Dimensions &amp; Crop Mode</span>
        </h2>
        {hasFiles && (
          <span className="text-[11px] font-semibold text-[var(--brand)]">
            {busy ? "Updating..." : "Live auto-update"}
          </span>
        )}
      </div>

      <div className={`grid gap-3.5 ${hasFiles ? "grid-cols-1" : "sm:grid-cols-2 lg:grid-cols-5"}`}>
        <div className="grid grid-cols-2 gap-2.5 lg:col-span-2">
          <div className="space-y-1.5">
            <label htmlFor={wId} className="block text-xs font-semibold text-[var(--text)]">
              Width (px)
            </label>
            <input
              id={wId}
              type="number"
              min={16}
              max={6000}
              value={width}
              onChange={(e) => setWidth(Number(e.target.value) || 100)}
              className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm text-[var(--text)]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor={hId} className="block text-xs font-semibold text-[var(--text)]">
              Height (px)
            </label>
            <input
              id={hId}
              type="number"
              min={16}
              max={6000}
              value={height}
              onChange={(e) => setHeight(Number(e.target.value) || 100)}
              className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm text-[var(--text)]"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor={fitId} className="block text-xs font-semibold text-[var(--text)]">
            Fit Mode
          </label>
          <CustomSelect
            id={fitId}
            name="resize-fit-mode"
            value={fit}
            onChange={(val) => setFit(val as "cover" | "contain" | "stretch")}
            options={RESIZE_FIT_OPTIONS}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor={fmtId} className="block text-xs font-semibold text-[var(--text)]">
            Output Format
          </label>
          <CustomSelect
            id={fmtId}
            name="resize-output-format"
            value={outputFormat}
            onChange={(val) => setOutputFormat(val as OutputFormat)}
            options={RESIZE_FORMAT_OPTIONS}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor={bgId} className="block text-xs font-semibold text-[var(--text)]">
            Pad Color / Quality ({quality}%)
          </label>
          <div className="flex items-center gap-2">
            <input
              id={bgId}
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="h-10 w-11 shrink-0 cursor-pointer rounded-lg border border-[var(--border)] bg-transparent p-1"
            />
            <input
              aria-label="JPEG/WebP quality percentage"
              type="range"
              min={30}
              max={100}
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </div>

      <div className="mt-3.5 flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible sm:pb-0">
        <span className="shrink-0 text-xs font-medium text-[var(--text-muted)]">Presets:</span>
        {QUICK_PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            aria-pressed={width === p.w && height === p.h}
            onClick={() => {
              setWidth(p.w);
              setHeight(p.h);
            }}
            className={`min-h-9 shrink-0 rounded-xl border px-3 text-xs font-semibold transition-colors ${
              width === p.w && height === p.h
                ? "border-[var(--brand)] bg-[var(--accent-soft)] text-[var(--brand)]"
                : "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text)] hover:border-[var(--brand)]"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
    </section>
  );

  if (!hasFiles) {
    return (
      <div className="space-y-4">
        <Dropzone
          busy={busy}
          onFilesSelected={handleNewFiles}
          onTrySample={handleSample}
          label={`Drop images to resize to ${width} × ${height} px`}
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

        <ProcessedResultsList results={results} onClear={handleClear} onRemoveItem={handleRemove} />

        <Dropzone compact busy={busy} onFilesSelected={handleNewFiles} />
      </div>

      <div className="lg:sticky lg:top-20 lg:order-1 lg:col-span-4">
        {settingsCard}
      </div>
    </div>
  );
}

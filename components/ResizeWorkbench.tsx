"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Maximize2, RefreshCw } from "lucide-react";
import {
  generateSampleImageFile,
  resizeImageExact,
  type OutputFormat,
  type ProcessedImage,
} from "@/lib/image-engine";
import { revokeProcessedUrls } from "@/lib/download";
import { Dropzone } from "./Dropzone";
import { ProcessedResultsList } from "./ProcessedResultsList";

const QUICK_PRESETS = [
  { label: "YouTube Thumb (1280×720)", w: 1280, h: 720 },
  { label: "Instagram Square (1080×1080)", w: 1080, h: 1080 },
  { label: "Instagram Portrait (1080×1350)", w: 1080, h: 1350 },
  { label: "Story / Reels (1080×1920)", w: 1080, h: 1920 },
  { label: "LinkedIn Banner (1584×396)", w: 1584, h: 396 },
  { label: "Open Graph (1200×630)", w: 1200, h: 630 },
  { label: "Shopify Square (2048×2048)", w: 2048, h: 2048 },
  { label: "US Passport (600×600)", w: 600, h: 600 },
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

  const handleNewFiles = (files: File[]) => {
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

  return (
    <div className="space-y-6">
      <section
        aria-label="Resize Dimensions and Fit Settings"
        className="surface-card rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-base font-bold text-[var(--text)]">
            <Maximize2 className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" />
            <span>Target Dimensions & Crop Mode</span>
          </h2>
          {sourceFiles.length > 0 && (
            <button
              type="button"
              disabled={busy}
              onClick={() => void runResize(sourceFiles)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--brand)]"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Re-apply Dimensions</span>
            </button>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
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

          <div className="space-y-1.5">
            <label htmlFor={fitId} className="block text-xs font-semibold text-[var(--text)]">
              Fit Mode
            </label>
            <select
              id={fitId}
              value={fit}
              onChange={(e) => setFit(e.target.value as "cover" | "contain" | "stretch")}
              className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm text-[var(--text)]"
            >
              <option value="cover">Cover (Smart Center Crop)</option>
              <option value="contain">Contain (No Crop + Pad)</option>
              <option value="stretch">Stretch to Exact Box</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor={fmtId} className="block text-xs font-semibold text-[var(--text)]">
              Output Format
            </label>
            <select
              id={fmtId}
              value={outputFormat}
              onChange={(e) => setOutputFormat(e.target.value as OutputFormat)}
              className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm text-[var(--text)]"
            >
              <option value="image/jpeg">JPEG (.jpg)</option>
              <option value="image/png">PNG (.png)</option>
              <option value="image/webp">WebP (.webp)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor={bgId} className="block text-xs font-semibold text-[var(--text)]">
              Pad / BG Fill ({quality}% Q)
            </label>
            <div className="flex items-center gap-2">
              <input
                id={bgId}
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="h-10 w-12 cursor-pointer rounded-lg border border-[var(--border)] bg-transparent p-1"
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

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-[var(--text-muted)]">Platform presets:</span>
          {QUICK_PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setWidth(p.w);
                setHeight(p.h);
              }}
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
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

      <ProcessedResultsList results={results} onClear={handleClear} onRemoveItem={handleRemove} />
    </div>
  );
}

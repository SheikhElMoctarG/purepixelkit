"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ArrowRightLeft, RefreshCw } from "lucide-react";
import {
  compressOrConvertImage,
  generateSampleImageFile,
  type OutputFormat,
  type ProcessedImage,
} from "@/lib/image-engine";
import { revokeProcessedUrls } from "@/lib/download";
import { Dropzone } from "./Dropzone";
import { ProcessedResultsList } from "./ProcessedResultsList";

export function ConvertWorkbench({
  initialTargetFormat = "image/png",
}: {
  initialTargetFormat?: OutputFormat;
}) {
  const [sourceFiles, setSourceFiles] = useState<File[]>([]);
  const [targetFormat, setTargetFormat] = useState<OutputFormat>(initialTargetFormat);
  const [quality, setQuality] = useState(90);
  const [bgColor, setBgColor] = useState("#ffffff");
  const [svgScale, setSvgScale] = useState(2);
  const [results, setResults] = useState<ProcessedImage[]>([]);
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const resultsRef = useRef<ProcessedImage[]>([]);

  const fmtId = useId();
  const qualId = useId();
  const bgId = useId();
  const scaleId = useId();

  useEffect(() => {
    resultsRef.current = results;
  }, [results]);

  useEffect(() => {
    return () => revokeProcessedUrls(resultsRef.current);
  }, []);

  const runConvert = useCallback(
    async (files: File[]) => {
      if (files.length === 0) return;
      setBusy(true);
      setErrorMsg(null);
      try {
        const processed = await Promise.all(
          files.map((file) =>
            compressOrConvertImage(file, {
              outputFormat: targetFormat,
              quality: quality / 100,
              backgroundColor: targetFormat === "image/jpeg" ? bgColor : undefined,
              svgScale,
            }),
          ),
        );
        revokeProcessedUrls(resultsRef.current);
        setResults(processed);
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : "Conversion failed.");
      } finally {
        setBusy(false);
      }
    },
    [bgColor, quality, svgScale, targetFormat],
  );

  const handleNewFiles = (files: File[]) => {
    const merged = [...sourceFiles, ...files];
    setSourceFiles(merged);
    void runConvert(merged);
  };

  const handleSample = async () => {
    setBusy(true);
    try {
      const sample = await generateSampleImageFile("sample-graphic.png", 1200, 800);
      const merged = [...sourceFiles, sample];
      setSourceFiles(merged);
      await runConvert(merged);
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
        aria-label="Conversion Options"
        className="surface-card rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-base font-bold text-[var(--text)]">
            <ArrowRightLeft className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" />
            <span>Format Conversion Settings</span>
          </h2>
          {sourceFiles.length > 0 && (
            <button
              type="button"
              disabled={busy}
              onClick={() => void runConvert(sourceFiles)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--brand)]"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Re-convert Batch</span>
            </button>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-1.5">
            <label htmlFor={fmtId} className="block text-xs font-semibold text-[var(--text)]">
              Convert To
            </label>
            <select
              id={fmtId}
              value={targetFormat}
              onChange={(e) => setTargetFormat(e.target.value as OutputFormat)}
              className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm text-[var(--text)]"
            >
              <option value="image/png">PNG (Lossless + Alpha)</option>
              <option value="image/jpeg">JPG / JPEG (Universal)</option>
              <option value="image/webp">WebP (Fast Web SEO)</option>
              <option value="image/avif">AVIF (Ultra Compact)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor={qualId} className="block text-xs font-semibold text-[var(--text)]">
              Quality ({quality}%{targetFormat === "image/png" ? " · Lossless" : ""})
            </label>
            <input
              id={qualId}
              type="range"
              min={20}
              max={100}
              disabled={targetFormat === "image/png"}
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="mt-2 w-full"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor={bgId} className="block text-xs font-semibold text-[var(--text)]">
              JPEG Background Fill
            </label>
            <div className="flex items-center gap-2">
              <input
                id={bgId}
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="h-10 w-12 cursor-pointer rounded-lg border border-[var(--border)] bg-transparent p-1"
              />
              <span className="font-mono text-xs text-[var(--text-muted)]">{bgColor}</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor={scaleId} className="block text-xs font-semibold text-[var(--text)]">
              SVG Raster Scale
            </label>
            <select
              id={scaleId}
              value={svgScale}
              onChange={(e) => setSvgScale(Number(e.target.value))}
              className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm text-[var(--text)]"
            >
              <option value={1}>1× Native SVG Size</option>
              <option value={2}>2× Retina PNG/WebP</option>
              <option value={3}>3× High-DPI</option>
              <option value={4}>4× Ultra Sharp</option>
            </select>
          </div>
        </div>
      </section>

      <Dropzone
        busy={busy}
        onFilesSelected={handleNewFiles}
        onTrySample={handleSample}
        label="Drop WebP, PNG, JPG, AVIF, SVG or BMP files to convert"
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

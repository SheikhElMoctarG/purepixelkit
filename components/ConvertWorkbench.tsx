"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ArrowRightLeft } from "lucide-react";
import {
  compressOrConvertImage,
  generateSampleImageFile,
  type OutputFormat,
  type ProcessedImage,
} from "@/lib/image-engine";
import { revokeProcessedUrls } from "@/lib/download";
import { CONVERT_FORMAT_OPTIONS, SVG_SCALE_OPTIONS } from "@/lib/select-options";
import { CustomSelect } from "./CustomSelect";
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
  const skipAutoRunRef = useRef(true);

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

  useEffect(() => {
    if (skipAutoRunRef.current) {
      skipAutoRunRef.current = false;
      return;
    }
    if (sourceFiles.length === 0) return;
    const timer = setTimeout(() => {
      void runConvert(sourceFiles);
    }, 240);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetFormat, quality, bgColor, svgScale]);

  const handleNewFiles = (files: File[]) => {
    skipAutoRunRef.current = false;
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

  const hasFiles = sourceFiles.length > 0;

  const settingsCard = (
    <section
      aria-label="Conversion Options"
      className="surface-card rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--text)] sm:text-base">
          <ArrowRightLeft className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" />
          <span>Conversion Settings</span>
        </h2>
        {hasFiles && (
          <span className="text-[11px] font-semibold text-[var(--brand)]">
            {busy ? "Updating..." : "Live auto-update"}
          </span>
        )}
      </div>

      <div className={`grid gap-3.5 ${hasFiles ? "grid-cols-1" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
        <div className="space-y-1.5">
          <label htmlFor={fmtId} className="block text-xs font-semibold text-[var(--text)]">
            Convert To
          </label>
          <CustomSelect
            id={fmtId}
            name="convert-target-format"
            value={targetFormat}
            onChange={(val) => setTargetFormat(val as OutputFormat)}
            options={CONVERT_FORMAT_OPTIONS}
          />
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
            className="w-full"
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
          <CustomSelect
            id={scaleId}
            name="svg-raster-scale"
            value={String(svgScale)}
            onChange={(val) => setSvgScale(Number(val))}
            options={SVG_SCALE_OPTIONS}
          />
        </div>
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

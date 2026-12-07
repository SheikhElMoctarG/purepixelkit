"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Smartphone } from "lucide-react";
import {
  compressOrConvertImage,
  generateSampleImageFile,
  type OutputFormat,
  type ProcessedImage,
} from "@/lib/image-engine";
import { revokeProcessedUrls } from "@/lib/download";
import { HEIC_FORMAT_OPTIONS } from "@/lib/select-options";
import { CustomSelect } from "./CustomSelect";
import { Dropzone } from "./Dropzone";
import { ProcessedResultsList } from "./ProcessedResultsList";

export function HeicWorkbench({
  initialTargetFormat = "image/jpeg",
}: {
  initialTargetFormat?: "image/jpeg" | "image/png" | "image/webp";
}) {
  const [sourceFiles, setSourceFiles] = useState<File[]>([]);
  const [targetFormat, setTargetFormat] = useState<"image/jpeg" | "image/png" | "image/webp">(
    initialTargetFormat,
  );
  const [quality, setQuality] = useState(92);
  const [results, setResults] = useState<ProcessedImage[]>([]);
  const [busy, setBusy] = useState(false);
  const [progressText, setProgressText] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const resultsRef = useRef<ProcessedImage[]>([]);
  const skipAutoRunRef = useRef(true);

  const fmtId = useId();
  const qualId = useId();

  useEffect(() => {
    resultsRef.current = results;
  }, [results]);

  useEffect(() => {
    return () => revokeProcessedUrls(resultsRef.current);
  }, []);

  const convertBatch = useCallback(
    async (files: File[]) => {
      if (files.length === 0) return;
      setBusy(true);
      setErrorMsg(null);
      setProgressText(`Decoding ${files.length} file${files.length === 1 ? "" : "s"} in browser...`);
      try {
        const processed: ProcessedImage[] = [];
        for (let i = 0; i < files.length; i++) {
          setProgressText(`Converting ${i + 1} of ${files.length}: ${files[i].name}`);
          const item = await compressOrConvertImage(files[i], {
            outputFormat: targetFormat as OutputFormat,
            quality: quality / 100,
            backgroundColor: "#ffffff",
            suffix: "-converted",
          });
          processed.push(item);
        }
        revokeProcessedUrls(resultsRef.current);
        setResults(processed);
      } catch (err) {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : "Could not decode this HEIC/HEIF file. Please try another photo.",
        );
      } finally {
        setBusy(false);
        setProgressText(null);
      }
    },
    [quality, targetFormat],
  );

  useEffect(() => {
    if (skipAutoRunRef.current) {
      skipAutoRunRef.current = false;
      return;
    }
    if (sourceFiles.length === 0) return;
    const timer = setTimeout(() => {
      void convertBatch(sourceFiles);
    }, 240);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetFormat, quality]);

  const handleNewFiles = (files: File[]) => {
    skipAutoRunRef.current = false;
    const merged = [...sourceFiles, ...files];
    setSourceFiles(merged);
    void convertBatch(merged);
  };

  const handleSample = async () => {
    setBusy(true);
    try {
      const sample = await generateSampleImageFile("iphone-photo-sample.png", 1400, 1050);
      const merged = [...sourceFiles, sample];
      setSourceFiles(merged);
      await convertBatch(merged);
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
      aria-label="HEIC Conversion Options"
      className="surface-card rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--text)] sm:text-base">
          <Smartphone className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" />
          <span>HEIC Export Settings</span>
        </h2>
        {hasFiles && (
          <span className="text-[11px] font-semibold text-[var(--brand)]">
            {busy ? "Updating..." : "Live auto-update"}
          </span>
        )}
      </div>

      <div className={`grid gap-3.5 ${hasFiles ? "grid-cols-1" : "sm:grid-cols-2"}`}>
        <div className="space-y-1.5">
          <label htmlFor={fmtId} className="block text-xs font-semibold text-[var(--text)]">
            Output Format
          </label>
          <CustomSelect
            id={fmtId}
            name="heic-output-format"
            value={targetFormat}
            onChange={(val) =>
              setTargetFormat(val as "image/jpeg" | "image/png" | "image/webp")
            }
            options={HEIC_FORMAT_OPTIONS}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor={qualId} className="block text-xs font-semibold text-[var(--text)]">
            Quality ({quality}%{targetFormat === "image/png" ? " · Lossless PNG" : ""})
          </label>
          <input
            id={qualId}
            type="range"
            min={50}
            max={100}
            disabled={targetFormat === "image/png"}
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
            className="w-full"
          />
        </div>
      </div>
    </section>
  );

  if (!hasFiles) {
    return (
      <div className="space-y-4">
        <Dropzone
          accept=".heic,.heif,image/heic,image/heif,image/*"
          busy={busy}
          onFilesSelected={handleNewFiles}
          onTrySample={() => void handleSample()}
          label="Drop iPhone .HEIC or .HEIF photos here (batch supported)"
          hint="Converts HEIC/HEIF to JPG, PNG, or WebP locally via WebAssembly — zero server uploads"
        />

        {busy && progressText && (
          <div role="status" className="surface-card space-y-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <p className="text-xs font-semibold text-[var(--text)]">{progressText}</p>
            <progress className="ppk-progress" aria-label="Converting HEIC images" />
          </div>
        )}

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
        {busy && progressText && (
          <div role="status" className="surface-card space-y-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <p className="text-xs font-semibold text-[var(--text)]">{progressText}</p>
            <progress className="ppk-progress" aria-label="Converting HEIC images" />
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="rounded-xl border border-[var(--danger)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--danger)]"
          >
            {errorMsg}
          </div>
        )}

        <ProcessedResultsList results={results} onClear={handleClear} onRemoveItem={handleRemove} />

        <Dropzone compact accept=".heic,.heif,image/heic,image/heif,image/*" busy={busy} onFilesSelected={handleNewFiles} />
      </div>

      <div className="lg:sticky lg:top-20 lg:order-1 lg:col-span-4">
        {settingsCard}
      </div>
    </div>
  );
}

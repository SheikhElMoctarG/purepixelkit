"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Download, Eraser, Info, Sparkles } from "lucide-react";
import {
  buildOutputFilename,
  canvasToBlob,
  decodeHeicBlobIfNeeded,
  formatBytes,
} from "@/lib/image-engine";
import { triggerDownload } from "@/lib/download";
import { BG_MODEL_OPTIONS, BG_OUTPUT_OPTIONS } from "@/lib/select-options";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { CustomSelect } from "./CustomSelect";
import { Dropzone } from "./Dropzone";

type ModelTier = "isnet_quint8" | "isnet_fp16";
type OutputMime = "image/png" | "image/webp";

function createSampleSubjectFile(): Promise<File> {
  const c = document.createElement("canvas");
  c.width = 760;
  c.height = 760;
  const ctx = c.getContext("2d")!;

  const sky = ctx.createLinearGradient(0, 0, 760, 760);
  sky.addColorStop(0, "#cbd5e1");
  sky.addColorStop(1, "#64748b");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 760, 760);

  // Simple foreground studio product / sneaker-like silhouette
  ctx.fillStyle = "#1d4ed8";
  ctx.beginPath();
  ctx.ellipse(380, 420, 190, 120, -0.15, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.roundRect(235, 220, 290, 210, 48);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(380, 325, 58, 0, Math.PI * 2);
  ctx.fill();

  return new Promise((resolve) =>
    c.toBlob(
      (b) => resolve(new File([b!], "sample-object.png", { type: "image/png" })),
      "image/png",
    ),
  );
}

export function BackgroundRemovalWorkbench() {
  const [model, setModel] = useState<ModelTier>("isnet_quint8");
  const [outputMime, setOutputMime] = useState<OutputMime>("image/png");
  const [backdropHex, setBackdropHex] = useState<string>("transparent");

  const [busy, setBusy] = useState(false);
  const [stageText, setStageText] = useState<string | null>(null);
  const [progressVal, setProgressVal] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [result, setResult] = useState<{
    fileName: string;
    originalUrl: string;
    cutoutBlob: Blob;
    cutoutUrl: string;
    width: number;
    height: number;
  } | null>(null);

  const resultRef = useRef(result);
  const modelId = useId();
  const formatId = useId();
  const bgId = useId();

  useEffect(() => {
    resultRef.current = result;
  }, [result]);

  useEffect(() => {
    return () => {
      if (resultRef.current) {
        URL.revokeObjectURL(resultRef.current.originalUrl);
        URL.revokeObjectURL(resultRef.current.cutoutUrl);
      }
    };
  }, []);

  const compositeCutoutWithBackdrop = async (
    cutoutPngBlob: Blob,
    targetMime: OutputMime,
    bgColor: string,
  ): Promise<{ blob: Blob; width: number; height: number }> => {
    const url = URL.createObjectURL(cutoutPngBlob);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error("Could not decode segmented cutout."));
        el.src = url;
      });
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d")!;
      if (bgColor !== "transparent") {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0);
      const out = await canvasToBlob(canvas, targetMime, targetMime === "image/webp" ? 0.94 : undefined);
      return { blob: out, width: canvas.width, height: canvas.height };
    } finally {
      URL.revokeObjectURL(url);
    }
  };

  const runRemoval = async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    setBusy(true);
    setErrorMsg(null);
    setProgressVal(0);
    setStageText("Initializing local AI model in browser cache...");

    try {
      const { blob: usableBlob } = await decodeHeicBlobIfNeeded(file);
      const originalUrl = URL.createObjectURL(usableBlob);

      const { removeBackground } = await import("@imgly/background-removal");
      const rawCutout = await removeBackground(usableBlob, {
        model,
        output: { format: "image/png", quality: 0.95 },
        progress: (key: string, current: number, total: number) => {
          const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : null;
          setProgressVal(pct);
          if (key.startsWith("fetch")) {
            setStageText(
              pct !== null
                ? `Downloading AI model weights to browser cache (${pct}%) — cached after first run...`
                : "Downloading local AI weights...",
            );
          } else {
            setStageText("Segmenting foreground subject inside your browser...");
          }
        },
      });

      const finalOut = await compositeCutoutWithBackdrop(rawCutout, outputMime, backdropHex);
      const cutoutUrl = URL.createObjectURL(finalOut.blob);

      if (resultRef.current) {
        URL.revokeObjectURL(resultRef.current.originalUrl);
        URL.revokeObjectURL(resultRef.current.cutoutUrl);
      }

      setResult({
        fileName: buildOutputFilename(file.name, outputMime, "-nobg"),
        originalUrl,
        cutoutBlob: finalOut.blob,
        cutoutUrl,
        width: finalOut.width,
        height: finalOut.height,
      });
      setStageText(null);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Background removal could not complete in this browser session.",
      );
      setStageText(null);
    } finally {
      setBusy(false);
      setProgressVal(null);
    }
  };

  const handleSample = async () => {
    const sample = await createSampleSubjectFile();
    await runRemoval([sample]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-[var(--accent-soft)]/50 p-4 text-xs text-[var(--text-muted)]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand)]" aria-hidden="true" />
        <p>
          <strong className="text-[var(--text)]">How offline AI works:</strong> On your first use,
          your browser downloads &amp; caches open ONNX segmentation weights (~40–80 MB) locally.
          Your photo itself never leaves your device.
        </p>
      </div>

      <section
        aria-label="Background Removal Settings"
        className="surface-card grid gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:grid-cols-3"
      >
        <div className="space-y-1.5">
          <label htmlFor={modelId} className="block text-xs font-semibold text-[var(--text)]">
            AI Segmentation Model
          </label>
          <CustomSelect
            id={modelId}
            name="bg-model"
            value={model}
            onChange={(v) => setModel(v as ModelTier)}
            options={BG_MODEL_OPTIONS}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor={formatId} className="block text-xs font-semibold text-[var(--text)]">
            Output Format
          </label>
          <CustomSelect
            id={formatId}
            name="bg-output-format"
            value={outputMime}
            onChange={(v) => setOutputMime(v as OutputMime)}
            options={BG_OUTPUT_OPTIONS}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor={bgId} className="block text-xs font-semibold text-[var(--text)]">
            Background Fill
          </label>
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {[
              { id: "transparent", label: "Transparent" },
              { id: "#ffffff", label: "White" },
              { id: "#0f172a", label: "Dark" },
            ].map((choice) => (
              <button
                key={choice.id}
                type="button"
                aria-pressed={backdropHex === choice.id}
                onClick={() => setBackdropHex(choice.id)}
                className={`min-h-9 rounded-lg border px-2.5 text-xs font-semibold ${
                  backdropHex === choice.id
                    ? "border-[var(--brand)] bg-[var(--accent-soft)] text-[var(--brand)]"
                    : "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text)]"
                }`}
              >
                {choice.label}
              </button>
            ))}
            <input
              id={bgId}
              type="color"
              aria-label="Custom background fill color"
              value={backdropHex === "transparent" ? "#ffffff" : backdropHex}
              onChange={(e) => setBackdropHex(e.target.value)}
              className="h-9 w-10 cursor-pointer rounded-lg border border-[var(--border)] bg-transparent p-0.5"
            />
          </div>
        </div>
      </section>

      <Dropzone
        multiple={false}
        busy={busy}
        accept=".jpg,.jpeg,.png,.webp,.heic,.heif,image/*"
        onFilesSelected={(f) => void runRemoval(f)}
        onTrySample={() => void handleSample()}
        label="Drop a product, portrait, or object photo to remove its background"
        hint="Runs neural segmentation inside your browser — HD output with zero watermarks"
      />

      {busy && stageText && (
        <div role="status" className="surface-card space-y-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text)]">
            <Eraser className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" />
            <span>{stageText}</span>
          </div>
          <progress
            className="ppk-progress"
            value={progressVal ?? undefined}
            max={100}
            aria-label="Background removal model progress"
          />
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

      {result && (
        <div className="surface-card space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="flex items-center gap-1.5 text-sm font-bold text-[var(--text)]">
                <Sparkles className="h-4 w-4 text-[var(--success)]" aria-hidden="true" />
                <span>{result.fileName}</span>
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                {result.width}×{result.height}px · {formatBytes(result.cutoutBlob.size)} · Zero watermarks
              </p>
            </div>
            <button
              type="button"
              onClick={() => triggerDownload(result.cutoutBlob, result.fileName)}
              className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-[var(--brand-fg)] hover:bg-[var(--brand-hover)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download HD Cutout</span>
            </button>
          </div>

          <BeforeAfterSlider
            beforeUrl={result.originalUrl}
            afterUrl={result.cutoutUrl}
            beforeLabel="Original"
            afterLabel="Cutout"
            width={result.width}
            height={result.height}
          />
        </div>
      )}
    </div>
  );
}

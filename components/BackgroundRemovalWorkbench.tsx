"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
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

  const [sourceMeta, setSourceMeta] = useState<{
    fileName: string;
    originalUrl: string;
    rawCutoutPng: Blob;
  } | null>(null);

  const [rendered, setRendered] = useState<{
    fileName: string;
    cutoutBlob: Blob;
    cutoutUrl: string;
    width: number;
    height: number;
  } | null>(null);

  const urlsRef = useRef<{ originalUrl?: string; cutoutUrl?: string }>({});
  const modelId = useId();
  const formatId = useId();
  const bgId = useId();

  useEffect(() => {
    urlsRef.current = {
      originalUrl: sourceMeta?.originalUrl,
      cutoutUrl: rendered?.cutoutUrl,
    };
  }, [rendered, sourceMeta]);

  useEffect(() => {
    return () => {
      if (urlsRef.current.originalUrl) URL.revokeObjectURL(urlsRef.current.originalUrl);
      if (urlsRef.current.cutoutUrl) URL.revokeObjectURL(urlsRef.current.cutoutUrl);
    };
  }, []);

  const compositeCutout = useCallback(
    async (
      cutoutPngBlob: Blob,
      origName: string,
      targetMime: OutputMime,
      bgColor: string,
    ) => {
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
        const out = await canvasToBlob(
          canvas,
          targetMime,
          targetMime === "image/webp" ? 0.94 : undefined,
        );
        const nextUrl = URL.createObjectURL(out);
        setRendered((prev) => {
          if (prev) URL.revokeObjectURL(prev.cutoutUrl);
          return {
            fileName: buildOutputFilename(origName, targetMime, "-nobg"),
            cutoutBlob: out,
            cutoutUrl: nextUrl,
            width: canvas.width,
            height: canvas.height,
          };
        });
      } finally {
        URL.revokeObjectURL(url);
      }
    },
    [],
  );

  // Instant re-composite when user changes background fill or PNG/WebP format without re-running ONNX
  useEffect(() => {
    if (!sourceMeta) return;
    void compositeCutout(sourceMeta.rawCutoutPng, sourceMeta.fileName, outputMime, backdropHex);
  }, [backdropHex, compositeCutout, outputMime, sourceMeta]);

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
                ? `Downloading AI weights to browser cache (${pct}%) — cached after first run...`
                : "Downloading local AI weights...",
            );
          } else {
            setStageText("Segmenting foreground subject inside your browser...");
          }
        },
      });

      setSourceMeta((prev) => {
        if (prev) URL.revokeObjectURL(prev.originalUrl);
        return { fileName: file.name, originalUrl, rawCutoutPng: rawCutout };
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

  const settingsCard = (
    <section
      aria-label="Background Removal Settings"
      className="surface-card space-y-3.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-bold text-[var(--text)] sm:text-base">Cutout Settings</h2>
        {sourceMeta && (
          <span className="text-[11px] font-semibold text-[var(--brand)]">Instant background switch</span>
        )}
      </div>

      <div className={`grid gap-3.5 ${sourceMeta ? "grid-cols-1" : "sm:grid-cols-3"}`}>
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
          <div className="flex flex-wrap items-center gap-1.5">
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
                className={`min-h-10 rounded-xl border px-3 text-xs font-semibold ${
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
              className="h-10 w-11 cursor-pointer rounded-xl border border-[var(--border)] bg-transparent p-0.5"
            />
          </div>
        </div>
      </div>
    </section>
  );

  if (!sourceMeta || !rendered) {
    return (
      <div className="space-y-4">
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

        {settingsCard}

        <div className="flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-[var(--accent-soft)]/50 p-4 text-xs text-[var(--text-muted)]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand)]" aria-hidden="true" />
          <p>
            <strong className="text-[var(--text)]">How offline AI works:</strong> On your first use,
            your browser caches open ONNX weights (~40–80 MB) locally. Your photo itself never
            leaves your device.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-12">
      <div className="space-y-4 lg:order-2 lg:col-span-8">
        <div className="surface-card space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="flex items-center gap-1.5 text-sm font-bold text-[var(--text)]">
                <Sparkles className="h-4 w-4 text-[var(--success)]" aria-hidden="true" />
                <span>{rendered.fileName}</span>
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                {rendered.width}×{rendered.height}px · {formatBytes(rendered.cutoutBlob.size)} · Zero watermarks
              </p>
            </div>
            <button
              type="button"
              onClick={() => triggerDownload(rendered.cutoutBlob, rendered.fileName)}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-fg)] hover:bg-[var(--brand-hover)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download HD Cutout</span>
            </button>
          </div>

          <BeforeAfterSlider
            beforeUrl={sourceMeta.originalUrl}
            afterUrl={rendered.cutoutUrl}
            beforeLabel="Original"
            afterLabel="Cutout"
            width={rendered.width}
            height={rendered.height}
          />
        </div>

        <Dropzone
          compact
          multiple={false}
          busy={busy}
          accept=".jpg,.jpeg,.png,.webp,.heic,.heif,image/*"
          onFilesSelected={(f) => void runRemoval(f)}
        />
      </div>

      <div className="lg:sticky lg:top-20 lg:order-1 lg:col-span-4">
        {settingsCard}
      </div>
    </div>
  );
}

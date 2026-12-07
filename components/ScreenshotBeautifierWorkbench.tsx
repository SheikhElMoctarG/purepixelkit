"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Check, ClipboardPaste, Copy, Download, Frame } from "lucide-react";
import {
  buildOutputFilename,
  canvasToBlob,
  formatBytes,
  loadImageElement,
} from "@/lib/image-engine";
import { triggerDownload } from "@/lib/download";
import { FRAME_RATIO_OPTIONS, RESIZE_FORMAT_OPTIONS } from "@/lib/select-options";
import { CustomSelect } from "./CustomSelect";
import { Dropzone } from "./Dropzone";

interface GradientPreset {
  id: string;
  label: string;
  stops: [string, string, string];
}

const BACKDROP_PRESETS: GradientPreset[] = [
  { id: "ocean", label: "Ocean Dusk", stops: ["#0ea5e9", "#2563eb", "#4f46e5"] },
  { id: "emerald", label: "Mint Slate", stops: ["#14b8a6", "#059669", "#0f766e"] },
  { id: "sunset", label: "Amber Rose", stops: ["#f97316", "#ec4899", "#8b5cf6"] },
  { id: "noir", label: "Midnight Noir", stops: ["#0f172a", "#1e293b", "#334155"] },
  { id: "pearl", label: "Studio Light", stops: ["#e2e8f0", "#f8fafc", "#dbeafe"] },
  { id: "aurora", label: "Cyber Aurora", stops: ["#06b6d4", "#6366f1", "#ec4899"] },
];

type AspectPreset = "auto" | "16:9" | "4:3" | "1:1" | "9:16";
type WindowTheme = "mac-dark" | "mac-light" | "clean";

function createSampleScreenshotFile(): Promise<File> {
  const c = document.createElement("canvas");
  c.width = 1200;
  c.height = 760;
  const ctx = c.getContext("2d")!;

  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.fillStyle = "#1e293b";
  ctx.fillRect(40, 40, 260, 680);
  ctx.fillRect(330, 40, 830, 140);
  ctx.fillRect(330, 210, 400, 230);
  ctx.fillRect(760, 210, 400, 230);
  ctx.fillRect(330, 470, 830, 250);

  ctx.fillStyle = "#38bdf8";
  ctx.font = "700 32px system-ui, sans-serif";
  ctx.fillText("Analytics Overview", 370, 108);
  ctx.fillStyle = "#94a3b8";
  ctx.font = "500 22px system-ui, sans-serif";
  ctx.fillText("Organic Search Traffic • Last 28 Days", 370, 148);

  ctx.fillStyle = "#4ade80";
  ctx.font = "800 54px system-ui, sans-serif";
  ctx.fillText("+148.4%", 370, 345);
  ctx.fillStyle = "#60a5fa";
  ctx.fillText("100 / 100", 800, 345);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 20px system-ui, sans-serif";
  ctx.fillText("Core Web Vitals Score", 800, 285);
  ctx.fillText("Indexed Impressions", 370, 285);

  return new Promise((resolve) =>
    c.toBlob(
      (b) => resolve(new File([b!], "sample-dashboard.png", { type: "image/png" })),
      "image/png",
    ),
  );
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, Math.max(0, r));
  ctx.closePath();
}

export function ScreenshotBeautifierWorkbench() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [loadedImg, setLoadedImg] = useState<{
    img: HTMLImageElement;
    width: number;
    height: number;
    objectUrl: string;
  } | null>(null);

  const [backdrop, setBackdrop] = useState<GradientPreset>(BACKDROP_PRESETS[0]);
  const [ratio, setRatio] = useState<AspectPreset>("auto");
  const [windowTheme, setWindowTheme] = useState<WindowTheme>("mac-light");
  const [windowTitle, setWindowTitle] = useState("purepixelkit.vercel.app");
  const [padding, setPadding] = useState(72);
  const [radius, setRadius] = useState(20);
  const [shadowBlur, setShadowBlur] = useState(42);
  const [format, setFormat] = useState<"image/png" | "image/webp" | "image/jpeg">("image/png");

  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const ratioId = useId();
  const titleId = useId();
  const padId = useId();
  const radId = useId();
  const shadId = useId();
  const fmtId = useId();

  useEffect(() => {
    return () => {
      if (loadedImg) URL.revokeObjectURL(loadedImg.objectUrl);
    };
  }, [loadedImg]);

  const loadImage = useCallback(
    async (file: File) => {
      setBusy(true);
      setStatusMsg(null);
      try {
        const next = await loadImageElement(file);
        setLoadedImg((prev) => {
          if (prev) URL.revokeObjectURL(prev.objectUrl);
          return next;
        });
        setSourceFile(file);
      } finally {
        setBusy(false);
      }
    },
    [],
  );

  // Support Ctrl+V pasting screenshots directly
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith("image/")) {
          const blob = item.getAsFile();
          if (blob) {
            void loadImage(blob);
            break;
          }
        }
      }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [loadImage]);

  const renderComposedCanvas = useCallback(
    (targetCanvas: HTMLCanvasElement, scaleOutput = 1) => {
      if (!loadedImg) return;
      const srcW = loadedImg.width * scaleOutput;
      const srcH = loadedImg.height * scaleOutput;
      const pad = padding * scaleOutput;
      const barH = windowTheme === "clean" ? 0 : Math.round(42 * scaleOutput);
      const cardW = srcW;
      const cardH = srcH + barH;

      let outW = cardW + pad * 2;
      let outH = cardH + pad * 2;

      if (ratio !== "auto") {
        const [rw, rh] = ratio.split(":").map(Number);
        const targetRatio = rw / rh;
        const minW = cardW + pad * 2;
        const minH = cardH + pad * 2;
        if (minW / minH > targetRatio) {
          outW = minW;
          outH = Math.round(minW / targetRatio);
        } else {
          outH = minH;
          outW = Math.round(minH * targetRatio);
        }
      }

      targetCanvas.width = Math.round(outW);
      targetCanvas.height = Math.round(outH);
      const ctx = targetCanvas.getContext("2d");
      if (!ctx) return;

      // Gradient backdrop
      const grad = ctx.createLinearGradient(0, 0, outW, outH);
      grad.addColorStop(0, backdrop.stops[0]);
      grad.addColorStop(0.5, backdrop.stops[1]);
      grad.addColorStop(1, backdrop.stops[2]);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, outW, outH);

      const cardX = Math.round((outW - cardW) / 2);
      const cardY = Math.round((outH - cardH) / 2);
      const cr = Math.min(radius * scaleOutput, cardW / 4);

      // Elevation shadow
      ctx.save();
      ctx.shadowColor = "rgba(2, 6, 23, 0.38)";
      ctx.shadowBlur = shadowBlur * scaleOutput;
      ctx.shadowOffsetY = Math.round(shadowBlur * 0.4 * scaleOutput);
      ctx.fillStyle = windowTheme === "mac-dark" ? "#0f172a" : "#ffffff";
      roundRectPath(ctx, cardX, cardY, cardW, cardH, cr);
      ctx.fill();
      ctx.restore();

      // Clipped mockup window contents
      ctx.save();
      roundRectPath(ctx, cardX, cardY, cardW, cardH, cr);
      ctx.clip();

      if (barH > 0) {
        ctx.fillStyle = windowTheme === "mac-dark" ? "#1e293b" : "#f1f5f9";
        ctx.fillRect(cardX, cardY, cardW, barH);

        const dotY = cardY + barH / 2;
        const dotR = Math.max(4, Math.round(6 * scaleOutput));
        const dotStart = cardX + Math.round(20 * scaleOutput);
        const dotGap = Math.round(18 * scaleOutput);
        const colors = ["#ef4444", "#f59e0b", "#22c55e"];
        colors.forEach((col, i) => {
          ctx.beginPath();
          ctx.arc(dotStart + i * dotGap, dotY, dotR, 0, Math.PI * 2);
          ctx.fillStyle = col;
          ctx.fill();
        });

        if (windowTitle.trim()) {
          ctx.fillStyle = windowTheme === "mac-dark" ? "#cbd5e1" : "#475569";
          ctx.font = `600 ${Math.round(13 * scaleOutput)}px system-ui, sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(windowTitle.trim(), cardX + cardW / 2, dotY);
        }
      }

      ctx.drawImage(loadedImg.img, cardX, cardY + barH, srcW, srcH);
      ctx.restore();
    },
    [backdrop, loadedImg, padding, radius, ratio, shadowBlur, windowTheme, windowTitle],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !loadedImg) return;
    renderComposedCanvas(canvas, 1);
  }, [loadedImg, renderComposedCanvas]);

  const handleSample = async () => {
    const sample = await createSampleScreenshotFile();
    await loadImage(sample);
  };

  const handleExport = async () => {
    if (!loadedImg || !sourceFile || !canvasRef.current) return;
    const blob = await canvasToBlob(canvasRef.current, format, 0.95);
    const outName = buildOutputFilename(sourceFile.name, format, "-mockup");
    triggerDownload(blob, outName);
    setStatusMsg(`Downloaded ${outName} (${formatBytes(blob.size)})`);
  };

  const handleCopyPng = async () => {
    if (!canvasRef.current) return;
    const blob = await canvasToBlob(canvasRef.current, "image/png");
    try {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      setCopied(true);
      setStatusMsg("Copied mockup PNG to clipboard!");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setStatusMsg("Clipboard image copy is blocked in this browser — use Download instead.");
    }
  };

  return (
    <div className="space-y-6">
      <section
        aria-label="Mockup Frame Options"
        className="surface-card space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-base font-bold text-[var(--text)]">
            <Frame className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" />
            <span>Gradient Backdrop &amp; Window Frame Controls</span>
          </h2>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
            <ClipboardPaste className="h-3.5 w-3.5 text-[var(--brand)]" aria-hidden="true" />
            <span>Tip: Press Ctrl+V anywhere to paste a screenshot</span>
          </span>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Gradient presets">
          {BACKDROP_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              aria-pressed={backdrop.id === preset.id}
              onClick={() => setBackdrop(preset)}
              className={`inline-flex min-h-9 items-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-colors ${
                backdrop.id === preset.id
                  ? "border-[var(--brand)] bg-[var(--accent-soft)] text-[var(--brand)]"
                  : "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text)]"
              }`}
            >
              <span
                aria-hidden="true"
                className="h-4 w-4 rounded-full border border-black/15"
                style={{
                  background: `linear-gradient(135deg, ${preset.stops[0]}, ${preset.stops[2]})`,
                }}
              />
              <span>{preset.label}</span>
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-1.5">
            <label htmlFor={ratioId} className="block text-xs font-semibold text-[var(--text)]">
              Output Ratio
            </label>
            <CustomSelect
              id={ratioId}
              name="frame-aspect-ratio"
              value={ratio}
              onChange={(v) => setRatio(v as AspectPreset)}
              options={FRAME_RATIO_OPTIONS}
            />
          </div>

          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-[var(--text)]">Window Frame</span>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: "mac-light", label: "Light" },
                  { id: "mac-dark", label: "Dark" },
                  { id: "clean", label: "None" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={windowTheme === t.id}
                  onClick={() => setWindowTheme(t.id)}
                  className={`min-h-10 rounded-xl border text-xs font-semibold ${
                    windowTheme === t.id
                      ? "border-[var(--brand)] bg-[var(--accent-soft)] text-[var(--brand)]"
                      : "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text)]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor={titleId} className="block text-xs font-semibold text-[var(--text)]">
              Title Bar URL / Label
            </label>
            <input
              id={titleId}
              type="text"
              disabled={windowTheme === "clean"}
              value={windowTitle}
              onChange={(e) => setWindowTitle(e.target.value)}
              className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2 text-sm text-[var(--text)]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor={fmtId} className="block text-xs font-semibold text-[var(--text)]">
              Export Format
            </label>
            <CustomSelect
              id={fmtId}
              name="frame-export-format"
              value={format}
              onChange={(v) => setFormat(v as "image/png" | "image/webp" | "image/jpeg")}
              options={RESIZE_FORMAT_OPTIONS}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <label htmlFor={padId} className="block text-xs font-semibold text-[var(--text)]">
              Outer Padding ({padding}px)
            </label>
            <input
              id={padId}
              type="range"
              min={16}
              max={160}
              value={padding}
              onChange={(e) => setPadding(Number(e.target.value))}
              className="w-full"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor={radId} className="block text-xs font-semibold text-[var(--text)]">
              Corner Radius ({radius}px)
            </label>
            <input
              id={radId}
              type="range"
              min={0}
              max={42}
              value={radius}
              onChange={(e) => setRadius(Number(e.target.value))}
              className="w-full"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor={shadId} className="block text-xs font-semibold text-[var(--text)]">
              Drop Shadow ({shadowBlur}px)
            </label>
            <input
              id={shadId}
              type="range"
              min={0}
              max={80}
              value={shadowBlur}
              onChange={(e) => setShadowBlur(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </section>

      {!loadedImg ? (
        <Dropzone
          multiple={false}
          busy={busy}
          accept=".png,.jpg,.jpeg,.webp,.heic,.heif,image/*"
          onFilesSelected={(f) => f[0] && void loadImage(f[0])}
          onTrySample={() => void handleSample()}
          label="Drop or paste (Ctrl+V) a screenshot to frame it with gradients & shadows"
          hint="Instant social mockups for X, LinkedIn, Product Hunt & docs — zero watermarks"
        />
      ) : (
        <div className="surface-card space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-bold text-[var(--text)]">
              Live Mockup Preview
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  URL.revokeObjectURL(loadedImg.objectUrl);
                  setLoadedImg(null);
                  setSourceFile(null);
                  setStatusMsg(null);
                }}
                className="inline-flex min-h-10 items-center rounded-xl border border-[var(--border)] px-3.5 text-xs font-semibold text-[var(--text)]"
              >
                New Screenshot
              </button>
              <button
                type="button"
                onClick={() => void handleCopyPng()}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 text-xs font-semibold text-[var(--text)] hover:border-[var(--brand)]"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-[var(--success)]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{copied ? "Copied!" : "Copy PNG"}</span>
              </button>
              <button
                type="button"
                onClick={() => void handleExport()}
                className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-[var(--brand-fg)] hover:bg-[var(--brand-hover)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Mockup</span>
              </button>
            </div>
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-3">
            <canvas ref={canvasRef} className="max-h-[65vh] w-auto max-w-full rounded-lg" />
          </div>

          {statusMsg && (
            <p role="status" className="text-xs font-semibold text-[var(--success)]">
              {statusMsg}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

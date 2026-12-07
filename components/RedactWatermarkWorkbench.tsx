"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Download, RotateCcw, ShieldAlert, Trash2 } from "lucide-react";
import {
  buildOutputFilename,
  canvasToBlob,
  formatBytes,
  loadImageElement,
} from "@/lib/image-engine";
import { triggerDownload } from "@/lib/download";
import {
  REDACT_MODE_OPTIONS,
  RESIZE_FORMAT_OPTIONS,
  WATERMARK_POS_OPTIONS,
} from "@/lib/select-options";
import { CustomSelect } from "./CustomSelect";
import { Dropzone } from "./Dropzone";

type RedactMode = "pixelate" | "blur" | "blackout";
type WatermarkPosition = "tiled" | "bottom-right" | "center";

interface RedactBox {
  x: number;
  y: number;
  w: number;
  h: number;
  mode: RedactMode;
  strength: number;
}

function drawSampleDocumentFile(): Promise<File> {
  const c = document.createElement("canvas");
  c.width = 1280;
  c.height = 800;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, c.width, 92);
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 30px system-ui, sans-serif";
  ctx.fillText("Sample Receipt & Account Summary", 48, 56);

  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 3;
  ctx.fillRect(48, 130, 1184, 610);
  ctx.strokeRect(48, 130, 1184, 610);

  ctx.fillStyle = "#0f172a";
  ctx.font = "600 26px system-ui, sans-serif";
  ctx.fillText("Account Holder: Alex Rivera", 90, 210);
  ctx.fillStyle = "#475569";
  ctx.font = "500 24px monospace";
  ctx.fillText("Card Number:  4532  ••••  ••••  9041", 90, 290);
  ctx.fillText("Phone:        +1 (555) 014-8821", 90, 360);
  ctx.fillText("Email:        alex.rivera@example-mail.org", 90, 430);

  ctx.fillStyle = "#dbeafe";
  ctx.fillRect(90, 500, 1080, 180);
  ctx.fillStyle = "#1e40af";
  ctx.font = "700 24px system-ui, sans-serif";
  ctx.fillText("Drag across sensitive lines above to pixelate, blur, or blackout", 120, 598);

  return new Promise((resolve) =>
    c.toBlob(
      (b) => resolve(new File([b!], "sample-document.png", { type: "image/png" })),
      "image/png",
    ),
  );
}

function applyEffectsToCanvas(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number,
  boxes: RedactBox[],
  watermark: {
    text: string;
    position: WatermarkPosition;
    color: string;
    opacity: number;
    size: number;
  },
) {
  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);

  for (const box of boxes) {
    const rx = Math.round(box.x * width);
    const ry = Math.round(box.y * height);
    const rw = Math.max(4, Math.round(box.w * width));
    const rh = Math.max(4, Math.round(box.h * height));

    if (box.mode === "blackout") {
      ctx.fillStyle = "#090d16";
      ctx.fillRect(rx, ry, rw, rh);
    } else if (box.mode === "blur") {
      ctx.save();
      ctx.beginPath();
      ctx.rect(rx, ry, rw, rh);
      ctx.clip();
      const blurPx = Math.max(6, Math.round((box.strength / 10) * (width / 260) * 12));
      ctx.filter = `blur(${blurPx}px)`;
      ctx.drawImage(img, 0, 0, width, height);
      ctx.restore();
    } else {
      const blockFactor = Math.max(4, Math.round(box.strength * 2.2));
      const smallW = Math.max(1, Math.round(rw / blockFactor));
      const smallH = Math.max(1, Math.round(rh / blockFactor));
      const tmp = document.createElement("canvas");
      tmp.width = smallW;
      tmp.height = smallH;
      const tctx = tmp.getContext("2d");
      if (tctx) {
        tctx.drawImage(
          img,
          box.x * img.naturalWidth,
          box.y * img.naturalHeight,
          box.w * img.naturalWidth,
          box.h * img.naturalHeight,
          0,
          0,
          smallW,
          smallH,
        );
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(tmp, 0, 0, smallW, smallH, rx, ry, rw, rh);
        ctx.restore();
      }
    }
  }

  const cleanText = watermark.text.trim();
  if (cleanText) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, Math.max(0.05, watermark.opacity / 100));
    ctx.fillStyle = watermark.color;
    const fontPx = Math.max(14, Math.round((watermark.size / 100) * (width / 14)));
    ctx.font = `700 ${fontPx}px system-ui, -apple-system, sans-serif`;
    ctx.textBaseline = "middle";

    if (watermark.position === "bottom-right") {
      ctx.textAlign = "right";
      const pad = Math.max(18, Math.round(width * 0.03));
      ctx.fillText(cleanText, width - pad, height - pad);
    } else if (watermark.position === "center") {
      ctx.textAlign = "center";
      ctx.translate(width / 2, height / 2);
      ctx.rotate(-0.35);
      ctx.fillText(cleanText, 0, 0);
    } else {
      ctx.textAlign = "center";
      const metrics = ctx.measureText(cleanText);
      const stepX = Math.max(metrics.width + fontPx * 2.2, width * 0.28);
      const stepY = Math.max(fontPx * 3.4, height * 0.22);
      ctx.translate(width / 2, height / 2);
      ctx.rotate(-0.48);
      const diag = Math.hypot(width, height);
      for (let y = -diag; y <= diag; y += stepY) {
        for (let x = -diag; x <= diag; x += stepX) {
          ctx.fillText(cleanText, x, y);
        }
      }
    }
    ctx.restore();
  }
}

export function RedactWatermarkWorkbench() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [loadedImg, setLoadedImg] = useState<{
    img: HTMLImageElement;
    width: number;
    height: number;
    objectUrl: string;
  } | null>(null);

  const [redactMode, setRedactMode] = useState<RedactMode>("pixelate");
  const [strength, setStrength] = useState(8);
  const [boxes, setBoxes] = useState<RedactBox[]>([]);
  const [draftBox, setDraftBox] = useState<RedactBox | null>(null);

  const [wmText, setWmText] = useState("");
  const [wmPosition, setWmPosition] = useState<WatermarkPosition>("tiled");
  const [wmColor, setWmColor] = useState("#ffffff");
  const [wmOpacity, setWmOpacity] = useState(32);
  const [wmSize, setWmSize] = useState(55);
  const [exportFormat, setExportFormat] = useState<"image/png" | "image/jpeg" | "image/webp">(
    "image/png",
  );

  const [busy, setBusy] = useState(false);
  const [exportInfo, setExportInfo] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);

  const modeId = useId();
  const strId = useId();
  const wmTextId = useId();
  const wmPosId = useId();
  const wmOpId = useId();
  const wmSizeId = useId();
  const fmtId = useId();

  useEffect(() => {
    return () => {
      if (loadedImg) URL.revokeObjectURL(loadedImg.objectUrl);
    };
  }, [loadedImg]);

  const handleLoadFile = async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    setBusy(true);
    setErrorMsg(null);
    setExportInfo(null);
    try {
      const next = await loadImageElement(file);
      if (loadedImg) URL.revokeObjectURL(loadedImg.objectUrl);
      setSourceFile(file);
      setLoadedImg(next);
      setBoxes([]);
      setDraftBox(null);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Could not load image.");
    } finally {
      setBusy(false);
    }
  };

  const handleSample = async () => {
    setBusy(true);
    try {
      const sample = await drawSampleDocumentFile();
      await handleLoadFile([sample]);
    } finally {
      setBusy(false);
    }
  };

  const redrawPreview = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !loadedImg) return;
    const maxPreviewW = 920;
    const ratio = loadedImg.width > maxPreviewW ? maxPreviewW / loadedImg.width : 1;
    const pw = Math.round(loadedImg.width * ratio);
    const ph = Math.round(loadedImg.height * ratio);
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const allBoxes = draftBox ? [...boxes, draftBox] : boxes;
    applyEffectsToCanvas(ctx, loadedImg.img, pw, ph, allBoxes, {
      text: wmText,
      position: wmPosition,
      color: wmColor,
      opacity: wmOpacity,
      size: wmSize,
    });

    if (draftBox) {
      ctx.save();
      ctx.strokeStyle = "#3b82f6";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.strokeRect(
        draftBox.x * pw,
        draftBox.y * ph,
        draftBox.w * pw,
        draftBox.h * ph,
      );
      ctx.restore();
    }
  }, [boxes, draftBox, loadedImg, wmColor, wmOpacity, wmPosition, wmSize, wmText]);

  useEffect(() => {
    redrawPreview();
  }, [redrawPreview]);

  const toNormalizedCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    return { x, y };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = toNormalizedCoords(e);
    dragStartRef.current = pt;
    setDraftBox({ x: pt.x, y: pt.y, w: 0.01, h: 0.01, mode: redactMode, strength });
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragStartRef.current) return;
    const pt = toNormalizedCoords(e);
    const start = dragStartRef.current;
    setDraftBox({
      x: Math.min(start.x, pt.x),
      y: Math.min(start.y, pt.y),
      w: Math.max(0.01, Math.abs(pt.x - start.x)),
      h: Math.max(0.01, Math.abs(pt.y - start.y)),
      mode: redactMode,
      strength,
    });
  };

  const onPointerUp = () => {
    if (draftBox && (draftBox.w > 0.015 || draftBox.h > 0.015)) {
      setBoxes((prev) => [...prev, draftBox]);
    }
    dragStartRef.current = null;
    setDraftBox(null);
  };

  const handleExportFullRes = async () => {
    if (!loadedImg || !sourceFile) return;
    setBusy(true);
    try {
      const full = document.createElement("canvas");
      full.width = loadedImg.width;
      full.height = loadedImg.height;
      const ctx = full.getContext("2d");
      if (!ctx) throw new Error("Canvas context unavailable.");

      applyEffectsToCanvas(ctx, loadedImg.img, loadedImg.width, loadedImg.height, boxes, {
        text: wmText,
        position: wmPosition,
        color: wmColor,
        opacity: wmOpacity,
        size: wmSize,
      });

      const blob = await canvasToBlob(full, exportFormat, 0.94);
      const outName = buildOutputFilename(sourceFile.name, exportFormat, "-protected");
      triggerDownload(blob, outName);
      setExportInfo(
        `Downloaded ${outName} (${formatBytes(blob.size)}) at ${loadedImg.width}×${loadedImg.height}px.`,
      );
    } finally {
      setBusy(false);
    }
  };

  if (!loadedImg) {
    return (
      <div className="space-y-4">
        <Dropzone
          multiple={false}
          busy={busy}
          accept=".jpg,.jpeg,.png,.webp,.heic,.heif,image/*"
          onFilesSelected={(f) => void handleLoadFile(f)}
          onTrySample={() => void handleSample()}
          label="Drop an ID, screenshot, or photo to blur or watermark"
          hint="Drag boxes directly over faces, emails, plates, or card numbers — 100% offline"
        />

        {errorMsg && (
          <div
            role="alert"
            className="rounded-xl border border-[var(--danger)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--danger)]"
          >
            {errorMsg}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-12">
      {/* Canvas Studio Area First on Mobile */}
      <div className="surface-card space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 lg:order-2 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div>
            <p className="text-sm font-bold text-[var(--text)]">
              Drag on image to hide area ({loadedImg.width}×{loadedImg.height}px)
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              Applied at full native resolution on export
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {boxes.length > 0 && (
              <>
                <button
                  type="button"
                  onClick={() => setBoxes((b) => b.slice(0, -1))}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--border)] px-3 text-xs font-semibold text-[var(--text)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Undo ({boxes.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setBoxes([])}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--border)] px-3 text-xs font-semibold text-[var(--danger)]"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear</span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => {
                URL.revokeObjectURL(loadedImg.objectUrl);
                setLoadedImg(null);
                setSourceFile(null);
                setBoxes([]);
                setExportInfo(null);
              }}
              className="inline-flex min-h-10 items-center rounded-xl border border-[var(--border)] px-3.5 text-xs font-semibold text-[var(--text)]"
            >
              Change Image
            </button>
          </div>
        </div>

        <div className="checkerboard-bg flex justify-center overflow-hidden rounded-xl border border-[var(--border)] p-2">
          <canvas
            ref={canvasRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className="max-h-[60vh] w-auto max-w-full cursor-crosshair touch-none rounded-lg"
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {exportInfo ? (
            <p role="status" className="text-xs font-semibold text-[var(--success)]">
              {exportInfo}
            </p>
          ) : (
            <span className="text-xs text-[var(--text-muted)]">
              Tip: Add watermark text on the left or drag boxes directly above.
            </span>
          )}
          <button
            type="button"
            disabled={busy}
            onClick={() => void handleExportFullRes()}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-fg)] hover:bg-[var(--brand-hover)]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Protected Image</span>
          </button>
        </div>
      </div>

      {/* Controls Sidebar */}
      <section
        aria-label="Privacy Redact & Watermark Settings"
        className="surface-card space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 lg:sticky lg:top-20 lg:order-1 lg:col-span-4"
      >
        <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--text)] sm:text-base">
          <ShieldAlert className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" />
          <span>Blur &amp; Watermark Tools</span>
        </h2>

        <div className="space-y-3.5">
          <div className="space-y-1.5">
            <label htmlFor={modeId} className="block text-xs font-semibold text-[var(--text)]">
              Drag-to-Hide Mode
            </label>
            <CustomSelect
              id={modeId}
              name="redact-mode"
              value={redactMode}
              onChange={(v) => setRedactMode(v as RedactMode)}
              options={REDACT_MODE_OPTIONS}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor={strId} className="block text-xs font-semibold text-[var(--text)]">
              Blur / Mosaic Strength ({strength})
            </label>
            <input
              id={strId}
              type="range"
              min={3}
              max={16}
              disabled={redactMode === "blackout"}
              value={strength}
              onChange={(e) => setStrength(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="space-y-3 border-t border-[var(--border)] pt-3">
            <div className="space-y-1.5">
              <label htmlFor={wmTextId} className="block text-xs font-semibold text-[var(--text)]">
                Watermark Text (optional)
              </label>
              <input
                id={wmTextId}
                type="text"
                placeholder="e.g. © PurePixelKit or DRAFT"
                value={wmText}
                onChange={(e) => setWmText(e.target.value)}
                className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2 text-sm text-[var(--text)]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor={wmPosId} className="block text-xs font-semibold text-[var(--text)]">
                Watermark Layout
              </label>
              <CustomSelect
                id={wmPosId}
                name="watermark-layout"
                value={wmPosition}
                onChange={(v) => setWmPosition(v as WatermarkPosition)}
                options={WATERMARK_POS_OPTIONS}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor={wmOpId} className="block text-xs font-semibold text-[var(--text)]">
                Opacity ({wmOpacity}%) &amp; Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  aria-label="Watermark text color"
                  value={wmColor}
                  onChange={(e) => setWmColor(e.target.value)}
                  className="h-10 w-11 shrink-0 cursor-pointer rounded-lg border border-[var(--border)] bg-transparent p-0.5"
                />
                <input
                  id={wmOpId}
                  type="range"
                  min={10}
                  max={90}
                  value={wmOpacity}
                  onChange={(e) => setWmOpacity(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor={wmSizeId} className="block text-xs font-semibold text-[var(--text)]">
                Text Scale ({wmSize}%)
              </label>
              <input
                id={wmSizeId}
                type="range"
                min={25}
                max={100}
                value={wmSize}
                onChange={(e) => setWmSize(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          <div className="space-y-1.5 border-t border-[var(--border)] pt-3">
            <label htmlFor={fmtId} className="block text-xs font-semibold text-[var(--text)]">
              Export Format
            </label>
            <CustomSelect
              id={fmtId}
              name="redact-export-format"
              value={exportFormat}
              onChange={(v) => setExportFormat(v as "image/png" | "image/jpeg" | "image/webp")}
              options={RESIZE_FORMAT_OPTIONS}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

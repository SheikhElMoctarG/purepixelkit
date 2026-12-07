"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Archive, Calculator, Circle, Download, Grid, Sparkles } from "lucide-react";
import {
  buildOutputFilename,
  canvasToBlob,
  createZipArchive,
  generateSampleImageFile,
  loadImageElement,
} from "@/lib/image-engine";
import { triggerDownload } from "@/lib/download";
import { CIRCLE_BG_OPTIONS, CROP_GRID_OPTIONS } from "@/lib/select-options";
import { CustomSelect } from "./CustomSelect";
import { Dropzone } from "./Dropzone";
import { ToolTabs } from "./ToolTabs";

export type CropSplitTabId = "circle" | "grid" | "ratio";

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

const RATIO_PRESETS = [
  { label: "16:9 HD", w: 1920, h: 1080 },
  { label: "4:5 IG Portrait", w: 1080, h: 1350 },
  { label: "1:1 Square", w: 1080, h: 1080 },
  { label: "9:16 Reels", w: 1080, h: 1920 },
  { label: "Open Graph", w: 1200, h: 630 },
  { label: "4:3 Slide", w: 1600, h: 1200 },
];

export function CropSplitWorkbench({
  initialTab = "circle",
}: {
  initialTab?: CropSplitTabId;
}) {
  const [activeTab, setActiveTab] = useState<CropSplitTabId>(initialTab);

  // Circle Cropper state
  const [circleFile, setCircleFile] = useState<File | null>(null);
  const [circleImg, setCircleImg] = useState<{
    img: HTMLImageElement;
    width: number;
    height: number;
    objectUrl: string;
  } | null>(null);
  const [zoom, setZoom] = useState(1.0);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [circleSize, setCircleSize] = useState(800);
  const [ringWidth, setRingWidth] = useState(0);
  const [ringColor, setRingColor] = useState("#2563eb");
  const [circleBg, setCircleBg] = useState("transparent");
  const circleCanvasRef = useRef<HTMLCanvasElement>(null);

  // Grid Splitter state
  const [gridPreset, setGridPreset] = useState<"3x3" | "3x2" | "3x1">("3x3");
  const [gridSourceFile, setGridSourceFile] = useState<File | null>(null);
  const [gridTiles, setGridTiles] = useState<
    { index: number; name: string; blob: Blob; previewUrl: string }[]
  >([]);
  const gridTilesRef = useRef(gridTiles);
  const [gridBusy, setGridBusy] = useState(false);

  // Aspect Ratio Calculator state
  const [ratioW, setRatioW] = useState(1920);
  const [ratioH, setRatioH] = useState(1080);
  const [targetW, setTargetW] = useState(1280);
  const [targetH, setTargetH] = useState(720);

  const zoomId = useId();
  const oxId = useId();
  const oyId = useId();
  const bgId = useId();
  const ringId = useId();
  const gridId = useId();
  const rwId = useId();
  const rhId = useId();
  const twId = useId();
  const thId = useId();

  useEffect(() => {
    gridTilesRef.current = gridTiles;
  }, [gridTiles]);

  useEffect(() => {
    return () => {
      if (circleImg) URL.revokeObjectURL(circleImg.objectUrl);
      for (const t of gridTilesRef.current) URL.revokeObjectURL(t.previewUrl);
    };
  }, [circleImg]);

  const drawCircleCanvas = useCallback(
    (target: HTMLCanvasElement, sizePx: number) => {
      if (!circleImg) return;
      target.width = sizePx;
      target.height = sizePx;
      const ctx = target.getContext("2d");
      if (!ctx) return;

      ctx.clearRect(0, 0, sizePx, sizePx);
      if (circleBg !== "transparent") {
        ctx.fillStyle = circleBg;
        ctx.fillRect(0, 0, sizePx, sizePx);
      }

      const r = sizePx / 2;
      ctx.save();
      ctx.beginPath();
      ctx.arc(r, r, Math.max(4, r - (ringWidth * sizePx) / 800), 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();

      const minDim = Math.min(circleImg.width, circleImg.height);
      const scale = (sizePx / minDim) * zoom;
      const drawW = circleImg.width * scale;
      const drawH = circleImg.height * scale;
      const dx = (sizePx - drawW) / 2 + (offsetX / 100) * (sizePx * 0.45);
      const dy = (sizePx - drawH) / 2 + (offsetY / 100) * (sizePx * 0.45);
      ctx.drawImage(circleImg.img, dx, dy, drawW, drawH);
      ctx.restore();

      if (ringWidth > 0) {
        const scaledRing = (ringWidth * sizePx) / 800;
        ctx.beginPath();
        ctx.arc(r, r, r - scaledRing / 2, 0, Math.PI * 2);
        ctx.strokeStyle = ringColor;
        ctx.lineWidth = scaledRing;
        ctx.stroke();
      }
    },
    [circleBg, circleImg, offsetX, offsetY, ringColor, ringWidth, zoom],
  );

  useEffect(() => {
    if (circleCanvasRef.current && circleImg) {
      drawCircleCanvas(circleCanvasRef.current, 420);
    }
  }, [circleImg, drawCircleCanvas]);

  const handleLoadCircle = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    const loaded = await loadImageElement(f);
    if (circleImg) URL.revokeObjectURL(circleImg.objectUrl);
    setCircleFile(f);
    setCircleImg(loaded);
    setZoom(1);
    setOffsetX(0);
    setOffsetY(0);
  };

  const handleSampleCircle = async () => {
    const sample = await generateSampleImageFile("avatar-sample.png", 900, 900);
    await handleLoadCircle([sample]);
  };

  const handleDownloadCircle = async (mime: "image/png" | "image/webp") => {
    if (!circleImg || !circleFile) return;
    const out = document.createElement("canvas");
    drawCircleCanvas(out, circleSize);
    const blob = await canvasToBlob(out, mime, 0.94);
    triggerDownload(blob, buildOutputFilename(circleFile.name, mime, "-circle"));
  };

  const runGridSplit = useCallback(async (file: File, preset: "3x3" | "3x2" | "3x1") => {
    setGridBusy(true);
    try {
      setGridSourceFile(file);
      const cols = 3;
      const rows = preset === "3x3" ? 3 : preset === "3x2" ? 2 : 1;
      const loaded = await loadImageElement(file);
      try {
        const targetAspect = cols / rows;
        const srcAspect = loaded.width / loaded.height;
        let cropW = loaded.width;
        let cropH = loaded.height;
        if (srcAspect > targetAspect) {
          cropW = Math.round(loaded.height * targetAspect);
        } else {
          cropH = Math.round(loaded.width / targetAspect);
        }
        const sx0 = Math.round((loaded.width - cropW) / 2);
        const sy0 = Math.round((loaded.height - cropH) / 2);
        const tileW = Math.floor(cropW / cols);
        const tileH = Math.floor(cropH / rows);

        for (const t of gridTilesRef.current) URL.revokeObjectURL(t.previewUrl);
        const nextTiles: { index: number; name: string; blob: Blob; previewUrl: string }[] = [];

        let tileNumber = 1;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const tileCanvas = document.createElement("canvas");
            tileCanvas.width = tileW;
            tileCanvas.height = tileH;
            const ctx = tileCanvas.getContext("2d")!;
            ctx.drawImage(
              loaded.img,
              sx0 + c * tileW,
              sy0 + r * tileH,
              tileW,
              tileH,
              0,
              0,
              tileW,
              tileH,
            );
            const blob = await canvasToBlob(tileCanvas, "image/png");
            nextTiles.push({
              index: tileNumber,
              name: buildOutputFilename(
                file.name,
                "image/png",
                `-tile-${String(tileNumber).padStart(2, "0")}`,
              ),
              blob,
              previewUrl: URL.createObjectURL(blob),
            });
            tileNumber++;
          }
        }
        setGridTiles(nextTiles);
      } finally {
        URL.revokeObjectURL(loaded.objectUrl);
      }
    } finally {
      setGridBusy(false);
    }
  }, []);

  const handleSampleGrid = async () => {
    const sample = await generateSampleImageFile("instagram-panorama.png", 1500, 1500);
    await runGridSplit(sample, gridPreset);
  };

  const divisor = gcd(ratioW, ratioH);
  const simpW = Math.max(1, Math.round(ratioW / divisor));
  const simpH = Math.max(1, Math.round(ratioH / divisor));
  const decimalRatio = ratioH > 0 ? (ratioW / ratioH).toFixed(2) : "1.00";

  const handleRatioWChange = (w: number) => {
    const safe = Math.max(1, w);
    setRatioW(safe);
    setTargetW(safe);
    setTargetH(ratioH);
  };

  const handleRatioHChange = (h: number) => {
    const safe = Math.max(1, h);
    setRatioH(safe);
    setTargetW(ratioW);
    setTargetH(safe);
  };

  const handleTargetWChange = (w: number) => {
    const safe = Math.max(1, w);
    setTargetW(safe);
    setTargetH(Math.max(1, Math.round((safe * ratioH) / Math.max(1, ratioW))));
  };

  const handleTargetHChange = (h: number) => {
    const safe = Math.max(1, h);
    setTargetH(safe);
    setTargetW(Math.max(1, Math.round((safe * ratioW) / Math.max(1, ratioH))));
  };

  return (
    <div className="space-y-6">
      <ToolTabs<CropSplitTabId>
        ariaLabel="Crop, grid split, and aspect ratio tools"
        activeId={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: "circle", label: "Circle Avatar", icon: <Circle className="h-4 w-4" aria-hidden="true" /> },
          { id: "grid", label: "IG Grid Splitter", icon: <Grid className="h-4 w-4" aria-hidden="true" /> },
          { id: "ratio", label: "Aspect Ratio", icon: <Calculator className="h-4 w-4" aria-hidden="true" /> },
        ]}
      />

      {/* PANEL 1: Circle Cropper */}
      <div role="tabpanel" aria-labelledby="tab-circle" hidden={activeTab !== "circle"} className="space-y-4">
        {!circleImg ? (
          <Dropzone
            multiple={false}
            accept=".jpg,.jpeg,.png,.webp,.heic,.heif,image/*"
            onFilesSelected={(f) => void handleLoadCircle(f)}
            onTrySample={() => void handleSampleCircle()}
            label="Drop a headshot or logo to crop into a circle"
            hint="Exports transparent circular PNG or WebP avatars locally in your browser"
          />
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-12">
            {/* Live Circle Preview First on Mobile */}
            <div className="surface-card flex flex-col items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 lg:order-2 lg:col-span-7">
              <div className="checkerboard-bg rounded-2xl border border-[var(--border)] p-4">
                <canvas ref={circleCanvasRef} className="h-56 w-56 rounded-xl sm:h-72 sm:w-72" />
              </div>
              <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center">
                <button
                  type="button"
                  onClick={() => void handleDownloadCircle("image/png")}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-fg)] hover:bg-[var(--brand-hover)]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download PNG ({circleSize}px)</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleDownloadCircle("image/webp")}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] hover:border-[var(--brand)]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download WebP</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    URL.revokeObjectURL(circleImg.objectUrl);
                    setCircleImg(null);
                    setCircleFile(null);
                  }}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--border)] px-4 text-xs font-semibold text-[var(--text)]"
                >
                  Change Photo
                </button>
              </div>
            </div>

            {/* Circle Controls Sidebar */}
            <section className="surface-card space-y-3.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 lg:sticky lg:top-20 lg:order-1 lg:col-span-5">
              <h2 className="text-sm font-bold text-[var(--text)] sm:text-base">Circle Crop Controls</h2>

              <div>
                <label htmlFor={zoomId} className="block text-xs font-semibold text-[var(--text)]">
                  Zoom ({zoom.toFixed(2)}×)
                </label>
                <input
                  id={zoomId}
                  type="range"
                  min={0.7}
                  max={2.5}
                  step={0.05}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor={oxId} className="block text-xs font-semibold text-[var(--text)]">
                    Pan X ({offsetX}%)
                  </label>
                  <input
                    id={oxId}
                    type="range"
                    min={-80}
                    max={80}
                    value={offsetX}
                    onChange={(e) => setOffsetX(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label htmlFor={oyId} className="block text-xs font-semibold text-[var(--text)]">
                    Pan Y ({offsetY}%)
                  </label>
                  <input
                    id={oyId}
                    type="range"
                    min={-80}
                    max={80}
                    value={offsetY}
                    onChange={(e) => setOffsetY(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor={bgId} className="block text-xs font-semibold text-[var(--text)]">
                  Corner Matting
                </label>
                <CustomSelect
                  id={bgId}
                  name="circle-crop-bg"
                  value={circleBg}
                  onChange={setCircleBg}
                  options={CIRCLE_BG_OPTIONS}
                />
              </div>

              <div>
                <label htmlFor={ringId} className="block text-xs font-semibold text-[var(--text)]">
                  Border Ring ({ringWidth}px) &amp; Color
                </label>
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="color"
                    aria-label="Circle border ring color"
                    value={ringColor}
                    onChange={(e) => setRingColor(e.target.value)}
                    className="h-10 w-11 shrink-0 cursor-pointer rounded-lg border border-[var(--border)] bg-transparent p-0.5"
                  />
                  <input
                    id={ringId}
                    type="range"
                    min={0}
                    max={32}
                    value={ringWidth}
                    onChange={(e) => setRingWidth(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-semibold text-[var(--text)]">Export Square Size</span>
                <div className="grid grid-cols-3 gap-1.5">
                  {[512, 800, 1200].map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={circleSize === s}
                      onClick={() => setCircleSize(s)}
                      className={`min-h-10 rounded-xl border text-xs font-semibold ${
                        circleSize === s
                          ? "border-[var(--brand)] bg-[var(--accent-soft)] text-[var(--brand)]"
                          : "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text)]"
                      }`}
                    >
                      {s}px
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}
      </div>

      {/* PANEL 2: Instagram Grid Splitter */}
      <div role="tabpanel" aria-labelledby="tab-grid" hidden={activeTab !== "grid"} className="space-y-4">
        {gridTiles.length === 0 && (
          <Dropzone
            multiple={false}
            busy={gridBusy}
            accept=".jpg,.jpeg,.png,.webp,.heic,.heif,image/*"
            onFilesSelected={(f) => f[0] && void runGridSplit(f[0], gridPreset)}
            onTrySample={() => void handleSampleGrid()}
            label="Drop an image to slice into a 3×3, 3×2, or 3×1 grid"
            hint="Zero quality loss — slices locally and packages tiles into a single ZIP"
          />
        )}

        <section className="surface-card flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
          <div className="space-y-0.5">
            <h2 className="text-sm font-bold text-[var(--text)] sm:text-base">Grid Layout</h2>
            <p className="text-xs text-[var(--text-muted)]">
              Changes re-slice automatically when a photo is loaded.
            </p>
          </div>
          <div className="w-full sm:w-72">
            <label htmlFor={gridId} className="visually-hidden">
              Grid split preset
            </label>
            <CustomSelect
              id={gridId}
              name="grid-split-preset"
              value={gridPreset}
              onChange={(v) => {
                const next = v as "3x3" | "3x2" | "3x1";
                setGridPreset(next);
                if (gridSourceFile) void runGridSplit(gridSourceFile, next);
              }}
              options={CROP_GRID_OPTIONS}
            />
          </div>
        </section>

        {gridTiles.length > 0 && (
          <div className="surface-card space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-[var(--text)]">
                  Generated {gridTiles.length} Grid Tiles
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  Post order on Instagram: upload #{gridTiles.length} down to #1 so #1 sits top-left.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    for (const t of gridTiles) URL.revokeObjectURL(t.previewUrl);
                    setGridTiles([]);
                    setGridSourceFile(null);
                  }}
                  className="inline-flex min-h-10 items-center rounded-xl border border-[var(--border)] px-3.5 text-xs font-semibold text-[var(--text)]"
                >
                  New Image
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    const zip = await createZipArchive(gridTiles.map((t) => ({ name: t.name, blob: t.blob })));
                    triggerDownload(zip, `instagram-grid-${gridPreset}.zip`);
                  }}
                  className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-[var(--brand-fg)] hover:bg-[var(--brand-hover)]"
                >
                  <Archive className="h-4 w-4" aria-hidden="true" />
                  <span>Download All (ZIP)</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {gridTiles.map((tile) => (
                <div
                  key={tile.name}
                  className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={tile.previewUrl} alt={tile.name} className="aspect-square w-full object-cover" />
                  <div className="flex items-center justify-between px-2 py-1.5 text-[11px]">
                    <span className="font-mono font-bold text-[var(--brand)]">
                      #{tile.index}
                    </span>
                    <button
                      type="button"
                      onClick={() => triggerDownload(tile.blob, tile.name)}
                      className="min-h-8 px-1.5 font-semibold text-[var(--text)] hover:text-[var(--brand)]"
                    >
                      Save
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* PANEL 3: Aspect Ratio Calculator */}
      <div role="tabpanel" aria-labelledby="tab-ratio" hidden={activeTab !== "ratio"} className="space-y-4">
        <div className="surface-card space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
          <div className="flex flex-nowrap gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible sm:pb-0">
            {RATIO_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setRatioW(p.w);
                  setRatioH(p.h);
                  setTargetW(p.w);
                  setTargetH(p.h);
                }}
                className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 text-xs font-semibold text-[var(--text)] hover:border-[var(--brand)]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[var(--brand)]" aria-hidden="true" />
                <span>{p.label}</span>
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
              <h2 className="text-sm font-bold text-[var(--text)]">Source Dimensions</h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor={rwId} className="block text-xs font-semibold text-[var(--text)]">
                    Width (px)
                  </label>
                  <input
                    id={rwId}
                    type="number"
                    min={1}
                    value={ratioW}
                    onChange={(e) => handleRatioWChange(Number(e.target.value))}
                    className="mt-1 min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--text)]"
                  />
                </div>
                <div>
                  <label htmlFor={rhId} className="block text-xs font-semibold text-[var(--text)]">
                    Height (px)
                  </label>
                  <input
                    id={rhId}
                    type="number"
                    min={1}
                    value={ratioH}
                    onChange={(e) => handleRatioHChange(Number(e.target.value))}
                    className="mt-1 min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--text)]"
                  />
                </div>
              </div>
              <div className="rounded-lg bg-[var(--surface)] px-3 py-2 text-xs text-[var(--text-muted)]">
                Simplified Ratio:{" "}
                <strong className="font-mono text-sm text-[var(--brand)]">
                  {simpW}:{simpH}
                </strong>{" "}
                · Decimal: <strong className="font-mono text-[var(--text)]">{decimalRatio}:1</strong>
              </div>
            </div>

            <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
              <h2 className="text-sm font-bold text-[var(--text)]">
                Proportional Resize Target ({simpW}:{simpH} Locked)
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor={twId} className="block text-xs font-semibold text-[var(--text)]">
                    Target Width (px)
                  </label>
                  <input
                    id={twId}
                    type="number"
                    min={1}
                    value={targetW}
                    onChange={(e) => handleTargetWChange(Number(e.target.value))}
                    className="mt-1 min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--text)]"
                  />
                </div>
                <div>
                  <label htmlFor={thId} className="block text-xs font-semibold text-[var(--text)]">
                    Target Height (px)
                  </label>
                  <input
                    id={thId}
                    type="number"
                    min={1}
                    value={targetH}
                    onChange={(e) => handleTargetHChange(Number(e.target.value))}
                    className="mt-1 min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--text)]"
                  />
                </div>
              </div>
              <div className="rounded-lg bg-[var(--surface)] px-3 py-2 font-mono text-xs text-[var(--text)]">
                CSS snippet: <code>aspect-ratio: {simpW} / {simpH};</code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

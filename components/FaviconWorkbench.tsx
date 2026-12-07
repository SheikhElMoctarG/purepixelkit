"use client";

import { useEffect, useId, useState } from "react";
import { Archive, Check, Copy, Sparkles } from "lucide-react";
import { canvasToBlob, createZipArchive, loadImageElement } from "@/lib/image-engine";
import { generateMultiSizeIco } from "@/lib/ico-encoder";
import { triggerDownload } from "@/lib/download";
import { Dropzone } from "./Dropzone";

interface GeneratedIcon {
  name: string;
  size: number;
  url: string;
  blob: Blob;
}

const ICON_SPECS = [
  { name: "favicon-16x16.png", size: 16 },
  { name: "favicon-32x32.png", size: 32 },
  { name: "favicon-48x48.png", size: 48 },
  { name: "apple-touch-icon.png", size: 180 },
  { name: "android-chrome-192x192.png", size: 192 },
  { name: "android-chrome-512x512.png", size: 512 },
];

export function FaviconWorkbench() {
  const [siteName, setSiteName] = useState("MyBrand");
  const [initials, setInitials] = useState("MB");
  const [bgColor, setBgColor] = useState("#1d4ed8");
  const [textColor, setTextColor] = useState("#ffffff");
  const [radius, setRadius] = useState(22);
  const [icons, setIcons] = useState<GeneratedIcon[]>([]);
  const [icoBlob, setIcoBlob] = useState<Blob | null>(null);
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);

  const nameId = useId();
  const initialsId = useId();
  const bgId = useId();
  const fgId = useId();
  const radiusId = useId();

  const buildFromImageElement = async (img: HTMLImageElement) => {
    setBusy(true);
    try {
      const nextIcons: GeneratedIcon[] = [];
      for (const spec of ICON_SPECS) {
        const canvas = document.createElement("canvas");
        canvas.width = spec.size;
        canvas.height = spec.size;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas unavailable");
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, 0, 0, spec.size, spec.size);
        const blob = await canvasToBlob(canvas, "image/png");
        nextIcons.push({
          name: spec.name,
          size: spec.size,
          url: URL.createObjectURL(blob),
          blob,
        });
      }
      const ico = await generateMultiSizeIco(img, [16, 32, 48]);
      setIcons((prev) => {
        prev.forEach((p) => URL.revokeObjectURL(p.url));
        return nextIcons;
      });
      setIcoBlob(ico);
    } finally {
      setBusy(false);
    }
  };

  const generateTextLogo = async () => {
    const size = 512;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const r = (radius / 100) * (size / 2);
    ctx.fillStyle = bgColor;
    ctx.beginPath();
    ctx.roundRect(0, 0, size, size, r);
    ctx.fill();

    ctx.fillStyle = textColor;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `800 ${initials.length > 2 ? 180 : 240}px system-ui, sans-serif`;
    ctx.fillText(initials.slice(0, 3).toUpperCase() || "P", size / 2, size / 2 + 12);

    const blob = await canvasToBlob(canvas, "image/png");
    const { img, objectUrl } = await loadImageElement(blob);
    try {
      await buildFromImageElement(img);
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  };

  useEffect(() => {
    void generateTextLogo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleUpload = async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    const { img, objectUrl } = await loadImageElement(file, 2);
    try {
      await buildFromImageElement(img);
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  };

  const manifestJson = JSON.stringify(
    {
      name: siteName || "PurePixelKit App",
      short_name: siteName || "App",
      icons: [
        { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
        { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
      ],
      theme_color: bgColor,
      background_color: "#ffffff",
      display: "standalone",
    },
    null,
    2,
  );

  const headSnippet = `<link rel="icon" href="/favicon.ico" sizes="any">\n<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">\n<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n<link rel="manifest" href="/site.webmanifest">`;

  const handleDownloadPack = async () => {
    if (!icoBlob || icons.length === 0) return;
    const items = [
      { name: "favicon.ico", blob: icoBlob },
      ...icons.map((i) => ({ name: i.name, blob: i.blob })),
      { name: "site.webmanifest", blob: new Blob([manifestJson], { type: "application/manifest+json" }) },
    ];
    const zip = await createZipArchive(items);
    triggerDownload(zip, "favicon-pack.zip");
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(headSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="surface-card space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="text-base font-bold text-[var(--text)]">
            Option A: Quick Monogram Icon Builder
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor={nameId} className="block text-xs font-semibold text-[var(--text)]">
                App / Site Name
              </label>
              <input
                id={nameId}
                type="text"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor={initialsId} className="block text-xs font-semibold text-[var(--text)]">
                Letters / Emoji (max 3)
              </label>
              <input
                id={initialsId}
                type="text"
                maxLength={3}
                value={initials}
                onChange={(e) => setInitials(e.target.value)}
                className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor={bgId} className="block text-xs font-semibold text-[var(--text)]">
                Background Color
              </label>
              <input
                id={bgId}
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="h-10 w-full cursor-pointer rounded-xl border border-[var(--border)] bg-transparent p-1"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor={fgId} className="block text-xs font-semibold text-[var(--text)]">
                Text Color
              </label>
              <input
                id={fgId}
                type="color"
                value={textColor}
                onChange={(e) => setTextColor(e.target.value)}
                className="h-10 w-full cursor-pointer rounded-xl border border-[var(--border)] bg-transparent p-1"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor={radiusId} className="block text-xs font-semibold text-[var(--text)]">
              Corner Rounding ({radius}%)
            </label>
            <input
              id={radiusId}
              type="range"
              min={0}
              max={100}
              value={radius}
              onChange={(e) => setRadius(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <button
            type="button"
            disabled={busy}
            onClick={() => void generateTextLogo()}
            className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[var(--accent-soft)] px-4 py-2 text-sm font-semibold text-[var(--brand)] hover:opacity-90"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Update Monogram Pack</span>
          </button>
        </section>

        <div>
          <Dropzone
            multiple={false}
            busy={busy}
            onFilesSelected={(f) => void handleUpload(f)}
            label="Option B: Upload Your Own Logo (PNG / SVG / WebP)"
            hint="Square artwork works best; generates 16px–512px PNG + multi-size favicon.ico"
          />
        </div>
      </div>

      {icons.length > 0 && (
        <section className="surface-card space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[var(--text)]">Generated Favicon Bundle</h2>
              <p className="text-xs text-[var(--text-muted)]">
                Includes multi-size `favicon.ico` (16/32/48px), Apple Touch 180px, Android 192 & 512px, and `site.webmanifest`.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void handleDownloadPack()}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-fg)] hover:bg-[var(--brand-hover)]"
            >
              <Archive className="h-4 w-4" aria-hidden="true" />
              <span>Download Complete Pack (.zip)</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {icons.map((icon) => (
              <div
                key={icon.name}
                className="flex flex-col items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-center"
              >
                <div className="checkerboard-bg grid h-16 w-16 place-items-center rounded-lg border border-[var(--border)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={icon.url}
                    alt={`${icon.size}x${icon.size} icon preview`}
                    width={Math.min(48, icon.size)}
                    height={Math.min(48, icon.size)}
                  />
                </div>
                <span className="font-mono text-[11px] font-semibold text-[var(--text)]">
                  {icon.size}×{icon.size}
                </span>
                <span className="w-full truncate text-[11px] text-[var(--text-muted)]">
                  {icon.name}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                HTML &lt;head&gt; Tags
              </h3>
              <button
                type="button"
                onClick={() => void handleCopy()}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-1 text-xs font-medium text-[var(--text)] hover:border-[var(--brand)]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[var(--success)]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? "Copied!" : "Copy HTML"}</span>
              </button>
            </div>
            <pre
              tabIndex={0}
              className="overflow-x-auto rounded-xl border border-[var(--border)] bg-slate-950 p-4 font-mono text-xs text-slate-100"
            >
              <code>{headSnippet}</code>
            </pre>
          </div>
        </section>
      )}
    </div>
  );
}

"use client";

import { useId, useState } from "react";
import { Check, Code2, Copy, Download, FileCode2, Sparkles } from "lucide-react";
import { formatBytes, generateSampleImageFile } from "@/lib/image-engine";
import { triggerDownload } from "@/lib/download";
import { Dropzone } from "./Dropzone";
import { ToolTabs } from "./ToolTabs";

export type SvgBase64TabId = "svg" | "base64";

const SAMPLE_SVG = `<?xml version="1.0" encoding="utf-8"?>
<!-- Generator: Vector Studio 2.0 -->
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" viewBox="0 0 120 120" width="120" height="120">
  <metadata>Copyright Example Studio</metadata>
  <defs></defs>
  <g inkscape:label="Layer 1">
    <rect x="10.00000" y="10.00000" width="100.0000" height="100.0000" rx="22.0000" fill="#2563eb"/>
    <path d="M 38.000 62.000 L 54.000 78.000 L 84.000 44.000" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</svg>`;

function optimizeSvgMarkup(
  raw: string,
  options: {
    stripMetadata: boolean;
    roundDecimals: boolean;
    precision: number;
    useCurrentColor: boolean;
  },
): string {
  let out = raw.trim();
  if (!out) return "";

  if (options.stripMetadata) {
    out = out
      .replace(/<\?xml[\s\S]*?\?>/gi, "")
      .replace(/<!DOCTYPE[\s\S]*?>/gi, "")
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<metadata[\s\S]*?<\/metadata>/gi, "")
      .replace(/<title[\s\S]*?<\/title>/gi, "")
      .replace(/<desc[\s\S]*?<\/desc>/gi, "")
      .replace(/\s+(?:xmlns:)?(?:inkscape|sodipodi|sketch|illustrator):[a-zA-Z0-9_-]+="[^"]*"/g, "")
      .replace(/<defs>\s*<\/defs>/gi, "");
  }

  if (options.useCurrentColor) {
    out = out
      .replace(/\sfill="(?!none\b|currentColor\b)[^"]+"/gi, ' fill="currentColor"')
      .replace(/\sstroke="(?!none\b|currentColor\b)[^"]+"/gi, ' stroke="currentColor"');
  }

  if (options.roundDecimals) {
    out = out.replace(/(-?\d+)\.(\d{2,})/g, (_, whole: string, frac: string) => {
      const rounded = Number(`${whole}.${frac}`).toFixed(options.precision);
      return rounded.replace(/\.?0+$/, "");
    });
  }

  // Remove empty group wrappers & tighten whitespace safely
  out = out
    .replace(/<g\s*>\s*<\/g>/gi, "")
    .replace(/>\s+</g, "><")
    .replace(/\s{2,}/g, " ")
    .trim();

  return out;
}

export function SvgBase64Workbench({
  initialTab = "svg",
}: {
  initialTab?: SvgBase64TabId;
}) {
  const [activeTab, setActiveTab] = useState<SvgBase64TabId>(initialTab);

  // SVG Optimizer state
  const [rawSvg, setRawSvg] = useState(SAMPLE_SVG);
  const [stripMetadata, setStripMetadata] = useState(true);
  const [roundDecimals, setRoundDecimals] = useState(true);
  const [precision, setPrecision] = useState(2);
  const [useCurrentColor, setUseCurrentColor] = useState(false);
  const [copiedSvg, setCopiedSvg] = useState(false);

  // Base64 state
  const [dataUri, setDataUri] = useState("");
  const [fileName, setFileName] = useState("image.png");
  const [fileMime, setFileMime] = useState("image/png");
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [decodeInput, setDecodeInput] = useState("");

  const svgInputId = useId();
  const precId = useId();
  const decodeId = useId();

  const optimizedSvg = optimizeSvgMarkup(rawSvg, {
    stripMetadata,
    roundDecimals,
    precision,
    useCurrentColor,
  });

  const rawBytes = new Blob([rawSvg]).size;
  const optBytes = new Blob([optimizedSvg]).size;
  const savedPct = rawBytes > 0 ? Math.max(0, Math.round(((rawBytes - optBytes) / rawBytes) * 100)) : 0;

  const isSvgValid = /^<svg[\s>]/i.test(optimizedSvg) || optimizedSvg.includes("<svg");
  const svgPreviewUri = isSvgValid
    ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(optimizedSvg)}`
    : null;

  const copyText = async (key: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 1500);
  };

  const handleSvgFile = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    const text = await f.text();
    setRawSvg(text);
  };

  const handleImageToBase64 = (files: File[]) => {
    const f = files[0];
    if (!f) return;
    setFileName(f.name);
    setFileMime(f.type || "image/png");
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setDataUri(reader.result);
      }
    };
    reader.readAsDataURL(f);
  };

  const handleSampleBase64 = async () => {
    const sample = await generateSampleImageFile("sample-icon.png", 320, 320);
    handleImageToBase64([sample]);
  };

  const rawBase64Only = dataUri.includes(",") ? dataUri.split(",")[1] : dataUri;

  // Base64 Decoder normalized Data URI
  const normalizedDecodeUri = (() => {
    const trimmed = decodeInput.trim();
    if (!trimmed) return "";
    if (trimmed.startsWith("data:image/")) return trimmed;
    if (trimmed.startsWith("PHN2Zy")) return `data:image/svg+xml;base64,${trimmed}`;
    if (trimmed.startsWith("/9j/")) return `data:image/jpeg;base64,${trimmed}`;
    if (trimmed.startsWith("UklGR")) return `data:image/webp;base64,${trimmed}`;
    return `data:image/png;base64,${trimmed}`;
  })();

  return (
    <div className="space-y-6">
      <ToolTabs<SvgBase64TabId>
        ariaLabel="SVG and Base64 developer tools"
        activeId={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: "svg", label: "SVG Optimizer & Cleaner", icon: <FileCode2 className="h-4 w-4" aria-hidden="true" /> },
          { id: "base64", label: "Image ↔ Base64 / Data URI", icon: <Code2 className="h-4 w-4" aria-hidden="true" /> },
        ]}
      />

      {/* PANEL 1: SVG Optimizer */}
      <div role="tabpanel" aria-labelledby="tab-svg" hidden={activeTab !== "svg"} className="space-y-6">
        <Dropzone
          multiple={false}
          accept=".svg,image/svg+xml"
          onFilesSelected={(f) => void handleSvgFile(f)}
          label="Drop an .SVG file or edit raw SVG markup directly below"
          hint="Strips editor bloat, XML prologs, metadata comments, and trims coordinate decimals locally"
        />

        <section className="surface-card space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[var(--text)]">
              <input
                type="checkbox"
                checked={stripMetadata}
                onChange={(e) => setStripMetadata(e.target.checked)}
                className="h-4 w-4"
              />
              <span>Strip XML, Comments &amp; Metadata</span>
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[var(--text)]">
              <input
                type="checkbox"
                checked={roundDecimals}
                onChange={(e) => setRoundDecimals(e.target.checked)}
                className="h-4 w-4"
              />
              <span>Trim Coordinate Decimals</span>
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[var(--text)]">
              <input
                type="checkbox"
                checked={useCurrentColor}
                onChange={(e) => setUseCurrentColor(e.target.checked)}
                className="h-4 w-4"
              />
              <span>Replace Fills with currentColor</span>
            </label>

            {roundDecimals && (
              <div className="flex items-center gap-2">
                <label htmlFor={precId} className="text-xs font-semibold text-[var(--text-muted)]">
                  Precision:
                </label>
                <select
                  id={precId}
                  value={precision}
                  onChange={(e) => setPrecision(Number(e.target.value))}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-2 py-1 text-xs font-semibold text-[var(--text)]"
                >
                  <option value={1}>1 decimal</option>
                  <option value={2}>2 decimals</option>
                  <option value={3}>3 decimals</option>
                </select>
              </div>
            )}
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor={svgInputId} className="block text-xs font-semibold text-[var(--text)]">
                Raw SVG Input ({formatBytes(rawBytes)})
              </label>
              <textarea
                id={svgInputId}
                rows={10}
                value={rawSvg}
                onChange={(e) => setRawSvg(e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-3 font-mono text-xs text-[var(--text)]"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[var(--text)]">
                  Clean SVG Output ({formatBytes(optBytes)}{" "}
                  <strong className="text-[var(--success)]">-{savedPct}%</strong>)
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={async () => {
                      await navigator.clipboard.writeText(optimizedSvg);
                      setCopiedSvg(true);
                      setTimeout(() => setCopiedSvg(false), 1500);
                    }}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--border)] px-3 text-xs font-semibold text-[var(--text)]"
                  >
                    {copiedSvg ? (
                      <Check className="h-3.5 w-3.5 text-[var(--success)]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedSvg ? "Copied" : "Copy SVG"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      triggerDownload(
                        new Blob([optimizedSvg], { type: "image/svg+xml" }),
                        "optimized.svg",
                      )
                    }
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-[var(--brand)] px-3.5 text-xs font-semibold text-[var(--brand-fg)]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Save .svg</span>
                  </button>
                </div>
              </div>
              <textarea
                readOnly
                aria-label="Optimized SVG code"
                rows={10}
                value={optimizedSvg}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-3 font-mono text-xs text-[var(--text)]"
              />
            </div>
          </div>

          {svgPreviewUri && (
            <div className="flex items-center gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
              <div className="checkerboard-bg grid h-20 w-20 shrink-0 place-items-center rounded-xl border border-[var(--border)] p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={svgPreviewUri} alt="Optimized SVG preview" className="max-h-full max-w-full" />
              </div>
              <div className="text-xs text-[var(--text-muted)]">
                <p className="font-bold text-[var(--text)]">Live Rendered Vector Preview</p>
                <p>
                  Reduced payload from {formatBytes(rawBytes)} to {formatBytes(optBytes)} (
                  {savedPct}% smaller).
                </p>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* PANEL 2: Image <-> Base64 */}
      <div role="tabpanel" aria-labelledby="tab-base64" hidden={activeTab !== "base64"} className="space-y-6">
        <Dropzone
          multiple={false}
          accept="image/*"
          onFilesSelected={handleImageToBase64}
          onTrySample={() => void handleSampleBase64()}
          label="Drop any image to encode as Base64, Data URI, CSS & HTML"
          hint="Instant client-side FileReader conversion — ideal for inline icons & email templates"
        />

        {dataUri && (
          <div className="surface-card space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-[var(--text)]">
                Encoded {fileName} ({fileMime}) · {formatBytes(dataUri.length)} Base64 string
              </p>
            </div>

            {(
              [
                { key: "uri", label: "Data URI (data:image/...;base64,...)", value: dataUri },
                { key: "raw", label: "Raw Base64 String", value: rawBase64Only },
                {
                  key: "css",
                  label: "CSS Background Rule",
                  value: `background-image: url("${dataUri}");`,
                },
                {
                  key: "html",
                  label: "HTML <img> Tag",
                  value: `<img src="${dataUri}" alt="${fileName}" />`,
                },
              ] as const
            ).map((snippet) => (
              <div key={snippet.key} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--text)]">{snippet.label}</span>
                  <button
                    type="button"
                    onClick={() => void copyText(snippet.key, snippet.value)}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-[var(--border)] px-3 text-xs font-semibold text-[var(--text)]"
                  >
                    {copiedField === snippet.key ? (
                      <Check className="h-3.5 w-3.5 text-[var(--success)]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedField === snippet.key ? "Copied!" : "Copy"}</span>
                  </button>
                </div>
                <textarea
                  readOnly
                  aria-label={snippet.label}
                  rows={2}
                  value={snippet.value}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-2.5 font-mono text-[11px] text-[var(--text)]"
                />
              </div>
            ))}
          </div>
        )}

        <section className="surface-card space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" />
            <label htmlFor={decodeId} className="text-sm font-bold text-[var(--text)]">
              Reverse Decoder: Paste Base64 / Data URI to Preview Image
            </label>
          </div>
          <textarea
            id={decodeId}
            rows={4}
            placeholder="Paste data:image/png;base64,... or raw base64 string here..."
            value={decodeInput}
            onChange={(e) => setDecodeInput(e.target.value)}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-3 font-mono text-xs text-[var(--text)]"
          />
          {normalizedDecodeUri && (
            <div className="flex flex-wrap items-center gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={normalizedDecodeUri}
                alt="Decoded Base64 preview"
                className="checkerboard-bg max-h-40 rounded-lg border border-[var(--border)]"
              />
              <button
                type="button"
                onClick={async () => {
                  const res = await fetch(normalizedDecodeUri);
                  const blob = await res.blob();
                  triggerDownload(blob, "decoded-base64-image.png");
                }}
                className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-[var(--brand-fg)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Decoded File</span>
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

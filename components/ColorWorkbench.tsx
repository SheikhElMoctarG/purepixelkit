"use client";

import { useId, useState } from "react";
import { Check, CheckCircle2, Copy, XCircle } from "lucide-react";
import {
  calculateContrastRatio,
  extractDominantColors,
  type SwatchColor,
} from "@/lib/color-tools";
import { generateSampleImageFile, loadImageElement } from "@/lib/image-engine";
import { Dropzone } from "./Dropzone";

export function ColorWorkbench() {
  const [swatches, setSwatches] = useState<SwatchColor[]>([
    { hex: "#0F172A", rgb: "rgb(15, 23, 42)", hsl: "hsl(222, 47%, 11%)", percentage: 34 },
    { hex: "#1D4ED8", rgb: "rgb(29, 78, 216)", hsl: "hsl(224, 76%, 48%)", percentage: 28 },
    { hex: "#0EA5E9", rgb: "rgb(14, 165, 233)", hsl: "hsl(199, 89%, 48%)", percentage: 22 },
    { hex: "#F8FAFC", rgb: "rgb(248, 250, 252)", hsl: "hsl(210, 40%, 98%)", percentage: 16 },
  ]);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [fg, setFg] = useState("#0F172A");
  const [bg, setBg] = useState("#F8FAFC");
  const [busy, setBusy] = useState(false);

  const fgId = useId();
  const bgId = useId();

  const extractFromFiles = async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    setBusy(true);
    const { img, objectUrl } = await loadImageElement(file);
    try {
      const extracted = extractDominantColors(img, 8);
      if (extracted.length > 0) {
        setSwatches(extracted);
        setFg(extracted[0].hex);
        if (extracted[extracted.length - 1]) setBg(extracted[extracted.length - 1].hex);
      }
    } finally {
      URL.revokeObjectURL(objectUrl);
      setBusy(false);
    }
  };

  const handleSample = async () => {
    const sample = await generateSampleImageFile("palette-sample.png", 900, 600);
    await extractFromFiles([sample]);
  };

  const copyColor = async (hex: string) => {
    await navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  const ratio = calculateContrastRatio(fg, bg) ?? 1;
  const passAA = ratio >= 4.5;
  const passAALarge = ratio >= 3;
  const passAAA = ratio >= 7;

  return (
    <div className="space-y-8">
      <Dropzone
        multiple={false}
        busy={busy}
        onFilesSelected={(f) => void extractFromFiles(f)}
        onTrySample={() => void handleSample()}
        label="Drop an image to extract its dominant color palette"
        hint="Click any swatch to copy HEX or test WCAG accessibility contrast below"
      />

      <section aria-label="Extracted Palette" className="space-y-3">
        <h2 className="text-lg font-bold text-[var(--text)]">Extracted Color Swatches</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {swatches.map((swatch) => (
            <div
              key={swatch.hex}
              className="surface-card overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
            >
              <div
                className="h-20 w-full border-b border-[var(--border)]"
                style={{ backgroundColor: swatch.hex }}
              />
              <div className="space-y-1.5 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-[var(--text)]">{swatch.hex}</span>
                  <button
                    type="button"
                    onClick={() => void copyColor(swatch.hex)}
                    className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-[var(--border)] px-2.5 text-xs font-medium text-[var(--text)] hover:border-[var(--brand)]"
                  >
                    {copiedHex === swatch.hex ? (
                      <Check className="h-3.5 w-3.5 text-[var(--success)]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedHex === swatch.hex ? "Copied" : "Copy"}</span>
                  </button>
                </div>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">{swatch.rgb}</p>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">{swatch.hsl}</p>
                <div className="flex gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setFg(swatch.hex)}
                    className="rounded-md bg-[var(--surface-muted)] px-2 py-1 text-[11px] font-medium text-[var(--text)] hover:text-[var(--brand)]"
                  >
                    Set Text
                  </button>
                  <button
                    type="button"
                    onClick={() => setBg(swatch.hex)}
                    className="rounded-md bg-[var(--surface-muted)] px-2 py-1 text-[11px] font-medium text-[var(--text)] hover:text-[var(--brand)]"
                  >
                    Set BG
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-label="WCAG Contrast Ratio Checker"
        className="surface-card grid gap-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 lg:grid-cols-2"
      >
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-[var(--text)]">WCAG Contrast Ratio Checker</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor={fgId} className="block text-xs font-semibold text-[var(--text)]">
                Text / Foreground HEX
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  aria-label="Pick foreground color"
                  value={fg}
                  onChange={(e) => setFg(e.target.value.toUpperCase())}
                  className="h-10 w-12 cursor-pointer rounded-lg border border-[var(--border)] bg-transparent p-1"
                />
                <input
                  id={fgId}
                  type="text"
                  value={fg}
                  onChange={(e) => setFg(e.target.value)}
                  className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 font-mono text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor={bgId} className="block text-xs font-semibold text-[var(--text)]">
                Surface / Background HEX
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  aria-label="Pick background color"
                  value={bg}
                  onChange={(e) => setBg(e.target.value.toUpperCase())}
                  className="h-10 w-12 cursor-pointer rounded-lg border border-[var(--border)] bg-transparent p-1"
                />
                <input
                  id={bgId}
                  type="text"
                  value={bg}
                  onChange={(e) => setBg(e.target.value)}
                  className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 font-mono text-sm"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {[
              { label: "WCAG AA Normal (4.5:1)", pass: passAA },
              { label: "WCAG AA Large (3:1)", pass: passAALarge },
              { label: "WCAG AAA Normal (7:1)", pass: passAAA },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-3"
              >
                <p className="text-[11px] font-medium text-[var(--text-muted)]">{item.label}</p>
                <p
                  className={`mt-1 inline-flex items-center gap-1 text-xs font-bold ${
                    item.pass ? "text-[var(--success)]" : "text-[var(--danger)]"
                  }`}
                >
                  {item.pass ? (
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{item.pass ? "PASS" : "FAIL"}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="flex flex-col justify-between rounded-xl border border-[var(--border)] p-6"
          style={{ backgroundColor: bg, color: fg }}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider opacity-80">
              Contrast Ratio: {ratio.toFixed(2)} : 1
            </p>
            <p className="mt-2 text-2xl font-bold">
              Readable UI Typography Preview
            </p>
            <p className="mt-2 text-sm leading-relaxed">
              The quick brown fox jumps over the lazy dog. Accessible contrast ensures text remains
              clear across sunlight, low-vision displays, and dark mode surfaces.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

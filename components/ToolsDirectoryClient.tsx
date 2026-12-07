"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { ProgrammaticToolPage } from "@/lib/seo-catalog";

const CORE_HUBS = [
  {
    href: "/compress",
    title: "Smart Image Compressor",
    description: "Shrink images to an exact KB target or custom quality slider in your browser.",
    category: "Core Hub",
  },
  {
    href: "/convert",
    title: "Image Format Converter",
    description: "Convert WebP, PNG, JPG, AVIF, SVG & BMP with batch ZIP downloads.",
    category: "Core Hub",
  },
  {
    href: "/resize",
    title: "Image Resizer & Cropper",
    description: "Exact dimensions for social media, stores, Open Graph & passport photos.",
    category: "Core Hub",
  },
  {
    href: "/heic-converter",
    title: "iPhone HEIC to JPG & PNG",
    description: "Batch-convert Apple .HEIC and .HEIF photos to JPG, PNG, or WebP offline.",
    category: "Core Hub",
  },
  {
    href: "/pdf-tools",
    title: "PDF & Images Toolkit",
    description: "Combine images into PDF, render PDF to PNG/JPG, and merge or split PDFs.",
    category: "Core Hub",
  },
  {
    href: "/remove-background",
    title: "AI Background Remover (HD)",
    description: "Erase backgrounds cleanly via local ONNX WebAssembly — zero watermarks.",
    category: "Core Hub",
  },
  {
    href: "/redact-watermark",
    title: "Privacy Blur, Redact & Watermark",
    description: "Pixelate faces, IDs, or cards permanently and stamp repeating watermarks.",
    category: "Core Hub",
  },
  {
    href: "/screenshot-beautifier",
    title: "Screenshot Beautifier & Mockup",
    description: "Wrap captures in macOS frames, gradient backdrops, and soft shadows.",
    category: "Core Hub",
  },
  {
    href: "/crop-split",
    title: "Circle Cropper, Grid & Aspect Ratio",
    description: "Circular PNG avatars, Instagram 3×3 grid slicer, and W:H ratio math.",
    category: "Core Hub",
  },
  {
    href: "/svg-base64",
    title: "SVG Optimizer & Image ↔ Base64",
    description: "Minify vector markup and encode/decode CSS/HTML Base64 Data URIs.",
    category: "Core Hub",
  },
  {
    href: "/metadata",
    title: "EXIF Metadata Inspector & Stripper",
    description: "View hidden GPS/camera EXIF tags and strip them permanently offline.",
    category: "Core Hub",
  },
  {
    href: "/favicon-generator",
    title: "Favicon & Web Manifest Pack Generator",
    description: "Build favicon.ico + 16px–512px PNGs + Apple Touch + site.webmanifest.",
    category: "Core Hub",
  },
  {
    href: "/qr-code",
    title: "QR Code Studio (SVG & PNG)",
    description: "Generate high-contrast URL, Wi-Fi, and Email QR codes locally.",
    category: "Core Hub",
  },
  {
    href: "/color-tools",
    title: "Color Palette & WCAG Contrast Checker",
    description: "Extract brand palettes from any image and test WCAG AA/AAA ratios.",
    category: "Core Hub",
  },
];

export function ToolsDirectoryClient({
  presets,
}: {
  presets: ProgrammaticToolPage[];
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "compress" | "convert" | "resize" | "utility">(
    "all",
  );
  const searchId = useId();

  const filteredPresets = useMemo(() => {
    const q = query.trim().toLowerCase();
    return presets.filter((item) => {
      if (filter !== "all" && item.kind !== filter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q)
      );
    });
  }, [filter, presets, query]);

  return (
    <div className="space-y-8">
      <search className="surface-card flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <label htmlFor={searchId} className="visually-hidden">
            Search image tools and presets
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
            aria-hidden="true"
          />
          <input
            id={searchId}
            type="search"
            placeholder="Search tools (e.g. 50kb, webp, youtube, shopify, exif)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="min-h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] py-2 pr-4 pl-10 text-sm text-[var(--text)]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter preset category">
          {(
            [
              { id: "all", label: "All Presets" },
              { id: "compress", label: "Target KB" },
              { id: "convert", label: "Converters" },
              { id: "resize", label: "Platform Sizes" },
              { id: "utility", label: "PDF, HEIC & Creative" },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              aria-pressed={filter === btn.id}
              onClick={() => setFilter(btn.id)}
              className={`min-h-10 rounded-xl border px-3.5 text-xs font-semibold transition-colors ${
                filter === btn.id
                  ? "border-[var(--brand)] bg-[var(--accent-soft)] text-[var(--brand)]"
                  : "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text)] hover:border-[var(--brand)]"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </search>

      {filter === "all" && !query.trim() && (
        <section aria-labelledby="core-hubs-heading" className="space-y-4">
          <h2 id="core-hubs-heading" className="text-lg font-bold text-[var(--text)]">
            Core Browser Workbenches
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_HUBS.map((hub) => (
              <Link
                key={hub.href}
                href={hub.href}
                className="surface-card flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 no-underline transition-colors hover:border-[var(--brand)]"
              >
                <div>
                  <span className="inline-block rounded-md bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--brand)]">
                    {hub.category}
                  </span>
                  <h3 className="mt-2.5 text-base font-bold text-[var(--text)]">{hub.title}</h3>
                  <p className="mt-1.5 text-sm text-[var(--text-muted)]">{hub.description}</p>
                </div>
                <span className="mt-4 text-xs font-semibold text-[var(--brand)]">Open Tool →</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="presets-heading" className="space-y-4">
        <h2 id="presets-heading" className="text-lg font-bold text-[var(--text)]">
          Dedicated Task Presets ({filteredPresets.length})
        </h2>

        {filteredPresets.length === 0 ? (
          <p className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--text-muted)]">
            No preset matched &ldquo;{query}&rdquo;. Try searching for 50kb, webp, youtube, or shopify.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPresets.map((preset) => (
              <Link
                key={preset.slug}
                href={`/${preset.slug}`}
                className="surface-card flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 no-underline transition-colors hover:border-[var(--brand)]"
              >
                <div>
                  <span className="inline-block rounded-md bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--brand)]">
                    {preset.badge}
                  </span>
                  <h3 className="mt-2.5 text-base font-bold text-[var(--text)]">{preset.title}</h3>
                  <p className="mt-1.5 text-sm text-[var(--text-muted)]">{preset.subtitle}</p>
                </div>
                <span className="mt-4 text-xs font-semibold text-[var(--brand)]">Launch Preset →</span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

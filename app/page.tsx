import Link from "next/link";
import {
  ArrowRightLeft,
  CheckCircle2,
  Circle,
  Compass,
  Eraser,
  FileCode2,
  FileText,
  Frame,
  Maximize2,
  Palette,
  QrCode,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import { CompressWorkbench } from "@/components/CompressWorkbench";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SoftwareAppJsonLd } from "@/components/SoftwareAppJsonLd";
import {
  COMPRESS_PAGES,
  CONVERT_PAGES,
  EDITORIAL_GUIDES,
  RESIZE_PAGES,
  UTILITY_PAGES,
} from "@/lib/seo-catalog";
import { SITE_NAME, getSiteUrl } from "@/lib/site";

const CORE_TOOL_CARDS = [
  {
    href: "/compress",
    title: "Compress Image (Exact KB)",
    desc: "Shrink JPG, PNG & WebP under 20KB, 50KB, 100KB, or custom quality with live before/after.",
    icon: SlidersHorizontal,
  },
  {
    href: "/convert",
    title: "Format Converter",
    desc: "Convert WebP, PNG, JPG, AVIF, SVG & BMP locally with transparent alpha support.",
    icon: ArrowRightLeft,
  },
  {
    href: "/resize",
    title: "Social & Store Resizer",
    desc: "Instant presets for YouTube, Instagram, LinkedIn, Shopify, Amazon & US Passports.",
    icon: Maximize2,
  },
  {
    href: "/heic-converter",
    title: "HEIC to JPG / PNG",
    desc: "Batch-convert Apple iPhone .HEIC and .HEIF photos to JPG, PNG, or WebP locally.",
    icon: Smartphone,
  },
  {
    href: "/pdf-tools",
    title: "PDF & Images Toolkit",
    desc: "Convert JPG/PNG to PDF, render PDF to PNG/JPG, and merge or split PDFs offline.",
    icon: FileText,
  },
  {
    href: "/remove-background",
    title: "AI Background Remover",
    desc: "Erase backgrounds cleanly in full HD inside your browser with zero watermarks.",
    icon: Eraser,
  },
  {
    href: "/redact-watermark",
    title: "Blur, Redact & Watermark",
    desc: "Pixelate sensitive card numbers or faces and stamp custom text watermarks.",
    icon: ShieldAlert,
  },
  {
    href: "/screenshot-beautifier",
    title: "Screenshot Beautifier",
    desc: "Frame screenshots with macOS window bars, gradients, and soft studio shadows.",
    icon: Frame,
  },
  {
    href: "/crop-split",
    title: "Circle Crop & IG Grid",
    desc: "Circular PNG avatars, 3×3 Instagram grid splitter, and aspect ratio math.",
    icon: Circle,
  },
  {
    href: "/svg-base64",
    title: "SVG Optimizer & Base64",
    desc: "Minify vector SVG markup and convert images to Base64 Data URIs instantly.",
    icon: FileCode2,
  },
  {
    href: "/metadata",
    title: "EXIF Inspector & Stripper",
    desc: "Reveal hidden GPS coordinates and camera info, then scrub metadata permanently.",
    icon: ShieldCheck,
  },
  {
    href: "/favicon-generator",
    title: "Favicon Pack Generator",
    desc: "Create multi-size favicon.ico, Apple Touch 180px, PWA icons & site.webmanifest ZIP.",
    icon: Sparkles,
  },
  {
    href: "/qr-code",
    title: "QR Code Studio",
    desc: "Build high-contrast SVG & PNG QR codes for URLs, Wi-Fi networks & email links.",
    icon: QrCode,
  },
  {
    href: "/color-tools",
    title: "Palette & WCAG Contrast",
    desc: "Extract dominant brand HEX/RGB/HSL swatches and verify WCAG AA/AAA contrast.",
    icon: Palette,
  },
  {
    href: "/tools",
    title: "Browse All 65+ Presets",
    desc: "Search dedicated pages for every target KB limit, PDF/HEIC task, and platform size.",
    icon: Compass,
  },
];

const HOME_FAQS = [
  {
    question: "Are my images ever uploaded to a PurePixelKit server?",
    answer:
      "No. Every compressor, converter, resizer, metadata stripper, favicon builder, and QR generator executes 100% locally inside your browser tab. Your private IDs, client designs, and product photos never leave your device.",
  },
  {
    question: "How accurate is the exact KB target compressor?",
    answer:
      "PurePixelKit uses iterative binary-search quality optimization inside HTML5 Canvas. If quality reduction alone cannot fit strict caps like 20KB or 50KB, it proportionally trims pixel dimensions until your file satisfies the limit.",
  },
  {
    question: "Can I batch process multiple files and download them together?",
    answer:
      "Yes. Drop multiple images at once across the compressor, converter, or resizer and click Download All (ZIP) to save every processed asset in one archive.",
  },
  {
    question: "Is PurePixelKit completely free with no watermarks or daily limits?",
    answer:
      "Yes. Because processing runs locally on your own hardware rather than paid cloud servers, there are zero watermarks, zero signups, and no file-count caps.",
  },
];

export default function HomePage() {
  const siteUrl = getSiteUrl();
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/tools`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <SoftwareAppJsonLd
        name={`${SITE_NAME} Online Image & Media Toolkit`}
        description="100% client-side browser toolkit to compress images to exact KB, convert WebP/PNG/JPG/AVIF/SVG, resize for social & e-commerce, and strip EXIF metadata."
        path="/"
      />

      <section className="mb-10 space-y-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1 text-xs font-semibold text-[var(--brand)]">
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          <span>100% Browser-Based · Zero Server Uploads · Free Forever</span>
        </div>

        <h1 className="fluid-h1 max-w-4xl font-extrabold text-[var(--text)]">
          Fast, Private Image Compression, Conversion & Resizing in Your Browser
        </h1>

        <p className="max-w-3xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
          Shrink photos to exact KB limits (20KB, 50KB, 100KB), convert WebP/PNG/JPG/AVIF/SVG,
          resize for YouTube, Instagram, Shopify &amp; passports, and strip hidden GPS EXIF data —
          instantly without uploading a single byte.
        </p>

        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[var(--text-muted)] sm:text-sm">
          <li className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-[var(--success)]" aria-hidden="true" />
            <span>Exact Target KB Binary Search</span>
          </li>
          <li className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-[var(--success)]" aria-hidden="true" />
            <span>Batch Processing + ZIP Export</span>
          </li>
          <li className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-[var(--success)]" aria-hidden="true" />
            <span>Zero Watermarks or Signups</span>
          </li>
        </ul>
      </section>

      <section aria-label="Quick Image Compressor" className="mb-14">
        <CompressWorkbench initialTargetKb={100} initialFormat="image/webp" />
      </section>

      <section aria-labelledby="all-tools-heading" className="mb-14 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="all-tools-heading" className="fluid-h2 font-bold text-[var(--text)]">
              Complete Browser Media Toolkit
            </h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Every utility runs locally in your browser tab for maximum speed and privacy.
            </p>
          </div>
          <Link href="/tools" className="text-sm font-semibold text-[var(--brand)] hover:underline">
            Explore all 65+ presets →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {CORE_TOOL_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="surface-card flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5 no-underline transition-colors hover:border-[var(--brand)] sm:p-5"
              >
                <div>
                  <div className="mb-2.5 grid h-9 w-9 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--brand)] sm:mb-3 sm:h-10 sm:w-10">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-bold text-[var(--text)] sm:text-base">{card.title}</h3>
                  <p className="mt-1 hidden text-xs leading-relaxed text-[var(--text-muted)] sm:block sm:text-sm">
                    {card.desc}
                  </p>
                </div>
                <span className="mt-3 text-xs font-semibold text-[var(--brand)] sm:mt-4">Open Tool →</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="popular-presets-heading" className="mb-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="surface-card rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 id="popular-presets-heading" className="text-base font-bold text-[var(--text)]">
            Exact Target-KB Compressors
          </h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Hit strict portal &amp; Core Web Vitals file limits cleanly.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {COMPRESS_PAGES.slice(0, 6).map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className="text-[var(--text)] hover:text-[var(--brand)] hover:underline">
                  {p.title} →
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="surface-card rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="text-base font-bold text-[var(--text)]">
            Popular Format Converters
          </h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Instant client-side WebP, AVIF, PNG, JPG &amp; SVG conversions.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {CONVERT_PAGES.slice(0, 6).map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className="text-[var(--text)] hover:text-[var(--brand)] hover:underline">
                  {p.title} →
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="surface-card rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="text-base font-bold text-[var(--text)]">
            Social &amp; Store Resize Presets
          </h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Official pixel dimensions ready in one click.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {RESIZE_PAGES.slice(0, 6).map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className="text-[var(--text)] hover:text-[var(--brand)] hover:underline">
                  {p.title} →
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="surface-card rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="text-base font-bold text-[var(--text)]">
            PDF, HEIC, Cutout &amp; Dev Presets
          </h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Convert iPhone photos, build PDFs &amp; edit mockups offline.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {UTILITY_PAGES.slice(0, 6).map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className="text-[var(--text)] hover:text-[var(--brand)] hover:underline">
                  {p.title} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="guides-heading" className="mb-10 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 id="guides-heading" className="fluid-h2 font-bold text-[var(--text)]">
            Image SEO &amp; Optimization Guides
          </h2>
          <Link href="/guides" className="text-sm font-semibold text-[var(--brand)] hover:underline">
            All guides →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EDITORIAL_GUIDES.slice(0, 3).map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="surface-card flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 no-underline transition-colors hover:border-[var(--brand)]"
            >
              <div>
                <span className="text-xs font-semibold text-[var(--brand)]">
                  {guide.category} · {guide.readTime}
                </span>
                <h3 className="mt-2 text-base font-bold text-[var(--text)]">{guide.title}</h3>
                <p className="mt-2 text-sm text-[var(--text-muted)]">{guide.metaDescription}</p>
              </div>
              <span className="mt-4 text-xs font-semibold text-[var(--brand)]">Read Guide →</span>
            </Link>
          ))}
        </div>
      </section>

      <FaqAccordion faqs={HOME_FAQS} />
    </div>
  );
}

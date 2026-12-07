import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConvertWorkbench } from "@/components/ConvertWorkbench";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SoftwareAppJsonLd } from "@/components/SoftwareAppJsonLd";
import { CONVERT_PAGES } from "@/lib/seo-catalog";

export const metadata: Metadata = {
  title: "Image Format Converter — WebP, PNG, JPG, AVIF & SVG | PurePixelKit",
  description:
    "Convert WebP to PNG/JPG, PNG to JPG/WebP, AVIF to PNG, and rasterize SVG at 1x–4x resolution locally in your browser with batch ZIP download.",
  alternates: { canonical: "/convert" },
};

const CONVERT_FAQS = [
  {
    question: "Does converting PNG or WebP to JPG preserve transparency?",
    answer:
      "JPEG does not support alpha transparency. PurePixelKit lets you pick white or any custom background fill color so transparent regions convert cleanly without black artifacts.",
  },
  {
    question: "Can I rasterize vector SVG logos at high resolution?",
    answer:
      "Yes! Use the SVG Raster Scale dropdown (1× to 4×) to export crisp HiDPI PNG, WebP, or JPG assets directly from SVG files.",
  },
];

export default function ConvertPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <SoftwareAppJsonLd
        name="PurePixelKit Format Converter"
        description="Client-side image converter supporting WebP, PNG, JPEG, AVIF, SVG, and BMP."
        path="/convert"
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Convert", href: "/convert" }]} />

      <div className="mb-6 space-y-2">
        <h1 className="fluid-h1 font-extrabold text-[var(--text)]">
          Private Image Format Converter (Batch + ZIP)
        </h1>
        <p className="max-w-3xl text-base text-[var(--text-muted)]">
          Convert between WebP, PNG, JPG, AVIF, and SVG locally inside your browser tab. Keeps
          transparency for PNG/WebP and exports crisp HiDPI rasters from SVG.
        </p>
      </div>

      <ConvertWorkbench initialTargetFormat="image/png" />

      <section className="mt-10 space-y-3">
        <h2 className="text-lg font-bold text-[var(--text)]">Direct Conversion Presets</h2>
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {CONVERT_PAGES.map((p) => (
            <Link
              key={p.slug}
              href={`/${p.slug}`}
              className="flex min-h-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-center text-xs font-semibold text-[var(--text)] hover:border-[var(--brand)] hover:text-[var(--brand)]"
            >
              {p.title}
            </Link>
          ))}
        </div>
      </section>

      <FaqAccordion faqs={CONVERT_FAQS} />
    </div>
  );
}

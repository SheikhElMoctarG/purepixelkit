import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HeicWorkbench } from "@/components/HeicWorkbench";
import { SoftwareAppJsonLd } from "@/components/SoftwareAppJsonLd";

export const metadata: Metadata = {
  title: "HEIC to JPG & PNG Converter Online Free (No Upload) | PurePixelKit",
  description:
    "Convert iPhone .HEIC and .HEIF photos to JPG, PNG, or WebP in batches 100% locally inside your browser. Zero uploads, zero watermarks.",
  alternates: { canonical: "/heic-converter" },
};

const HEIC_FAQS = [
  {
    question: "How does PurePixelKit convert HEIC files without uploading them?",
    answer:
      "It runs a WebAssembly HEIF decoder (libheif) directly inside your browser tab, turning iPhone .HEIC and .HEIF images into JPG, PNG, or WebP in local device memory.",
  },
  {
    question: "Should I convert HEIC to JPG or PNG?",
    answer:
      "Pick JPG for the best file size on photos and universal acceptance on Windows, Android, and government/job portals. Pick PNG when you want uncompressed lossless archival quality.",
  },
];

export default function HeicConverterPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <SoftwareAppJsonLd
        name="PurePixelKit HEIC to JPG & PNG Converter"
        description="100% client-side iPhone HEIC and HEIF photo converter to JPG, PNG, and WebP."
        path="/heic-converter"
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "HEIC Converter", href: "/heic-converter" },
        ]}
      />

      <div className="mb-6 space-y-2">
        <h1 className="fluid-h1 font-extrabold text-[var(--text)]">
          Free iPhone HEIC to JPG &amp; PNG Converter
        </h1>
        <p className="max-w-3xl text-base text-[var(--text-muted)]">
          Open and batch-convert Apple .HEIC and .HEIF photos into universal JPG, lossless PNG, or
          compact WebP locally in your browser without sending personal photos to external servers.
        </p>
      </div>

      <HeicWorkbench initialTargetFormat="image/jpeg" />

      <section className="mt-10 space-y-3">
        <h2 className="text-lg font-bold text-[var(--text)]">Direct HEIC Presets</h2>
        <div className="flex flex-wrap gap-2">
          {[
            { slug: "heic-to-jpg", label: "HEIC to JPG" },
            { slug: "heic-to-png", label: "HEIC to PNG" },
            { slug: "heic-to-webp", label: "HEIC to WebP" },
          ].map((p) => (
            <Link
              key={p.slug}
              href={`/${p.slug}`}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--brand)] hover:text-[var(--brand)]"
            >
              {p.label}
            </Link>
          ))}
        </div>
      </section>

      <FaqAccordion faqs={HEIC_FAQS} />
    </div>
  );
}

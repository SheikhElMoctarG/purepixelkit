import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CompressWorkbench } from "@/components/CompressWorkbench";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SoftwareAppJsonLd } from "@/components/SoftwareAppJsonLd";
import { COMPRESS_PAGES } from "@/lib/seo-catalog";

export const metadata: Metadata = {
  title: "Free Online Image Compressor (Exact KB & Quality Control) | PurePixelKit",
  description:
    "Compress JPG, PNG, WebP, and AVIF images to an exact KB target (20KB, 50KB, 100KB, 200KB) or custom quality 100% locally in your browser.",
  alternates: { canonical: "/compress" },
};

const COMPRESS_FAQS = [
  {
    question: "How do I compress an image to a specific KB size like 50KB or 100KB?",
    answer:
      "Leave Compression Mode set to 'Exact Target KB Limit', enter your desired kilobytes (or tap one of the preset buttons like 50 KB or 100 KB), and drop your images. PurePixelKit automatically finds the highest visual quality that fits under your limit.",
  },
  {
    question: "Which output format achieves the smallest file size?",
    answer:
      "WebP and AVIF deliver the smallest files for web SEO. If you are uploading to an older government or university portal, pick JPEG (.jpg) for universal acceptance.",
  },
];

export default function CompressPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <SoftwareAppJsonLd
        name="PurePixelKit Image Compressor"
        description="Client-side image compressor supporting exact KB targeting and batch ZIP downloads."
        path="/compress"
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Compress", href: "/compress" }]} />

      <div className="mb-6 space-y-2">
        <h1 className="fluid-h1 font-extrabold text-[var(--text)]">
          Smart Image Compressor (Exact KB &amp; Quality Mode)
        </h1>
        <p className="max-w-3xl text-base text-[var(--text-muted)]">
          Reduce image file sizes dramatically with zero server uploads. Choose an exact target KB
          cap or tune quality manually with side-by-side before/after comparison.
        </p>
      </div>

      <CompressWorkbench initialFormat="image/webp" />

      <section className="mt-10 space-y-3">
        <h2 className="text-lg font-bold text-[var(--text)]">Dedicated KB Target Presets</h2>
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {COMPRESS_PAGES.map((p) => (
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

      <FaqAccordion faqs={COMPRESS_FAQS} />
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PdfWorkbench } from "@/components/PdfWorkbench";
import { SoftwareAppJsonLd } from "@/components/SoftwareAppJsonLd";

export const metadata: Metadata = {
  title: "Free PDF & Image Toolkit — JPG to PDF, PDF to PNG, Merge & Split | PurePixelKit",
  description:
    "Combine images into a PDF, render PDF pages to PNG or JPG, and merge or split PDFs 100% locally in your browser with zero server uploads.",
  alternates: { canonical: "/pdf-tools" },
};

const PDF_FAQS = [
  {
    question: "Are my PDFs, contracts, or ID scans sent to any server?",
    answer:
      "Never. Both PDF creation/merging (via pdf-lib) and page rendering (via PDF.js) run completely inside your browser memory. Nothing is transmitted over the network.",
  },
  {
    question: "What image formats can I combine into a PDF?",
    answer:
      "You can combine JPG, PNG, WebP, SVG, and even iPhone HEIC photos together, reorder pages in any sequence, and pick A4, US Letter, or Fit-to-Image margins.",
  },
];

export default function PdfToolsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <SoftwareAppJsonLd
        name="PurePixelKit Private PDF & Image Toolkit"
        description="Client-side Images to PDF converter, PDF to PNG/JPG renderer, PDF merger, and page splitter."
        path="/pdf-tools"
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "PDF Toolkit", href: "/pdf-tools" },
        ]}
      />

      <div className="mb-6 space-y-2">
        <h1 className="fluid-h1 font-extrabold text-[var(--text)]">
          Private PDF &amp; Image Toolkit (Zero Upload)
        </h1>
        <p className="max-w-3xl text-base text-[var(--text-muted)]">
          Turn photos into A4/Letter PDFs, extract crisp PNG or JPG pages from any PDF, and merge
          or split sensitive documents offline in your browser tab.
        </p>
      </div>

      <PdfWorkbench />

      <section className="mt-10 space-y-3">
        <h2 className="text-lg font-bold text-[var(--text)]">Direct PDF Task Pages</h2>
        <div className="flex flex-wrap gap-2">
          {[
            { slug: "jpg-to-pdf", label: "JPG to PDF" },
            { slug: "png-to-pdf", label: "PNG to PDF" },
            { slug: "pdf-to-jpg", label: "PDF to JPG" },
            { slug: "pdf-to-png", label: "PDF to PNG" },
            { slug: "merge-pdf", label: "Merge PDF" },
            { slug: "split-pdf", label: "Split PDF" },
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

      <FaqAccordion faqs={PDF_FAQS} />
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { RedactWatermarkWorkbench } from "@/components/RedactWatermarkWorkbench";
import { SoftwareAppJsonLd } from "@/components/SoftwareAppJsonLd";

export const metadata: Metadata = {
  title: "Blur, Pixelate & Add Watermark to Photos Online (No Upload) | PurePixelKit",
  description:
    "Hide sensitive faces, license plates, or card numbers with irreversible pixelation, blur, or blackout and stamp custom watermarks offline in your browser.",
  alternates: { canonical: "/redact-watermark" },
};

const REDACT_FAQS = [
  {
    question: "Is pixelation / mosaic redaction permanent once exported?",
    answer:
      "Yes. PurePixelKit downsamples the selected box into coarse color blocks directly on a new HTML5 Canvas bitmap before saving, permanently destroying original pixel detail inside that region.",
  },
  {
    question: "Can I add a repeating diagonal watermark across product photos?",
    answer:
      "Yes. Enter any brand name or handle, pick Diagonal Full Grid, and tune opacity, font scale, and text color before downloading.",
  },
];

export default function RedactWatermarkPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <SoftwareAppJsonLd
        name="PurePixelKit Privacy Redact & Watermark Studio"
        description="Client-side image blur, mosaic pixelation, blackout redaction, and custom watermark generator."
        path="/redact-watermark"
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Blur & Watermark", href: "/redact-watermark" },
        ]}
      />

      <div className="mb-6 space-y-2">
        <h1 className="fluid-h1 font-extrabold text-[var(--text)]">
          Privacy Blur, Redact &amp; Watermark Studio
        </h1>
        <p className="max-w-3xl text-base text-[var(--text-muted)]">
          Censor sensitive personal info on screenshots, receipts, or faces with pixelation, blur,
          or solid blackout and stamp custom watermarks — 100% locally on your device.
        </p>
      </div>

      <RedactWatermarkWorkbench />

      <section className="mt-10 space-y-3">
        <h2 className="text-lg font-bold text-[var(--text)]">Related Privacy &amp; Protection Presets</h2>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/blur-part-of-image"
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--brand)]"
          >
            Blur Part of Image
          </Link>
          <Link
            href="/add-watermark-to-photo"
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--brand)]"
          >
            Add Watermark to Photo
          </Link>
          <Link
            href="/metadata"
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--brand)]"
          >
            EXIF GPS Metadata Stripper
          </Link>
        </div>
      </section>

      <FaqAccordion faqs={REDACT_FAQS} />
    </div>
  );
}

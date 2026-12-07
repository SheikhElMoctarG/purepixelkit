import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SoftwareAppJsonLd } from "@/components/SoftwareAppJsonLd";
import { SvgBase64Workbench } from "@/components/SvgBase64Workbench";

export const metadata: Metadata = {
  title: "SVG Optimizer & Image to Base64 Data URI Converter | PurePixelKit",
  description:
    "Minify SVG markup by stripping comments and metadata, convert images into CSS/HTML Base64 Data URIs, and decode Base64 strings offline in your browser.",
  alternates: { canonical: "/svg-base64" },
};

const DEV_FAQS = [
  {
    question: "What does the SVG optimizer remove?",
    answer:
      "It strips XML prologs, DOCTYPE headers, HTML comments, metadata tags, Illustrator/Inkscape editor attributes, empty groups, and redundant decimal precision without altering visible vector shapes.",
  },
  {
    question: "When should I convert images to Base64 Data URIs?",
    answer:
      "Base64 Data URIs are great for tiny inline icons (< 4 KB), HTML email signatures, or single-file prototypes where eliminating extra HTTP requests matters.",
  },
];

export default function SvgBase64Page() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <SoftwareAppJsonLd
        name="PurePixelKit SVG Optimizer & Image to Base64 Studio"
        description="Minify SVG vector files and convert between images and Base64 Data URIs locally."
        path="/svg-base64"
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "SVG & Base64", href: "/svg-base64" },
        ]}
      />

      <div className="mb-6 space-y-2">
        <h1 className="fluid-h1 font-extrabold text-[var(--text)]">
          SVG Optimizer &amp; Image ↔ Base64 Converter
        </h1>
        <p className="max-w-3xl text-base text-[var(--text-muted)]">
          Clean bloated vector markup from Figma/Illustrator, convert icons into copy-ready CSS or
          HTML Data URIs, and decode Base64 image payloads privately on your device.
        </p>
      </div>

      <SvgBase64Workbench />

      <section className="mt-10 flex flex-wrap gap-2">
        <Link
          href="/svg-optimizer"
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--brand)]"
        >
          SVG Optimizer Preset
        </Link>
        <Link
          href="/image-to-base64"
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--brand)]"
        >
          Image to Base64 Preset
        </Link>
      </section>

      <FaqAccordion faqs={DEV_FAQS} />
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CropSplitWorkbench } from "@/components/CropSplitWorkbench";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SoftwareAppJsonLd } from "@/components/SoftwareAppJsonLd";

export const metadata: Metadata = {
  title: "Circle Cropper, Instagram Grid Splitter & Aspect Ratio Calculator | PurePixelKit",
  description:
    "Crop avatars into transparent circles, split photos into 3x3 Instagram profile grids with ZIP download, and calculate exact CSS/pixel aspect ratios locally.",
  alternates: { canonical: "/crop-split" },
};

const CROP_FAQS = [
  {
    question: "How do I post a 3×3 Instagram grid in the right order?",
    answer:
      "Upload tiles in reverse number order starting with tile #09 first and finishing with tile #01 last. Tile #01 ends up at the top-left of your Instagram profile.",
  },
  {
    question: "Does the circle cropper preserve transparent corners?",
    answer:
      "Yes! Download as Transparent PNG or Transparent WebP and the area outside the circle stays 100% transparent.",
  },
];

export default function CropSplitPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <SoftwareAppJsonLd
        name="PurePixelKit Circle Cropper, Grid Splitter & Aspect Ratio Tool"
        description="Crop circular avatars, slice 3x3 Instagram grids, and calculate proportional pixel dimensions offline."
        path="/crop-split"
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Crop, Grid & Ratio", href: "/crop-split" },
        ]}
      />

      <div className="mb-6 space-y-2">
        <h1 className="fluid-h1 font-extrabold text-[var(--text)]">
          Circle Cropper, Grid Splitter &amp; Aspect Ratio Tool
        </h1>
        <p className="max-w-3xl text-base text-[var(--text-muted)]">
          Create transparent circular profile photos, slice panoramic banners into 3×3 or 3×1
          Instagram grids, and solve exact aspect-ratio dimensions — 100% inside your browser.
        </p>
      </div>

      <CropSplitWorkbench />

      <section className="mt-10 flex flex-wrap gap-2">
        <Link
          href="/crop-image-into-circle"
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--brand)]"
        >
          Crop Image Into Circle
        </Link>
        <Link
          href="/instagram-grid-splitter"
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--brand)]"
        >
          Instagram 3×3 Grid Splitter
        </Link>
        <Link
          href="/aspect-ratio-calculator"
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--brand)]"
        >
          Aspect Ratio Calculator
        </Link>
      </section>

      <FaqAccordion faqs={CROP_FAQS} />
    </div>
  );
}

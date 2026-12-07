import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ScreenshotBeautifierWorkbench } from "@/components/ScreenshotBeautifierWorkbench";
import { SoftwareAppJsonLd } from "@/components/SoftwareAppJsonLd";

export const metadata: Metadata = {
  title: "Free Screenshot Beautifier & Mockup Frame Generator | PurePixelKit",
  description:
    "Turn plain screenshots into polished social mockups with gradient backdrops, macOS window chrome, rounded corners, and soft shadows locally in your browser.",
  alternates: { canonical: "/screenshot-beautifier" },
};

const SCREENSHOT_FAQS = [
  {
    question: "Can I paste screenshots directly from my clipboard?",
    answer:
      "Yes! Take a screenshot and press Ctrl+V (or Cmd+V) anywhere on this page to drop it straight into the frame editor.",
  },
  {
    question: "Does PurePixelKit add a brand watermark to exported mockups?",
    answer:
      "Never. Your exported PNG, WebP, or JPG mockups are 100% clean and watermark-free.",
  },
];

export default function ScreenshotBeautifierPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <SoftwareAppJsonLd
        name="PurePixelKit Screenshot Beautifier & Mockup Generator"
        description="Free browser-based screenshot mockup studio with gradient backgrounds, window frames, shadows, and aspect ratios."
        path="/screenshot-beautifier"
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Screenshot Beautifier", href: "/screenshot-beautifier" },
        ]}
      />

      <div className="mb-6 space-y-2">
        <h1 className="fluid-h1 font-extrabold text-[var(--text)]">
          Screenshot Beautifier &amp; Mockup Frame Studio
        </h1>
        <p className="max-w-3xl text-base text-[var(--text-muted)]">
          Wrap product shots, dashboards, and code captures in sleek macOS frames, gradient
          backdrops, and crisp soft shadows for X, LinkedIn, documentation, and Product Hunt.
        </p>
      </div>

      <ScreenshotBeautifierWorkbench />

      <section className="mt-10 flex flex-wrap gap-2">
        <Link
          href="/pretty-screenshot-generator"
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--brand)]"
        >
          Pretty Screenshot Generator Preset →
        </Link>
      </section>

      <FaqAccordion faqs={SCREENSHOT_FAQS} />
    </div>
  );
}

import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ColorWorkbench } from "@/components/ColorWorkbench";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SoftwareAppJsonLd } from "@/components/SoftwareAppJsonLd";

export const metadata: Metadata = {
  title: "Image Color Palette Extractor & WCAG Contrast Checker | PurePixelKit",
  description:
    "Extract dominant HEX, RGB & HSL color swatches from any photo and verify WCAG 2.1 AA/AAA text contrast ratios instantly in your browser.",
  alternates: { canonical: "/color-tools" },
};

const COLOR_FAQS = [
  {
    question: "What contrast ratios pass WCAG AA and AAA accessibility standards?",
    answer:
      "WCAG AA requires at least 4.5:1 for normal body text and 3.0:1 for large text (18.66px bold or 24px regular). WCAG AAA requires at least 7.0:1 for normal text.",
  },
];

export default function ColorToolsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <SoftwareAppJsonLd
        name="PurePixelKit Palette Extractor & WCAG Contrast Checker"
        description="Extract HEX/RGB/HSL palettes from images and check WCAG AA/AAA accessibility contrast."
        path="/color-tools"
        category="DesignApplication"
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Palette & Contrast", href: "/color-tools" },
        ]}
      />

      <div className="mb-6 space-y-2">
        <h1 className="fluid-h1 font-extrabold text-[var(--text)]">
          Color Palette Extractor &amp; WCAG Contrast Checker
        </h1>
        <p className="max-w-3xl text-base text-[var(--text-muted)]">
          Pull clean HEX, RGB, and HSL palettes from any product photo or brand visual, then test
          WCAG AA/AAA readability pairs directly in the browser.
        </p>
      </div>

      <ColorWorkbench />
      <FaqAccordion faqs={COLOR_FAQS} />
    </div>
  );
}

import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FaviconWorkbench } from "@/components/FaviconWorkbench";
import { SoftwareAppJsonLd } from "@/components/SoftwareAppJsonLd";

export const metadata: Metadata = {
  title: "Free Favicon & Web App Icon Pack Generator (.ICO + PNG) | PurePixelKit",
  description:
    "Create multi-resolution favicon.ico (16/32/48px), Apple Touch 180px, Android 192 & 512px icons, and site.webmanifest in one ZIP locally.",
  alternates: { canonical: "/favicon-generator" },
};

const FAVICON_FAQS = [
  {
    question: "Does this generate a real multi-size favicon.ico file?",
    answer:
      "Yes. PurePixelKit encodes a genuine Windows ICO container holding crisp 16×16, 32×32, and 48×48 PNG frames—meeting Google Search's 48px icon recommendation.",
  },
  {
    question: "Can I create a favicon without designing a logo first?",
    answer:
      "Yes! Use Option A to enter up to 3 initials or an emoji, pick brand colors and corner rounding, and download a complete ready-to-deploy favicon pack.",
  },
];

export default function FaviconGeneratorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <SoftwareAppJsonLd
        name="PurePixelKit Favicon Pack Generator"
        description="Browser-based favicon.ico, Apple Touch Icon, and site.webmanifest ZIP generator."
        path="/favicon-generator"
        category="DeveloperApplication"
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Favicon Generator", href: "/favicon-generator" },
        ]}
      />

      <div className="mb-6 space-y-2">
        <h1 className="fluid-h1 font-extrabold text-[var(--text)]">
          Favicon &amp; App Icon Pack Generator
        </h1>
        <p className="max-w-3xl text-base text-[var(--text-muted)]">
          Generate a complete production-ready website favicon bundle (`favicon.ico`, PNG icons,
          Apple Touch 180×180, and `site.webmanifest`) inside your browser.
        </p>
      </div>

      <FaviconWorkbench />
      <FaqAccordion faqs={FAVICON_FAQS} />
    </div>
  );
}

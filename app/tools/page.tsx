import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ToolsDirectoryClient } from "@/components/ToolsDirectoryClient";
import { ALL_PROGRAMMATIC_PAGES } from "@/lib/seo-catalog";

export const metadata: Metadata = {
  title: "All Free Browser Image & Media Tools (45+ Presets) | PurePixelKit",
  description:
    "Browse and search all PurePixelKit browser utilities: target-KB image compressors, WebP/PNG/JPG/AVIF/SVG converters, social & store resizers, EXIF scrubber, favicon & QR tools.",
  alternates: { canonical: "/tools" },
};

export default function ToolsDirectoryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "All Tools", href: "/tools" }]} />

      <div className="mb-6 space-y-2">
        <h1 className="fluid-h1 font-extrabold text-[var(--text)]">
          All Browser Image &amp; Media Tools
        </h1>
        <p className="max-w-3xl text-base text-[var(--text-muted)]">
          Explore every core workbench and dedicated target-KB, format-conversion, and platform-size
          preset available on PurePixelKit.
        </p>
      </div>

      <ToolsDirectoryClient presets={ALL_PROGRAMMATIC_PAGES} />
    </div>
  );
}

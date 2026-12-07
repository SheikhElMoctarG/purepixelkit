import type { Metadata } from "next";
import Link from "next/link";
import { BackgroundRemovalWorkbench } from "@/components/BackgroundRemovalWorkbench";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SoftwareAppJsonLd } from "@/components/SoftwareAppJsonLd";

export const metadata: Metadata = {
  title: "Free HD AI Background Remover in Browser (No Watermark) | PurePixelKit",
  description:
    "Remove backgrounds from portraits, products, and logos at full HD inside your browser using local ONNX WebAssembly — zero image uploads and zero watermarks.",
  alternates: { canonical: "/remove-background" },
};

const BG_FAQS = [
  {
    question: "Are my photos sent to a cloud server for background removal?",
    answer:
      "No. Unlike server-side background removers, PurePixelKit downloads the open ISNet ONNX model weights into your browser cache and runs segmentation locally on your device.",
  },
  {
    question: "Why does the first image take a few extra seconds?",
    answer:
      "On your very first cutout, the browser downloads and caches ~40 MB of model weights. Subsequent images process much faster directly from local cache.",
  },
  {
    question: "Does it lower image resolution or add watermarks?",
    answer:
      "Never. Exports stay full resolution as transparent PNG or WebP (or with white/solid studio backgrounds for Shopify and Amazon product photos).",
  },
];

export default function RemoveBackgroundPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <SoftwareAppJsonLd
        name="PurePixelKit Browser AI Background Remover"
        description="Free full-HD background remover running via ONNX WebAssembly locally in the browser."
        path="/remove-background"
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "AI Background Remover", href: "/remove-background" },
        ]}
      />

      <div className="mb-6 space-y-2">
        <span className="inline-block rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--brand)]">
          Full HD · No Watermark · Local ONNX AI
        </span>
        <h1 className="fluid-h1 font-extrabold text-[var(--text)]">
          Free Browser AI Background Remover
        </h1>
        <p className="max-w-3xl text-base text-[var(--text-muted)]">
          Remove backgrounds from product shots, portraits, and graphics in crisp full resolution
          without watermarks or uploading private images to third-party servers.
        </p>
      </div>

      <BackgroundRemovalWorkbench />

      <section className="mt-10 flex flex-wrap gap-2">
        <Link
          href="/remove-background-free"
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--brand)]"
        >
          Remove Background Free HD Preset
        </Link>
        <Link
          href="/resize-for-shopify-product"
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--brand)]"
        >
          Resize Cutout for Shopify
        </Link>
      </section>

      <FaqAccordion faqs={BG_FAQS} />
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ResizeWorkbench } from "@/components/ResizeWorkbench";
import { SoftwareAppJsonLd } from "@/components/SoftwareAppJsonLd";
import { RESIZE_PAGES } from "@/lib/seo-catalog";

export const metadata: Metadata = {
  title: "Image Resizer & Cropper — Social, Shopify & Passport Presets | PurePixelKit",
  description:
    "Resize and crop images to exact pixel dimensions for YouTube thumbnails, Instagram, LinkedIn, Shopify, Amazon, Open Graph, and US Passports locally.",
  alternates: { canonical: "/resize" },
};

const RESIZE_FAQS = [
  {
    question: "What is the difference between Cover, Contain, and Stretch fit modes?",
    answer:
      "Cover fills the target box edge-to-edge using a smart center crop. Contain fits the entire original photo inside the target box with solid padding so nothing is cropped. Stretch forces exact width and height without preserving aspect ratio.",
  },
];

export default function ResizePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <SoftwareAppJsonLd
        name="PurePixelKit Image Resizer"
        description="Client-side image resizer and cropper with social, e-commerce, and passport presets."
        path="/resize"
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Resize", href: "/resize" }]} />

      <div className="mb-6 space-y-2">
        <h1 className="fluid-h1 font-extrabold text-[var(--text)]">
          Image Resizer &amp; Smart Cropper
        </h1>
        <p className="max-w-3xl text-base text-[var(--text-muted)]">
          Set custom pixel dimensions or pick verified presets for YouTube, Instagram, LinkedIn,
          Shopify, Amazon, Open Graph, and official ID photos.
        </p>
      </div>

      <ResizeWorkbench />

      <section className="mt-10 space-y-3">
        <h2 className="text-lg font-bold text-[var(--text)]">Platform-Specific Resizers</h2>
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {RESIZE_PAGES.map((p) => (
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

      <FaqAccordion faqs={RESIZE_FAQS} />
    </div>
  );
}

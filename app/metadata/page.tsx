import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { MetadataWorkbench } from "@/components/MetadataWorkbench";
import { SoftwareAppJsonLd } from "@/components/SoftwareAppJsonLd";

export const metadata: Metadata = {
  title: "EXIF Metadata Viewer & Privacy Stripper Online | PurePixelKit",
  description:
    "Inspect hidden camera, GPS location, lens, and timestamp EXIF tags in photos and strip all metadata cleanly 100% locally in your browser.",
  alternates: { canonical: "/metadata" },
};

const EXIF_FAQS = [
  {
    question: "What metadata does PurePixelKit detect and remove?",
    answer:
      "It inspects JPEG EXIF headers (camera make/model, lens, exposure, ISO, timestamps, device serials, and GPS latitude/longitude) plus PNG metadata chunks, then exports a fresh pixel-only copy with all hidden headers stripped.",
  },
  {
    question: "Why strip EXIF before posting photos online?",
    answer:
      "Smartphone photos frequently store exact GPS coordinates where a picture was shot. Stripping EXIF protects your home or office location before sending images via email, marketplaces, or forums.",
  },
];

export default function MetadataPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <SoftwareAppJsonLd
        name="PurePixelKit EXIF Metadata Inspector & Stripper"
        description="Inspect and strip hidden GPS coordinates, camera EXIF tags, and PNG metadata chunks offline."
        path="/metadata"
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "EXIF Inspector & Stripper", href: "/metadata" },
        ]}
      />

      <div className="mb-6 space-y-2">
        <h1 className="fluid-h1 font-extrabold text-[var(--text)]">
          EXIF Metadata Viewer &amp; Privacy Stripper
        </h1>
        <p className="max-w-3xl text-base text-[var(--text-muted)]">
          See what hidden GPS coordinates, device serials, and capture timestamps live inside your
          photos, then download a clean metadata-free copy without uploading anything.
        </p>
      </div>

      <MetadataWorkbench />
      <FaqAccordion faqs={EXIF_FAQS} />
    </div>
  );
}

import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy — Zero Upload Guarantee | ${SITE_NAME}`,
  description: `Read how ${SITE_NAME} processes images, HEIC photos, and PDFs strictly inside browser memory without uploading user files or saving EXIF data.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy", href: "/privacy" }]} />
      <h1 className="fluid-h1 mb-4 font-extrabold text-[var(--text)]">Privacy Policy</h1>
      <div className="surface-card space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
        <p>
          <strong className="text-[var(--text)]">1. Zero File Uploads:</strong> Images, PDFs, HEIC
          photos, logos, and metadata inspected or transformed in {SITE_NAME} are processed
          strictly inside your browser memory (`Blob`, `Canvas`, `pdf-lib`, and WebAssembly APIs).
          No uploaded file bytes are transmitted to or stored on our servers. On the AI Background
          Remover page, your browser fetches open ONNX model weights from IMG.LY&apos;s static CDN
          into local browser cache on first use so segmentation runs completely on-device.
        </p>
        <p>
          <strong className="text-[var(--text)]">2. Local Preferences:</strong> If you manually toggle
          Light or Dark appearance, your preference (`color-scheme`) is saved locally in your
          browser&apos;s `localStorage`. Clearing browser storage or switching back to system theme
          removes that key immediately.
        </p>
        <p>
          <strong className="text-[var(--text)]">3. Analytics &amp; Measurement:</strong>{" "}
          {SITE_NAME} uses Google Analytics 4 (GA4) to collect aggregate, privacy-conscious traffic
          and page-view metrics (such as popular tools, country region, and device type) so we can
          improve tool speed and prioritize new presets. Your uploaded image bytes and filenames are
          never sent to Google Analytics. Hosting infrastructure may also record standard HTTP
          request metadata for uptime and security. If third-party advertising networks (such as
          Google AdSense) are enabled in the future, this policy will be updated accordingly.
        </p>
      </div>
    </div>
  );
}

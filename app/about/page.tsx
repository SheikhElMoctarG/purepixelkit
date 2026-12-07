import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: `About ${SITE_NAME} — Browser Privacy & Tools`,
  description: `Learn how ${SITE_NAME} processes images, HEIC photos, and PDFs 100% locally in your browser without uploading private files to remote servers.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }]} />
      <h1 className="fluid-h1 mb-4 font-extrabold text-[var(--text)]">About {SITE_NAME}</h1>
      <div className="surface-card space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-base leading-relaxed text-[var(--text-muted)]">
        <p>
          <strong className="text-[var(--text)]">{SITE_NAME}</strong> was built around one core
          principle: compressing a passport photo, resizing a client product shot, or stripping GPS
          EXIF metadata should never require uploading your files to an unknown third-party server.
        </p>
        <p>
          Every converter, resizer, exact-KB compressor, favicon builder, QR studio, and color tool
          on {SITE_NAME} runs inside your own browser using modern HTML5 Canvas and Web APIs. That
          delivers near-instant performance, zero queues, and complete file privacy.
        </p>
        <p>
          Start exploring our <Link href="/tools" className="font-semibold text-[var(--brand)] underline">complete tools directory</Link> or browse <Link href="/guides" className="font-semibold text-[var(--brand)] underline">image SEO guides</Link>.
        </p>
      </div>
    </div>
  );
}

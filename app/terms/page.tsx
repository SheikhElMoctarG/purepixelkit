import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: `Terms of Service | ${SITE_NAME}`,
  description: `Read the terms of service governing free personal and commercial use of ${SITE_NAME} browser-based image, PDF, and media optimization tools.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms of Service", href: "/terms" }]} />
      <h1 className="fluid-h1 mb-4 font-extrabold text-[var(--text)]">Terms of Service</h1>
      <div className="surface-card space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
        <p>
          {SITE_NAME} provides free, client-side media optimization and web utility tools on an
          &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis for personal and commercial projects.
        </p>
        <p>
          You retain 100% ownership and copyright of all images and assets you process locally on
          your device. Always inspect critical outputs (such as official passport dimensions or legal
          print artwork) before final submission.
        </p>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: `Contact ${SITE_NAME}`,
  description: `Request a new image preset, report a bug, or get support for ${SITE_NAME}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact", href: "/contact" }]} />
      <h1 className="fluid-h1 mb-4 font-extrabold text-[var(--text)]">Contact {SITE_NAME}</h1>
      <div className="surface-card space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
        <p>
          Want a new social platform resize preset, specific file-size limit tool, or format utility
          added to {SITE_NAME}?
        </p>
        <p>
          You can reach the maintainer directly via email at{" "}
          <a
            href="mailto:support@purepixelkit.com"
            className="font-semibold text-[var(--brand)] underline"
          >
            support@purepixelkit.com
          </a>{" "}
          or browse existing tools in the{" "}
          <Link href="/tools" className="font-semibold text-[var(--brand)] underline">
            tools directory
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

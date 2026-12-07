import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy | ${SITE_NAME}`,
  description: `How ${SITE_NAME} handles files, local storage theme preferences, and browser-only image processing.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy", href: "/privacy" }]} />
      <h1 className="fluid-h1 mb-4 font-extrabold text-[var(--text)]">Privacy Policy</h1>
      <div className="surface-card space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
        <p>
          <strong className="text-[var(--text)]">1. Zero File Uploads:</strong> Images, logos, and
          metadata inspected or transformed in {SITE_NAME} are processed strictly inside your
          browser memory (`Blob` and `Canvas` APIs). No uploaded file bytes are transmitted to or
          stored on our servers.
        </p>
        <p>
          <strong className="text-[var(--text)]">2. Local Preferences:</strong> If you manually toggle
          Light or Dark appearance, your preference (`color-scheme`) is saved locally in your
          browser&apos;s `localStorage`. Clearing browser storage or switching back to system theme
          removes that key immediately.
        </p>
        <p>
          <strong className="text-[var(--text)]">3. Standard Server Logs &amp; Future Advertising:</strong>{" "}
          Hosting infrastructure may record standard anonymous HTTP request metadata (such as page URL
          and user agent) for uptime and security. If third-party analytics or ad networks (such as
          Google AdSense) are enabled in the future, this policy will be updated with clear cookie
          disclosure and opt-out controls.
        </p>
      </div>
    </div>
  );
}

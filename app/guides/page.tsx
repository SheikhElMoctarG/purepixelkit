import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EDITORIAL_GUIDES } from "@/lib/seo-catalog";

export const metadata: Metadata = {
  title: "Image SEO, Core Web Vitals & Format Guides | PurePixelKit",
  description:
    "Practical optimization guides for Google Core Web Vitals, WebP vs AVIF, social media image sizes, EXIF privacy removal, and modern favicons.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Guides", href: "/guides" }]} />

      <div className="mb-8 space-y-2">
        <h1 className="fluid-h1 font-extrabold text-[var(--text)]">
          Image Optimization &amp; SEO Guides
        </h1>
        <p className="max-w-3xl text-base text-[var(--text-muted)]">
          Field-tested checklists and technical references for faster websites, sharper product
          galleries, and safer photo sharing.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {EDITORIAL_GUIDES.map((guide) => (
          <article
            key={guide.slug}
            className="surface-card flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <div>
              <p className="text-xs font-semibold text-[var(--brand)]">
                {guide.category} · {guide.readTime}
              </p>
              <h2 className="mt-2 text-lg font-bold text-[var(--text)]">
                <Link href={`/guides/${guide.slug}`} className="hover:text-[var(--brand)]">
                  {guide.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {guide.metaDescription}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3 text-xs">
              <span className="text-[var(--text-muted)]">Updated {guide.updatedAt}</span>
              <Link
                href={`/guides/${guide.slug}`}
                className="font-semibold text-[var(--brand)] hover:underline"
              >
                Read Guide →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

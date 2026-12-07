import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { EDITORIAL_GUIDES, getGuideBySlug } from "@/lib/seo-catalog";
import { SITE_NAME, getSiteUrl } from "@/lib/site";

export async function generateStaticParams() {
  return EDITORIAL_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  return {
    title: `${guide.metaTitle ?? guide.title} | ${SITE_NAME}`,
    description: guide.metaDescription,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      type: "article",
      title: guide.metaTitle ?? guide.title,
      description: guide.metaDescription,
      url: `/guides/${guide.slug}`,
    },
  };
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const siteUrl = getSiteUrl();
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.metaDescription,
    dateModified: guide.updatedAt,
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME, url: siteUrl },
    mainEntityOfPage: `${siteUrl}/guides/${guide.slug}`,
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/guides" },
          { label: guide.category, href: `/guides/${guide.slug}` },
        ]}
      />

      <article className="space-y-6">
        <header className="space-y-3 border-b border-[var(--border)] pb-6">
          <p className="text-xs font-semibold text-[var(--brand)]">
            {guide.category} · {guide.readTime} · Updated {guide.updatedAt}
          </p>
          <h1 className="fluid-h1 font-extrabold text-[var(--text)]">{guide.title}</h1>
          <p className="text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            {guide.intro}
          </p>
          <div className="pt-2">
            <Link
              href={guide.relatedToolHref}
              className="inline-flex min-h-10 items-center rounded-xl bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-[var(--brand-fg)] hover:bg-[var(--brand-hover)]"
            >
              {guide.relatedToolLabel} →
            </Link>
          </div>
        </header>

        <div className="space-y-7">
          {guide.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="fluid-h2 font-bold text-[var(--text)]">{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p} className="text-base leading-relaxed text-[var(--text-muted)]">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text)]">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </article>

      <FaqAccordion faqs={guide.faqs} />
    </div>
  );
}

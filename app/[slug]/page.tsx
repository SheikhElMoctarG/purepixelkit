import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackgroundRemovalWorkbench } from "@/components/BackgroundRemovalWorkbench";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CompressWorkbench } from "@/components/CompressWorkbench";
import { ConvertWorkbench } from "@/components/ConvertWorkbench";
import { CropSplitWorkbench } from "@/components/CropSplitWorkbench";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HeicWorkbench } from "@/components/HeicWorkbench";
import { PdfWorkbench } from "@/components/PdfWorkbench";
import { RedactWatermarkWorkbench } from "@/components/RedactWatermarkWorkbench";
import { ResizeWorkbench } from "@/components/ResizeWorkbench";
import { ScreenshotBeautifierWorkbench } from "@/components/ScreenshotBeautifierWorkbench";
import { SoftwareAppJsonLd } from "@/components/SoftwareAppJsonLd";
import { SvgBase64Workbench } from "@/components/SvgBase64Workbench";
import {
  ALL_PROGRAMMATIC_PAGES,
  COMPRESS_PAGES,
  CONVERT_PAGES,
  RESIZE_PAGES,
  UTILITY_PAGES,
  getProgrammaticPageBySlug,
} from "@/lib/seo-catalog";

export async function generateStaticParams() {
  return ALL_PROGRAMMATIC_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getProgrammaticPageBySlug(slug);
  if (!page) return {};

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: `/${page.slug}`,
      type: "website",
    },
  };
}

export default async function ProgrammaticToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getProgrammaticPageBySlug(slug);
  if (!page) notFound();

  const parentCrumb =
    page.kind === "compress"
      ? { label: "Compress", href: "/compress" }
      : page.kind === "convert"
        ? { label: "Convert", href: "/convert" }
        : page.kind === "resize"
          ? { label: "Resize", href: "/resize" }
          : { label: page.parentLabel, href: page.parentHref };

  const siblings = (
    page.kind === "compress"
      ? COMPRESS_PAGES
      : page.kind === "convert"
        ? CONVERT_PAGES
        : page.kind === "resize"
          ? RESIZE_PAGES
          : UTILITY_PAGES
  )
    .filter((item) => item.slug !== page.slug)
    .slice(0, 6);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <SoftwareAppJsonLd
        name={page.title}
        description={page.metaDescription}
        path={`/${page.slug}`}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          parentCrumb,
          { label: page.title, href: `/${page.slug}` },
        ]}
      />

      <div className="mb-6 space-y-2.5">
        <span className="inline-block rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--brand)]">
          {page.badge} · 100% Client-Side
        </span>
        <h1 className="fluid-h1 font-extrabold text-[var(--text)]">{page.h1}</h1>
        <p className="max-w-3xl text-base leading-relaxed text-[var(--text-muted)]">
          {page.subtitle}
        </p>
      </div>

      {page.kind === "compress" && (
        <CompressWorkbench
          initialTargetKb={page.targetKb}
          initialFormat={page.defaultFormat}
        />
      )}

      {page.kind === "convert" && (
        <ConvertWorkbench initialTargetFormat={page.targetFormat} />
      )}

      {page.kind === "resize" && (
        <ResizeWorkbench
          initialWidth={page.width}
          initialHeight={page.height}
          initialFit={page.defaultFit}
          initialFormat={page.recommendedFormat}
        />
      )}

      {page.kind === "utility" && (
        <>
          {page.utilityType === "heic-jpg" && <HeicWorkbench initialTargetFormat="image/jpeg" />}
          {page.utilityType === "heic-png" && <HeicWorkbench initialTargetFormat="image/png" />}
          {page.utilityType === "heic-webp" && <HeicWorkbench initialTargetFormat="image/webp" />}
          {page.utilityType === "img-to-pdf" && <PdfWorkbench initialTab="img2pdf" />}
          {page.utilityType === "pdf-to-jpg" && (
            <PdfWorkbench initialTab="pdf2img" initialImageFormat="image/jpeg" />
          )}
          {page.utilityType === "pdf-to-png" && (
            <PdfWorkbench initialTab="pdf2img" initialImageFormat="image/png" />
          )}
          {page.utilityType === "merge-pdf" && (
            <PdfWorkbench initialTab="merge-split" initialSplitMode="merge" />
          )}
          {page.utilityType === "split-pdf" && (
            <PdfWorkbench initialTab="merge-split" initialSplitMode="extract" />
          )}
          {page.utilityType === "redact" && <RedactWatermarkWorkbench />}
          {page.utilityType === "beautifier" && <ScreenshotBeautifierWorkbench />}
          {page.utilityType === "circle-crop" && <CropSplitWorkbench initialTab="circle" />}
          {page.utilityType === "grid-split" && <CropSplitWorkbench initialTab="grid" />}
          {page.utilityType === "aspect-ratio" && <CropSplitWorkbench initialTab="ratio" />}
          {page.utilityType === "svg-opt" && <SvgBase64Workbench initialTab="svg" />}
          {page.utilityType === "img-base64" && <SvgBase64Workbench initialTab="base64" />}
          {page.utilityType === "remove-bg" && <BackgroundRemovalWorkbench />}
        </>
      )}

      {/* Structured Specs / Comparison / Use-Case Value Section */}
      <section className="mt-10 grid gap-6 lg:grid-cols-2">
        {page.kind === "compress" && (
          <>
            <div className="surface-card rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <h2 className="text-base font-bold text-[var(--text)]">
                Common Use Cases for {page.badge}
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--text-muted)]">
                {page.useCases.map((uc) => (
                  <li key={uc}>{uc}</li>
                ))}
              </ul>
            </div>
            <div className="surface-card rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <h2 className="text-base font-bold text-[var(--text)]">Recommended Parameters</h2>
              <dl className="mt-3 divide-y divide-[var(--border)] text-sm">
                {page.recommendedTips.map((tip) => (
                  <div key={tip.label} className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="text-[var(--text-muted)]">{tip.label}</dt>
                    <dd className="font-semibold text-[var(--text)]">{tip.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </>
        )}

        {page.kind === "convert" && (
          <div className="surface-card overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 lg:col-span-2">
            <h2 className="mb-3 text-base font-bold text-[var(--text)]">
              {page.sourceLabel} vs {page.targetLabel} Quick Comparison
            </h2>
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] text-xs text-[var(--text-muted)]">
                  <th scope="col" className="py-2 pr-4 font-semibold">Feature</th>
                  <th scope="col" className="py-2 pr-4 font-semibold">{page.sourceLabel}</th>
                  <th scope="col" className="py-2 font-semibold">{page.targetLabel}</th>
                </tr>
              </thead>
              <tbody>
                {page.comparisonRows.map((row) => (
                  <tr key={row.metric} className="border-b border-[var(--border)] last:border-b-0">
                    <th scope="row" className="py-2.5 pr-4 font-medium text-[var(--text)]">
                      {row.metric}
                    </th>
                    <td className="py-2.5 pr-4 text-[var(--text-muted)]">{row.source}</td>
                    <td className="py-2.5 font-medium text-[var(--text)]">{row.target}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {page.kind === "resize" && (
          <div className="surface-card rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 lg:col-span-2">
            <h2 className="text-base font-bold text-[var(--text)]">
              Official {page.platform} Image Specifications
            </h2>
            <dl className="mt-3 divide-y divide-[var(--border)] text-sm">
              {page.specs.map((spec) => (
                <div key={spec.label} className="flex flex-wrap items-center justify-between gap-4 py-2.5">
                  <dt className="text-[var(--text-muted)]">{spec.label}</dt>
                  <dd className="font-semibold text-[var(--text)]">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {page.kind === "utility" && (
          <div className="surface-card rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 lg:col-span-2">
            <h2 className="text-base font-bold text-[var(--text)]">
              Tool Capabilities &amp; Privacy Guarantees
            </h2>
            <dl className="mt-3 divide-y divide-[var(--border)] text-sm">
              {page.specs.map((spec) => (
                <div key={spec.label} className="flex flex-wrap items-center justify-between gap-4 py-2.5">
                  <dt className="text-[var(--text-muted)]">{spec.label}</dt>
                  <dd className="font-semibold text-[var(--text)]">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </section>

      <FaqAccordion faqs={page.faqs} />

      <section aria-labelledby="related-presets-heading" className="mt-10 space-y-3">
        <h2 id="related-presets-heading" className="text-lg font-bold text-[var(--text)]">
          Related Image Presets
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {siblings.map((sib) => (
            <Link
              key={sib.slug}
              href={`/${sib.slug}`}
              className="surface-card rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 no-underline transition-colors hover:border-[var(--brand)]"
            >
              <span className="font-mono text-[11px] font-semibold text-[var(--brand)]">
                {sib.badge}
              </span>
              <p className="mt-1 text-sm font-bold text-[var(--text)]">{sib.title}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

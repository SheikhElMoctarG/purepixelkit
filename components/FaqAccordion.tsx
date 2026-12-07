import type { FaqItem } from "@/lib/seo-catalog";

export function FaqAccordion({
  faqs,
  heading = "Frequently Asked Questions",
}: {
  faqs: FaqItem[];
  heading?: string;
}) {
  if (faqs.length === 0) return null;

  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section aria-labelledby="faq-section-heading" className="mt-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
      <h2 id="faq-section-heading" className="fluid-h2 mb-4 font-bold text-[var(--text)]">
        {heading}
      </h2>
      <div className="space-y-3">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="faq-details surface-card rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3.5"
          >
            <summary className="text-base font-semibold text-[var(--text)]">
              {faq.question}
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

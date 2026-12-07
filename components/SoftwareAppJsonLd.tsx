import { SITE_NAME, getSiteUrl } from "@/lib/site";

export function SoftwareAppJsonLd({
  name,
  description,
  path,
  category = "MultimediaApplication",
}: {
  name: string;
  description: string;
  path: string;
  category?: string;
}) {
  const siteUrl = getSiteUrl();
  const ld = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url: `${siteUrl}${path}`,
    applicationCategory: category,
    operatingSystem: "Any (Web Browser)",
    browserRequirements: "Requires JavaScript and HTML5 Canvas",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: siteUrl,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
    />
  );
}

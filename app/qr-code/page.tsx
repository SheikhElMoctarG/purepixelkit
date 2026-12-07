import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { QrWorkbench } from "@/components/QrWorkbench";
import { SoftwareAppJsonLd } from "@/components/SoftwareAppJsonLd";

export const metadata: Metadata = {
  title: "Free QR Code Generator (SVG & High-Res PNG, No Expiry) | PurePixelKit",
  description:
    "Create permanent static QR codes for websites, Wi-Fi networks, and email links with custom colors, live contrast check, SVG & PNG downloads.",
  alternates: { canonical: "/qr-code" },
};

const QR_FAQS = [
  {
    question: "Do QR codes created here ever expire or contain tracking redirects?",
    answer:
      "Never. PurePixelKit encodes your exact URL, Wi-Fi credentials, or text directly into static SVG and PNG pixels inside your browser—no middleman redirect or subscription.",
  },
];

export default function QrCodePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <SoftwareAppJsonLd
        name="PurePixelKit QR Code Studio"
        description="Static vector SVG and high-DPI PNG QR code generator for URLs, Wi-Fi, and email."
        path="/qr-code"
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "QR Code Studio", href: "/qr-code" },
        ]}
      />

      <div className="mb-6 space-y-2">
        <h1 className="fluid-h1 font-extrabold text-[var(--text)]">
          Static QR Code Studio (SVG &amp; PNG)
        </h1>
        <p className="max-w-3xl text-base text-[var(--text-muted)]">
          Generate crisp, permanent QR codes for links, Wi-Fi sign-in, and contact cards with live
          scan-contrast verification and zero tracking redirects.
        </p>
      </div>

      <QrWorkbench />
      <FaqAccordion faqs={QR_FAQS} />
    </div>
  );
}

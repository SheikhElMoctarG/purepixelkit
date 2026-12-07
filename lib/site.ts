export const SITE_NAME = "PurePixelKit";
export const SITE_TAGLINE = "Fast, Private Browser-Based Image & Media Tools";
export const SITE_DESCRIPTION =
  "Compress images to exact KB limits, convert WebP/PNG/JPG/AVIF/SVG, resize for YouTube, Instagram, Shopify & passports, strip EXIF metadata, and generate favicons & QR codes — 100% locally in your browser.";

export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export const GSC_VERIFICATION =
  process.env.NEXT_PUBLIC_GSC_VERIFICATION || "s16r-T6q2iwNZ1pet4q_f71kyG0eC6C9ABl_MX6D6mo";

export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-52SJK6VPTH";

export const PRIMARY_NAV = [
  { href: "/compress", label: "Compress" },
  { href: "/convert", label: "Convert" },
  { href: "/heic-converter", label: "HEIC" },
  { href: "/pdf-tools", label: "PDF" },
  { href: "/remove-background", label: "Remove BG" },
  { href: "/tools", label: "All Tools" },
  { href: "/guides", label: "Guides" },
] as const;

export const EXTRA_TOOLS_NAV = [
  { href: "/resize", label: "Image Resizer" },
  { href: "/redact-watermark", label: "Blur & Watermark" },
  { href: "/screenshot-beautifier", label: "Screenshot Mockup" },
  { href: "/crop-split", label: "Circle & Grid Split" },
  { href: "/svg-base64", label: "SVG & Base64" },
  { href: "/metadata", label: "EXIF Stripper" },
  { href: "/favicon-generator", label: "Favicon Generator" },
  { href: "/qr-code", label: "QR Code Studio" },
  { href: "/color-tools", label: "Palette & Contrast" },
] as const;

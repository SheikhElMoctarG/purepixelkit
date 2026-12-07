# PurePixelKit

Fast, privacy-first browser-based image & web utility toolkit built with Next.js App Router, TypeScript, and Tailwind CSS.

All image compression, conversion, resizing, EXIF metadata inspection/stripping, favicon generation, QR rendering, and palette extraction execute **100% locally in the user's browser** using HTML5 Canvas, Web APIs, `jszip`, and `qrcode` — zero server uploads.

## Core Tools & Programmatic SEO Routes

- **Smart Image Compressor (`/compress` + 12 target-KB landing pages):** Binary-search compression to exact KB limits (`20KB`, `50KB`, `100KB`, `150KB`, `200KB`, `300KB`, `500KB`, `1MB`) with before/after slider and ZIP batch download.
- **Format Converter (`/convert` + 12 format landing pages):** WebP, PNG, JPG/JPEG, AVIF, BMP, and HiDPI SVG rasterization (`1x`–`4x`).
- **Image Resizer & Cropper (`/resize` + 14 platform presets):** YouTube, Instagram, LinkedIn, X/Twitter, Facebook, Shopify, Amazon, Etsy, Open Graph, Passport, and Discord dimensions.
- **EXIF Metadata Inspector & Privacy Stripper (`/metadata`)**
- **Favicon & Manifest Pack Generator (`/favicon-generator`)**
- **Static QR Code Studio (`/qr-code`)**
- **Color Palette Extractor & WCAG Contrast Checker (`/color-tools`)**
- **Editorial SEO Guides (`/guides` + `/guides/[slug]`)**

## Environment Variables

- `NEXT_PUBLIC_SITE_URL` — Public site base URL (auto-falls back to `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`).
- `NEXT_PUBLIC_GSC_VERIFICATION` — Google Search Console `<meta name="google-site-verification" ...>` verification token.
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — Google Analytics 4 Measurement ID (`G-52SJK6VPTH`).

## Local Development & Verification

```bash
npm install
npm run typecheck
npm run lint
npm run build
npm run start
```

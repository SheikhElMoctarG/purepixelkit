import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-base font-bold">
              <span
                aria-hidden="true"
                className="grid h-7 w-7 place-items-center rounded-md bg-[var(--brand)] text-xs font-extrabold text-[var(--brand-fg)]"
              >
                P
              </span>
              <span>{SITE_NAME}</span>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              Fast, private image compression, format conversion, resizing, EXIF metadata removal,
              and developer utilities running 100% locally in your browser.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--text)]">
              Core Tools
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/compress" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  Image Compressor
                </Link>
              </li>
              <li>
                <Link href="/convert" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  Format Converter
                </Link>
              </li>
              <li>
                <Link href="/resize" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  Image Resizer & Cropper
                </Link>
              </li>
              <li>
                <Link href="/heic-converter" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  HEIC to JPG / PNG
                </Link>
              </li>
              <li>
                <Link href="/pdf-tools" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  PDF &amp; Image Toolkit
                </Link>
              </li>
              <li>
                <Link href="/remove-background" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  AI Background Remover
                </Link>
              </li>
              <li>
                <Link href="/redact-watermark" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  Blur &amp; Watermark
                </Link>
              </li>
              <li>
                <Link href="/screenshot-beautifier" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  Screenshot Mockup
                </Link>
              </li>
              <li>
                <Link href="/crop-split" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  Circle &amp; Grid Split
                </Link>
              </li>
              <li>
                <Link href="/svg-base64" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  SVG &amp; Base64
                </Link>
              </li>
              <li>
                <Link href="/metadata" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  EXIF Inspector & Stripper
                </Link>
              </li>
              <li>
                <Link href="/favicon-generator" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  Favicon Pack Generator
                </Link>
              </li>
              <li>
                <Link href="/qr-code" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  QR Code Studio
                </Link>
              </li>
              <li>
                <Link href="/color-tools" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  Palette & WCAG Contrast
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--text)]">
              Popular Presets
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/compress-image-to-50kb" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  Compress Image to 50KB
                </Link>
              </li>
              <li>
                <Link href="/compress-image-to-100kb" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  Compress Image to 100KB
                </Link>
              </li>
              <li>
                <Link href="/webp-to-png" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  WebP to PNG Converter
                </Link>
              </li>
              <li>
                <Link href="/png-to-jpg" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  PNG to JPG Converter
                </Link>
              </li>
              <li>
                <Link href="/resize-for-youtube-thumbnail" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  YouTube Thumbnail Resizer
                </Link>
              </li>
              <li>
                <Link href="/heic-to-jpg" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  HEIC to JPG Converter
                </Link>
              </li>
              <li>
                <Link href="/jpg-to-pdf" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  JPG to PDF Converter
                </Link>
              </li>
              <li>
                <Link href="/remove-background-free" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  Remove Background HD
                </Link>
              </li>
              <li>
                <Link href="/tools" className="font-medium text-[var(--brand)] hover:underline">
                  Browse All 65+ Tools →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--text)]">
              Resources & Trust
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/guides" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  Optimization Guides
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  About {SITE_NAME}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  Contact Us
                </Link>
              </li>
              <li>
                <a href="/sitemap.xml" className="text-[var(--text-muted)] hover:text-[var(--brand)]">
                  XML Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_NAME}. All image processing runs locally on your device.</p>
          <p>Zero server uploads • Built for speed & privacy</p>
        </div>
      </div>
    </footer>
  );
}

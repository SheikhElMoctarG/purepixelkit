import type { OutputFormat } from "./image-engine";
import { UTILITY_PAGES, type UtilityPresetPage } from "./seo-utilities";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CompressPresetPage {
  kind: "compress";
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  targetKb: number;
  defaultFormat: OutputFormat;
  badge: string;
  useCases: string[];
  recommendedTips: { label: string; value: string }[];
  faqs: FaqItem[];
}

export interface ConvertPresetPage {
  kind: "convert";
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  sourceLabel: string;
  targetLabel: string;
  targetFormat: OutputFormat;
  badge: string;
  comparisonRows: { metric: string; source: string; target: string }[];
  faqs: FaqItem[];
}

export interface ResizePresetPage {
  kind: "resize";
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  platform: string;
  width: number;
  height: number;
  aspectRatio: string;
  recommendedFormat: OutputFormat;
  defaultFit: "cover" | "contain" | "stretch";
  badge: string;
  specs: { label: string; value: string }[];
  faqs: FaqItem[];
}

export type ProgrammaticToolPage =
  | CompressPresetPage
  | ConvertPresetPage
  | ResizePresetPage
  | UtilityPresetPage;

export { UTILITY_PAGES, type UtilityPresetPage };

export interface EditorialGuide {
  slug: string;
  title: string;
  metaTitle?: string;
  metaDescription: string;
  category: string;
  readTime: string;
  updatedAt: string;
  intro: string;
  relatedToolHref: string;
  relatedToolLabel: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  faqs: FaqItem[];
}

export const COMPRESS_PAGES: CompressPresetPage[] = [
  {
    kind: "compress",
    slug: "compress-image-to-20kb",
    title: "Compress Image to 20KB",
    metaTitle: "Compress Image to 20KB Online Free (No Upload) | PurePixelKit",
    metaDescription:
      "Shrink JPG, PNG, or WebP photos under 20KB accurately inside your browser for strict visa, exam, and government upload forms. Zero server uploads.",
    h1: "Compress Image to 20KB",
    subtitle:
      "Hit strict 20KB file-size limits for signature scans, ID avatars, and government application portals without sending private photos to a server.",
    targetKb: 20,
    defaultFormat: "image/jpeg",
    badge: "Target 20 KB",
    useCases: [
      "Signature and passport-portal thumbnail uploads requiring 10KB–20KB",
      "Civil service exam and university admission form photos",
      "Ultra-lightweight email avatars and profile icons",
    ],
    recommendedTips: [
      { label: "Recommended Output", value: "JPEG or WebP" },
      { label: "Ideal Dimensions", value: "200×200 px to 400×400 px" },
      { label: "Processing Location", value: "100% Local Browser" },
    ],
    faqs: [
      {
        question: "How does PurePixelKit guarantee an image stays under 20KB?",
        answer:
          "Our engine runs an iterative binary search on compression quality inside your browser. If quality reduction alone cannot reach 20KB, it proportionally scales dimensions down until the exported file fits safely under the limit.",
      },
      {
        question: "Should I pick JPEG or WebP for a 20KB limit?",
        answer:
          "Use JPEG if an older government or university portal rejects WebP files. If the target accepts WebP, WebP preserves sharper text and edges at 20KB.",
      },
      {
        question: "Are my ID photos uploaded to your servers?",
        answer:
          "Never. All decoding and re-encoding happen strictly in your browser memory via HTML5 Canvas APIs, so sensitive documents stay on your device.",
      },
    ],
  },
  {
    kind: "compress",
    slug: "compress-image-to-50kb",
    title: "Compress Image to 50KB",
    metaTitle: "Compress Image to 50KB Free | PurePixelKit",
    metaDescription:
      "Reduce JPG, PNG, and WebP images to 50KB or less instantly in your browser. Ideal for job portals, passport forms, and fast web thumbnails.",
    h1: "Compress Image to 50KB",
    subtitle:
      "Automatically balance quality and resolution to produce crisp photos under 50KB for application forms, job boards, and fast-loading cards.",
    targetKb: 50,
    defaultFormat: "image/jpeg",
    badge: "Target 50 KB",
    useCases: [
      "Visa, passport, and scholarship photo upload requirements (20KB–50KB)",
      "Fast-loading blog card thumbnails and newsletter headers",
      "Marketplace seller thumbnails and directory avatars",
    ],
    recommendedTips: [
      { label: "Recommended Output", value: "JPEG or WebP" },
      { label: "Ideal Dimensions", value: "400×400 px to 800×600 px" },
      { label: "Privacy Guarantee", value: "Zero Server Upload" },
    ],
    faqs: [
      {
        question: "Will my photo look blurry at 50KB?",
        answer:
          "For headshots, portraits, and standard web thumbnails up to 800px wide, 50KB in JPEG or WebP looks remarkably clean when paired with smart quality search.",
      },
      {
        question: "Can I compress multiple files to 50KB at once?",
        answer:
          "Yes. Drop a batch of images into the tool, preview each compressed size, and download every result together in a single ZIP archive.",
      },
    ],
  },
  {
    kind: "compress",
    slug: "compress-image-to-100kb",
    title: "Compress Image to 100KB",
    metaTitle: "Compress Image to 100KB Free | PurePixelKit",
    metaDescription:
      "Shrink large smartphone or DSLR photos to 100KB cleanly without losing clarity. 100% browser-based optimizer for web SEO and portals.",
    h1: "Compress Image to 100KB",
    subtitle:
      "The sweet spot for Core Web Vitals, blog hero visuals, and strict portal forms: lock file sizes under 100KB with side-by-side preview.",
    targetKb: 100,
    defaultFormat: "image/webp",
    badge: "Target 100 KB",
    useCases: [
      "Improving Largest Contentful Paint (LCP) for Google SEO",
      "Compressing CMS blog images and WooCommerce/Shopify galleries",
      "Submitting crisp application documents under 100KB",
    ],
    recommendedTips: [
      { label: "Recommended Output", value: "WebP (Web) / JPEG (Portals)" },
      { label: "Ideal Dimensions", value: "800px to 1200px wide" },
      { label: "SEO Impact", value: "Faster LCP & Lower Bounce" },
    ],
    faqs: [
      {
        question: "Why is 100KB a common web performance benchmark?",
        answer:
          "Keeping hero and inline article images around or under 100KB dramatically cuts mobile page weight and helps pass Google Core Web Vitals Largest Contentful Paint checks.",
      },
      {
        question: "Why does PNG sometimes stay larger than 100KB?",
        answer:
          "PNG is lossless, so complex photographs carry lots of pixel data. Switching the output format dropdown to WebP or JPEG easily hits 100KB at full sharpness.",
      },
    ],
  },
  {
    kind: "compress",
    slug: "compress-image-to-150kb",
    title: "Compress Image to 150KB",
    metaTitle: "Compress Image to 150KB Free | PurePixelKit",
    metaDescription:
      "Optimize product photos and article banners under 150KB directly in your browser with interactive before/after quality comparison.",
    h1: "Compress Image to 150KB",
    subtitle:
      "Keep high visual detail for e-commerce listings and editorial features while keeping payloads strictly under 150KB.",
    targetKb: 150,
    defaultFormat: "image/webp",
    badge: "Target 150 KB",
    useCases: [
      "High-detail product photos on Shopify, Etsy, and WooCommerce",
      "Featured images for Medium, WordPress, and Ghost blogs",
      "Email attachment limits and CRM media uploads",
    ],
    recommendedTips: [
      { label: "Recommended Output", value: "WebP or JPEG" },
      { label: "Ideal Dimensions", value: "1200px to 1600px wide" },
      { label: "Metadata", value: "Auto-Stripped for Extra Savings" },
    ],
    faqs: [
      {
        question: "Does PurePixelKit also strip EXIF data when compressing?",
        answer:
          "Yes. Re-encoding through the browser canvas removes bulky camera profiles, thumbnails, and GPS metadata, saving extra kilobytes automatically.",
      },
    ],
  },
  {
    kind: "compress",
    slug: "compress-image-to-200kb",
    title: "Compress Image to 200KB",
    metaTitle: "Compress Image to 200KB Free | PurePixelKit",
    metaDescription:
      "Reduce heavy multi-megabyte photos to under 200KB with live before-and-after inspection. Fast, private, zero watermarks.",
    h1: "Compress Image to 200KB",
    subtitle:
      "Shrink 5MB+ camera photos down to under 200KB while keeping crisp texture for portfolios, real estate, and online stores.",
    targetKb: 200,
    defaultFormat: "image/jpeg",
    badge: "Target 200 KB",
    useCases: [
      "Real estate property photos and listing portals capped at 200KB",
      "Portfolio case study screenshots and full-width blog graphics",
      "Document scans that must remain sharp and legible",
    ],
    recommendedTips: [
      { label: "Recommended Output", value: "JPEG or WebP" },
      { label: "Ideal Dimensions", value: "1200px to 1920px wide" },
      { label: "Batch Download", value: "ZIP Supported" },
    ],
    faqs: [
      {
        question: "Is 200KB enough for a full-width website banner?",
        answer:
          "Yes. In WebP format, a 1600px wide hero banner usually compresses cleanly to 120KB–200KB with virtually invisible artifacts.",
      },
    ],
  },
  {
    kind: "compress",
    slug: "compress-image-to-300kb",
    title: "Compress Image to 300KB",
    metaTitle: "Compress Image to 300KB Free | PurePixelKit",
    metaDescription:
      "Compress large JPG, PNG, and WebP photos under 300KB for high-res web publishing and fast document uploads without cloud storage.",
    h1: "Compress Image to 300KB",
    subtitle:
      "Deliver near-lossless visual quality for high-DPI displays while guaranteeing every image sits comfortably under 300KB.",
    targetKb: 300,
    defaultFormat: "image/jpeg",
    badge: "Target 300 KB",
    useCases: [
      "Retina-ready hero banners and landing page illustrations",
      "Government and insurance claim portals with 300KB attachment caps",
      "High-resolution UI mockups and SaaS screenshots",
    ],
    recommendedTips: [
      { label: "Recommended Output", value: "WebP or High-Quality JPEG" },
      { label: "Ideal Dimensions", value: "1600px to 2048px wide" },
      { label: "Speed", value: "Instant Client-Side Encoding" },
    ],
    faqs: [
      {
        question: "How much size reduction can I expect on a 4MB smartphone JPEG?",
        answer:
          "Typical smartphone photos shrink by 90%–94% when targeted at 300KB while keeping crisp foreground details.",
      },
    ],
  },
  {
    kind: "compress",
    slug: "compress-image-to-500kb",
    title: "Compress Image to 500KB",
    metaTitle: "Compress Image to 500KB Free | PurePixelKit",
    metaDescription:
      "Optimize large photography and e-commerce shots strictly under 500KB locally inside your browser with crisp detail and zero watermarks.",
    h1: "Compress Image to 500KB",
    subtitle:
      "Ideal for photographers, print previews, and marketplaces that cap uploads at 500KB—preserve razor-sharp textures locally.",
    targetKb: 500,
    defaultFormat: "image/jpeg",
    badge: "Target 500 KB",
    useCases: [
      "E-commerce high-zoom product photography",
      "PDF/slide deck embedded visuals that stay lightweight",
      "High-detail digital art previews",
    ],
    recommendedTips: [
      { label: "Recommended Output", value: "JPEG or WebP" },
      { label: "Ideal Dimensions", value: "Up to 2560px wide" },
      { label: "Watermarks", value: "None — 100% Free" },
    ],
    faqs: [
      {
        question: "Can I adjust max width alongside the 500KB target?",
        answer:
          "Yes, open the advanced dimension options to cap maximum width (for example 2000px) so quality remains ultra-high within 500KB.",
      },
    ],
  },
  {
    kind: "compress",
    slug: "compress-image-to-1mb",
    title: "Compress Image to 1MB",
    metaTitle: "Compress Image to 1MB Free | PurePixelKit",
    metaDescription:
      "Shrink oversized 8MB–20MB DSLR and iPhone camera photos cleanly below 1MB right inside your browser with batch ZIP export and zero uploads.",
    h1: "Compress Image to 1MB",
    subtitle:
      "Cut giant 10MB+ raw exports down under 1MB for client approvals, cloud forms, and email campaigns without sacrificing detail.",
    targetKb: 1024,
    defaultFormat: "image/jpeg",
    badge: "Target 1 MB",
    useCases: [
      "Meeting 1MB CMS, Discord, and forum upload limits",
      "Sharing crisp photography proofs by email",
      "Reducing cloud storage footprint",
    ],
    recommendedTips: [
      { label: "Recommended Output", value: "JPEG (Compatibility)" },
      { label: "Ideal Dimensions", value: "Up to 3000px+" },
      { label: "Batch ZIP", value: "Supported" },
    ],
    faqs: [
      {
        question: "Is there any limit on how many photos I can compress?",
        answer:
          "Because processing happens on your own CPU/GPU instead of a remote server, there are no daily quotas, paywalls, or file-count limits.",
      },
    ],
  },
  {
    kind: "compress",
    slug: "compress-jpeg-to-50kb",
    title: "Compress JPEG to 50KB",
    metaTitle: "Compress JPEG to 50KB Free | PurePixelKit",
    metaDescription:
      "Reduce JPG and JPEG file size strictly under 50KB quickly inside your browser for passport, visa, university, and job portal forms.",
    h1: "Compress JPEG to 50KB",
    subtitle:
      "Dedicated JPEG compression tuned to keep faces, signatures, and documents readable strictly under 50KB.",
    targetKb: 50,
    defaultFormat: "image/jpeg",
    badge: "JPG ≤ 50 KB",
    useCases: [
      "Official portals that strictly require `.jpg` or `.jpeg` under 50KB",
      "Passport and national ID online applications",
      "HR recruitment and resume photo fields",
    ],
    recommendedTips: [
      { label: "Output Format", value: "Locked to JPEG (.jpg)" },
      { label: "Color Space", value: "Standard sRGB" },
      { label: "Metadata", value: "EXIF Stripped Cleanly" },
    ],
    faqs: [
      {
        question: "Does this always export a real `.jpg` file?",
        answer:
          "Yes, the output format is preset to `image/jpeg`, ensuring portals that validate `.jpg` MIME headers accept it cleanly.",
      },
    ],
  },
  {
    kind: "compress",
    slug: "compress-jpeg-to-100kb",
    title: "Compress JPEG to 100KB",
    metaTitle: "Compress JPEG to 100KB Free | PurePixelKit",
    metaDescription:
      "Shrink any JPG photo cleanly under 100KB locally in your browser with binary-search quality tuning and interactive visual comparison.",
    h1: "Compress JPEG to 100KB",
    subtitle:
      "Preserve crisp JPEG detail for web articles, forms, and online directories while keeping every output strictly below 100KB.",
    targetKb: 100,
    defaultFormat: "image/jpeg",
    badge: "JPG ≤ 100 KB",
    useCases: [
      "Universal `.jpg` compatibility across legacy CMS and portals",
      "Fast-loading blog illustrations and news attachments",
      "Product catalog imports limited to 100KB per SKU image",
    ],
    recommendedTips: [
      { label: "Output Format", value: "JPEG (.jpg)" },
      { label: "Quality Strategy", value: "Binary Search Optimization" },
      { label: "Privacy", value: "Offline-Capable Processing" },
    ],
    faqs: [
      {
        question: "Will transparent PNGs get a white background when saved as 100KB JPEG?",
        answer:
          "Yes. JPEG does not support transparency, so PurePixelKit cleanly composites transparent regions onto white (or your chosen fill color) before encoding.",
      },
    ],
  },
  {
    kind: "compress",
    slug: "compress-png-to-100kb",
    title: "Compress PNG to 100KB",
    metaTitle: "Compress PNG to 100KB Free | PurePixelKit",
    metaDescription:
      "Reduce PNG image size toward 100KB privately in your browser while preserving transparency, or convert cleanly to lightweight WebP.",
    h1: "Compress PNG to 100KB",
    subtitle:
      "Smart PNG optimization that respects alpha transparency and automatically adjusts dimensions when lossless PNG data exceeds 100KB.",
    targetKb: 100,
    defaultFormat: "image/png",
    badge: "PNG ≤ 100 KB",
    useCases: [
      "Website logos, UI icons, and transparent badge assets",
      "Screenshots and diagrams with sharp text edges",
      "App store badges and SaaS documentation figures",
    ],
    recommendedTips: [
      { label: "Alpha Channel", value: "Transparency Preserved" },
      { label: "Pro Tip", value: "Try WebP for 70% smaller transparent files" },
      { label: "Privacy", value: "100% Client-Side" },
    ],
    faqs: [
      {
        question: "Does compressing a PNG remove transparency?",
        answer:
          "No. When PNG (or WebP) is selected as the output format, full alpha-channel transparency stays intact.",
      },
    ],
  },
  {
    kind: "compress",
    slug: "compress-photo-for-government-portal",
    title: "Compress Photo for Government Portal",
    metaTitle: "Compress ID Photo for Portals (20–50KB) | PurePixelKit",
    metaDescription:
      "Prepare private ID, passport, and visa application photos under strict KB limits without ever uploading sensitive documents to third-party servers.",
    h1: "Compress Photo for Government Portal",
    subtitle:
      "Specifically designed for sensitive passport, visa, tax, and exam applications—never upload personal ID photos to unknown servers.",
    targetKb: 50,
    defaultFormat: "image/jpeg",
    badge: "ID Privacy Mode",
    useCases: [
      "Passport renewal, visa DS-160/Schengen, and civil registry forms",
      "Exam registration portals requiring 20KB–50KB JPEG files",
      "Automatic EXIF & GPS location scrubbing for extra privacy",
    ],
    recommendedTips: [
      { label: "Security", value: "Zero Cloud Transmission" },
      { label: "Default Target", value: "50 KB (Adjustable 10–500 KB)" },
      { label: "Output", value: "Clean JPEG without EXIF GPS" },
    ],
    faqs: [
      {
        question: "Why is client-side compression safer for ID and passport photos?",
        answer:
          "Many free online compressors upload your files to remote cloud servers. PurePixelKit executes everything locally inside your browser tab, so your passport or ID image never leaves your computer or phone.",
      },
    ],
  },
];

export const CONVERT_PAGES: ConvertPresetPage[] = [
  {
    kind: "convert",
    slug: "webp-to-png",
    title: "WebP to PNG Converter",
    metaTitle: "WebP to PNG Converter (Transparent) | PurePixelKit",
    metaDescription:
      "Convert WebP images to lossless PNG with full alpha transparency preserved. Batch convert inside your browser with instant ZIP download.",
    h1: "Convert WebP to PNG",
    subtitle:
      "Turn modern `.webp` downloads into universally compatible lossless `.png` files while keeping crisp edges and transparent backgrounds.",
    sourceLabel: "WebP",
    targetLabel: "PNG",
    targetFormat: "image/png",
    badge: "WebP → PNG",
    comparisonRows: [
      { metric: "Transparency (Alpha)", source: "Supported", target: "Full Lossless Alpha" },
      { metric: "Software Compatibility", source: "Modern Browsers", target: "Universal (All Editors & OS)" },
      { metric: "Compression Style", source: "Lossy or Lossless", target: "Lossless" },
    ],
    faqs: [
      {
        question: "Will transparent WebP images keep transparency when converted to PNG?",
        answer:
          "Yes. PurePixelKit decodes the alpha channel directly onto a transparent canvas and encodes a lossless 32-bit PNG.",
      },
      {
        question: "Can I convert 20 WebP files to PNG at once?",
        answer:
          "Yes—drop all your WebP files together and download the converted PNGs in a single ZIP archive.",
      },
    ],
  },
  {
    kind: "convert",
    slug: "webp-to-jpg",
    title: "WebP to JPG Converter",
    metaTitle: "WebP to JPG Converter Online Free | PurePixelKit",
    metaDescription:
      "Convert WebP images to universal JPG/JPEG inside your browser for Word, Photoshop, email, and upload forms with batch ZIP downloads.",
    h1: "Convert WebP to JPG",
    subtitle:
      "Make any WebP image work everywhere—export crisp `.jpg` files with adjustable quality and custom background fill for transparent areas.",
    sourceLabel: "WebP",
    targetLabel: "JPG",
    targetFormat: "image/jpeg",
    badge: "WebP → JPG",
    comparisonRows: [
      { metric: "Universal Compatibility", source: "Web & Modern Apps", target: "100% Universal Everywhere" },
      { metric: "Transparency", source: "Supported", target: "Filled cleanly with background color" },
      { metric: "Typical Photo Size", source: "Smallest", target: "Compact with quality slider" },
    ],
    faqs: [
      {
        question: "Why do websites save images as WebP instead of JPG?",
        answer:
          "WebP is roughly 25%–34% smaller than JPEG, so websites serve it for speed. Converting back to JPG helps when older apps, Word documents, or print kiosks refuse WebP.",
      },
    ],
  },
  {
    kind: "convert",
    slug: "png-to-jpg",
    title: "PNG to JPG Converter",
    metaTitle: "PNG to JPG Converter Online Free | PurePixelKit",
    metaDescription:
      "Convert large PNG images into lightweight JPG files locally in your browser with customizable solid background fill color and batch ZIP.",
    h1: "Convert PNG to JPG",
    subtitle:
      "Dramatically reduce heavy PNG screenshot and photo file sizes by converting to standard JPEG with selectable background color.",
    sourceLabel: "PNG",
    targetLabel: "JPG",
    targetFormat: "image/jpeg",
    badge: "PNG → JPG",
    comparisonRows: [
      { metric: "File Weight (Photos)", source: "Very Large", target: "Up to 80% Smaller" },
      { metric: "Transparency", source: "Alpha Channel", target: "Composited onto solid background" },
      { metric: "Best Use Case", source: "Logos & UI", target: "Photography & Web Uploads" },
    ],
    faqs: [
      {
        question: "What happens to transparent areas in my PNG?",
        answer:
          "Because JPEG does not support transparency, you can choose white (default), black, or any custom hex fill color before converting.",
      },
    ],
  },
  {
    kind: "convert",
    slug: "jpg-to-png",
    title: "JPG to PNG Converter",
    metaTitle: "JPG to PNG Converter (Lossless) | PurePixelKit",
    metaDescription:
      "Convert JPG and JPEG photos to lossless PNG inside your browser for clean graphic editing, archiving, and slide workflows with zero uploads.",
    h1: "Convert JPG to PNG",
    subtitle:
      "Turn JPEG photographs into uncompressed-artifact-free PNG files ready for design software, presentations, and clean archival.",
    sourceLabel: "JPG",
    targetLabel: "PNG",
    targetFormat: "image/png",
    badge: "JPG → PNG",
    comparisonRows: [
      { metric: "Re-save Degradation", source: "Lossy per save", target: "Lossless thereafter" },
      { metric: "Alpha Support", source: "None", target: "Ready for transparency edits" },
      { metric: "Processing", source: "Instant Browser", target: "Zero Watermarks" },
    ],
    faqs: [
      {
        question: "Why convert a JPG to PNG?",
        answer:
          "Converting to PNG prevents repeated JPEG re-compression artifacts during multi-step graphic edits and satisfies tools requiring `.png` assets.",
      },
    ],
  },
  {
    kind: "convert",
    slug: "jpg-to-webp",
    title: "JPG to WebP Converter",
    metaTitle: "JPG to WebP Converter Online Free | PurePixelKit",
    metaDescription:
      "Convert JPEG photos to next-gen WebP locally in your browser to slash image weight by 25%–45% and speed up Core Web Vitals for Google SEO.",
    h1: "Convert JPG to WebP",
    subtitle:
      "Upgrade legacy `.jpg` website photos to modern `.webp` for faster Largest Contentful Paint (LCP) and higher Google PageSpeed scores.",
    sourceLabel: "JPG",
    targetLabel: "WebP",
    targetFormat: "image/webp",
    badge: "JPG → WebP",
    comparisonRows: [
      { metric: "Average Size", source: "Baseline (100%)", target: "25%–45% Smaller" },
      { metric: "Browser Support", source: "100%", target: "97%+ Modern Browsers" },
      { metric: "SEO Benefit", source: "Standard", target: "Recommended by Google Lighthouse" },
    ],
    faqs: [
      {
        question: "What quality setting works best for JPG to WebP?",
        answer:
          "Between 78% and 85% quality usually preserves indistinguishable detail from the source JPEG while cutting file size substantially.",
      },
    ],
  },
  {
    kind: "convert",
    slug: "png-to-webp",
    title: "PNG to WebP Converter",
    metaTitle: "PNG to WebP Converter (Transparent) | PurePixelKit",
    metaDescription:
      "Convert transparent PNG graphics and screenshots to ultra-light WebP locally inside your browser while preserving crisp alpha edges.",
    h1: "Convert PNG to WebP",
    subtitle:
      "Keep crisp transparent backgrounds on logos, product cutouts, and UI screenshots while shrinking file sizes dramatically for the web.",
    sourceLabel: "PNG",
    targetLabel: "WebP",
    targetFormat: "image/webp",
    badge: "PNG → WebP",
    comparisonRows: [
      { metric: "Transparency", source: "Supported", target: "Preserved" },
      { metric: "File Size", source: "Heavy", target: "Often 50%–75% Smaller" },
      { metric: "Lighthouse Audit", source: "Flagged if large", target: "Passes Next-Gen Format Check" },
    ],
    faqs: [
      {
        question: "Does PNG to WebP keep transparent backgrounds?",
        answer:
          "Yes! WebP natively supports alpha transparency, so transparent product cutouts and logos remain transparent at a fraction of the PNG byte weight.",
      },
    ],
  },
  {
    kind: "convert",
    slug: "avif-to-png",
    title: "AVIF to PNG Converter",
    metaTitle: "AVIF to PNG Converter (Lossless) | PurePixelKit",
    metaDescription:
      "Convert `.avif` downloads from modern websites into standard lossless `.png` files locally inside your browser with batch ZIP export.",
    h1: "Convert AVIF to PNG",
    subtitle:
      "Open and convert modern `.avif` files to standard lossless PNG for seamless editing in Photoshop, Figma, Canva, or Office.",
    sourceLabel: "AVIF",
    targetLabel: "PNG",
    targetFormat: "image/png",
    badge: "AVIF → PNG",
    comparisonRows: [
      { metric: "App Support", source: "Newer apps only", target: "Every app & OS" },
      { metric: "Transparency", source: "Supported", target: "Preserved Losslessly" },
      { metric: "Speed", source: "Instant local decode", target: "Batch ZIP Ready" },
    ],
    faqs: [
      {
        question: "Why can't older desktop editors open AVIF files?",
        answer:
          "AVIF is a relatively new codec derived from AV1 video. Converting it to PNG gives you instant compatibility in every legacy design and document editor.",
      },
    ],
  },
  {
    kind: "convert",
    slug: "avif-to-jpg",
    title: "AVIF to JPG Converter",
    metaTitle: "AVIF to JPG Converter Online Free | PurePixelKit",
    metaDescription:
      "Convert next-gen AVIF images to classic JPEG (.jpg) locally in Chrome, Edge, Firefox, or Safari without uploading personal files.",
    h1: "Convert AVIF to JPG",
    subtitle:
      "Convert next-gen `.avif` downloads into standard `.jpg` files in seconds for effortless sharing, printing, and CMS uploads.",
    sourceLabel: "AVIF",
    targetLabel: "JPG",
    targetFormat: "image/jpeg",
    badge: "AVIF → JPG",
    comparisonRows: [
      { metric: "Compatibility", source: "Modern web", target: "Universal" },
      { metric: "File Size", source: "Ultra small", target: "Small & Shareable" },
      { metric: "Privacy", source: "100% Local", target: "Zero Server Storage" },
    ],
    faqs: [
      {
        question: "Can I convert multiple AVIF photos into JPG in one batch?",
        answer:
          "Yes, select or drop as many AVIF files as you want and click Download All (ZIP).",
      },
    ],
  },
  {
    kind: "convert",
    slug: "svg-to-png",
    title: "SVG to PNG Converter",
    metaTitle: "SVG to PNG Converter (1x–4x HiDPI) | PurePixelKit",
    metaDescription:
      "Rasterize vector SVG logos and icons into sharp high-DPI transparent PNGs at 1x, 2x, 3x, or 4x scale locally inside your browser.",
    h1: "Convert SVG to PNG",
    subtitle:
      "Render crisp, razor-sharp transparent PNGs from any vector `.svg` file at 1x, 2x, 3x, or 4x resolution for social media, docs, and decks.",
    sourceLabel: "SVG",
    targetLabel: "PNG",
    targetFormat: "image/png",
    badge: "SVG → PNG (HiDPI)",
    comparisonRows: [
      { metric: "Type", source: "Scalable Vector", target: "High-DPI Raster PNG" },
      { metric: "Scale Options", source: "Infinite", target: "1x, 2x, 3x, 4x Export" },
      { metric: "Transparency", source: "Preserved", target: "Crisp Alpha Background" },
    ],
    faqs: [
      {
        question: "How do I avoid blurry PNG exports from a small SVG icon?",
        answer:
          "Choose the 3x or 4x scale multiplier before converting so your vector artwork renders cleanly at high pixel density.",
      },
    ],
  },
  {
    kind: "convert",
    slug: "svg-to-jpg",
    title: "SVG to JPG Converter",
    metaTitle: "SVG to JPG Converter (HiDPI Scale) | PurePixelKit",
    metaDescription:
      "Convert vector SVG files into crisp high-resolution JPG images with customizable background color and 1x–4x scaling in your browser.",
    h1: "Convert SVG to JPG",
    subtitle:
      "Export vector SVG illustrations to standard JPG images with clean background fill and scalable 1x–4x sharpness.",
    sourceLabel: "SVG",
    targetLabel: "JPG",
    targetFormat: "image/jpeg",
    badge: "SVG → JPG",
    comparisonRows: [
      { metric: "Output", source: "Vector XML", target: "Standard JPEG Photo" },
      { metric: "Background", source: "Transparent", target: "Custom Solid Fill" },
      { metric: "Scale", source: "Vector", target: "Selectable 1x–4x Resolution" },
    ],
    faqs: [
      {
        question: "Why convert SVG to JPG?",
        answer:
          "Many social platforms, CMS forms, and slide editors block SVG uploads for security reasons. Exporting as high-res JPG guarantees instant acceptance.",
      },
    ],
  },
  {
    kind: "convert",
    slug: "svg-to-webp",
    title: "SVG to WebP Converter",
    metaTitle: "SVG to WebP Converter (HiDPI Scale) | PurePixelKit",
    metaDescription:
      "Convert complex SVG illustrations to lightweight transparent WebP images at 1x–4x resolution locally inside your browser.",
    h1: "Convert SVG to WebP",
    subtitle:
      "Turn heavy multi-path SVG illustrations into fast, lightweight WebP graphics with full alpha transparency.",
    sourceLabel: "SVG",
    targetLabel: "WebP",
    targetFormat: "image/webp",
    badge: "SVG → WebP",
    comparisonRows: [
      { metric: "Complex Paths", source: "Heavy DOM/Paint", target: "Fast Single Bitmap" },
      { metric: "Transparency", source: "Supported", target: "Supported" },
      { metric: "Resolution", source: "Vector", target: "1x–4x Raster Export" },
    ],
    faqs: [
      {
        question: "When is WebP better than inline SVG?",
        answer:
          "When an illustration has thousands of vector nodes or embedded textures, exporting a 2x WebP often loads and paints much faster than parsing massive SVG XML.",
      },
    ],
  },
  {
    kind: "convert",
    slug: "bmp-to-png",
    title: "BMP to PNG Converter",
    metaTitle: "BMP to PNG Converter (Lossless) | PurePixelKit",
    metaDescription:
      "Convert uncompressed Windows BMP bitmaps into compact lossless PNG files instantly inside your browser with batch ZIP downloads.",
    h1: "Convert BMP to PNG",
    subtitle:
      "Shrink massive uncompressed `.bmp` bitmaps by 70%–90% into standard lossless PNG without losing a single pixel of detail.",
    sourceLabel: "BMP",
    targetLabel: "PNG",
    targetFormat: "image/png",
    badge: "BMP → PNG",
    comparisonRows: [
      { metric: "Compression", source: "Uncompressed", target: "Lossless DEFLATE" },
      { metric: "File Size", source: "Huge", target: "Compact & Shareable" },
      { metric: "Web Support", source: "Poor", target: "100% Universal" },
    ],
    faqs: [
      {
        question: "Does converting BMP to PNG lose any visual quality?",
        answer:
          "No. PNG uses lossless compression, so every single pixel color remains mathematically identical to the original bitmap.",
      },
    ],
  },
];

export const RESIZE_PAGES: ResizePresetPage[] = [
  {
    kind: "resize",
    slug: "resize-for-youtube-thumbnail",
    title: "Resize Image for YouTube Thumbnail",
    metaTitle: "YouTube Thumbnail Resizer (1280×720) | PurePixelKit",
    metaDescription:
      "Resize and crop any image to the official 1280×720 (16:9) YouTube thumbnail specification locally inside your browser under 2MB.",
    h1: "Resize Image for YouTube Thumbnail (1280×720)",
    subtitle:
      "Instant 16:9 YouTube thumbnail sizing with smart center crop or fit padding, crisp WebP/JPG export, and automatic size under YouTube's 2MB limit.",
    platform: "YouTube",
    width: 1280,
    height: 720,
    aspectRatio: "16:9",
    recommendedFormat: "image/jpeg",
    defaultFit: "cover",
    badge: "1280 × 720 px",
    specs: [
      { label: "Recommended Size", value: "1280 × 720 pixels" },
      { label: "Minimum Width", value: "640 pixels" },
      { label: "Aspect Ratio", value: "16:9" },
      { label: "Max File Size", value: "2 MB (JPG, PNG, GIF)" },
    ],
    faqs: [
      {
        question: "What is the best resolution for a YouTube thumbnail?",
        answer:
          "YouTube officially recommends 1280×720 pixels with a 16:9 aspect ratio and a file size under 2MB in JPG or PNG format.",
      },
      {
        question: "Should I pick Cover or Contain mode?",
        answer:
          "Use Cover (Smart Center Crop) for full-bleed thumbnails without black bars, or Contain if you have text near the edges that must not be cropped.",
      },
    ],
  },
  {
    kind: "resize",
    slug: "resize-for-youtube-banner",
    title: "Resize Image for YouTube Channel Banner",
    metaTitle: "YouTube Banner Resizer (2560×1440) | PurePixelKit",
    metaDescription:
      "Resize channel art cleanly to 2560×1440 px for YouTube TV, desktop, and mobile headers inside your browser without server uploads.",
    h1: "Resize Image for YouTube Channel Banner (2560×1440)",
    subtitle:
      "Export exact 2560×1440 channel banner artwork optimized for TV, desktop, and mobile safe-area viewing.",
    platform: "YouTube Banner",
    width: 2560,
    height: 1440,
    aspectRatio: "16:9",
    recommendedFormat: "image/jpeg",
    defaultFit: "cover",
    badge: "2560 × 1440 px",
    specs: [
      { label: "Recommended Size", value: "2560 × 1440 pixels" },
      { label: "Desktop & Mobile Safe Zone", value: "Center 1235 × 338 pixels" },
      { label: "Max File Size", value: "6 MB" },
    ],
    faqs: [
      {
        question: "Where should I keep logos and text in a 2560×1440 YouTube banner?",
        answer:
          "Keep essential text and logos inside the center 1235×338 pixel safe zone so mobile phones and desktop viewports never clip them.",
      },
    ],
  },
  {
    kind: "resize",
    slug: "resize-for-instagram-post",
    title: "Resize Image for Instagram Post",
    metaTitle: "Instagram Post Resizer (1080×1080 & 4:5) Free | PurePixelKit",
    metaDescription:
      "Resize photos cleanly to 1080×1080 square or 1080×1350 portrait for crisp Instagram feed uploads without unwanted cropping.",
    h1: "Resize Image for Instagram Post (1080×1080)",
    subtitle:
      "Prevent blurry Instagram re-compression by exporting sharp 1080×1080 (or toggle to 1080×1350 portrait) images right in your browser.",
    platform: "Instagram Feed",
    width: 1080,
    height: 1080,
    aspectRatio: "1:1",
    recommendedFormat: "image/jpeg",
    defaultFit: "cover",
    badge: "1080 × 1080 px",
    specs: [
      { label: "Square Post", value: "1080 × 1080 pixels (1:1)" },
      { label: "Portrait Feed Option", value: "1080 × 1350 pixels (4:5)" },
      { label: "Recommended Format", value: "JPEG (sRGB, 85–92% quality)" },
    ],
    faqs: [
      {
        question: "Why does resizing to 1080px wide improve Instagram sharpness?",
        answer:
          "Instagram automatically downscales photos wider than 1080px using aggressive server compression. Pre-sizing to 1080px keeps your detail crisp.",
      },
    ],
  },
  {
    kind: "resize",
    slug: "resize-for-instagram-story",
    title: "Resize Image for Instagram Story & Reels",
    metaTitle: "Instagram Story Resizer (1080×1920) | PurePixelKit",
    metaDescription:
      "Convert landscape or square photos into vertical 1080×1920 (9:16) images for Instagram Stories, Reels covers, and TikTok cleanly offline.",
    h1: "Resize Image for Instagram Story & Reels (1080×1920)",
    subtitle:
      "Format vertical 9:16 assets in 1080×1920 px using smart crop or clean colored padding so your entire photo stays visible.",
    platform: "Instagram Story / Reels",
    width: 1080,
    height: 1920,
    aspectRatio: "9:16",
    recommendedFormat: "image/jpeg",
    defaultFit: "contain",
    badge: "1080 × 1920 px",
    specs: [
      { label: "Dimensions", value: "1080 × 1920 pixels" },
      { label: "Aspect Ratio", value: "9:16 Vertical" },
      { label: "Tip", value: "Use Contain fit + custom fill to avoid cropping horizontal photos" },
    ],
    faqs: [
      {
        question: "How do I post a horizontal photo on an Instagram Story without cropping it?",
        answer:
          "Keep Fit Mode set to 'Contain' and choose a matching background color—PurePixelKit centers the full image cleanly inside 1080×1920.",
      },
    ],
  },
  {
    kind: "resize",
    slug: "resize-for-linkedin-banner",
    title: "Resize Image for LinkedIn Banner",
    metaTitle: "LinkedIn Banner Resizer (1584×396) | PurePixelKit",
    metaDescription:
      "Resize your LinkedIn background cover to the exact 1584×396 pixel specification locally inside your browser with crisp PNG export.",
    h1: "Resize Image for LinkedIn Banner (1584×396)",
    subtitle:
      "Create crisp 4:1 LinkedIn profile cover banners at exact 1584×396 px dimensions without pixelation or distortion.",
    platform: "LinkedIn",
    width: 1584,
    height: 396,
    aspectRatio: "4:1",
    recommendedFormat: "image/png",
    defaultFit: "cover",
    badge: "1584 × 396 px",
    specs: [
      { label: "Personal Profile Banner", value: "1584 × 396 pixels (4:1)" },
      { label: "Company Page Cover", value: "1128 × 191 pixels" },
      { label: "Max File Size", value: "8 MB (PNG recommended for crisp text)" },
    ],
    faqs: [
      {
        question: "PNG or JPG for a LinkedIn banner with text?",
        answer:
          "PNG is strongly recommended whenever your banner contains typography, logos, or brand badges because it avoids JPEG text blur.",
      },
    ],
  },
  {
    kind: "resize",
    slug: "resize-for-linkedin-post",
    title: "Resize Image for LinkedIn Post",
    metaTitle: "LinkedIn Post Image Resizer (1200×627) Free | PurePixelKit",
    metaDescription:
      "Resize blog cards, article covers, and link preview graphics to LinkedIn's crisp 1200×627 feed standard locally inside your browser.",
    h1: "Resize Image for LinkedIn Post (1200×627)",
    subtitle:
      "Format crisp 1200×627 landscape visuals for LinkedIn feed posts, article covers, and shared link previews.",
    platform: "LinkedIn Feed",
    width: 1200,
    height: 627,
    aspectRatio: "1.91:1",
    recommendedFormat: "image/png",
    defaultFit: "cover",
    badge: "1200 × 627 px",
    specs: [
      { label: "Landscape Feed & Link Card", value: "1200 × 627 pixels" },
      { label: "Square Feed Option", value: "1080 × 1080 pixels" },
      { label: "Best Format", value: "PNG or High-Quality JPEG" },
    ],
    faqs: [
      {
        question: "Why 1200×627?",
        answer:
          "1200×627 matches LinkedIn's 1.91:1 feed and Open Graph preview container so your image displays edge-to-edge without clipped headlines.",
      },
    ],
  },
  {
    kind: "resize",
    slug: "resize-for-twitter-header",
    title: "Resize Image for X / Twitter Header",
    metaTitle: "X / Twitter Header Resizer (1500×500) | PurePixelKit",
    metaDescription:
      "Resize cover banners to X (Twitter) header dimensions 1500×500 pixels locally inside your browser with smart crop and zero uploads.",
    h1: "Resize Image for X / Twitter Header (1500×500)",
    subtitle:
      "Cleanly format 3:1 cover banners at 1500×500 pixels so your header looks sharp across desktop and mobile apps.",
    platform: "X (Twitter)",
    width: 1500,
    height: 500,
    aspectRatio: "3:1",
    recommendedFormat: "image/jpeg",
    defaultFit: "cover",
    badge: "1500 × 500 px",
    specs: [
      { label: "Header Banner Size", value: "1500 × 500 pixels (3:1)" },
      { label: "Profile Avatar", value: "400 × 400 pixels (1:1)" },
      { label: "Max Size", value: "5 MB" },
    ],
    faqs: [
      {
        question: "Does X crop the bottom-left of 1500×500 headers?",
        answer:
          "Yes—your circular profile picture overlaps the bottom-left area on desktop and mobile, so keep logos and text centered or toward the right.",
      },
    ],
  },
  {
    kind: "resize",
    slug: "resize-for-facebook-cover",
    title: "Resize Image for Facebook Cover",
    metaTitle: "Facebook Cover Resizer (851×315) | PurePixelKit",
    metaDescription:
      "Resize profile and page cover photos to Facebook's sharp 851×315 pixel desktop and mobile proportions cleanly inside your browser.",
    h1: "Resize Image for Facebook Cover (851×315)",
    subtitle:
      "Export crisp Facebook Page and profile cover headers at 851×315 px—or scale up 2× cleanly for high-DPI screens.",
    platform: "Facebook",
    width: 851,
    height: 315,
    aspectRatio: "2.7:1",
    recommendedFormat: "image/png",
    defaultFit: "cover",
    badge: "851 × 315 px",
    specs: [
      { label: "Recommended Cover Size", value: "851 × 315 pixels" },
      { label: "Mobile Display Width", value: "640 × 360 pixels" },
      { label: "Recommended Format", value: "PNG (under 100KB for fastest load)" },
    ],
    faqs: [
      {
        question: "How do I prevent Facebook cover distortion on mobile?",
        answer:
          "Keep focal points and text centered inside the middle 640×315 band so neither desktop nor mobile cropping cuts off critical details.",
      },
    ],
  },
  {
    kind: "resize",
    slug: "resize-for-shopify-product",
    title: "Resize Image for Shopify Product",
    metaTitle: "Shopify Image Resizer (2048×2048) | PurePixelKit",
    metaDescription:
      "Batch resize product photography to Shopify's recommended 2048×2048 square zoom size and convert to WebP/JPG for store speed.",
    h1: "Resize Image for Shopify Product (2048×2048)",
    subtitle:
      "Keep every SKU card uniform in your store grid with 1:1 2048×2048 sizing—ready for zoom inspection and lightning-fast mobile loads.",
    platform: "Shopify",
    width: 2048,
    height: 2048,
    aspectRatio: "1:1",
    recommendedFormat: "image/webp",
    defaultFit: "contain",
    badge: "2048 × 2048 px",
    specs: [
      { label: "Optimal Product Size", value: "2048 × 2048 pixels (1:1)" },
      { label: "Minimum for Zoom", value: "800 × 800 pixels" },
      { label: "Best Format", value: "WebP or JPEG with white fill" },
    ],
    faqs: [
      {
        question: "Why use 'Contain' fit with white background for Shopify product photos?",
        answer:
          "Contain preserves the entire product (no edges cut off) and adds clean uniform white padding around rectangular photos so every collection row aligns neatly.",
      },
    ],
  },
  {
    kind: "resize",
    slug: "resize-for-amazon-product",
    title: "Resize Image for Amazon Product",
    metaTitle: "Amazon Product Resizer (1600×1600) | PurePixelKit",
    metaDescription:
      "Prepare crisp 1600×1600 Amazon product listing images on pure white #FFFFFF background locally in your browser without cloud uploads.",
    h1: "Resize Image for Amazon Product (1600×1600)",
    subtitle:
      "Meet Amazon zoom eligibility (1600px+ on longest side) cleanly on pure `#FFFFFF` white padding.",
    platform: "Amazon Seller",
    width: 1600,
    height: 1600,
    aspectRatio: "1:1",
    recommendedFormat: "image/jpeg",
    defaultFit: "contain",
    badge: "1600 × 1600 px",
    specs: [
      { label: "Recommended Size", value: "1600 × 1600 pixels" },
      { label: "Minimum Zoom Size", value: "1000 pixels on longest side" },
      { label: "Background Requirement", value: "Pure White (#FFFFFF) for main image" },
    ],
    faqs: [
      {
        question: "Why 1600×1600 pixels for Amazon?",
        answer:
          "Amazon recommends at least 1600px on the longest side so desktop buyers get smooth hover-zoom functionality on product detail pages.",
      },
    ],
  },
  {
    kind: "resize",
    slug: "resize-for-etsy-listing",
    title: "Resize Image for Etsy Listing",
    metaTitle: "Etsy Listing Resizer (2000×2000) | PurePixelKit",
    metaDescription:
      "Resize handmade product photos to Etsy's recommended 2000px+ sharp gallery specification directly inside your browser with batch ZIP.",
    h1: "Resize Image for Etsy Listing (2000×2000)",
    subtitle:
      "Ensure Etsy shop thumbnails never look soft or cropped awkwardly—export sharp 2000px sRGB images locally.",
    platform: "Etsy",
    width: 2000,
    height: 2000,
    aspectRatio: "1:1",
    recommendedFormat: "image/jpeg",
    defaultFit: "cover",
    badge: "2000 × 2000 px",
    specs: [
      { label: "Recommended Minimum Width", value: "2000 pixels" },
      { label: "Common Shop Grid Ratio", value: "1:1 (2000×2000) or 4:3 (2000×1500)" },
      { label: "Color Profile", value: "sRGB JPEG" },
    ],
    faqs: [
      {
        question: "What file format does Etsy prefer?",
        answer:
          "Etsy recommends sRGB `.jpg` files at least 2000 pixels wide so thumbnails and zoom previews render sharply.",
      },
    ],
  },
  {
    kind: "resize",
    slug: "resize-for-open-graph",
    title: "Resize Image for Open Graph (OG SEO)",
    metaTitle: "Open Graph OG Image Resizer (1200×630) Free | PurePixelKit",
    metaDescription:
      "Generate exact 1200×630 Open Graph preview images for websites, Next.js apps, Slack, Discord, and LinkedIn shares locally in browser.",
    h1: "Resize Image for Open Graph Social Card (1200×630)",
    subtitle:
      "The universal 1.91:1 social preview standard across Google Discover, LinkedIn, Slack, Discord, Facebook, and iMessage.",
    platform: "Web / Open Graph",
    width: 1200,
    height: 630,
    aspectRatio: "1.91:1",
    recommendedFormat: "image/png",
    defaultFit: "cover",
    badge: "1200 × 630 px",
    specs: [
      { label: "Universal OG Size", value: "1200 × 630 pixels" },
      { label: "Aspect Ratio", value: "1.91:1" },
      { label: "Best Practice", value: "Keep compressed under 300KB for instant link unfurling" },
    ],
    faqs: [
      {
        question: "Does Open Graph image size affect Google Discover and social clicks?",
        answer:
          "Yes. Google Discover and social feeds require at least 1200px width for large full-bleed cards, which significantly improve click-through rates.",
      },
    ],
  },
  {
    kind: "resize",
    slug: "resize-for-passport-photo",
    title: "Resize Image for US Passport Photo (2×2 in)",
    metaTitle: "US Passport Resizer (600×600 px) | PurePixelKit",
    metaDescription:
      "Privately resize a headshot to exact 600×600 pixels (2×2 inches at 300 DPI) for US passport & visa portals—100% locally in browser.",
    h1: "Resize Image for Passport Photo (600×600 px)",
    subtitle:
      "Exact 2×2 inch (600×600 px at 300 DPI) square JPEG dimensions processed privately on your own device without uploading personal photos.",
    platform: "Passport & Visa",
    width: 600,
    height: 600,
    aspectRatio: "1:1",
    recommendedFormat: "image/jpeg",
    defaultFit: "cover",
    badge: "600 × 600 px",
    specs: [
      { label: "Pixel Dimensions", value: "600 × 600 px (min) to 1200 × 1200 px" },
      { label: "Physical Equivalent", value: "2 × 2 inches at 300 DPI" },
      { label: "Max Portal Size", value: "Usually ≤ 240 KB JPEG" },
    ],
    faqs: [
      {
        question: "What if my passport portal also requires the file under 240KB or 50KB?",
        answer:
          "First resize to 600×600 here, then drop the exported file into our Compress to 50KB or 200KB tool—still 100% offline inside your browser.",
      },
    ],
  },
  {
    kind: "resize",
    slug: "resize-for-discord-icon",
    title: "Resize Image for Discord Server Icon",
    metaTitle: "Discord Icon Resizer (512×512) | PurePixelKit",
    metaDescription:
      "Resize community logos and avatars to Discord's 512×512 pixel specification with crisp transparent PNG or lightweight WebP export.",
    h1: "Resize Image for Discord Server Icon (512×512)",
    subtitle:
      "Export crisp 512×512 PNG/WebP server icons, profile avatars, and community badges cleanly in seconds.",
    platform: "Discord",
    width: 512,
    height: 512,
    aspectRatio: "1:1",
    recommendedFormat: "image/png",
    defaultFit: "cover",
    badge: "512 × 512 px",
    specs: [
      { label: "Server Icon Size", value: "512 × 512 pixels" },
      { label: "User Avatar", value: "128 × 128 px min (512×512 crisp)" },
      { label: "Server Banner", value: "960 × 540 pixels (16:9)" },
    ],
    faqs: [
      {
        question: "Should I upload PNG or JPG for a Discord server icon?",
        answer:
          "PNG preserves crisp lettering and transparent corners around round icon masks much cleaner than low-quality JPEG.",
      },
    ],
  },
];

export const ALL_PROGRAMMATIC_PAGES: ProgrammaticToolPage[] = [
  ...COMPRESS_PAGES,
  ...CONVERT_PAGES,
  ...RESIZE_PAGES,
  ...UTILITY_PAGES,
];

export function getProgrammaticPageBySlug(slug: string): ProgrammaticToolPage | undefined {
  return ALL_PROGRAMMATIC_PAGES.find((p) => p.slug === slug);
}

export const EDITORIAL_GUIDES: EditorialGuide[] = [
  {
    slug: "how-to-optimize-images-for-core-web-vitals",
    title: "How to Optimize Images for Google Core Web Vitals (LCP & CLS) in 2026",
    metaTitle: "Optimize Images for Core Web Vitals (2026)",
    metaDescription:
      "A practical developer & SEO checklist for compressing hero images, choosing WebP/AVIF, setting width/height attributes, and passing Core Web Vitals.",
    category: "Web Performance & SEO",
    readTime: "6 min read",
    updatedAt: "2026-12-01",
    intro:
      "Unoptimized images remain the #1 cause of slow Largest Contentful Paint (LCP) and Cumulative Layout Shift (CLS) failures in Google Search Console. Fixing image delivery is often the fastest SEO win available.",
    relatedToolHref: "/compress-image-to-100kb",
    relatedToolLabel: "Try 100KB Web Optimizer",
    sections: [
      {
        heading: "1. Target under 100KB–150KB for Hero Images",
        paragraphs: [
          "On mobile 4G connections, a 1.8MB unoptimized PNG hero banner can delay LCP beyond Google's 2.5-second threshold. Converting photographic banners to WebP at 78%–85% quality routinely cuts payload size by 75% to 90%.",
        ],
        bullets: [
          "Keep hero photos under 150KB whenever possible.",
          "Resize images to match their maximum rendered width (e.g., 1200px–1600px rather than raw 4000px camera exports).",
          "Strip unnecessary EXIF metadata before uploading to your CMS.",
        ],
      },
      {
        heading: "2. Eliminate CLS with Explicit Dimensions",
        paragraphs: [
          "Every <img> element should declare explicit width and height attributes or a CSS aspect-ratio so the browser reserves layout space before the bytes finish downloading.",
        ],
      },
      {
        heading: "3. Prioritize the Hero Image (Never Lazy-Load LCP)",
        paragraphs: [
          "Apply loading='lazy' only to below-the-fold images. Your main above-the-fold hero image should load eagerly with fetchpriority='high' so the browser fetches it before decorative footer assets.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does image compression hurt Google Image Search rankings?",
        answer:
          "Moderate compression (75%–85% WebP or JPEG) improves page speed without hurting visual quality, which strengthens overall page experience signals.",
      },
    ],
  },
  {
    slug: "webp-vs-avif-vs-jpg-which-format-wins-in-2026",
    title: "WebP vs AVIF vs JPG vs PNG: Which Image Format Wins in 2026?",
    metaTitle: "WebP vs AVIF vs JPG vs PNG (2026 Guide)",
    metaDescription:
      "Compare file size savings, alpha transparency, browser compatibility, and real-world SEO trade-offs between AVIF, WebP, JPEG, PNG, and SVG.",
    category: "Image Formats",
    readTime: "5 min read",
    updatedAt: "2026-11-24",
    intro:
      "Picking the right image format can halve bandwidth bills and speed up page loads without touching a single line of JavaScript. Here is how modern formats compare in real production workflows.",
    relatedToolHref: "/convert",
    relatedToolLabel: "Open Image Format Converter",
    sections: [
      {
        heading: "WebP: The Universal Default for the Web",
        paragraphs: [
          "WebP supports both lossy photographs and transparent graphics at 25%–35% smaller sizes than JPEG and up to 70% smaller than PNG. With near-total browser support, it is the safest single default for blogs and stores.",
        ],
      },
      {
        heading: "AVIF: Maximum Compression, Heavier Encoding",
        paragraphs: [
          "AVIF pushes compression another 15%–25% beyond WebP, especially for gradients and HDR photography. However, older desktop tools and form portals still lack AVIF import support—so keep an AVIF-to-PNG/JPG workflow handy.",
        ],
      },
      {
        heading: "When PNG and SVG Still Win",
        paragraphs: [
          "Use SVG for clean geometric logos and UI icons so they stay crisp at any zoom level. Use PNG when you need lossless archival edits or compatibility with legacy portals.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should e-commerce stores switch product photos to WebP?",
        answer:
          "Yes. Modern platforms like Shopify, WooCommerce, and Next.js automatically benefit from smaller WebP product galleries that speed up mobile checkout pages.",
      },
    ],
  },
  {
    slug: "complete-social-media-image-sizes-guide",
    title: "Complete Social Media & E-Commerce Image Sizes Reference (2026)",
    metaTitle: "Social & Store Image Sizes Cheat Sheet (2026)",
    metaDescription:
      "Exact pixel dimensions and aspect ratios for YouTube thumbnails, Instagram posts/stories, LinkedIn banners, X headers, Shopify, and Open Graph cards.",
    category: "Social & E-Commerce",
    readTime: "5 min read",
    updatedAt: "2026-11-18",
    intro:
      "Uploading the wrong aspect ratio causes awkward platform auto-cropping or soft re-compression. Bookmark this quick pixel specification table and jump straight into pre-configured resizers.",
    relatedToolHref: "/resize",
    relatedToolLabel: "Open Social Image Resizer",
    sections: [
      {
        heading: "Creator & Social Dimensions",
        paragraphs: [
          "Always export at the exact target width (or 2× for retina banners) in sRGB color profile so social CDNs do minimal destructive transcoding.",
        ],
        bullets: [
          "YouTube Thumbnail: 1280 × 720 px (16:9, max 2MB)",
          "Instagram Feed Square / Portrait: 1080 × 1080 px (1:1) or 1080 × 1350 px (4:5)",
          "Instagram Story & Reels Cover: 1080 × 1920 px (9:16)",
          "LinkedIn Profile Cover: 1584 × 396 px (4:1)",
          "Open Graph Link Card: 1200 × 630 px (1.91:1)",
        ],
      },
      {
        heading: "Marketplace Product Sizes",
        paragraphs: [
          "Uniform square ratios prevent ragged category grids on mobile storefronts.",
        ],
        bullets: [
          "Shopify Storefront: 2048 × 2048 px (1:1)",
          "Amazon Main Listing: 1600 × 1600 px on pure #FFFFFF white",
          "Etsy Shop Gallery: 2000 × 2000 px minimum width",
        ],
      },
    ],
    faqs: [
      {
        question: "Why does LinkedIn compress my cover banner?",
        answer:
          "LinkedIn aggressively compresses JPEGs with flat typography. Exporting a crisp 1584×396 PNG keeps text noticeably sharper.",
      },
    ],
  },
  {
    slug: "how-to-remove-exif-metadata-for-privacy",
    title: "How to Remove EXIF Location & Camera Metadata Before Sharing Photos",
    metaTitle: "Remove EXIF GPS Metadata Safely (Guide)",
    metaDescription:
      "Learn what hidden GPS, device serial, and timestamp data live inside smartphone JPEGs and how to scrub them 100% locally.",
    category: "Privacy & Security",
    readTime: "4 min read",
    updatedAt: "2026-11-12",
    intro:
      "Every photo taken on a modern phone quietly embeds hidden EXIF headers—often including exact GPS latitude/longitude coordinates, camera model, lens serial, and capture timestamps.",
    relatedToolHref: "/metadata",
    relatedToolLabel: "Inspect & Strip EXIF Now",
    sections: [
      {
        heading: "What Sensitive Data Hides Inside Photos?",
        paragraphs: [
          "While social platforms strip some metadata on upload, sending original files via email, Slack, classified marketplaces, Craigslist, or forums exposes full EXIF headers to anyone who downloads the file.",
        ],
        bullets: [
          "Exact GPS coordinates pointing to your home or workplace",
          "Device make, model, operating system version, and software edits",
          "Original capture timestamps and embedded thumbnail previews",
        ],
      },
      {
        heading: "How Local Browser Stripping Works",
        paragraphs: [
          "Instead of trusting a remote cloud tool with private photos you want sanitized, PurePixelKit inspects the binary APP1/PNG chunks locally and re-renders pure pixel data onto a fresh canvas—discarding every hidden header permanently.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does stripping EXIF metadata reduce image quality?",
        answer:
          "At 95%–100% JPEG or lossless PNG export, visual quality remains virtually unchanged while file size often drops by 20KB–80KB from removed metadata and embedded thumbnails.",
      },
    ],
  },
  {
    slug: "ecommerce-product-image-seo-checklist",
    title: "E-Commerce Product Image SEO Checklist for Shopify, Etsy & WooCommerce",
    metaTitle: "E-Commerce Product Image SEO Checklist",
    metaDescription:
      "Optimize product filenames, alt text, square dimensions, and WebP compression to rank higher in Google Shopping and Image Search.",
    category: "E-Commerce SEO",
    readTime: "5 min read",
    updatedAt: "2026-10-30",
    intro:
      "Slow product galleries kill conversion rates—especially on mobile traffic where every extra second of image load costs real revenue. Follow this concise product image checklist.",
    relatedToolHref: "/resize-for-shopify-product",
    relatedToolLabel: "Resize Product Images",
    sections: [
      {
        heading: "Descriptive Filenames & Alt Attributes",
        paragraphs: [
          "Replace camera names like IMG_4821.jpg with descriptive, hyphenated filenames such as leather-weekender-duffel-bag-brown.webp before uploading.",
        ],
      },
      {
        heading: "Consistent Aspect Ratios & Under-150KB Payloads",
        paragraphs: [
          "Stick to a single aspect ratio (such as 1:1 2048×2048 or 1600×1600) across your store catalog so cards align cleanly without layout shifts, then compress thumbnails cleanly under 150KB.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does stripping EXIF hurt product SEO?",
        answer:
          "No—Google evaluates your visible filename, surrounding text, alt tag, and structured product data rather than hidden camera EXIF headers.",
      },
    ],
  },
  {
    slug: "favicon-sizes-and-manifest-best-practices",
    title: "Modern Favicon Sizes & Web Manifest Setup Guide (2026)",
    metaTitle: "Favicon Sizes & Web Manifest Guide (2026)",
    metaDescription:
      "Learn exactly which favicon.ico, PNG, Apple Touch Icon, and manifest sizes modern browsers and Google Search results expect.",
    category: "Web Development",
    readTime: "4 min read",
    updatedAt: "2026-10-20",
    intro:
      "You no longer need 25 bloated icon files in your head tag. Modern browsers, mobile home screens, and Google Search need just a clean handful of well-sized assets.",
    relatedToolHref: "/favicon-generator",
    relatedToolLabel: "Generate Complete Favicon Pack",
    sections: [
      {
        heading: "The Minimal High-Coverage Icon Set",
        paragraphs: [
          "Include a multi-resolution favicon.ico (16×16, 32×32, 48×48) for Google Search and legacy browsers, an 180×180 Apple Touch Icon for iOS, and 192×192 + 512×512 PNGs inside site.webmanifest for Android PWAs.",
        ],
        bullets: [
          "favicon.ico (48×48 compatible so Google Search displays a sharp site icon)",
          "apple-touch-icon.png (180×180 px)",
          "icon-192.png & icon-512.png referenced in site.webmanifest",
        ],
      },
    ],
    faqs: [
      {
        question: "Why does Google Search care about 48×48 favicons?",
        answer:
          "Google Search guidelines specify that favicons must be a multiple of 48px square (or SVG) to display reliably next to your domain in mobile and desktop SERPs.",
      },
    ],
  },
];

export function getGuideBySlug(slug: string): EditorialGuide | undefined {
  return EDITORIAL_GUIDES.find((g) => g.slug === slug);
}

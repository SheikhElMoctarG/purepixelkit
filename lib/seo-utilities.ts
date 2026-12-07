import type { FaqItem } from "./seo-catalog";

export type UtilityToolType =
  | "heic-jpg"
  | "heic-png"
  | "heic-webp"
  | "img-to-pdf"
  | "pdf-to-jpg"
  | "pdf-to-png"
  | "merge-pdf"
  | "split-pdf"
  | "redact"
  | "beautifier"
  | "circle-crop"
  | "grid-split"
  | "aspect-ratio"
  | "svg-opt"
  | "img-base64"
  | "remove-bg";

export interface UtilityPresetPage {
  kind: "utility";
  slug: string;
  utilityType: UtilityToolType;
  parentLabel: string;
  parentHref: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  badge: string;
  specs: { label: string; value: string }[];
  faqs: FaqItem[];
}

export const UTILITY_PAGES: UtilityPresetPage[] = [
  {
    kind: "utility",
    slug: "heic-to-jpg",
    utilityType: "heic-jpg",
    parentLabel: "HEIC Converter",
    parentHref: "/heic-converter",
    title: "HEIC to JPG Converter",
    metaTitle: "HEIC to JPG Converter Online Free (No Upload) | PurePixelKit",
    metaDescription:
      "Convert iPhone .HEIC and .HEIF photos to universal JPG offline inside your browser in batches. Zero uploads, zero watermarks.",
    h1: "Convert HEIC to JPG Online Free",
    subtitle:
      "Decode Apple iPhone .HEIC and .HEIF photos directly inside your browser into compatible JPEG files for Windows, Android, and upload forms.",
    badge: "HEIC → JPG",
    specs: [
      { label: "Engine", value: "libheif WebAssembly (Local)" },
      { label: "Output Format", value: "JPEG (.jpg)" },
      { label: "Batch Support", value: "Multi-file + ZIP Export" },
    ],
    faqs: [
      {
        question: "Why won't Windows or online forms open my .HEIC photos?",
        answer:
          "Apple saves iPhone photos in HEVC/HEIC by default. Converting to JPG makes every picture instantly readable across Windows PCs, Android devices, and web portals.",
      },
      {
        question: "Are my personal iPhone photos sent to a server?",
        answer: "No. Decoding and JPEG encoding run 100% inside your browser tab.",
      },
    ],
  },
  {
    kind: "utility",
    slug: "heic-to-png",
    utilityType: "heic-png",
    parentLabel: "HEIC Converter",
    parentHref: "/heic-converter",
    title: "HEIC to PNG Converter",
    metaTitle: "HEIC to PNG Converter Online Free (Lossless, No Upload) | PurePixelKit",
    metaDescription:
      "Turn iPhone .HEIC photos into lossless PNG images inside your browser without quality loss or cloud uploads.",
    h1: "Convert HEIC to PNG Losslessly",
    subtitle:
      "Export crisp uncompressed PNG copies from Apple HEIC and HEIF images directly on your own device.",
    badge: "HEIC → PNG",
    specs: [
      { label: "Compression", value: "Lossless PNG" },
      { label: "Processing Location", value: "100% Browser Memory" },
      { label: "Batch Export", value: "ZIP Archive Included" },
    ],
    faqs: [
      {
        question: "When should I choose PNG over JPG for HEIC conversion?",
        answer:
          "Use PNG when editing documents, screenshots, or graphics where avoiding JPEG artifacts matters.",
      },
    ],
  },
  {
    kind: "utility",
    slug: "heic-to-webp",
    utilityType: "heic-webp",
    parentLabel: "HEIC Converter",
    parentHref: "/heic-converter",
    title: "HEIC to WebP Converter",
    metaTitle: "HEIC to WebP Converter Online Free (Smaller Web Images) | PurePixelKit",
    metaDescription:
      "Convert iPhone .HEIC photos straight to lightweight SEO-friendly WebP format inside your browser without uploading files.",
    h1: "Convert HEIC to WebP for Fast Web Pages",
    subtitle:
      "Skip two-step conversions—turn iPhone HEIC camera shots directly into compact WebP assets ready for blogs and Shopify.",
    badge: "HEIC → WebP",
    specs: [
      { label: "Target Format", value: "WebP (.webp)" },
      { label: "Size Reduction", value: "Typically 25–35% smaller than JPG" },
    ],
    faqs: [
      {
        question: "Is WebP supported across modern browsers?",
        answer:
          "Yes. Chrome, Safari, Edge, and Firefox all support WebP natively, making it ideal for fast Core Web Vitals scores.",
      },
    ],
  },
  {
    kind: "utility",
    slug: "jpg-to-pdf",
    utilityType: "img-to-pdf",
    parentLabel: "PDF Toolkit",
    parentHref: "/pdf-tools",
    title: "JPG to PDF Converter",
    metaTitle: "JPG to PDF Converter Online Free (Private, Zero Upload) | PurePixelKit",
    metaDescription:
      "Combine one or many JPG/JPEG photos into a clean A4, US Letter, or full-bleed PDF privately in your browser without server uploads.",
    h1: "Convert JPG to PDF Privately",
    subtitle:
      "Merge receipts, ID scans, and JPEG photos into a printable PDF document in seconds without uploading private paperwork online.",
    badge: "JPG → PDF",
    specs: [
      { label: "Page Presets", value: "A4, US Letter, Fit-to-Image" },
      { label: "Page Ordering", value: "Drag-free Up/Down Reorder" },
      { label: "Security", value: "100% Offline Browser Memory" },
    ],
    faqs: [
      {
        question: "Can I combine multiple JPG files into one PDF?",
        answer:
          "Yes. Drop as many JPG, PNG, or HEIC images as needed, reorder the page sequence, and download one compiled PDF.",
      },
    ],
  },
  {
    kind: "utility",
    slug: "png-to-pdf",
    utilityType: "img-to-pdf",
    parentLabel: "PDF Toolkit",
    parentHref: "/pdf-tools",
    title: "PNG to PDF Converter",
    metaTitle: "PNG to PDF Converter Online Free (No Upload) | PurePixelKit",
    metaDescription:
      "Turn PNG screenshots, diagrams, and transparent graphics into an A4 or custom-fit PDF locally inside your browser.",
    h1: "Convert PNG Screenshots & Graphics to PDF",
    subtitle:
      "Compile sharp PNG slides, invoices, and mockups into a single cleanly formatted PDF document with custom margins.",
    badge: "PNG → PDF",
    specs: [
      { label: "PNG Fidelity", value: "Lossless Embedded PNG Streams" },
      { label: "Margins", value: "Adjustable 0–64 pt" },
    ],
    faqs: [
      {
        question: "Does PNG to PDF preserve sharp screenshot typography?",
        answer:
          "Yes. PNG assets embed natively via pdf-lib without extra JPEG re-compression blur.",
      },
    ],
  },
  {
    kind: "utility",
    slug: "pdf-to-jpg",
    utilityType: "pdf-to-jpg",
    parentLabel: "PDF Toolkit",
    parentHref: "/pdf-tools",
    title: "PDF to JPG Converter",
    metaTitle: "PDF to JPG Converter Online Free (No Upload) | PurePixelKit",
    metaDescription:
      "Extract pages from any PDF file into lightweight JPG images locally inside your browser with batch ZIP download.",
    h1: "Convert PDF Pages to JPG Offline",
    subtitle:
      "Render every PDF page or custom page ranges (e.g. 1-3, 5) into lightweight JPG photos inside your browser tab.",
    badge: "PDF → JPG",
    specs: [
      { label: "Renderer", value: "Mozilla PDF.js Worker (Local)" },
      { label: "Resolution", value: "1× to 3× Crisp Scale" },
      { label: "Batch Export", value: "Individual + ZIP Archive" },
    ],
    faqs: [
      {
        question: "Can I extract only specific PDF pages as JPG?",
        answer:
          "Yes. Enter a page range like 1-3, 5 to export only the pages you need instead of converting a massive file.",
      },
    ],
  },
  {
    kind: "utility",
    slug: "pdf-to-png",
    utilityType: "pdf-to-png",
    parentLabel: "PDF Toolkit",
    parentHref: "/pdf-tools",
    title: "PDF to PNG Converter",
    metaTitle: "PDF to PNG Converter Online Free (Sharp Text, No Upload) | PurePixelKit",
    metaDescription:
      "Convert PDF pages into crisp lossless PNG images up to 3x resolution inside your browser with zero file uploads.",
    h1: "Convert PDF Pages to High-Res PNG",
    subtitle:
      "Turn contracts, charts, and presentation slides inside any PDF into razor-sharp PNG images locally.",
    badge: "PDF → PNG",
    specs: [
      { label: "Output Format", value: "Lossless PNG" },
      { label: "Zoom Render", value: "Up to 3× HiDPI Scale" },
    ],
    faqs: [
      {
        question: "Why pick PNG instead of JPG for PDF conversion?",
        answer:
          "PDF documents contain sharp black text, tables, and thin lines—PNG keeps them crisp without mosquito artifacts.",
      },
    ],
  },
  {
    kind: "utility",
    slug: "merge-pdf",
    utilityType: "merge-pdf",
    parentLabel: "PDF Toolkit",
    parentHref: "/pdf-tools",
    title: "Merge PDF Files Online",
    metaTitle: "Merge PDF Files Online Free (Private, Zero Upload) | PurePixelKit",
    metaDescription:
      "Combine multiple PDF documents into one ordered PDF directly inside your browser without uploading sensitive contracts.",
    h1: "Merge Multiple PDFs Privately in Browser",
    subtitle:
      "Join tax forms, invoices, resumes, and scanned agreements cleanly into one PDF — zero bytes ever leave your computer.",
    badge: "Merge PDF",
    specs: [
      { label: "Library", value: "pdf-lib Client Engine" },
      { label: "File Limit", value: "Memory-only (No Cloud Caps)" },
    ],
    faqs: [
      {
        question: "Is merging confidential PDFs safe here?",
        answer:
          "Yes. All page copying executes in client JavaScript memory—nothing is sent to any external server.",
      },
    ],
  },
  {
    kind: "utility",
    slug: "split-pdf",
    utilityType: "split-pdf",
    parentLabel: "PDF Toolkit",
    parentHref: "/pdf-tools",
    title: "Split PDF Pages Online",
    metaTitle: "Split PDF Online Free — Extract Pages or Burst ZIP | PurePixelKit",
    metaDescription:
      "Extract selected page ranges (e.g. 1-4) from a PDF or split every page into separate PDF files in one ZIP locally.",
    h1: "Split & Extract PDF Pages Offline",
    subtitle:
      "Pull out individual chapters, invoices, or signature pages from any PDF in seconds without server uploads.",
    badge: "Split PDF",
    specs: [
      { label: "Modes", value: "Custom Range Extract / Burst All Pages" },
      { label: "Archive", value: "Automatic ZIP for Multi-File Splits" },
    ],
    faqs: [
      {
        question: "How do I separate every page of a PDF into its own file?",
        answer:
          "Select Split Every Page (ZIP), drop your PDF, and download a ZIP containing cleanly numbered single-page PDFs.",
      },
    ],
  },
  {
    kind: "utility",
    slug: "blur-part-of-image",
    utilityType: "redact",
    parentLabel: "Blur & Watermark",
    parentHref: "/redact-watermark",
    title: "Blur or Pixelate Part of Image",
    metaTitle: "Blur or Pixelate Part of Image Online (No Upload) | PurePixelKit",
    metaDescription:
      "Drag boxes over faces, license plates, phone numbers, or credit cards to irreversibly pixelate, blur, or blackout areas offline.",
    h1: "Blur or Pixelate Sensitive Parts of an Image",
    subtitle:
      "Protect identities and private screenshot details with irreversible mosaic pixelation, Gaussian blur, or solid blackout.",
    badge: "Blur & Redact",
    specs: [
      { label: "Redaction Types", value: "Mosaic Pixelate, Gaussian Blur, Solid Blackout" },
      { label: "Resolution", value: "Full Original Export Resolution" },
    ],
    faqs: [
      {
        question: "Can someone reverse mosaic pixelation or blackout exported here?",
        answer:
          "No. PurePixelKit bakes the downsampled mosaic blocks and solid black rectangles permanently into flattened PNG/JPG/WebP pixels.",
      },
    ],
  },
  {
    kind: "utility",
    slug: "add-watermark-to-photo",
    utilityType: "redact",
    parentLabel: "Blur & Watermark",
    parentHref: "/redact-watermark",
    title: "Add Watermark to Photo",
    metaTitle: "Add Custom Watermark to Photo Online Free (No Upload) | PurePixelKit",
    metaDescription:
      "Stamp diagonal tiled text, copyright notices, or corner brand watermarks onto product photos and drafts inside your browser.",
    h1: "Add Text Watermark to Photos Locally",
    subtitle:
      "Protect store photography, design drafts, and ID scans with customizable repeating diagonal or corner watermarks.",
    badge: "Watermark",
    specs: [
      { label: "Layouts", value: "Diagonal Full Grid, Centered Stamp, Corner Badge" },
      { label: "Styling", value: "Custom Color, Size & Opacity" },
    ],
    faqs: [
      {
        question: "What layout prevents people from cropping out my watermark?",
        answer:
          "Choose Diagonal Full Grid with 25%–40% opacity so your brand or purpose notice spans edge-to-edge.",
      },
    ],
  },
  {
    kind: "utility",
    slug: "pretty-screenshot-generator",
    utilityType: "beautifier",
    parentLabel: "Screenshot Beautifier",
    parentHref: "/screenshot-beautifier",
    title: "Pretty Screenshot & Mockup Generator",
    metaTitle: "Pretty Screenshot Generator — Gradients & Mac Frames | PurePixelKit",
    metaDescription:
      "Turn raw screenshots into polished X, LinkedIn, and Product Hunt graphics with gradient backdrops, macOS windows, and soft shadows.",
    h1: "Beautify Screenshots with Gradients & Frames",
    subtitle:
      "Paste any screenshot with Ctrl+V or upload a file to generate studio-grade social cards with zero watermarks.",
    badge: "Mockup Frame",
    specs: [
      { label: "Frames", value: "Light macOS Chrome, Dark Window, Clean Card" },
      { label: "Aspect Ratios", value: "Auto, 16:9, 4:3, 1:1, 9:16" },
    ],
    faqs: [
      {
        question: "Can I copy the framed screenshot straight to clipboard?",
        answer: "Yes! Click Copy PNG or download high-resolution PNG, WebP, or JPG files.",
      },
    ],
  },
  {
    kind: "utility",
    slug: "crop-image-into-circle",
    utilityType: "circle-crop",
    parentLabel: "Crop, Grid & Ratio",
    parentHref: "/crop-split",
    title: "Crop Image Into Circle (PNG)",
    metaTitle: "Crop Image Into Circle Online Free (Transparent PNG) | PurePixelKit",
    metaDescription:
      "Turn any square or portrait headshot into a transparent circular PNG avatar with optional border ring and pan/zoom controls.",
    h1: "Crop Image Into a Transparent Circle",
    subtitle:
      "Frame team headshots, Slack/Discord avatars, and testimonial portraits into crisp circular PNG or WebP images.",
    badge: "Circle Crop",
    specs: [
      { label: "Background", value: "True Alpha Transparency or Solid Matte" },
      { label: "Sizes", value: "512×512, 800×800, 1200×1200 px" },
    ],
    faqs: [
      {
        question: "Will the corners outside the circle stay transparent?",
        answer:
          "Yes, when exporting Transparent PNG or WebP with Transparent matting enabled.",
      },
    ],
  },
  {
    kind: "utility",
    slug: "instagram-grid-splitter",
    utilityType: "grid-split",
    parentLabel: "Crop, Grid & Ratio",
    parentHref: "/crop-split",
    title: "Instagram Grid Splitter (3×3 / 3×1)",
    metaTitle: "Instagram 3x3 Grid Photo Splitter Free (ZIP Download) | PurePixelKit",
    metaDescription:
      "Slice one wide or square photo into 9, 6, or 3 seamless Instagram profile grid tiles with lossless PNG export and ZIP download.",
    h1: "Split Photos for Instagram Profile Grids",
    subtitle:
      "Generate 3×3, 3×2, or 3×1 profile mosaics with numbered tiles and one-click ZIP download in exact browser quality.",
    badge: "Grid 3×3",
    specs: [
      { label: "Grid Layouts", value: "3×3 (9 tiles), 3×2 (6 tiles), 3×1 (3 tiles)" },
      { label: "Archive", value: "Lossless PNG Tiles in ZIP" },
    ],
    faqs: [
      {
        question: "What order should I post the split tiles on Instagram?",
        answer:
          "Post the highest numbered tile (#09) first and work backward to #01 so #01 appears at the top-left of your grid.",
      },
    ],
  },
  {
    kind: "utility",
    slug: "aspect-ratio-calculator",
    utilityType: "aspect-ratio",
    parentLabel: "Crop, Grid & Ratio",
    parentHref: "/crop-split",
    title: "Aspect Ratio Calculator",
    metaTitle: "Image & Video Aspect Ratio Calculator + CSS Snippet | PurePixelKit",
    metaDescription:
      "Compute simplified pixel ratios (16:9, 4:5, 1.91:1), lock proportional resize widths/heights, and copy CSS aspect-ratio rules.",
    h1: "Image & Screen Aspect Ratio Calculator",
    subtitle:
      "Solve exact proportional resize dimensions and grab simplified aspect ratios plus ready CSS snippets instantly.",
    badge: "W:H Ratio",
    specs: [
      { label: "Includes", value: "Simplified Ratio, Decimal Factor, CSS Property" },
      { label: "Presets", value: "16:9 HD, 4:5 IG Portrait, 1.91:1 OG, 9:16 Shorts" },
    ],
    faqs: [
      {
        question: "How is simplified aspect ratio calculated?",
        answer:
          "By dividing both pixel width and height by their Greatest Common Divisor (GCD), reducing 1920×1080 cleanly to 16:9.",
      },
    ],
  },
  {
    kind: "utility",
    slug: "svg-optimizer",
    utilityType: "svg-opt",
    parentLabel: "SVG & Base64",
    parentHref: "/svg-base64",
    title: "SVG Optimizer & Cleaner",
    metaTitle: "SVG Optimizer & Minifier Online Free (Client-Side) | PurePixelKit",
    metaDescription:
      "Shrink SVG icons and vector illustrations by removing comments, editor metadata, empty groups, and excessive decimal precision offline.",
    h1: "Optimize & Minify SVG Markup in Browser",
    subtitle:
      "Strip bloated Illustrator/Inkscape namespaces, XML headers, and redundant path decimals with instant vector preview.",
    badge: "SVG Minify",
    specs: [
      { label: "Cleanup", value: "Comments, XML Prolog, Editor Tags, Decimals" },
      { label: "Bonus", value: "Optional currentColor Conversion" },
    ],
    faqs: [
      {
        question: "What does replacing fills with currentColor do?",
        answer:
          "It lets CSS color properties recolor inline SVG icons automatically for dark mode and hover states.",
      },
    ],
  },
  {
    kind: "utility",
    slug: "image-to-base64",
    utilityType: "img-base64",
    parentLabel: "SVG & Base64",
    parentHref: "/svg-base64",
    title: "Image to Base64 / Data URI",
    metaTitle: "Image to Base64 & Data URI Converter (CSS/HTML Snippets) | PurePixelKit",
    metaDescription:
      "Encode PNG, SVG, WebP, or JPG files to Base64 Data URIs, CSS background-image snippets, and decode Base64 strings back to images.",
    h1: "Convert Image to Base64 Data URI",
    subtitle:
      "Generate copy-ready Data URIs, CSS url() blocks, HTML img tags, and decode Base64 strings back into downloadable images.",
    badge: "Base64 URI",
    specs: [
      { label: "Outputs", value: "Data URI, Raw Base64, CSS Rule, HTML Tag" },
      { label: "Reverse Tool", value: "Base64 → Image Decoder Included" },
    ],
    faqs: [
      {
        question: "Does Base64 increase image byte size?",
        answer:
          "Yes, Base64 encoding adds ~33% overhead, so it works best for tiny UI icons and inline critical placeholders rather than large photos.",
      },
    ],
  },
  {
    kind: "utility",
    slug: "remove-background-free",
    utilityType: "remove-bg",
    parentLabel: "AI Background Remover",
    parentHref: "/remove-background",
    title: "Remove Background Free HD",
    metaTitle: "Remove Image Background Free HD (No Watermark, Browser AI) | PurePixelKit",
    metaDescription:
      "Erase backgrounds from products, portraits, and graphics in full HD inside your browser using local ONNX AI — no signup or watermark.",
    h1: "Remove Image Background Free in Full HD",
    subtitle:
      "Export clean transparent PNG/WebP cutouts or place subjects on crisp white studio backgrounds locally in your browser.",
    badge: "HD Cutout",
    specs: [
      { label: "AI Runtime", value: "Local ONNX WebAssembly (IMG.LY ISNet)" },
      { label: "Watermarks", value: "Zero — Full Resolution Export" },
    ],
    faqs: [
      {
        question: "Does my image get uploaded during AI background removal?",
        answer:
          "Never. Your browser downloads the open segmentation weights into local cache and processes your image privately on your device.",
      },
    ],
  },
];

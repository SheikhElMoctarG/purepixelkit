import {
  Circle,
  Crop,
  Droplets,
  Eraser,
  FileImage,
  FileText,
  Frame,
  Gauge,
  Globe,
  Grid,
  Layers,
  Mail,
  Maximize2,
  QrCode,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Wifi,
} from "lucide-react";
import type { CustomSelectOption } from "@/components/CustomSelect";

export const COMPRESSION_MODE_OPTIONS: CustomSelectOption[] = [
  {
    value: "target",
    label: "Target KB Limit",
    badge: "Auto",
    description: "Binary-search quality to stay strictly under KB cap",
    icon: <Gauge className="h-4 w-4" />,
  },
  {
    value: "quality",
    label: "Quality Slider",
    badge: "10–100%",
    description: "Pick an exact JPEG/WebP/AVIF encoding quality",
    icon: <SlidersHorizontal className="h-4 w-4" />,
  },
];

export const COMPRESS_FORMAT_OPTIONS: CustomSelectOption[] = [
  {
    value: "image/webp",
    label: "WebP",
    badge: ".webp",
    description: "Smallest for Web & Core Web Vitals",
    icon: <Sparkles className="h-4 w-4" />,
  },
  {
    value: "image/jpeg",
    label: "JPEG",
    badge: ".jpg",
    description: "Universal compatibility for portals & forms",
    icon: <FileImage className="h-4 w-4" />,
  },
  {
    value: "image/png",
    label: "PNG",
    badge: ".png",
    description: "Lossless with alpha transparency",
    icon: <Layers className="h-4 w-4" />,
  },
  {
    value: "image/avif",
    label: "AVIF",
    badge: ".avif",
    description: "Next-gen high-efficiency compression",
    icon: <Sparkles className="h-4 w-4" />,
  },
  {
    value: "original",
    label: "Keep Original Format",
    description: "Preserve source file type automatically",
    icon: <FileImage className="h-4 w-4" />,
  },
];

export const CONVERT_FORMAT_OPTIONS: CustomSelectOption[] = [
  {
    value: "image/png",
    label: "PNG",
    badge: ".png",
    description: "Lossless with full alpha transparency",
    icon: <Layers className="h-4 w-4" />,
  },
  {
    value: "image/jpeg",
    label: "JPG / JPEG",
    badge: ".jpg",
    description: "Universal compatibility across all apps",
    icon: <FileImage className="h-4 w-4" />,
  },
  {
    value: "image/webp",
    label: "WebP",
    badge: ".webp",
    description: "Fast SEO-friendly web format",
    icon: <Sparkles className="h-4 w-4" />,
  },
  {
    value: "image/avif",
    label: "AVIF",
    badge: ".avif",
    description: "Ultra-compact modern web format",
    icon: <Sparkles className="h-4 w-4" />,
  },
];

export const SVG_SCALE_OPTIONS: CustomSelectOption[] = [
  { value: "1", label: "1× Native SVG Size", badge: "1×", description: "Matches SVG viewBox width/height" },
  { value: "2", label: "2× Retina PNG/WebP", badge: "2×", description: "Crisp standard HiDPI web asset" },
  { value: "3", label: "3× High-DPI", badge: "3×", description: "Extra sharp for mobile & slides" },
  { value: "4", label: "4× Ultra Sharp", badge: "4×", description: "Print & presentation-grade raster" },
];

export const RESIZE_FIT_OPTIONS: CustomSelectOption[] = [
  {
    value: "cover",
    label: "Cover",
    badge: "Crop",
    description: "Smart center crop filling entire box",
    icon: <Crop className="h-4 w-4" />,
  },
  {
    value: "contain",
    label: "Contain",
    badge: "Pad",
    description: "Keep full photo inside box with fill",
    icon: <Maximize2 className="h-4 w-4" />,
  },
  {
    value: "stretch",
    label: "Stretch",
    badge: "Exact",
    description: "Force exact width & height proportions",
    icon: <Maximize2 className="h-4 w-4" />,
  },
];

export const RESIZE_FORMAT_OPTIONS: CustomSelectOption[] = COMPRESS_FORMAT_OPTIONS.filter(
  (opt) => opt.value === "image/jpeg" || opt.value === "image/png" || opt.value === "image/webp",
);

export const METADATA_EXPORT_OPTIONS: CustomSelectOption[] = [
  {
    value: "original",
    label: "Keep Original Format",
    description: "Strip EXIF while matching source format",
    icon: <ShieldCheck className="h-4 w-4" />,
  },
  {
    value: "image/jpeg",
    label: "Export Clean JPEG",
    badge: ".jpg",
    description: "Fresh sRGB JPEG with zero GPS/camera tags",
    icon: <FileImage className="h-4 w-4" />,
  },
  {
    value: "image/png",
    label: "Export Clean PNG",
    badge: ".png",
    description: "Fresh lossless PNG without metadata chunks",
    icon: <Layers className="h-4 w-4" />,
  },
  {
    value: "image/webp",
    label: "Export Clean WebP",
    badge: ".webp",
    description: "Compact clean WebP ready for publishing",
    icon: <Sparkles className="h-4 w-4" />,
  },
];

export const QR_CONTENT_OPTIONS: CustomSelectOption[] = [
  {
    value: "url",
    label: "Website URL or Plain Text",
    description: "Permanent link or text payload",
    icon: <Globe className="h-4 w-4" />,
  },
  {
    value: "wifi",
    label: "Wi-Fi Network Credentials",
    description: "Scan to join WPA/WPA2 Wi-Fi automatically",
    icon: <Wifi className="h-4 w-4" />,
  },
  {
    value: "email",
    label: "Email Address (mailto:)",
    description: "Opens compose email draft on scan",
    icon: <Mail className="h-4 w-4" />,
  },
];

export const QR_EC_OPTIONS: CustomSelectOption[] = [
  { value: "L", label: "L — Compact", badge: "7%", description: "Smallest grid density" },
  { value: "M", label: "M — Standard", badge: "15%", description: "Balanced default reliability", icon: <QrCode className="h-4 w-4" /> },
  { value: "Q", label: "Q — Print Ready", badge: "25%", description: "Good for flyers & labels" },
  { value: "H", label: "H — Maximum Resilience", badge: "30%", description: "Best for outdoor & textured prints" },
];

export const HEIC_FORMAT_OPTIONS: CustomSelectOption[] = [
  {
    value: "image/jpeg",
    label: "JPG / JPEG",
    badge: ".jpg",
    description: "Universal format for Windows, Android & forms",
    icon: <FileImage className="h-4 w-4" />,
  },
  {
    value: "image/png",
    label: "PNG (Lossless)",
    badge: ".png",
    description: "Uncompressed quality with zero artifacts",
    icon: <Layers className="h-4 w-4" />,
  },
  {
    value: "image/webp",
    label: "WebP",
    badge: ".webp",
    description: "Compact modern web & email format",
    icon: <Sparkles className="h-4 w-4" />,
  },
];

export const PDF_PAGE_SIZE_OPTIONS: CustomSelectOption[] = [
  {
    value: "a4",
    label: "A4 Portrait / Auto",
    badge: "A4",
    description: "Standard international print page (210×297 mm)",
    icon: <FileText className="h-4 w-4" />,
  },
  {
    value: "letter",
    label: "US Letter",
    badge: "8.5×11\"",
    description: "Standard North American print page",
    icon: <FileText className="h-4 w-4" />,
  },
  {
    value: "fit",
    label: "Fit to Each Image",
    badge: "Original",
    description: "Zero borders — page matches exact photo ratio",
    icon: <Maximize2 className="h-4 w-4" />,
  },
];

export const PDF_IMAGE_FORMAT_OPTIONS: CustomSelectOption[] = [
  {
    value: "image/png",
    label: "PNG (Sharp Text)",
    badge: ".png",
    description: "Crisp diagrams, scans & receipts",
    icon: <Layers className="h-4 w-4" />,
  },
  {
    value: "image/jpeg",
    label: "JPG (Smaller Size)",
    badge: ".jpg",
    description: "Lightweight photo-heavy pages",
    icon: <FileImage className="h-4 w-4" />,
  },
];

export const REDACT_MODE_OPTIONS: CustomSelectOption[] = [
  {
    value: "pixelate",
    label: "Mosaic Pixelate",
    badge: "Safe",
    description: "Irreversible blocky mosaic over sensitive regions",
    icon: <Grid className="h-4 w-4" />,
  },
  {
    value: "blur",
    label: "Gaussian Blur",
    badge: "Soft",
    description: "Heavy privacy blur for faces & backgrounds",
    icon: <Droplets className="h-4 w-4" />,
  },
  {
    value: "blackout",
    label: "Solid Blackout",
    badge: "Strict",
    description: "100% opaque bar for IDs, cards & document leaks",
    icon: <ShieldAlert className="h-4 w-4" />,
  },
];

export const WATERMARK_POS_OPTIONS: CustomSelectOption[] = [
  { value: "tiled", label: "Diagonal Full Grid", badge: "Protected", description: "Repeats across entire image against cropping" },
  { value: "bottom-right", label: "Bottom-Right Corner", badge: "Subtle", description: "Clean signature badge in lower corner" },
  { value: "center", label: "Centered Stamp", badge: "Proof", description: "Bold proof mark in center of frame" },
];

export const FRAME_RATIO_OPTIONS: CustomSelectOption[] = [
  { value: "auto", label: "Auto Padding", badge: "Auto", description: "Natural frame around screenshot size", icon: <Frame className="h-4 w-4" /> },
  { value: "16:9", label: "16:9 Widescreen", badge: "16:9", description: "YouTube, X/Twitter & blog hero cards", icon: <Frame className="h-4 w-4" /> },
  { value: "4:3", label: "4:3 Presentation", badge: "4:3", description: "Slide decks & LinkedIn carousels", icon: <Frame className="h-4 w-4" /> },
  { value: "1:1", label: "1:1 Square", badge: "1:1", description: "Instagram & Product Hunt cards", icon: <Frame className="h-4 w-4" /> },
  { value: "9:16", label: "9:16 Story / Vertical", badge: "9:16", description: "Reels, Shorts & mobile previews", icon: <Frame className="h-4 w-4" /> },
];

export const CROP_GRID_OPTIONS: CustomSelectOption[] = [
  { value: "3x3", label: "3×3 Grid (9 Tiles)", badge: "3×3", description: "Classic Instagram full profile mosaic", icon: <Grid className="h-4 w-4" /> },
  { value: "3x2", label: "3×2 Grid (6 Tiles)", badge: "3×2", description: "Wide two-row showcase banner", icon: <Grid className="h-4 w-4" /> },
  { value: "3x1", label: "3×1 Panoramic Strip (3 Tiles)", badge: "3×1", description: "Single-row three-post panorama", icon: <Crop className="h-4 w-4" /> },
];

export const CIRCLE_BG_OPTIONS: CustomSelectOption[] = [
  { value: "transparent", label: "Transparent PNG / WebP", badge: "Alpha", description: "Clean cutout outside circle", icon: <Circle className="h-4 w-4" /> },
  { value: "#ffffff", label: "White Matting", badge: "#FFF", description: "Solid white background for JPEG portals" },
  { value: "#0f172a", label: "Slate Dark Matting", badge: "#0F172A", description: "Dark frame for light UI badges" },
];

export const BG_MODEL_OPTIONS: CustomSelectOption[] = [
  {
    value: "isnet_quint8",
    label: "Fast Compact Model (~40 MB)",
    badge: "Fast",
    description: "Quicker first-time download & speedy CPU run",
    icon: <Eraser className="h-4 w-4" />,
  },
  {
    value: "isnet_fp16",
    label: "Balanced Precision (~80 MB)",
    badge: "HD",
    description: "Finer hair & complex product edges",
    icon: <Sparkles className="h-4 w-4" />,
  },
];

export const BG_OUTPUT_OPTIONS: CustomSelectOption[] = [
  {
    value: "image/png",
    label: "Transparent PNG",
    badge: ".png",
    description: "True alpha transparency for cutouts & stores",
    icon: <Layers className="h-4 w-4" />,
  },
  {
    value: "image/webp",
    label: "Transparent WebP",
    badge: ".webp",
    description: "Much smaller transparent asset for websites",
    icon: <Sparkles className="h-4 w-4" />,
  },
];

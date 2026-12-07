import {
  Crop,
  FileImage,
  Gauge,
  Globe,
  Layers,
  Mail,
  Maximize2,
  QrCode,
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

import JSZip from "jszip";

export type OutputFormat = "original" | "image/webp" | "image/jpeg" | "image/png" | "image/avif";

export interface ProcessedImage {
  id: string;
  originalName: string;
  outputName: string;
  originalSize: number;
  outputSize: number;
  originalWidth: number;
  originalHeight: number;
  outputWidth: number;
  outputHeight: number;
  mimeType: string;
  blob: Blob;
  previewUrl: string;
  originalUrl: string;
  qualityUsed: number;
  hitTarget: boolean;
  note?: string;
}

export function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(k)), sizes.length - 1);
  const val = bytes / Math.pow(k, i);
  return `${val >= 100 || i === 0 ? Math.round(val) : val.toFixed(1)} ${sizes[i]}`;
}

export function getExtensionForMime(mime: string): string {
  switch (mime) {
    case "image/webp":
      return "webp";
    case "image/jpeg":
      return "jpg";
    case "image/png":
      return "png";
    case "image/avif":
      return "avif";
    case "image/svg+xml":
      return "svg";
    default:
      return "png";
  }
}

export function resolveOutputMime(originalType: string, requested: OutputFormat): string {
  if (requested !== "original") {
    return requested;
  }
  if (
    originalType === "image/jpeg" ||
    originalType === "image/png" ||
    originalType === "image/webp" ||
    originalType === "image/avif"
  ) {
    return originalType;
  }
  return "image/png";
}

export function buildOutputFilename(originalName: string, mime: string, suffix = ""): string {
  const dotIdx = originalName.lastIndexOf(".");
  const base = dotIdx > 0 ? originalName.slice(0, dotIdx) : originalName;
  const safeBase = base.replace(/[^a-zA-Z0-9-_]+/g, "-").replace(/^-+|-+$/g, "") || "image";
  const ext = getExtensionForMime(mime);
  return `${safeBase}${suffix}.${ext}`;
}

export function isHeicLikeFile(file: Blob): boolean {
  const mime = (file.type || "").toLowerCase();
  if (mime === "image/heic" || mime === "image/heif") return true;
  if ("name" in file && typeof (file as File).name === "string") {
    return /\.(heic|heif)$/i.test((file as File).name);
  }
  return false;
}

const STANDARD_WEB_MIMES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "image/avif",
  "image/bmp",
  "image/x-icon",
]);

async function hasHeicFtypHeader(file: Blob): Promise<boolean> {
  if (file.size < 12) return false;
  const header = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const box = String.fromCharCode(header[4], header[5], header[6], header[7]);
  if (box !== "ftyp") return false;
  const brand = String.fromCharCode(header[8], header[9], header[10], header[11]).trim();
  return ["heic", "heix", "hevc", "hevx", "mif1", "msf1"].includes(brand);
}

export async function decodeHeicBlobIfNeeded(file: Blob): Promise<{ blob: Blob; wasHeic: boolean }> {
  if (typeof window === "undefined") return { blob: file, wasHeic: false };
  const mime = (file.type || "").toLowerCase();
  const namedHeic = isHeicLikeFile(file);
  if (!namedHeic && STANDARD_WEB_MIMES.has(mime)) {
    return { blob: file, wasHeic: false };
  }
  const detectedHeic = namedHeic || (await hasHeicFtypHeader(file).catch(() => false));
  if (!detectedHeic) return { blob: file, wasHeic: false };
  const { heicTo } = await import("heic-to/next");
  const decoded = await heicTo({ blob: file, type: "image/png" });
  return { blob: decoded, wasHeic: true };
}

export async function loadImageElement(
  file: Blob,
  svgScale = 1,
): Promise<{
  img: HTMLImageElement;
  width: number;
  height: number;
  objectUrl: string;
  displayableBlob: Blob;
  wasHeic: boolean;
}> {
  const { blob: decodedBlob, wasHeic } = await decodeHeicBlobIfNeeded(file);
  let sourceBlob = decodedBlob;
  const isSvg = sourceBlob.type === "image/svg+xml";

  if (isSvg) {
    const svgText = await sourceBlob.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgText, "image/svg+xml");
    const svgEl = doc.documentElement;
    if (svgEl && svgEl.tagName.toLowerCase() === "svg") {
      const vb = svgEl.getAttribute("viewBox");
      let w = parseFloat(svgEl.getAttribute("width") || "0");
      let h = parseFloat(svgEl.getAttribute("height") || "0");
      if ((!w || !h) && vb) {
        const parts = vb.trim().split(/[\s,]+/).map(Number);
        if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
          w = parts[2];
          h = parts[3];
        }
      }
      if (!w || !h) {
        w = 800;
        h = 600;
      }
      svgEl.setAttribute("width", String(Math.round(w * svgScale)));
      svgEl.setAttribute("height", String(Math.round(h * svgScale)));
      const serialized = new XMLSerializer().serializeToString(svgEl);
      sourceBlob = new Blob([serialized], { type: "image/svg+xml" });
    }
  }

  const objectUrl = URL.createObjectURL(sourceBlob);
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      resolve({
        img,
        width: img.naturalWidth || img.width || 800,
        height: img.naturalHeight || img.height || 600,
        objectUrl,
        displayableBlob: sourceBlob,
        wasHeic,
      });
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Could not decode image file in this browser."));
    };
    img.src = objectUrl;
  });
}

export function canvasToBlob(
  canvas: HTMLCanvasElement,
  mime: string,
  quality?: number,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error(`Browser could not encode ${mime}.`));
          return;
        }
        resolve(blob);
      },
      mime,
      quality,
    );
  });
}

export async function detectFormatSupport(mime: string): Promise<boolean> {
  if (typeof document === "undefined") return false;
  const c = document.createElement("canvas");
  c.width = 4;
  c.height = 4;
  try {
    const blob = await canvasToBlob(c, mime, 0.8);
    return blob.type === mime;
  } catch {
    return false;
  }
}

function drawToCanvas(
  img: HTMLImageElement,
  targetW: number,
  targetH: number,
  fillBackground?: string,
  fit: "stretch" | "contain" | "cover" = "stretch",
  sourceW = img.naturalWidth,
  sourceH = img.naturalHeight,
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(targetW));
  canvas.height = Math.max(1, Math.round(targetH));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas context unavailable.");

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  if (fillBackground) {
    ctx.fillStyle = fillBackground;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  if (fit === "stretch") {
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  } else if (fit === "contain") {
    const ratio = Math.min(canvas.width / sourceW, canvas.height / sourceH);
    const drawW = sourceW * ratio;
    const drawH = sourceH * ratio;
    const dx = (canvas.width - drawW) / 2;
    const dy = (canvas.height - drawH) / 2;
    ctx.drawImage(img, dx, dy, drawW, drawH);
  } else {
    const ratio = Math.max(canvas.width / sourceW, canvas.height / sourceH);
    const cropW = canvas.width / ratio;
    const cropH = canvas.height / ratio;
    const sx = (sourceW - cropW) / 2;
    const sy = (sourceH - cropH) / 2;
    ctx.drawImage(img, sx, sy, cropW, cropH, 0, 0, canvas.width, canvas.height);
  }

  return canvas;
}

export async function compressOrConvertImage(
  file: File,
  options: {
    outputFormat: OutputFormat;
    quality: number; // 0.1 to 1.0
    targetBytes?: number;
    maxWidth?: number;
    maxHeight?: number;
    backgroundColor?: string;
    svgScale?: number;
    suffix?: string;
  },
): Promise<ProcessedImage> {
  const {
    img,
    width: origW,
    height: origH,
    objectUrl,
    displayableBlob,
    wasHeic,
  } = await loadImageElement(file, options.svgScale ?? 1);
  const originalUrl = URL.createObjectURL(displayableBlob);

  try {
    let targetMime = resolveOutputMime(wasHeic ? "image/jpeg" : file.type, options.outputFormat);
    const supported = await detectFormatSupport(targetMime);
    let note: string | undefined;
    if (!supported && targetMime === "image/avif") {
      targetMime = "image/webp";
      note = "Your browser does not natively encode AVIF; exported as WebP instead.";
    }

    const bg =
      targetMime === "image/jpeg" ? options.backgroundColor || "#ffffff" : options.backgroundColor;

    let baseW = origW;
    let baseH = origH;

    if (options.maxWidth && baseW > options.maxWidth) {
      const ratio = options.maxWidth / baseW;
      baseW = options.maxWidth;
      baseH = Math.max(1, Math.round(baseH * ratio));
    }
    if (options.maxHeight && baseH > options.maxHeight) {
      const ratio = options.maxHeight / baseH;
      baseH = options.maxHeight;
      baseW = Math.max(1, Math.round(baseW * ratio));
    }

    let finalBlob: Blob;
    let finalW = baseW;
    let finalH = baseH;
    let qualityUsed = options.quality;
    let hitTarget = true;

    if (options.targetBytes && options.targetBytes > 0) {
      const target = options.targetBytes;
      const isLossy = targetMime !== "image/png";
      let scale = 1;
      let bestUnder: { blob: Blob; w: number; h: number; q: number } | null = null;
      let smallestAttempt: { blob: Blob; w: number; h: number; q: number } | null = null;

      for (let scalePass = 0; scalePass < 6; scalePass++) {
        const w = Math.max(32, Math.round(baseW * scale));
        const h = Math.max(32, Math.round(baseH * scale));
        const canvas = drawToCanvas(img, w, h, bg, "stretch", origW, origH);

        if (isLossy) {
          let low = 0.08;
          let high = 0.96;
          for (let step = 0; step < 8; step++) {
            const mid = (low + high) / 2;
            const candidate = await canvasToBlob(canvas, targetMime, mid);
            if (!smallestAttempt || candidate.size < smallestAttempt.blob.size) {
              smallestAttempt = { blob: candidate, w, h, q: mid };
            }
            if (candidate.size <= target) {
              bestUnder = { blob: candidate, w, h, q: mid };
              low = mid;
            } else {
              high = mid;
            }
          }
          if (bestUnder) break;
        } else {
          const candidate = await canvasToBlob(canvas, targetMime);
          if (!smallestAttempt || candidate.size < smallestAttempt.blob.size) {
            smallestAttempt = { blob: candidate, w, h, q: 1 };
          }
          if (candidate.size <= target) {
            bestUnder = { blob: candidate, w, h, q: 1 };
            break;
          }
        }
        scale *= 0.78;
      }

      const chosen = bestUnder ?? smallestAttempt!;
      finalBlob = chosen.blob;
      finalW = chosen.w;
      finalH = chosen.h;
      qualityUsed = chosen.q;
      hitTarget = finalBlob.size <= target;
      if (!bestUnder) {
        note = "Reached minimum practical size; switch to WebP or JPEG for smaller KB.";
      } else if (finalW < baseW) {
        note = `Resized to ${finalW}×${finalH}px to stay cleanly under ${formatBytes(target)}.`;
      }
    } else {
      const canvas = drawToCanvas(img, baseW, baseH, bg, "stretch", origW, origH);
      finalBlob = await canvasToBlob(
        canvas,
        targetMime,
        targetMime === "image/png" ? undefined : options.quality,
      );
    }

    const previewUrl = URL.createObjectURL(finalBlob);
    return {
      id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      originalName: file.name,
      outputName: buildOutputFilename(file.name, targetMime, options.suffix ?? ""),
      originalSize: file.size,
      outputSize: finalBlob.size,
      originalWidth: origW,
      originalHeight: origH,
      outputWidth: finalW,
      outputHeight: finalH,
      mimeType: targetMime,
      blob: finalBlob,
      previewUrl,
      originalUrl,
      qualityUsed,
      hitTarget,
      note,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function resizeImageExact(
  file: File,
  options: {
    width: number;
    height: number;
    fit: "cover" | "contain" | "stretch";
    outputFormat: OutputFormat;
    quality: number;
    backgroundColor: string;
  },
): Promise<ProcessedImage> {
  const {
    img,
    width: origW,
    height: origH,
    objectUrl,
    displayableBlob,
    wasHeic,
  } = await loadImageElement(file, 1);
  const originalUrl = URL.createObjectURL(displayableBlob);

  try {
    let targetMime = resolveOutputMime(wasHeic ? "image/jpeg" : file.type, options.outputFormat);
    if (targetMime === "image/avif" && !(await detectFormatSupport("image/avif"))) {
      targetMime = "image/webp";
    }
    const bg =
      targetMime === "image/jpeg" || options.fit === "contain"
        ? options.backgroundColor
        : undefined;

    const canvas = drawToCanvas(
      img,
      options.width,
      options.height,
      bg,
      options.fit,
      origW,
      origH,
    );

    const blob = await canvasToBlob(
      canvas,
      targetMime,
      targetMime === "image/png" ? undefined : options.quality,
    );

    return {
      id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      originalName: file.name,
      outputName: buildOutputFilename(
        file.name,
        targetMime,
        `-${options.width}x${options.height}`,
      ),
      originalSize: file.size,
      outputSize: blob.size,
      originalWidth: origW,
      originalHeight: origH,
      outputWidth: options.width,
      outputHeight: options.height,
      mimeType: targetMime,
      blob,
      previewUrl: URL.createObjectURL(blob),
      originalUrl,
      qualityUsed: options.quality,
      hitTarget: true,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function createZipArchive(items: { name: string; blob: Blob }[]): Promise<Blob> {
  const zip = new JSZip();
  const seen = new Map<string, number>();

  for (const item of items) {
    const count = seen.get(item.name) ?? 0;
    seen.set(item.name, count + 1);
    let finalName = item.name;
    if (count > 0) {
      const dot = item.name.lastIndexOf(".");
      finalName =
        dot > 0
          ? `${item.name.slice(0, dot)}-${count + 1}${item.name.slice(dot)}`
          : `${item.name}-${count + 1}`;
    }
    zip.file(finalName, item.blob);
  }

  return zip.generateAsync({ type: "blob", compression: "DEFLATE" });
}

export async function generateSampleImageFile(
  name = "purepixelkit-sample.png",
  width = 1400,
  height = 900,
): Promise<File> {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unsupported.");

  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, "#0f172a");
  grad.addColorStop(0.5, "#1d4ed8");
  grad.addColorStop(1, "#0ea5e9");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Add subtle rich geometric shapes & noise so compression ratios are realistic
  for (let i = 0; i < 24; i++) {
    ctx.fillStyle = `hsla(${(i * 23) % 360}, 75%, 65%, 0.16)`;
    ctx.beginPath();
    ctx.arc(
      ((i * 197) % width),
      ((i * 139) % height),
      60 + ((i * 31) % 140),
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }

  ctx.fillStyle = "rgba(255,255,255,0.94)";
  ctx.font = "bold 56px system-ui, sans-serif";
  ctx.fillText("PurePixelKit Sample Photo", 72, 140);
  ctx.fillStyle = "rgba(226,232,240,0.88)";
  ctx.font = "28px system-ui, sans-serif";
  ctx.fillText(`${width} × ${height} px — 100% Browser Generated Test Asset`, 72, 200);

  // Subtle checkerboard detail strip to evaluate sharpness
  const stripY = height - 220;
  for (let x = 72; x < width - 72; x += 28) {
    for (let y = stripY; y < height - 72; y += 28) {
      ctx.fillStyle = ((x + y) / 28) % 2 === 0 ? "rgba(255,255,255,0.22)" : "rgba(15,23,42,0.22)";
      ctx.fillRect(x, y, 24, 24);
    }
  }

  const blob = await canvasToBlob(canvas, "image/png");
  return new File([blob], name, { type: "image/png" });
}

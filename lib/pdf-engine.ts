import { PDFDocument, PageSizes } from "pdf-lib";
import { canvasToBlob, decodeHeicBlobIfNeeded } from "./image-engine";

export type PdfPagePreset = "a4" | "letter" | "fit";

export interface RenderedPdfPage {
  id: string;
  pageNumber: number;
  fileName: string;
  width: number;
  height: number;
  blob: Blob;
  previewUrl: string;
}

async function normalizeImageForPdf(file: File): Promise<{
  bytes: Uint8Array;
  kind: "png" | "jpg";
  width: number;
  height: number;
}> {
  const { blob } = await decodeHeicBlobIfNeeded(file);
  const directType = (blob.type || "").toLowerCase();

  if (directType === "image/png" || directType === "image/jpeg") {
    const objectUrl = URL.createObjectURL(blob);
    try {
      const dims = await new Promise<{ w: number; h: number }>((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve({ w: img.naturalWidth || 800, h: img.naturalHeight || 600 });
        img.onerror = () => reject(new Error(`Unable to read ${file.name}`));
        img.src = objectUrl;
      });
      const buf = new Uint8Array(await blob.arrayBuffer());
      return {
        bytes: buf,
        kind: directType === "image/png" ? "png" : "jpg",
        width: dims.w,
        height: dims.h,
      };
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  // Fallback for WebP, AVIF, SVG, BMP -> rasterize cleanly to PNG
  const objectUrl = URL.createObjectURL(blob);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error(`Unable to decode ${file.name}`));
      el.src = objectUrl;
    });
    const w = img.naturalWidth || 1200;
    const h = img.naturalHeight || 900;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable.");
    ctx.drawImage(img, 0, 0, w, h);
    const pngBlob = await canvasToBlob(canvas, "image/png");
    return {
      bytes: new Uint8Array(await pngBlob.arrayBuffer()),
      kind: "png",
      width: w,
      height: h,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function imagesToPdfBlob(
  files: File[],
  options: {
    pageSize: PdfPagePreset;
    marginPt: number;
    onProgress?: (current: number, total: number) => void;
  },
): Promise<Blob> {
  const pdf = await PDFDocument.create();

  for (let i = 0; i < files.length; i++) {
    options.onProgress?.(i + 1, files.length);
    const { bytes, kind, width, height } = await normalizeImageForPdf(files[i]);
    const embedded =
      kind === "png" ? await pdf.embedPng(bytes) : await pdf.embedJpg(bytes);

    let pageW = width;
    let pageH = height;

    if (options.pageSize !== "fit") {
      const [baseW, baseH] =
        options.pageSize === "letter" ? PageSizes.Letter : PageSizes.A4;
      const isLandscape = width > height;
      pageW = isLandscape ? baseH : baseW;
      pageH = isLandscape ? baseW : baseH;
    }

    const page = pdf.addPage([pageW, pageH]);
    const margin = options.pageSize === "fit" ? 0 : Math.max(0, options.marginPt);
    const availW = Math.max(10, pageW - margin * 2);
    const availH = Math.max(10, pageH - margin * 2);
    const scale = Math.min(availW / width, availH / height);
    const drawW = width * scale;
    const drawH = height * scale;
    const x = (pageW - drawW) / 2;
    const y = (pageH - drawH) / 2;

    page.drawImage(embedded, { x, y, width: drawW, height: drawH });
  }

  const outBytes = await pdf.save();
  return new Blob([Uint8Array.from(outBytes)], { type: "application/pdf" });
}

export async function mergePdfFiles(files: File[]): Promise<{ blob: Blob; totalPages: number }> {
  const merged = await PDFDocument.create();
  for (const file of files) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const src = await PDFDocument.load(bytes);
    const indices = src.getPageIndices();
    const copied = await merged.copyPages(src, indices);
    for (const page of copied) {
      merged.addPage(page);
    }
  }
  const out = await merged.save();
  return {
    blob: new Blob([Uint8Array.from(out)], { type: "application/pdf" }),
    totalPages: merged.getPageCount(),
  };
}

export function parsePageRange(input: string, maxPages: number): number[] {
  const trimmed = input.trim();
  if (!trimmed) {
    return Array.from({ length: maxPages }, (_, i) => i + 1);
  }
  const picked = new Set<number>();
  for (const part of trimmed.split(",")) {
    const token = part.trim();
    if (!token) continue;
    if (token.includes("-")) {
      const [aRaw, bRaw] = token.split("-");
      const start = Math.max(1, parseInt(aRaw, 10));
      const end = Math.min(maxPages, parseInt(bRaw, 10));
      if (Number.isFinite(start) && Number.isFinite(end)) {
        const lo = Math.min(start, end);
        const hi = Math.max(start, end);
        for (let p = lo; p <= hi; p++) picked.add(p);
      }
    } else {
      const num = parseInt(token, 10);
      if (Number.isFinite(num) && num >= 1 && num <= maxPages) {
        picked.add(num);
      }
    }
  }
  return Array.from(picked).sort((a, b) => a - b);
}

export async function splitPdfFile(
  file: File,
  mode: "extract" | "burst",
  rangeInput: string,
): Promise<{ name: string; blob: Blob }[]> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const src = await PDFDocument.load(bytes);
  const totalPages = src.getPageCount();
  const baseName = file.name.replace(/\.pdf$/i, "") || "document";

  if (mode === "extract") {
    const pages = parsePageRange(rangeInput, totalPages);
    if (pages.length === 0) {
      throw new Error(`No valid page numbers matched (document has ${totalPages} pages).`);
    }
    const outPdf = await PDFDocument.create();
    const copied = await outPdf.copyPages(
      src,
      pages.map((p) => p - 1),
    );
    for (const page of copied) outPdf.addPage(page);
    const saved = await outPdf.save();
    return [
      {
        name: `${baseName}-pages-${pages[0]}-${pages[pages.length - 1]}.pdf`,
        blob: new Blob([Uint8Array.from(saved)], { type: "application/pdf" }),
      },
    ];
  }

  const parts: { name: string; blob: Blob }[] = [];
  for (let i = 0; i < totalPages; i++) {
    const single = await PDFDocument.create();
    const [copied] = await single.copyPages(src, [i]);
    single.addPage(copied);
    const saved = await single.save();
    parts.push({
      name: `${baseName}-page-${String(i + 1).padStart(2, "0")}.pdf`,
      blob: new Blob([Uint8Array.from(saved)], { type: "application/pdf" }),
    });
  }
  return parts;
}

export async function getPdfPageCount(file: File): Promise<number> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const doc = await PDFDocument.load(bytes);
  return doc.getPageCount();
}

export async function renderPdfToImages(
  file: File,
  options: {
    format: "image/png" | "image/jpeg";
    scale: number;
    quality: number;
    pageRange: string;
    onProgress?: (current: number, total: number) => void;
  },
): Promise<RenderedPdfPage[]> {
  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = "/workers/pdf.worker.min.mjs";

  const bytes = new Uint8Array(await file.arrayBuffer());
  const loadingTask = pdfjs.getDocument({ data: bytes });
  const pdf = await loadingTask.promise;

  const baseName = file.name.replace(/\.pdf$/i, "") || "page";
  const ext = options.format === "image/png" ? "png" : "jpg";
  const targetPages = parsePageRange(options.pageRange, pdf.numPages);
  if (targetPages.length === 0) {
    throw new Error(`No valid page numbers matched (PDF has ${pdf.numPages} pages).`);
  }

  const results: RenderedPdfPage[] = [];
  for (let idx = 0; idx < targetPages.length; idx++) {
    const pageNum = targetPages[idx];
    options.onProgress?.(idx + 1, targetPages.length);
    const page = await pdf.getPage(pageNum);
    const viewport = page.getViewport({ scale: options.scale });

    const canvas = document.createElement("canvas");
    canvas.width = Math.round(viewport.width);
    canvas.height = Math.round(viewport.height);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas context unavailable.");

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    await page.render({ canvas, canvasContext: ctx, viewport }).promise;
    const blob = await canvasToBlob(
      canvas,
      options.format,
      options.format === "image/jpeg" ? options.quality : undefined,
    );

    results.push({
      id: `${baseName}-p${pageNum}-${Date.now()}`,
      pageNumber: pageNum,
      fileName: `${baseName}-page-${String(pageNum).padStart(2, "0")}.${ext}`,
      width: canvas.width,
      height: canvas.height,
      blob,
      previewUrl: URL.createObjectURL(blob),
    });
  }

  return results;
}

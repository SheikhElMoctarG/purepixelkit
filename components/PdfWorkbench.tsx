"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  Archive,
  ArrowDown,
  ArrowUp,
  Download,
  FileImage,
  FileText,
  Merge,
  Scissors,
  Sparkles,
  Trash2,
} from "lucide-react";
import { createZipArchive, formatBytes, generateSampleImageFile } from "@/lib/image-engine";
import { triggerDownload } from "@/lib/download";
import {
  getPdfPageCount,
  imagesToPdfBlob,
  mergePdfFiles,
  renderPdfToImages,
  splitPdfFile,
  type PdfPagePreset,
  type RenderedPdfPage,
} from "@/lib/pdf-engine";
import { PDF_IMAGE_FORMAT_OPTIONS, PDF_PAGE_SIZE_OPTIONS } from "@/lib/select-options";
import { CustomSelect } from "./CustomSelect";
import { Dropzone } from "./Dropzone";
import { ToolTabs } from "./ToolTabs";

export type PdfTabId = "img2pdf" | "pdf2img" | "merge-split";

export function PdfWorkbench({
  initialTab = "img2pdf",
  initialImageFormat = "image/png",
  initialSplitMode = "merge",
}: {
  initialTab?: PdfTabId;
  initialImageFormat?: "image/png" | "image/jpeg";
  initialSplitMode?: "merge" | "extract" | "burst";
}) {
  const [activeTab, setActiveTab] = useState<PdfTabId>(initialTab);
  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [progress, setProgress] = useState<{ current: number; total: number } | null>(null);

  // Tab 1: Images -> PDF
  const [imageQueue, setImageQueue] = useState<File[]>([]);
  const [pageSize, setPageSize] = useState<PdfPagePreset>("a4");
  const [marginPt, setMarginPt] = useState(24);
  const [generatedPdf, setGeneratedPdf] = useState<{ blob: Blob; name: string } | null>(null);

  // Tab 2: PDF -> Images
  const [pdfRenderFormat, setPdfRenderFormat] = useState<"image/png" | "image/jpeg">(
    initialImageFormat,
  );
  const [pdfScale, setPdfScale] = useState(2);
  const [renderRange, setRenderRange] = useState("");
  const [renderedPages, setRenderedPages] = useState<RenderedPdfPage[]>([]);
  const renderedRef = useRef<RenderedPdfPage[]>([]);

  // Tab 3: Merge & Split
  const [pdfQueue, setPdfQueue] = useState<File[]>([]);
  const [mergeSplitAction, setMergeSplitAction] = useState<"merge" | "extract" | "burst">(
    initialSplitMode,
  );
  const [splitRange, setSplitRange] = useState("1-2");
  const [splitOutputs, setSplitOutputs] = useState<{ name: string; blob: Blob }[]>([]);
  const [singlePdfPages, setSinglePdfPages] = useState<number | null>(null);

  const pageSizeId = useId();
  const marginId = useId();
  const imgFmtId = useId();
  const scaleId = useId();
  const rangeId = useId();
  const splitRangeId = useId();

  useEffect(() => {
    renderedRef.current = renderedPages;
  }, [renderedPages]);

  useEffect(() => {
    return () => {
      for (const p of renderedRef.current) URL.revokeObjectURL(p.previewUrl);
    };
  }, []);

  const moveItem = <T,>(arr: T[], idx: number, dir: -1 | 1): T[] => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= arr.length) return arr;
    const copy = [...arr];
    [copy[idx], copy[nextIdx]] = [copy[nextIdx], copy[idx]];
    return copy;
  };

  // --- Handlers: Images to PDF ---
  const handleAddImagesForPdf = (files: File[]) => {
    setErrorMsg(null);
    setImageQueue((prev) => [...prev, ...files]);
    setGeneratedPdf(null);
  };

  const handleSampleImagesToPdf = async () => {
    setBusy(true);
    setErrorMsg(null);
    try {
      const p1 = await generateSampleImageFile("page-01-hero.png", 1200, 800);
      const p2 = await generateSampleImageFile("page-02-chart.png", 1000, 1200);
      setImageQueue((prev) => [...prev, p1, p2]);
      setGeneratedPdf(null);
    } finally {
      setBusy(false);
    }
  };

  const handleBuildPdf = async () => {
    if (imageQueue.length === 0) return;
    setBusy(true);
    setErrorMsg(null);
    setStatusMsg("Compiling PDF in browser memory...");
    setProgress({ current: 0, total: imageQueue.length });
    try {
      const blob = await imagesToPdfBlob(imageQueue, {
        pageSize,
        marginPt,
        onProgress: (current, total) => setProgress({ current, total }),
      });
      setGeneratedPdf({ blob, name: `purepixelkit-${imageQueue.length}-pages.pdf` });
      setStatusMsg(`Created PDF (${formatBytes(blob.size)}) from ${imageQueue.length} image(s).`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to build PDF.");
    } finally {
      setBusy(false);
      setProgress(null);
    }
  };

  // --- Handlers: PDF to Images ---
  const handleRenderPdf = async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    setBusy(true);
    setErrorMsg(null);
    setStatusMsg(`Rendering PDF pages locally...`);
    setProgress({ current: 0, total: 1 });
    try {
      for (const old of renderedPages) URL.revokeObjectURL(old.previewUrl);
      const pages = await renderPdfToImages(file, {
        format: pdfRenderFormat,
        scale: pdfScale,
        quality: 0.92,
        pageRange: renderRange,
        onProgress: (current, total) => setProgress({ current, total }),
      });
      setRenderedPages(pages);
      setStatusMsg(`Rendered ${pages.length} page${pages.length === 1 ? "" : "s"} from ${file.name}.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Could not render PDF pages.");
    } finally {
      setBusy(false);
      setProgress(null);
    }
  };

  const handleDownloadPagesZip = async () => {
    if (renderedPages.length === 0) return;
    const zip = await createZipArchive(
      renderedPages.map((p) => ({ name: p.fileName, blob: p.blob })),
    );
    triggerDownload(zip, `pdf-pages-${renderedPages.length}.zip`);
  };

  // --- Handlers: Merge & Split ---
  const handleAddPdfs = async (files: File[]) => {
    setErrorMsg(null);
    setSplitOutputs([]);
    const merged = [...pdfQueue, ...files];
    setPdfQueue(merged);
    if (merged.length === 1) {
      try {
        const count = await getPdfPageCount(merged[0]);
        setSinglePdfPages(count);
      } catch {
        setSinglePdfPages(null);
      }
    } else {
      setSinglePdfPages(null);
    }
  };

  const handleRunMergeOrSplit = async () => {
    if (pdfQueue.length === 0) return;
    setBusy(true);
    setErrorMsg(null);
    setStatusMsg("Processing PDF pages locally...");
    try {
      if (mergeSplitAction === "merge") {
        const { blob, totalPages } = await mergePdfFiles(pdfQueue);
        setSplitOutputs([{ name: `merged-${totalPages}-pages.pdf`, blob }]);
        setStatusMsg(`Merged ${pdfQueue.length} files (${totalPages} total pages).`);
      } else {
        const outputs = await splitPdfFile(pdfQueue[0], mergeSplitAction, splitRange);
        setSplitOutputs(outputs);
        setStatusMsg(`Split into ${outputs.length} PDF file${outputs.length === 1 ? "" : "s"}.`);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "PDF merge/split failed.");
    } finally {
      setBusy(false);
    }
  };

  const handleDownloadSplitZip = async () => {
    if (splitOutputs.length === 0) return;
    const zip = await createZipArchive(splitOutputs);
    triggerDownload(zip, `split-pdfs-${splitOutputs.length}.zip`);
  };

  return (
    <div className="space-y-6">
      <ToolTabs<PdfTabId>
        ariaLabel="PDF workflow mode"
        activeId={activeTab}
        onChange={(id) => {
          setActiveTab(id);
          setErrorMsg(null);
          setStatusMsg(null);
        }}
        tabs={[
          { id: "img2pdf", label: "Images to PDF", icon: <FileText className="h-4 w-4" aria-hidden="true" /> },
          { id: "pdf2img", label: "PDF to Images", icon: <FileImage className="h-4 w-4" aria-hidden="true" /> },
          { id: "merge-split", label: "Merge & Split PDF", icon: <Merge className="h-4 w-4" aria-hidden="true" /> },
        ]}
      />

      {/* PANEL 1: Images to PDF */}
      <div
        role="tabpanel"
        aria-labelledby="tab-img2pdf"
        hidden={activeTab !== "img2pdf"}
        className="space-y-4"
      >
        <Dropzone
          compact={imageQueue.length > 0}
          accept=".jpg,.jpeg,.png,.webp,.heic,.heif,.svg,image/*"
          busy={busy}
          onFilesSelected={handleAddImagesForPdf}
          onTrySample={() => void handleSampleImagesToPdf()}
          label="Drop JPG, PNG, WebP, or HEIC images to combine into a PDF"
          hint="Reorder pages, set A4 / US Letter / Fit dimensions, and compile offline"
        />

        <section className="surface-card grid gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:grid-cols-2 sm:p-5">
          <div className="space-y-1.5">
            <label htmlFor={pageSizeId} className="block text-xs font-semibold text-[var(--text)]">
              Page Size Preset
            </label>
            <CustomSelect
              id={pageSizeId}
              name="pdf-page-size"
              value={pageSize}
              onChange={(val) => setPageSize(val as PdfPagePreset)}
              options={PDF_PAGE_SIZE_OPTIONS}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor={marginId} className="block text-xs font-semibold text-[var(--text)]">
              Page Margin ({pageSize === "fit" ? "0 pt · Fit Mode" : `${marginPt} pt`})
            </label>
            <input
              id={marginId}
              type="range"
              min={0}
              max={64}
              step={4}
              disabled={pageSize === "fit"}
              value={marginPt}
              onChange={(e) => setMarginPt(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </section>

        {imageQueue.length > 0 && (
          <div className="surface-card space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-bold text-[var(--text)]">
                Page Queue ({imageQueue.length} {imageQueue.length === 1 ? "image" : "images"})
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setImageQueue([]);
                    setGeneratedPdf(null);
                  }}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--border)] px-3 text-xs font-medium text-[var(--text)] hover:border-[var(--danger)]"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear</span>
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleBuildPdf()}
                  className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-[var(--brand-fg)] hover:bg-[var(--brand-hover)] disabled:opacity-60"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>{busy ? "Building PDF..." : "Create PDF"}</span>
                </button>
              </div>
            </div>

            <ul className="space-y-2">
              {imageQueue.map((file, idx) => (
                <li
                  key={`${file.name}-${idx}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 py-2.5 text-sm"
                >
                  <div className="min-w-0">
                    <span className="mr-2 font-mono text-xs font-bold text-[var(--brand)]">
                      #{idx + 1}
                    </span>
                    <span className="truncate font-medium text-[var(--text)]">{file.name}</span>
                    <span className="ml-2 text-xs text-[var(--text-muted)]">
                      ({formatBytes(file.size)})
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      aria-label={`Move ${file.name} up`}
                      onClick={() => setImageQueue((q) => moveItem(q, idx, -1))}
                      className="grid h-8 w-8 place-items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] disabled:opacity-40"
                    >
                      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === imageQueue.length - 1}
                      aria-label={`Move ${file.name} down`}
                      onClick={() => setImageQueue((q) => moveItem(q, idx, 1))}
                      className="grid h-8 w-8 place-items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] disabled:opacity-40"
                    >
                      <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove ${file.name}`}
                      onClick={() => setImageQueue((q) => q.filter((_, i) => i !== idx))}
                      className="grid h-8 w-8 place-items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--danger)]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            {generatedPdf && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--success)]/40 bg-[var(--accent-soft)]/50 p-4">
                <div>
                  <p className="text-sm font-bold text-[var(--text)]">{generatedPdf.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">
                    Size: {formatBytes(generatedPdf.blob.size)} · Ready offline
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => triggerDownload(generatedPdf.blob, generatedPdf.name)}
                  className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-[var(--brand-fg)] hover:bg-[var(--brand-hover)]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* PANEL 2: PDF to Images */}
      <div
        role="tabpanel"
        aria-labelledby="tab-pdf2img"
        hidden={activeTab !== "pdf2img"}
        className="space-y-4"
      >
        <Dropzone
          compact={renderedPages.length > 0}
          accept="application/pdf,.pdf"
          multiple={false}
          busy={busy}
          onFilesSelected={(f) => void handleRenderPdf(f)}
          label="Drop a PDF file here to render every page as PNG or JPG"
          hint="Uses Mozilla PDF.js locally inside your browser — zero server uploads"
        />

        <section className="surface-card grid gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:grid-cols-3 sm:p-5">
          <div className="space-y-1.5">
            <label htmlFor={imgFmtId} className="block text-xs font-semibold text-[var(--text)]">
              Export Image Format
            </label>
            <CustomSelect
              id={imgFmtId}
              name="pdf-export-img-format"
              value={pdfRenderFormat}
              onChange={(val) => setPdfRenderFormat(val as "image/png" | "image/jpeg")}
              options={PDF_IMAGE_FORMAT_OPTIONS}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor={scaleId} className="block text-xs font-semibold text-[var(--text)]">
              Render Resolution ({pdfScale}× DPI)
            </label>
            <input
              id={scaleId}
              type="range"
              min={1}
              max={3}
              step={0.5}
              value={pdfScale}
              onChange={(e) => setPdfScale(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor={rangeId} className="block text-xs font-semibold text-[var(--text)]">
              Pages (optional, e.g. 1-3, 5)
            </label>
            <input
              id={rangeId}
              type="text"
              placeholder="All pages"
              value={renderRange}
              onChange={(e) => setRenderRange(e.target.value)}
              className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2 text-sm text-[var(--text)]"
            />
          </div>
        </section>

        {renderedPages.length > 0 && (
          <div className="space-y-4">
            <div className="surface-card flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <p className="text-sm font-bold text-[var(--text)]">
                Rendered {renderedPages.length} PDF Page{renderedPages.length === 1 ? "" : "s"}
              </p>
              <button
                type="button"
                onClick={() => void handleDownloadPagesZip()}
                className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-[var(--brand-fg)] hover:bg-[var(--brand-hover)]"
              >
                <Archive className="h-4 w-4" aria-hidden="true" />
                <span>Download All (ZIP)</span>
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {renderedPages.map((page) => (
                <div
                  key={page.id}
                  className="surface-card overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
                >
                  <div className="aspect-[4/5] overflow-hidden border-b border-[var(--border)] bg-[var(--surface-muted)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={page.previewUrl}
                      alt={`Page ${page.pageNumber} preview`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 p-3.5">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[var(--text)]">{page.fileName}</p>
                      <p className="text-[11px] text-[var(--text-muted)]">
                        {page.width}×{page.height}px · {formatBytes(page.blob.size)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => triggerDownload(page.blob, page.fileName)}
                      className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-lg bg-[var(--brand)] px-3 text-xs font-semibold text-[var(--brand-fg)]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Save</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* PANEL 3: Merge & Split */}
      <div
        role="tabpanel"
        aria-labelledby="tab-merge-split"
        hidden={activeTab !== "merge-split"}
        className="space-y-4"
      >
        <Dropzone
          compact={pdfQueue.length > 0 && mergeSplitAction === "merge"}
          accept="application/pdf,.pdf"
          multiple={mergeSplitAction === "merge"}
          busy={busy}
          onFilesSelected={(f) => void handleAddPdfs(f)}
          label={
            mergeSplitAction === "merge"
              ? "Drop two or more PDF files here to merge in order"
              : "Drop a PDF file to extract or split pages"
          }
          hint="Merges and splits PDF pages 100% locally via pdf-lib without server storage"
        />

        <section className="surface-card space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
          <div className="flex flex-wrap gap-2" role="group" aria-label="PDF merge or split action">
            {(
              [
                { id: "merge", label: "Merge Multiple PDFs", icon: Merge },
                { id: "extract", label: "Extract Page Range", icon: Scissors },
                { id: "burst", label: "Split Every Page (ZIP)", icon: Archive },
              ] as const
            ).map((opt) => {
              const Icon = opt.icon;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={mergeSplitAction === opt.id}
                  onClick={() => setMergeSplitAction(opt.id)}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition-colors ${
                    mergeSplitAction === opt.id
                      ? "border-[var(--brand)] bg-[var(--accent-soft)] text-[var(--brand)]"
                      : "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text)]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          {mergeSplitAction === "extract" && (
            <div className="max-w-sm space-y-1.5">
              <label htmlFor={splitRangeId} className="block text-xs font-semibold text-[var(--text)]">
                Pages to Extract {singlePdfPages ? `(1–${singlePdfPages} available)` : "(e.g. 1-3, 5)"}
              </label>
              <input
                id={splitRangeId}
                type="text"
                value={splitRange}
                onChange={(e) => setSplitRange(e.target.value)}
                placeholder="1-3, 5"
                className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2 text-sm text-[var(--text)]"
              />
            </div>
          )}
        </section>

        {pdfQueue.length > 0 && (
          <div className="surface-card space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-[var(--text)]">
                Selected PDFs ({pdfQueue.length})
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPdfQueue([]);
                    setSplitOutputs([]);
                    setSinglePdfPages(null);
                  }}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--border)] px-3 text-xs font-medium text-[var(--text)]"
                >
                  Clear
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleRunMergeOrSplit()}
                  className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-[var(--brand-fg)] hover:bg-[var(--brand-hover)]"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {mergeSplitAction === "merge"
                      ? "Merge PDFs"
                      : mergeSplitAction === "extract"
                        ? "Extract Selected Pages"
                        : "Split All Pages"}
                  </span>
                </button>
              </div>
            </div>

            <ul className="space-y-2">
              {pdfQueue.map((file, idx) => (
                <li
                  key={`${file.name}-${idx}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 py-2.5 text-sm"
                >
                  <div className="min-w-0">
                    <span className="mr-2 font-mono text-xs font-bold text-[var(--brand)]">
                      #{idx + 1}
                    </span>
                    <span className="truncate font-medium text-[var(--text)]">{file.name}</span>
                    <span className="ml-2 text-xs text-[var(--text-muted)]">
                      ({formatBytes(file.size)})
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${file.name}`}
                    onClick={() => setPdfQueue((q) => q.filter((_, i) => i !== idx))}
                    className="grid h-8 w-8 place-items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--danger)]"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>

            {splitOutputs.length > 0 && (
              <div className="space-y-2 border-t border-[var(--border)] pt-4">
                {splitOutputs.length > 1 && (
                  <button
                    type="button"
                    onClick={() => void handleDownloadSplitZip()}
                    className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-[var(--brand-fg)]"
                  >
                    <Archive className="h-4 w-4" aria-hidden="true" />
                    <span>Download All ({splitOutputs.length} PDFs ZIP)</span>
                  </button>
                )}
                {splitOutputs.map((out) => (
                  <div
                    key={out.name}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 py-2.5"
                  >
                    <span className="text-sm font-semibold text-[var(--text)]">
                      {out.name} ({formatBytes(out.blob.size)})
                    </span>
                    <button
                      type="button"
                      onClick={() => triggerDownload(out.blob, out.name)}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3 text-xs font-semibold text-[var(--brand-fg)]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {progress && (
        <div className="surface-card space-y-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <p className="text-xs font-semibold text-[var(--text)]">
            Processing {progress.current} of {progress.total}...
          </p>
          <progress
            className="ppk-progress"
            value={progress.current}
            max={Math.max(1, progress.total)}
            aria-label="PDF processing progress"
          />
        </div>
      )}

      {statusMsg && !errorMsg && (
        <p role="status" className="text-xs font-medium text-[var(--success)]">
          {statusMsg}
        </p>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border border-[var(--danger)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--danger)]"
        >
          {errorMsg}
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useId, useState } from "react";
import QRCode from "qrcode";
import { AlertTriangle, CheckCircle2, Download } from "lucide-react";
import { calculateContrastRatio } from "@/lib/color-tools";
import { triggerDownload } from "@/lib/download";

export function QrWorkbench() {
  const [payloadType, setPayloadType] = useState<"url" | "wifi" | "email">("url");
  const [textValue, setTextValue] = useState("https://purepixelkit.vercel.app");
  const [wifiSsid, setWifiSsid] = useState("MyOfficeWiFi");
  const [wifiPass, setWifiPass] = useState("");
  const [fgColor, setFgColor] = useState("#0f172a");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [ecLevel, setEcLevel] = useState<"L" | "M" | "Q" | "H">("M");
  const [qrSize, setQrSize] = useState(512);
  const [svgMarkup, setSvgMarkup] = useState("");
  const [pngUrl, setPngUrl] = useState("");

  const typeId = useId();
  const textId = useId();
  const ssidId = useId();
  const passId = useId();
  const fgId = useId();
  const bgId = useId();
  const ecId = useId();
  const sizeId = useId();

  const resolvedText =
    payloadType === "wifi"
      ? `WIFI:T:WPA;S:${wifiSsid};P:${wifiPass};;`
      : payloadType === "email"
        ? textValue.startsWith("mailto:")
          ? textValue
          : `mailto:${textValue}`
        : textValue || "https://purepixelkit.vercel.app";

  useEffect(() => {
    let cancelled = false;
    const renderQr = async () => {
      try {
        const [svg, dataUrl] = await Promise.all([
          QRCode.toString(resolvedText, {
            type: "svg",
            errorCorrectionLevel: ecLevel,
            margin: 2,
            color: { dark: fgColor, light: bgColor },
          }),
          QRCode.toDataURL(resolvedText, {
            width: qrSize,
            errorCorrectionLevel: ecLevel,
            margin: 2,
            color: { dark: fgColor, light: bgColor },
          }),
        ]);
        if (!cancelled) {
          setSvgMarkup(svg);
          setPngUrl(dataUrl);
        }
      } catch {
        // Ignore transient invalid input
      }
    };
    void renderQr();
    return () => {
      cancelled = true;
    };
  }, [bgColor, ecLevel, fgColor, qrSize, resolvedText]);

  const contrast = calculateContrastRatio(fgColor, bgColor);
  const scanSafe = contrast !== null && contrast >= 4.5;

  const downloadSvg = () => {
    if (!svgMarkup) return;
    triggerDownload(new Blob([svgMarkup], { type: "image/svg+xml" }), "purepixelkit-qr.svg");
  };

  const downloadPng = async () => {
    if (!pngUrl) return;
    const res = await fetch(pngUrl);
    const blob = await res.blob();
    triggerDownload(blob, `purepixelkit-qr-${qrSize}px.png`);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <section className="surface-card space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 lg:col-span-7">
        <h2 className="text-base font-bold text-[var(--text)]">QR Code Content & Styling</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor={typeId} className="block text-xs font-semibold text-[var(--text)]">
              Content Type
            </label>
            <select
              id={typeId}
              value={payloadType}
              onChange={(e) => setPayloadType(e.target.value as "url" | "wifi" | "email")}
              className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm"
            >
              <option value="url">Website URL or Plain Text</option>
              <option value="wifi">Wi-Fi Network Credentials</option>
              <option value="email">Email Address (mailto:)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor={ecId} className="block text-xs font-semibold text-[var(--text)]">
              Error Correction Level
            </label>
            <select
              id={ecId}
              value={ecLevel}
              onChange={(e) => setEcLevel(e.target.value as "L" | "M" | "Q" | "H")}
              className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm"
            >
              <option value="L">L (7% — Compact)</option>
              <option value="M">M (15% — Standard)</option>
              <option value="Q">Q (25% — Print Ready)</option>
              <option value="H">H (30% — Maximum Resilience)</option>
            </select>
          </div>
        </div>

        {payloadType === "wifi" ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor={ssidId} className="block text-xs font-semibold text-[var(--text)]">
                Network Name (SSID)
              </label>
              <input
                id={ssidId}
                type="text"
                value={wifiSsid}
                onChange={(e) => setWifiSsid(e.target.value)}
                className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor={passId} className="block text-xs font-semibold text-[var(--text)]">
                Wi-Fi Password
              </label>
              <input
                id={passId}
                type="text"
                value={wifiPass}
                onChange={(e) => setWifiPass(e.target.value)}
                className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-1.5">
            <label htmlFor={textId} className="block text-xs font-semibold text-[var(--text)]">
              {payloadType === "email" ? "Email Address" : "URL or Text"}
            </label>
            <input
              id={textId}
              type="text"
              value={textValue}
              onChange={(e) => setTextValue(e.target.value)}
              className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm"
            />
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <label htmlFor={fgId} className="block text-xs font-semibold text-[var(--text)]">
              Foreground
            </label>
            <input
              id={fgId}
              type="color"
              value={fgColor}
              onChange={(e) => setFgColor(e.target.value)}
              className="h-10 w-full cursor-pointer rounded-xl border border-[var(--border)] bg-transparent p-1"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor={bgId} className="block text-xs font-semibold text-[var(--text)]">
              Background
            </label>
            <input
              id={bgId}
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="h-10 w-full cursor-pointer rounded-xl border border-[var(--border)] bg-transparent p-1"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor={sizeId} className="block text-xs font-semibold text-[var(--text)]">
              PNG Size ({qrSize}px)
            </label>
            <input
              id={sizeId}
              type="range"
              min={256}
              max={2048}
              step={128}
              value={qrSize}
              onChange={(e) => setQrSize(Number(e.target.value))}
              className="mt-2 w-full"
            />
          </div>
        </div>

        <p
          className={`inline-flex items-center gap-1.5 text-xs font-medium ${
            scanSafe ? "text-[var(--success)]" : "text-[var(--warning)]"
          }`}
        >
          {scanSafe ? (
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          ) : (
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
          )}
          <span>
            Scan contrast ratio: {contrast ? `${contrast.toFixed(2)}:1` : "N/A"}{" "}
            {scanSafe ? "(Reliable camera scan)" : "(Low contrast — increase separation)"}
          </span>
        </p>
      </section>

      <section className="surface-card flex flex-col items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 lg:col-span-5">
        <div className="flex w-full items-center justify-between">
          <h2 className="text-base font-bold text-[var(--text)]">Live Preview</h2>
          <span className="text-xs text-[var(--text-muted)]">Vector SVG + {qrSize}px PNG</span>
        </div>

        <div className="grid h-60 w-60 place-items-center overflow-hidden rounded-xl border border-[var(--border)] bg-white p-3">
          {pngUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={pngUrl} alt="Generated QR code preview" width={216} height={216} />
          )}
        </div>

        <div className="flex w-full flex-wrap gap-2">
          <button
            type="button"
            onClick={downloadSvg}
            className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-[var(--brand-fg)] hover:bg-[var(--brand-hover)]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download SVG</span>
          </button>
          <button
            type="button"
            onClick={() => void downloadPng()}
            className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-2 text-sm font-semibold text-[var(--text)] hover:border-[var(--brand)]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download PNG</span>
          </button>
        </div>
      </section>
    </div>
  );
}

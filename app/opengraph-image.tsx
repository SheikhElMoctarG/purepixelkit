import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #0b1120 0%, #172554 55%, #0284c7 100%)",
          color: "#f8fafc",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "#2563eb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 800,
              color: "#ffffff",
            }}
          >
            P
          </div>
          <span style={{ fontSize: "34px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            PurePixelKit
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div style={{ fontSize: "62px", fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.03em" }}>
            Fast, Private Browser Image & Media Tools
          </div>
          <div style={{ fontSize: "28px", color: "#cbd5e1", lineHeight: 1.35 }}>
            Compress to exact KB • Convert WebP/PNG/JPG/AVIF/SVG • Resize for social & e-commerce • Strip EXIF • Zero uploads
          </div>
        </div>

        <div style={{ display: "flex", gap: "16px", fontSize: "22px", color: "#93c5fd" }}>
          <span>100% Client-Side Processing</span>
          <span>•</span>
          <span>No Watermarks</span>
          <span>•</span>
          <span>Batch ZIP Export</span>
        </div>
      </div>
    ),
    { ...size },
  );
}

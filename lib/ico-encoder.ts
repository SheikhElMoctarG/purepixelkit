import { canvasToBlob } from "./image-engine";

/**
 * Generates a valid multi-resolution Windows .ICO file embedding PNG frames (16, 32, 48px).
 */
export async function generateMultiSizeIco(
  sourceImage: HTMLImageElement,
  sizes: number[] = [16, 32, 48],
): Promise<Blob> {
  const pngBuffers: { size: number; bytes: Uint8Array }[] = [];

  for (const size of sizes) {
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas context unavailable.");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(sourceImage, 0, 0, size, size);
    const blob = await canvasToBlob(canvas, "image/png");
    const arr = new Uint8Array(await blob.arrayBuffer());
    pngBuffers.push({ size, bytes: arr });
  }

  const headerSize = 6;
  const dirEntrySize = 16;
  const dirSize = headerSize + dirEntrySize * pngBuffers.length;
  const totalPayload = pngBuffers.reduce((acc, item) => acc + item.bytes.length, 0);
  const icoBuffer = new ArrayBuffer(dirSize + totalPayload);
  const view = new DataView(icoBuffer);
  const out = new Uint8Array(icoBuffer);

  // ICONDIR header
  view.setUint16(0, 0, true); // Reserved
  view.setUint16(2, 1, true); // Type 1 = ICO
  view.setUint16(4, pngBuffers.length, true); // Image count

  let offset = dirSize;
  pngBuffers.forEach((item, index) => {
    const base = headerSize + index * dirEntrySize;
    view.setUint8(base + 0, item.size >= 256 ? 0 : item.size); // Width
    view.setUint8(base + 1, item.size >= 256 ? 0 : item.size); // Height
    view.setUint8(base + 2, 0); // Color count
    view.setUint8(base + 3, 0); // Reserved
    view.setUint16(base + 4, 1, true); // Color planes
    view.setUint16(base + 6, 32, true); // Bits per pixel
    view.setUint32(base + 8, item.bytes.length, true); // Payload size
    view.setUint32(base + 12, offset, true); // Offset
    out.set(item.bytes, offset);
    offset += item.bytes.length;
  });

  return new Blob([icoBuffer], { type: "image/x-icon" });
}

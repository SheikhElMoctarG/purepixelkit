export interface MetadataEntry {
  group: "Camera" | "Capture" | "GPS" | "File" | "PNG Chunks";
  tag: string;
  value: string;
  sensitive?: boolean;
}

const EXIF_TAG_NAMES: Record<number, { name: string; group: MetadataEntry["group"]; sensitive?: boolean }> = {
  0x010f: { name: "Camera Make", group: "Camera" },
  0x0110: { name: "Camera Model", group: "Camera" },
  0x0112: { name: "Orientation", group: "Capture" },
  0x0131: { name: "Software", group: "Camera" },
  0x0132: { name: "Modify Date", group: "Capture", sensitive: true },
  0x013b: { name: "Artist / Author", group: "File", sensitive: true },
  0x8298: { name: "Copyright", group: "File" },
  0x829a: { name: "Exposure Time", group: "Capture" },
  0x829d: { name: "Aperture (F-Number)", group: "Capture" },
  0x8827: { name: "ISO Speed", group: "Capture" },
  0x9003: { name: "Date Taken (Original)", group: "Capture", sensitive: true },
  0x9004: { name: "Date Digitized", group: "Capture", sensitive: true },
  0x920a: { name: "Focal Length", group: "Capture" },
  0xa430: { name: "Camera Owner", group: "Camera", sensitive: true },
  0xa431: { name: "Body Serial Number", group: "Camera", sensitive: true },
  0xa433: { name: "Lens Make", group: "Camera" },
  0xa434: { name: "Lens Model", group: "Camera" },
  0xa435: { name: "Lens Serial Number", group: "Camera", sensitive: true },
};

function readAscii(view: DataView, offset: number, length: number): string {
  let out = "";
  const max = Math.min(view.byteLength, offset + length);
  for (let i = offset; i < max; i++) {
    const c = view.getUint8(i);
    if (c === 0) break;
    if (c >= 32 && c <= 126) out += String.fromCharCode(c);
  }
  return out.trim();
}

function readRational(view: DataView, offset: number, littleEndian: boolean): number | null {
  if (offset + 8 > view.byteLength) return null;
  const num = view.getUint32(offset, littleEndian);
  const den = view.getUint32(offset + 4, littleEndian);
  if (den === 0) return null;
  return num / den;
}

function parseIfd(
  view: DataView,
  tiffStart: number,
  ifdOffset: number,
  littleEndian: boolean,
  entries: MetadataEntry[],
  isGps = false,
): { exifOffset?: number; gpsOffset?: number } {
  const abs = tiffStart + ifdOffset;
  if (abs + 2 > view.byteLength) return {};
  const count = view.getUint16(abs, littleEndian);
  let exifOffset: number | undefined;
  let gpsOffset: number | undefined;

  const gpsData: { latRef?: string; lat?: number[]; lonRef?: string; lon?: number[] } = {};

  for (let i = 0; i < count; i++) {
    const entryOffset = abs + 2 + i * 12;
    if (entryOffset + 12 > view.byteLength) break;

    const tag = view.getUint16(entryOffset, littleEndian);
    const type = view.getUint16(entryOffset + 2, littleEndian);
    const numValues = view.getUint32(entryOffset + 4, littleEndian);
    const valueOrOffset = view.getUint32(entryOffset + 8, littleEndian);

    if (tag === 0x8769) {
      exifOffset = valueOrOffset;
      continue;
    }
    if (tag === 0x8825) {
      gpsOffset = valueOrOffset;
      continue;
    }

    const typeSize = type === 2 || type === 1 ? 1 : type === 3 ? 2 : type === 4 ? 4 : type === 5 ? 8 : 0;
    const totalBytes = numValues * typeSize;
    const dataOffset = totalBytes <= 4 ? entryOffset + 8 : tiffStart + valueOrOffset;
    if (dataOffset < 0 || dataOffset + totalBytes > view.byteLength) continue;

    if (isGps) {
      if (tag === 1 && type === 2) gpsData.latRef = readAscii(view, dataOffset, numValues);
      if (tag === 2 && type === 5 && numValues >= 3) {
        const d = readRational(view, dataOffset, littleEndian);
        const m = readRational(view, dataOffset + 8, littleEndian);
        const s = readRational(view, dataOffset + 16, littleEndian);
        if (d !== null && m !== null && s !== null) gpsData.lat = [d, m, s];
      }
      if (tag === 3 && type === 2) gpsData.lonRef = readAscii(view, dataOffset, numValues);
      if (tag === 4 && type === 5 && numValues >= 3) {
        const d = readRational(view, dataOffset, littleEndian);
        const m = readRational(view, dataOffset + 8, littleEndian);
        const s = readRational(view, dataOffset + 16, littleEndian);
        if (d !== null && m !== null && s !== null) gpsData.lon = [d, m, s];
      }
      continue;
    }

    const meta = EXIF_TAG_NAMES[tag];
    if (!meta) continue;

    let display = "";
    if (type === 2) {
      display = readAscii(view, dataOffset, numValues);
    } else if (type === 3 && numValues >= 1) {
      display = String(view.getUint16(dataOffset, littleEndian));
    } else if (type === 4 && numValues >= 1) {
      display = String(view.getUint32(dataOffset, littleEndian));
    } else if (type === 5 && numValues >= 1) {
      const r = readRational(view, dataOffset, littleEndian);
      if (r !== null) {
        if (tag === 0x829a && r < 1 && r > 0) {
          display = `1/${Math.round(1 / r)} s`;
        } else if (tag === 0x829d) {
          display = `f/${r.toFixed(1)}`;
        } else if (tag === 0x920a) {
          display = `${r.toFixed(1)} mm`;
        } else {
          display = r.toFixed(2);
        }
      }
    }

    if (display) {
      entries.push({
        group: meta.group,
        tag: meta.name,
        value: display,
        sensitive: meta.sensitive,
      });
    }
  }

  if (isGps && gpsData.lat && gpsData.lon) {
    const [ld, lm, ls] = gpsData.lat;
    const [od, om, os] = gpsData.lon;
    const latDec = (ld + lm / 60 + ls / 3600) * (gpsData.latRef === "S" ? -1 : 1);
    const lonDec = (od + om / 60 + os / 3600) * (gpsData.lonRef === "W" ? -1 : 1);
    entries.push({
      group: "GPS",
      tag: "GPS Coordinates",
      value: `${latDec.toFixed(5)}, ${lonDec.toFixed(5)}`,
      sensitive: true,
    });
  }

  return { exifOffset, gpsOffset };
}

export async function inspectImageMetadata(file: File): Promise<MetadataEntry[]> {
  const entries: MetadataEntry[] = [
    { group: "File", tag: "File Name", value: file.name },
    { group: "File", tag: "MIME Type", value: file.type || "unknown" },
    { group: "File", tag: "Last Modified", value: new Date(file.lastModified).toISOString(), sensitive: true },
  ];

  const buffer = await file.slice(0, 512 * 1024).arrayBuffer();
  const view = new DataView(buffer);

  // Check JPEG SOI 0xFFD8
  if (view.byteLength >= 4 && view.getUint16(0, false) === 0xffd8) {
    let offset = 2;
    while (offset + 4 < view.byteLength) {
      const marker = view.getUint16(offset, false);
      if (marker === 0xffda || marker === 0xffd9) break;
      const len = view.getUint16(offset + 2, false);
      if (len < 2 || offset + 2 + len > view.byteLength) break;

      if (marker === 0xffe1 && len > 10) {
        const header = readAscii(view, offset + 4, 6);
        if (header === "Exif") {
          const tiffStart = offset + 10;
          if (tiffStart + 8 <= view.byteLength) {
            const endian = view.getUint16(tiffStart, false);
            const littleEndian = endian === 0x4949;
            if (littleEndian || endian === 0x4d4d) {
              const firstIfd = view.getUint32(tiffStart + 4, littleEndian);
              const { exifOffset, gpsOffset } = parseIfd(view, tiffStart, firstIfd, littleEndian, entries);
              if (exifOffset) parseIfd(view, tiffStart, exifOffset, littleEndian, entries);
              if (gpsOffset) parseIfd(view, tiffStart, gpsOffset, littleEndian, entries, true);
            }
          }
        } else {
          entries.push({ group: "File", tag: "APP1 / XMP Block", value: `${len} bytes detected`, sensitive: true });
        }
      }
      offset += 2 + len;
    }
  }

  // Check PNG signature 89 50 4E 47
  if (view.byteLength > 16 && view.getUint32(0, false) === 0x89504e47) {
    let offset = 8;
    while (offset + 8 < view.byteLength) {
      const chunkLen = view.getUint32(offset, false);
      const chunkType = readAscii(view, offset + 4, 4);
      if (chunkType === "tEXt" || chunkType === "iTXt" || chunkType === "zTXt" || chunkType === "eXIf") {
        const snippet =
          chunkType === "tEXt"
            ? readAscii(view, offset + 8, Math.min(chunkLen, 80)).replace(/\0/g, ": ")
            : `${chunkLen} bytes`;
        entries.push({
          group: "PNG Chunks",
          tag: `${chunkType} Metadata Chunk`,
          value: snippet || `${chunkLen} bytes`,
          sensitive: true,
        });
      }
      if (chunkType === "IEND") break;
      offset += 12 + chunkLen;
    }
  }

  return entries;
}

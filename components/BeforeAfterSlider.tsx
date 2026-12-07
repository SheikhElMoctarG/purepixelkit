"use client";

import { useId, useState } from "react";

export function BeforeAfterSlider({
  beforeUrl,
  afterUrl,
  beforeLabel,
  afterLabel,
  width,
  height,
}: {
  beforeUrl: string;
  afterUrl: string;
  beforeLabel: string;
  afterLabel: string;
  width: number;
  height: number;
}) {
  const [split, setSplit] = useState(50);
  const sliderId = useId();
  const safeAspect = width > 0 && height > 0 ? `${width} / ${height}` : "16 / 9";

  return (
    <div className="space-y-3">
      <div
        className="checkerboard-bg relative mx-auto max-h-96 w-full overflow-hidden rounded-xl border border-[var(--border)]"
        style={{ aspectRatio: safeAspect }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={afterUrl}
          alt={`Optimized preview (${afterLabel})`}
          width={width}
          height={height}
          className="block h-full w-full object-contain"
        />

        <div
          className="pointer-events-none absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={beforeUrl}
            alt={`Original preview (${beforeLabel})`}
            width={width}
            height={height}
            className="block h-full w-full object-contain"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-[var(--brand)] shadow"
          style={{ left: `${split}%` }}
        />

        <span className="pointer-events-none absolute top-2 left-2 rounded-md bg-slate-950/80 px-2 py-0.5 text-xs font-medium text-white">
          Before · {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-2 right-2 rounded-md bg-blue-700/90 px-2 py-0.5 text-xs font-medium text-white">
          After · {afterLabel}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <label htmlFor={sliderId} className="text-xs font-medium text-[var(--text-muted)]">
          Compare split ({split}%)
        </label>
        <input
          id={sliderId}
          type="range"
          min={0}
          max={100}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          className="flex-1"
        />
      </div>
    </div>
  );
}

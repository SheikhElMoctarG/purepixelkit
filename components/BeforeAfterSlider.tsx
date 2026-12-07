"use client";

import { useId, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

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
  const draggingRef = useRef(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const sliderId = useId();
  const safeAspect = width > 0 && height > 0 ? `${width} / ${height}` : "16 / 9";

  const updateFromClientX = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setSplit(Math.round(pct));
  };

  return (
    <div className="space-y-3">
      <div
        ref={stageRef}
        onPointerDown={(e) => {
          draggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
        className="checkerboard-bg relative mx-auto max-h-[28rem] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-xl border border-[var(--border)]"
        style={{ aspectRatio: safeAspect }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={afterUrl}
          alt={`Optimized preview (${afterLabel})`}
          width={width}
          height={height}
          draggable={false}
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
            draggable={false}
            className="block h-full w-full object-contain"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-[var(--brand)] shadow-[0_0_8px_rgba(0,0,0,0.35)]"
          style={{ left: `${split}%` }}
        >
          <div className="absolute top-1/2 left-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-[var(--brand)] text-[var(--brand-fg)] shadow-lg">
            <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
          </div>
        </div>

        <span className="pointer-events-none absolute top-2.5 left-2.5 rounded-md bg-slate-950/80 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur-xs">
          Before · {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-2.5 right-2.5 rounded-md bg-blue-700/90 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur-xs">
          After · {afterLabel}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <label htmlFor={sliderId} className="shrink-0 text-xs font-medium text-[var(--text-muted)]">
          Drag image or slide ({split}%)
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

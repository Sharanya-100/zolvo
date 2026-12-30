"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Check, ChevronRight, RotateCcw } from "lucide-react";

interface SlideToConfirmProps {
  label: string;
  confirmedLabel: string;
  confirmed: boolean;
  onConfirm: () => void;
  onReset: () => void;
}

export default function SlideToConfirm({
  label,
  confirmedLabel,
  confirmed,
  onConfirm,
  onReset,
}: SlideToConfirmProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const [offsetPx, setOffsetPx] = useState(0);

  const thumbSize = 44;
  const padding = 4;

  const getMaxOffset = () => {
    const w = trackRef.current?.clientWidth ?? 280;
    return Math.max(80, w - thumbSize - padding * 2);
  };

  const handlePointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (confirmed) return;
    draggingRef.current = true;
    startXRef.current = e.clientX - offsetPx;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (!draggingRef.current || confirmed) return;
    const max = getMaxOffset();
    const next = Math.max(0, Math.min(max, e.clientX - startXRef.current));
    setOffsetPx(next);
    if (next >= max * 0.88) {
      draggingRef.current = false;
      setOffsetPx(max);
      onConfirm();
    }
  };

  const handlePointerUp = () => {
    if (!draggingRef.current || confirmed) return;
    draggingRef.current = false;
    setOffsetPx(0);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!confirmed) {
        setOffsetPx(getMaxOffset());
        onConfirm();
      } else {
        setOffsetPx(0);
        onReset();
      }
    }
  };

  if (confirmed) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-full border border-[var(--accent)] bg-[var(--accent-tint)] px-5 py-3">
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A0A0A]">
          <Check className="h-4 w-4 text-[var(--accent-deep)]" aria-hidden="true" />
          {confirmedLabel}
        </span>
        <button
          type="button"
          onClick={() => {
            setOffsetPx(0);
            onReset();
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--fg-muted)] hover:text-[#0A0A0A] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>
    );
  }

  return (
    <div
      ref={trackRef}
      className="relative flex h-[52px] w-full select-none items-center rounded-full border border-[var(--border-strong)] bg-white p-1 touch-none"
    >
      <span className="pointer-events-none w-full text-center text-sm font-medium text-[var(--fg-muted)] pl-8">
        {label}
      </span>
      <button
        type="button"
        aria-label={label}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        style={{ transform: `translateX(${offsetPx}px)` }}
        className="absolute left-1 top-1 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] transition-[background-color,transform] duration-150 hover:bg-[var(--accent-bright)] cursor-grab active:cursor-grabbing"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
}

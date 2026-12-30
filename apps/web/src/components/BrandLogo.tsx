"use client";

import { useId, type RefObject } from "react";

export type ZolvoProductName = "Payroll" | "Billing" | "GST" | "Inventory";

interface ZolvoEmblemProps {
  size?: number;
  className?: string;
  ringRef?: RefObject<SVGPathElement | null>;
  flameRef?: RefObject<SVGPathElement | null>;
  rotateGroupRef?: RefObject<SVGGElement | null>;
}

/**
 * Pure transparent Zolvo emblem using the exact geometry from zolvo-app-icon.svg:
 * open O ring + #1F9D66 -> #3ECF8E green flame centered at (120, 120).
 */
export function ZolvoEmblem({
  size = 32,
  className = "",
  ringRef,
  flameRef,
  rotateGroupRef,
}: ZolvoEmblemProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `zolvo-emblem-g-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="40 40 160 160"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={`block shrink-0 overflow-visible ${className}`.trim()}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#1F9D66" />
          <stop offset="100%" stopColor="#3ECF8E" />
        </linearGradient>
      </defs>
      <g ref={rotateGroupRef}>
        <path
          ref={ringRef}
          d="M82 72 A52 52 0 1 0 158 72"
          fill="none"
          stroke="currentColor"
          strokeWidth="24"
          strokeLinecap="round"
        />
        <path
          ref={flameRef}
          d="M120 86 C102 110 100 134 120 154 C140 134 138 110 120 86Z"
          fill={`url(#${gradId})`}
        />
      </g>
    </svg>
  );
}

interface BrandLogoProps {
  variant?: "wordmark" | "icon";
  product?: ZolvoProductName;
  height?: number;
  className?: string;
}

/**
 * Proportionate, 100% transparent Zolvo wordmark using exact zolvo-primary-light.svg geometry:
 * "z" + open O ring + #1F9D66 -> #3ECF8E flame + "lvo" (no background rectangle).
 */
export default function BrandLogo({
  variant = "wordmark",
  product,
  height = 30,
  className = "",
}: BrandLogoProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `zolvo-logo-g-${uid}`;

  if (variant === "icon") {
    return (
      <span
        className={`inline-flex shrink-0 items-center text-[#0A0A0A] ${className}`.trim()}
        aria-label="Zolvo"
      >
        <ZolvoEmblem size={height} />
      </span>
    );
  }

  // Tightly cropped around zolvo-primary-light.svg coordinates (x: 24..386, y: 58..174)
  // Slightly wider right offset for "lvo" to optically balance spacing around the open O ring.
  const viewWidth = 362;
  const viewHeight = 116;
  const svgWidth = Math.round(height * (viewWidth / viewHeight));
  const productFontSize = Math.round(height * 0.72);

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2 text-[#0A0A0A] select-none ${className}`.trim()}
      aria-label={product ? `Zolvo ${product}` : "Zolvo"}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`24 58 ${viewWidth} ${viewHeight}`}
        width={svgWidth}
        height={height}
        fill="none"
        className="block shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#1F9D66" />
            <stop offset="100%" stopColor="#3ECF8E" />
          </linearGradient>
        </defs>
        <text
          x="30"
          y="160"
          fontSize="120"
          fontWeight="600"
          fill="currentColor"
          style={{ fontFamily: "var(--font-google-sans), system-ui, sans-serif" }}
        >
          z
        </text>
        <path
          d="M132 92 A38 38 0 1 0 168 92"
          fill="none"
          stroke="currentColor"
          strokeWidth="17"
          strokeLinecap="round"
        />
        <path
          d="M150 104 C139 119 138 134 150 146 C162 134 161 119 150 104Z"
          fill={`url(#${gradId})`}
        />
        <text
          x="210"
          y="160"
          fontSize="120"
          fontWeight="600"
          fill="currentColor"
          style={{ fontFamily: "var(--font-google-sans), system-ui, sans-serif" }}
        >
          lvo
        </text>
      </svg>

      {product ? (
        <span
          className="font-normal tracking-[-0.02em] text-[#0A0A0A] opacity-85"
          style={{ fontSize: productFontSize, lineHeight: 1, transform: "translateY(0.08em)" }}
        >
          {product}
        </span>
      ) : null}
    </span>
  );
}

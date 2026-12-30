"use client";

import { useEffect, useId, useState } from "react";
import "./zolvo-loader.css";

let playedThisPageLoad = false;

export function resetZolvoLoaderForTest() {
  playedThisPageLoad = false;
}

interface ZolvoLoaderProps {
  forceShow?: boolean;
}

export default function ZolvoLoader({ forceShow = false }: ZolvoLoaderProps) {
  const [mounted, setMounted] = useState(false);
  const [exiting, setExiting] = useState(false);
  const gradId = `zolvo-loader-g-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      playedThisPageLoad = true;
      return;
    }

    if (!playedThisPageLoad || forceShow) {
      playedThisPageLoad = true;
      setMounted(true);
    }
  }, [forceShow]);

  useEffect(() => {
    if (!mounted) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 2700);

    const doneTimer = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      setMounted(false);
    }, 3350);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      className={`zolvo-loader${exiting ? " is-exiting" : ""}`}
      role="status"
      aria-label="Loading Zolvo"
    >
      <div className="zolvo-loader-stage">
        <div className="zolvo-loader-logo" aria-hidden="true">
          <span className="zolvo-loader-letter zolvo-loader-z">z</span>
          <svg className="zolvo-loader-ring-wrap" viewBox="0 0 100 100" fill="none">
            <defs>
              <linearGradient id={gradId} x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#1F9D66" />
                <stop offset="100%" stopColor="#3ECF8E" />
              </linearGradient>
            </defs>
            <path
              className="zolvo-loader-arc"
              d="M32 24 A40 40 0 1 0 68 24"
              fill="none"
              stroke="#0A0A0A"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              className="zolvo-loader-flame"
              d="M50 30 C39 47 37 62 50 75 C63 62 61 47 50 30Z"
              fill={`url(#${gradId})`}
            />
          </svg>
          <span className="zolvo-loader-letter zolvo-loader-l">l</span>
          <span className="zolvo-loader-letter zolvo-loader-v">v</span>
          <span className="zolvo-loader-letter zolvo-loader-o">o</span>
        </div>
        <p className="zolvo-loader-tag">Everything your business runs on. One thread.</p>
        <div className="zolvo-loader-bar" aria-hidden="true">
          <i className="zolvo-loader-bar-fill" />
        </div>
      </div>
    </div>
  );
}

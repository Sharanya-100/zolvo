"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "./elastic-divider.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

interface ElasticDividerProps {
  className?: string;
  color?: string;
  weight?: number;
  maxAmplitude?: number;
}

/**
 * Adapted from annnimate-starter-pack/elastic-divider.
 * Hairline quadratic bezier divider that springs gently when swept by pointer.
 */
export default function ElasticDivider({
  className = "",
  color = "var(--border-strong)",
  weight = 1,
  maxAmplitude = 20,
}: ElasticDividerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const container = containerRef.current;
      const svg = svgRef.current;
      const path = pathRef.current;
      if (!container || !svg || !path || !contextSafe) return;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const bend = { x: 0, y: 0 };
      let width = 0;
      let midY = 0;
      let prevX: number | null = null;
      let prevY: number | null = null;
      let prevT = 0;
      let liveTl: gsap.core.Timeline | null = null;

      const draw = () => {
        path.setAttribute(
          "d",
          `M0,${midY} Q${bend.x.toFixed(2)},${(midY + bend.y * 2).toFixed(2)} ${width},${midY}`,
        );
      };

      const measure = () => {
        width = container.clientWidth || 100;
        const height = container.clientHeight || 36;
        midY = Math.round(height / 2) + 0.5;
        svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
        bend.x = clamp(bend.x || width / 2, width * 0.12, width * 0.88);
        draw();
      };

      const flick = contextSafe((x: number, amp: number) => {
        if (prefersReduced) return;
        if (liveTl) liveTl.kill();
        liveTl = gsap
          .timeline({ onUpdate: draw })
          .to(bend, {
            x: clamp(x, width * 0.12, width * 0.88),
            y: amp,
            duration: 0.08,
            ease: "sine.out",
          })
          .to(bend, { y: 0, duration: 1.4, ease: "elastic.out(1, 0.25)" });
      });

      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const t = e.timeStamp / 1000;
        if (prevY !== null && prevX !== null) {
          const dt = Math.max(t - prevT, 0.004);
          const speed = Math.hypot(x - prevX, y - prevY) / dt;
          const amp = clamp(speed * 0.012, 3, maxAmplitude) * (y > prevY ? 1 : -1);
          if ((prevY - midY) * (y - midY) < 0) {
            flick(x, amp);
          }
        }
        prevX = x;
        prevY = y;
        prevT = t;
      };

      const onPointerEnd = () => {
        prevX = null;
        prevY = null;
      };

      measure();
      const ro = new ResizeObserver(measure);
      ro.observe(container);
      const ac = new AbortController();
      container.addEventListener("pointermove", onPointerMove, { signal: ac.signal });
      container.addEventListener("pointerleave", onPointerEnd, { signal: ac.signal });

      return () => {
        liveTl?.kill();
        ro.disconnect();
        ac.abort();
      };
    },
    { scope: containerRef, dependencies: [color, weight, maxAmplitude] },
  );

  return (
    <div ref={containerRef} className={`eldv_divider ${className}`.trim()} aria-hidden="true">
      <svg ref={svgRef} className="eldv_svg" focusable="false">
        <path
          ref={pathRef}
          className="eldv_path"
          fill="none"
          stroke={color}
          strokeWidth={weight}
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

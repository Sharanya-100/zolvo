"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import "./process-rail.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger, MotionPathPlugin, DrawSVGPlugin);
}

export interface ProcessStep {
  num: string;
  title: string;
  text: string;
}

interface ProcessRailProps {
  className?: string;
  steps: ProcessStep[];
}

/**
 * Adapted from annnimate-starter-pack/process-rail.
 * Removes external placeholder images and sticky overflow height, while preserving
 * the scroll-drawn gold SVG rail + MotionPath bead + interactive step focus.
 */
export default function ProcessRail({ className = "", steps }: ProcessRailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const beadRef = useRef<HTMLSpanElement>(null);
  const desktopPathRef = useRef<SVGPathElement>(null);
  const desktopGhostRef = useRef<SVGPathElement>(null);
  const mobilePathRef = useRef<SVGPathElement>(null);
  const mobileGhostRef = useRef<SVGPathElement>(null);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const container = containerRef.current;
      const rail = railRef.current;
      const bead = beadRef.current;
      const stepEls = stepRefs.current.filter((el): el is HTMLLIElement => Boolean(el));
      if (!container || !rail || !bead || !stepEls.length) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          isMobile: "(max-width: 767px)",
          isDesktop: "(min-width: 768px)",
          isReduced: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const isMobile = Boolean(ctx.conditions?.isMobile);
          const isReduced = Boolean(ctx.conditions?.isReduced);
          const path = isMobile ? mobilePathRef.current : desktopPathRef.current;
          const ghost = isMobile ? mobileGhostRef.current : desktopGhostRef.current;
          if (!path || !ghost) return;

          const svg = path.ownerSVGElement;
          if (!svg) return;

          const layout = () => {
            const sr = svg.getBoundingClientRect();
            const rr = rail.getBoundingClientRect();
            const w = Math.max(1, Math.round(sr.width));
            const h = Math.max(1, Math.round(sr.height));
            let d = "";
            if (isMobile) {
              d = `M ${w / 2} 18 L ${w / 2} ${Math.max(18, h - 18)}`;
            } else {
              d = `M 0 ${h / 2} L ${w} ${h / 2}`;
            }
            svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
            path.setAttribute("d", d);
            ghost.setAttribute("d", d);

            const raw = MotionPathPlugin.getRawPath(path);
            MotionPathPlugin.cacheRawPathMeasurements(raw);
            const endPt = MotionPathPlugin.getPositionOnPath(raw, 1);
            return {
              endX: sr.left - rr.left + endPt.x,
              endY: sr.top - rr.top + endPt.y,
            };
          };

          const { endX, endY } = layout();

          if (isReduced) {
            gsap.set(path, { drawSVG: "0% 100%" });
            gsap.set(bead, { x: endX, y: endY, xPercent: -50, yPercent: -50 });
            gsap.set(stepEls, { opacity: 1 });
            setActiveIndex(stepEls.length - 1);
            return;
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: container,
              start: "top 75%",
              end: "bottom 55%",
              scrub: 0.45,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const idx = Math.min(
                  stepEls.length - 1,
                  Math.max(0, Math.floor(self.progress * stepEls.length)),
                );
                setActiveIndex(idx);
              },
            },
          });

          tl.to(
            bead,
            {
              motionPath: {
                path,
                align: path,
                alignOrigin: [0.5, 0.5],
                autoRotate: false,
                start: 0,
                end: 1,
              },
              ease: "none",
              duration: 1,
            },
            0,
          );

          tl.fromTo(
            path,
            { drawSVG: "0% 0%" },
            { drawSVG: "0% 100%", ease: "none", duration: 1 },
            0,
          );

          return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
          };
        },
      );

      return () => {
        mm.revert();
      };
    },
    { scope: containerRef, dependencies: [steps.length] },
  );

  return (
    <div ref={containerRef} className={`prl_wrap ${className}`.trim()} data-anm-process-rail>
      <div ref={railRef} className="prl_rail">
        <svg className="prl_svg prl_svg_desktop" viewBox="0 0 1200 24" aria-hidden="true">
          <path ref={desktopGhostRef} className="prl_path_ghost" d="M 0 12 L 1200 12" />
          <path ref={desktopPathRef} className="prl_path" d="M 0 12 L 1200 12" />
        </svg>

        <svg className="prl_svg prl_svg_mobile" viewBox="0 0 24 480" aria-hidden="true">
          <path ref={mobileGhostRef} className="prl_path_ghost" d="M 12 18 L 12 462" />
          <path ref={mobilePathRef} className="prl_path" d="M 12 18 L 12 462" />
        </svg>

        <span ref={beadRef} className="prl_bead" aria-hidden="true" />

        <ol className="prl_steps">
          {steps.map((step, i) => (
            <li
              key={step.num}
              ref={(el) => {
                stepRefs.current[i] = el;
              }}
              className="prl_step"
            >
              <button
                type="button"
                className="prl_step_btn"
                aria-current={activeIndex === i ? "step" : undefined}
                onClick={() => setActiveIndex(i)}
              >
                <span className="prl_step_num">Step {Number(step.num)}</span>
                <span className="prl_step_title">{step.title}</span>
                <span className="prl_step_text">{step.text}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

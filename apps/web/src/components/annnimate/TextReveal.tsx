"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import "./text-reveal.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
}

interface TextRevealProps {
  className?: string;
  children: ReactNode;
  type?: "lines" | "words" | "chars";
  start?: string;
  duration?: number;
  stagger?: number;
  ease?: string;
  yPercent?: number;
  immediate?: boolean;
}

/**
 * Adapted from annnimate-starter-pack/text-reveal.
 * Fixes:
 * - Scoped tween/trigger cleanup (never kills unrelated ScrollTriggers).
 * - Immediate visible fallback under prefers-reduced-motion.
 */
export default function TextReveal({
  className = "",
  children,
  type = "words",
  start = "top 86%",
  duration = 0.72,
  stagger = 0.045,
  ease = "expo.out",
  yPercent = 108,
  immediate = false,
}: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) setFontsLoaded(true);
      });
    } else {
      setFontsLoaded(true);
    }
    return () => {
      active = false;
    };
  }, []);

  useGSAP(
    () => {
      const el = textRef.current;
      const container = containerRef.current;
      if (!el || !container) return;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReduced) {
        gsap.set(el, { autoAlpha: 1, clearProps: "transform" });
        return;
      }

      if (!fontsLoaded) return;

      const typesToSplit =
        type === "lines" ? "lines" : type === "words" ? "lines,words" : "lines,words,chars";

      const split = new SplitText(el, {
        type: typesToSplit,
        linesClass: "split-line",
        wordsClass: "split-word",
        charsClass: "split-char",
      });

      const targets = type === "lines" ? split.lines : type === "words" ? split.words : split.chars;

      gsap.set(targets, { yPercent, force3D: true });
      gsap.set(el, { autoAlpha: 1 });

      const tween = gsap.to(targets, {
        yPercent: 0,
        duration,
        stagger,
        ease,
        force3D: true,
        scrollTrigger: immediate
          ? undefined
          : {
              trigger: container,
              start,
              once: true,
            },
        onComplete: () => {
          gsap.set(targets, { clearProps: "transform,willChange" });
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        split.revert();
        gsap.set(el, { autoAlpha: 1 });
      };
    },
    {
      scope: containerRef,
      dependencies: [fontsLoaded, type, start, duration, stagger, ease, yPercent, immediate],
    },
  );

  return (
    <div ref={containerRef} className={`text_reveal_wrap ${className}`.trim()}>
      <div ref={textRef} data-anm-scroll-text-reveal className="text_reveal_text">
        {children}
      </div>
    </div>
  );
}

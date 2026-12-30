"use client";

import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import "./accordion.css";

export interface AccordionEntry {
  question: string;
  answer: string;
}

interface AccordionRowProps {
  entry: AccordionEntry;
  isOpen: boolean;
  onToggle: () => void;
  duration: number;
}

function AccordionRow({ entry, isOpen, onToggle, duration }: AccordionRowProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<SVGSVGElement>(null);
  const verticalBarRef = useRef<SVGLineElement>(null);
  const hasMountedRef = useRef(false);
  const panelId = useId();
  const buttonId = useId();
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    gsap.killTweensOf(content);
    if (iconRef.current) gsap.killTweensOf(iconRef.current);
    if (verticalBarRef.current) gsap.killTweensOf(verticalBarRef.current);

    if (!hasMountedRef.current || reduced) {
      hasMountedRef.current = true;
      gsap.set(content, { height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 });
      if (iconRef.current) gsap.set(iconRef.current, { rotation: isOpen ? 180 : 0 });
      if (verticalBarRef.current) gsap.set(verticalBarRef.current, { opacity: isOpen ? 0 : 1 });
      return;
    }

    if (isOpen) {
      gsap.fromTo(
        content,
        { height: content.offsetHeight, opacity: 0.4 },
        {
          height: "auto",
          opacity: 1,
          duration,
          ease: "expo.out",
          overflow: "hidden",
        },
      );
      if (iconRef.current) {
        gsap.to(iconRef.current, { rotation: 180, duration: duration * 0.8, ease: "expo.out" });
      }
      if (verticalBarRef.current) {
        gsap.to(verticalBarRef.current, { opacity: 0, duration: 0.18, ease: "power2.out" });
      }
    } else {
      gsap.to(content, {
        height: 0,
        opacity: 0,
        duration: duration * 0.85,
        ease: "expo.out",
        overflow: "hidden",
      });
      if (iconRef.current) {
        gsap.to(iconRef.current, { rotation: 0, duration: duration * 0.8, ease: "expo.out" });
      }
      if (verticalBarRef.current) {
        gsap.to(verticalBarRef.current, { opacity: 1, duration: 0.2, ease: "power2.out" });
      }
    }
  }, [isOpen, duration, reduced]);

  return (
    <div className="accordion_item" data-anm-accordion-item>
      <button
        id={buttonId}
        type="button"
        className="accordion_trigger"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span className="accordion_title">{entry.question}</span>
        <svg
          ref={iconRef}
          className="accordion_icon"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <line
            x1="3"
            y1="8"
            x2="13"
            y2="8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <line
            ref={verticalBarRef}
            x1="8"
            y1="3"
            x2="8"
            y2="13"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
      <div
        id={panelId}
        ref={contentRef}
        role="region"
        aria-labelledby={buttonId}
        hidden={!isOpen}
        className="accordion_content"
        style={{ height: isOpen ? "auto" : 0 }}
      >
        <p className="accordion_text">{entry.answer}</p>
      </div>
    </div>
  );
}

interface AccordionProps {
  items: AccordionEntry[];
  className?: string;
  allowMultiple?: boolean;
  defaultOpenIndex?: number | null;
  duration?: number;
}

/**
 * Adapted from annnimate-starter-pack/accordion.
 * Fixes:
 * - Proper single-open state wired across items.
 * - Always animates open/close reliably even when defaultOpenIndex is initially open.
 * - Instant toggle fallback under prefers-reduced-motion.
 */
export default function Accordion({
  items,
  className = "",
  allowMultiple = false,
  defaultOpenIndex = 0,
  duration = 0.36,
}: AccordionProps) {
  const [openSet, setOpenSet] = useState<Set<number>>(() =>
    defaultOpenIndex !== null && defaultOpenIndex >= 0 ? new Set([defaultOpenIndex]) : new Set(),
  );

  const toggleIndex = (idx: number) => {
    setOpenSet((prev) => {
      const next = new Set(allowMultiple ? prev : []);
      if (prev.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };

  return (
    <div className={`accordion_section ${className}`.trim()} data-anm-accordion>
      {items.map((item, idx) => (
        <AccordionRow
          key={item.question}
          entry={item}
          isOpen={openSet.has(idx)}
          onToggle={() => toggleIndex(idx)}
          duration={duration}
        />
      ))}
    </div>
  );
}

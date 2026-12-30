"use client";

import ProcessRail from "@/components/annnimate/ProcessRail";
import { HOW_IT_WORKS_STEPS } from "@/lib/marketing-data";

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
      <div className="max-w-xl">
        <h2 className="text-[clamp(1.9rem,3.2vw,2.8rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0A0A0A]">
          Three steps to payday.
        </h2>
      </div>

      <div className="mt-10">
        <ProcessRail steps={HOW_IT_WORKS_STEPS} />
      </div>
    </section>
  );
}

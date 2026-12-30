"use client";

import Accordion from "@/components/annnimate/Accordion";
import { FAQ_ITEMS } from "@/lib/marketing-data";

export default function FaqSection() {
  return (
    <section id="faq" className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 className="text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0A0A0A]">
              Quick answers.
            </h2>
          </div>
        </div>

        <div className="lg:col-span-8">
          <Accordion items={FAQ_ITEMS} defaultOpenIndex={0} allowMultiple={false} />
        </div>
      </div>
    </section>
  );
}

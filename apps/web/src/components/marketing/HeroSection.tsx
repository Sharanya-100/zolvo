"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TextReveal from "@/components/annnimate/TextReveal";
import ParticleRays from "@/components/marketing/ParticleRays";
import HeroDashboardPreview from "@/components/marketing/HeroDashboardPreview";

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-white pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
      {/* React Bits ParticleRays WebGL2 background in #3ECF8E on white */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <ParticleRays
          color="#3ECF8E"
          particleColor="#7BE4B2"
          intensity={1.0}
          spread={1.25}
          length={1.1}
          originX={0.5}
          rayCount={12}
          particleCount={5500}
          particleSize={1.0}
          speed={0.85}
          lightMode
          intro
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.96) 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-[clamp(2.6rem,5.4vw,4.7rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-[#0A0A0A]">
            <TextReveal type="words" immediate duration={0.65} stagger={0.04}>
              Indian payroll, without guesswork.
            </TextReveal>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#52525B] sm:text-lg">
            Calculate salaries, PF, ESI, PT, and tax automatically. Export bank and portal files for
            free.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/signup" className="btn-primary">
              Start for free
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/products/payroll" className="btn-secondary">
              Explore Payroll
            </Link>
          </div>
        </div>

        <div className="mt-14 sm:mt-16">
          <HeroDashboardPreview />
        </div>
      </div>
    </section>
  );
}

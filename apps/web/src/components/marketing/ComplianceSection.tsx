"use client";

import { useState } from "react";
import { FEATURED_PT_STATES } from "@/lib/payroll-preview";

const STATUTORY_PILLARS = [
  {
    code: "PF",
    title: "Provident Fund & EPS",
    detail: "12% share, ₹25,000 wage ceiling (from 17 Sep 2026), and ready ECR export.",
  },
  {
    code: "ESI",
    title: "State Insurance",
    detail: "0.75% employee and 3.25% employer up to ₹21,000 monthly pay.",
  },
  {
    code: "Tax",
    title: "Income Tax & Forms",
    detail: "New and Old regimes with Form 124, Form 130, and Form 138 sheets.",
  },
  {
    code: "LWF",
    title: "Labour Welfare Fund",
    detail: "State-wise deduction cycles plus bonus and gratuity tracking.",
  },
];

export default function ComplianceSection() {
  const [selectedStateCode, setSelectedStateCode] = useState(FEATURED_PT_STATES[0]!.code);
  const selectedState =
    FEATURED_PT_STATES.find((s) => s.code === selectedStateCode) ?? FEATURED_PT_STATES[0]!;

  return (
    <section id="compliance" className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
      <div className="max-w-xl">
        <h2 className="text-[clamp(1.9rem,3.2vw,2.8rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0A0A0A]">
          Indian rules, built in.
        </h2>
        <p className="mt-2 text-base text-[var(--fg-muted)]">
          Updated by effective date so past pay runs stay untouched.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-7">
          {STATUTORY_PILLARS.map((item) => (
            <div key={item.code} className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12">
              <div className="sm:col-span-2">
                <span className="font-mono text-xs font-semibold text-[var(--accent-deep)]">
                  {item.code}
                </span>
              </div>
              <div className="sm:col-span-10">
                <h3 className="text-base font-semibold text-[#0A0A0A]">{item.title}</h3>
                <p className="mt-1 text-sm text-[var(--fg-muted)]">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 lg:col-span-5">
          <h3 className="text-lg font-semibold text-[#0A0A0A]">Professional Tax by state</h3>
          <p className="mt-1 text-sm text-[var(--fg-muted)]">Pick a state to see its limit.</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {FEATURED_PT_STATES.map((st) => {
              const active = st.code === selectedState.code;
              return (
                <button
                  key={st.code}
                  type="button"
                  onClick={() => setSelectedStateCode(st.code)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-[background-color,color,border-color] duration-150 cursor-pointer ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "border-[var(--border)] bg-white text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[#0A0A0A]"
                  }`}
                >
                  {st.name}
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-xl border border-[var(--border)] bg-white p-5">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-base font-semibold text-[#0A0A0A]">{selectedState.name}</p>
              <span className="tabular-nums text-sm font-semibold text-[var(--accent-deep)]">
                Max ₹{selectedState.maxMonthlyPtPaise / 100}/mo
              </span>
            </div>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">{selectedState.slabSummary}</p>
            <p className="mt-3 border-t border-[var(--border)] pt-3 text-xs text-[var(--fg-muted)]">
              LWF: <span className="text-[#0A0A0A]">{selectedState.lwfNote}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

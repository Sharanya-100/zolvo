import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import Navbar from "@/components/marketing/Navbar";
import Footer from "@/components/marketing/Footer";
import PayrollBentoSection from "@/components/marketing/PayrollBentoSection";
import { PAYROLL_ALL_MODULES } from "@/lib/marketing-data";

export const metadata: Metadata = {
  title: "Zolvo Payroll — Simple Indian Payroll",
  description: "Salaries, PF, ESI, 28-state PT, and income tax with free portal file exports.",
};

export default function PayrollProductPage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar />
      <main>
        <section className="mx-auto max-w-7xl px-6 pt-32 pb-10 lg:px-8">
          <Link
            href="/#suite"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--fg-muted)] hover:text-[var(--accent-deep)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to suite
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <BrandLogo product="Payroll" height={38} />
          </div>

          <h1 className="mt-8 max-w-3xl text-[clamp(2.3rem,4.8vw,4rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#0A0A0A]">
            Complete Indian payroll, without per-seat fees.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-[var(--fg-muted)]">
            Every workflow you expect—setup, salaries, tax, payslips, and portal exports—in a
            cleaner workspace.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/signup" className="btn-primary">
              Start for free
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/#compare" className="btn-secondary">
              Compare vs Zoho
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-[#0A0A0A]">What is inside</h2>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PAYROLL_ALL_MODULES.map((mod) => (
              <div
                key={mod.title}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6"
              >
                <h3 className="text-base font-semibold text-[#0A0A0A]">{mod.title}</h3>
                <p className="mt-1.5 text-sm text-[var(--fg-muted)]">{mod.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <PayrollBentoSection />
      </main>
      <Footer />
    </div>
  );
}

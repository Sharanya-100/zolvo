"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import BrandLogo, { type ZolvoProductName } from "@/components/BrandLogo";
import { SUITE_PRODUCTS } from "@/lib/marketing-data";
import type { ProductSlug } from "@zolvo/payroll-types";

const PRODUCT_TITLE_MAP: Record<ProductSlug, ZolvoProductName> = {
  payroll: "Payroll",
  billing: "Billing",
  gst: "GST",
  inventory: "Inventory",
};

export default function SuiteSection() {
  const payroll = SUITE_PRODUCTS[0];
  const comingSoon = SUITE_PRODUCTS.slice(1);

  if (!payroll) return null;

  return (
    <section id="suite" className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
      <div className="max-w-xl">
        <h2 className="text-[clamp(1.9rem,3.2vw,2.8rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0A0A0A]">
          Four tools. Payroll first.
        </h2>
        <p className="mt-3 text-base text-[var(--fg-muted)]">
          Start with Payroll today. Billing, GST, and Inventory arrive next.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <article className="flex flex-col justify-between rounded-2xl border border-[var(--accent)] bg-[var(--bg-elevated)] p-6 sm:p-8 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <BrandLogo product={PRODUCT_TITLE_MAP[payroll.slug]} height={32} />
            </div>

            <h3 className="mt-7 text-2xl font-semibold tracking-tight text-[#0A0A0A] sm:text-3xl">
              {payroll.tagline}
            </h3>
            <p className="mt-3 max-w-lg text-base text-[var(--fg-muted)]">{payroll.summary}</p>

            <ul className="mt-6 space-y-2.5">
              {payroll.highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-[#0A0A0A]">
                  <Check
                    className="h-4 w-4 shrink-0 text-[var(--accent-deep)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-6">
            <Link href={payroll.href} className="btn-primary">
              {payroll.ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/#demo" className="btn-secondary">
              Try live demo
            </Link>
          </div>
        </article>

        <div className="flex flex-col gap-4 lg:col-span-5">
          {comingSoon.map((product) => (
            <article
              key={product.slug}
              className="flex flex-1 flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition-colors duration-200 hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <BrandLogo product={PRODUCT_TITLE_MAP[product.slug]} height={26} />
                  <span className="text-xs font-medium text-[var(--fg-muted)]">Upcoming</span>
                </div>

                <h3 className="mt-4 text-lg font-semibold tracking-tight text-[#0A0A0A]">
                  {product.tagline}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--fg-muted)]">{product.summary}</p>
              </div>

              <div className="mt-4">
                <Link
                  href={product.href}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-deep)] hover:underline"
                >
                  {product.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

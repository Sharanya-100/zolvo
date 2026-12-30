import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { ProductSlug } from "@zolvo/payroll-types";
import type { SuiteProductInfo } from "@/lib/marketing-data";
import BrandLogo, { type ZolvoProductName } from "@/components/BrandLogo";
import Navbar from "@/components/marketing/Navbar";
import Footer from "@/components/marketing/Footer";
import WaitlistForm from "@/components/marketing/WaitlistForm";

const PRODUCT_TITLE_MAP: Record<ProductSlug, ZolvoProductName> = {
  payroll: "Payroll",
  billing: "Billing",
  gst: "GST",
  inventory: "Inventory",
};

interface ComingSoonProductPageProps {
  product: SuiteProductInfo;
  plannedModules: string[];
}

export default function ComingSoonProductPage({
  product,
  plannedModules,
}: ComingSoonProductPageProps) {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 pt-32 pb-24 lg:px-8">
        <Link
          href="/#suite"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--fg-muted)] hover:text-[var(--accent-deep)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to suite
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <BrandLogo product={PRODUCT_TITLE_MAP[product.slug]} height={36} />
        </div>

        <h1 className="mt-8 max-w-2xl text-[clamp(2.2rem,4.5vw,3.6rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#0A0A0A]">
          {product.tagline}
        </h1>
        <p className="mt-4 max-w-xl text-lg text-[var(--fg-muted)]">{product.summary}</p>

        <div className="mt-10 max-w-xl rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6">
          <h2 className="text-base font-semibold text-[#0A0A0A]">
            Get notified when {product.name} launches
          </h2>
          <div className="mt-4">
            <WaitlistForm productName={product.name} />
          </div>
        </div>

        <section className="mt-14 border-t border-[var(--border)] pt-10">
          <h2 className="text-xl font-semibold text-[#0A0A0A]">What is included</h2>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {plannedModules.map((mod) => (
              <li
                key={mod}
                className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 text-sm text-[#0A0A0A]"
              >
                <Check className="h-4 w-4 shrink-0 text-[var(--accent-deep)]" aria-hidden="true" />
                <span>{mod}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-12 flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--accent)] bg-[var(--accent-tint)] p-6 sm:justify-between">
          <p className="text-base font-semibold text-[#0A0A0A]">Need payroll today?</p>
          <Link href="/products/payroll" className="btn-primary">
            Explore Payroll
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}

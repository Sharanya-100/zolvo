import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-elevated)]">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center" aria-label="Zolvo home">
              <BrandLogo height={32} />
            </Link>
            <p className="mt-3 max-w-xs text-sm text-[var(--fg-muted)]">
              Simple, free-to-self-host software for Indian businesses.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-sm font-semibold text-[#0A0A0A]">Products</h3>
              <ul className="mt-3 space-y-2 text-sm text-[var(--fg-muted)]">
                <li>
                  <Link href="/products/payroll" className="hover:text-[var(--accent-deep)]">
                    Payroll
                  </Link>
                </li>
                <li>
                  <Link href="/products/billing" className="hover:text-[var(--accent-deep)]">
                    Billing
                  </Link>
                </li>
                <li>
                  <Link href="/products/gst" className="hover:text-[var(--accent-deep)]">
                    GST
                  </Link>
                </li>
                <li>
                  <Link href="/products/inventory" className="hover:text-[var(--accent-deep)]">
                    Inventory
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#0A0A0A]">Explore</h3>
              <ul className="mt-3 space-y-2 text-sm text-[var(--fg-muted)]">
                <li>
                  <Link href="/#compliance" className="hover:text-[var(--accent-deep)]">
                    Rules
                  </Link>
                </li>
                <li>
                  <Link href="/#how-it-works" className="hover:text-[var(--accent-deep)]">
                    How it works
                  </Link>
                </li>
                <li>
                  <Link href="/#compare" className="hover:text-[var(--accent-deep)]">
                    Compare
                  </Link>
                </li>
                <li>
                  <Link href="/#faq" className="hover:text-[var(--accent-deep)]">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#0A0A0A]">Account</h3>
              <ul className="mt-3 space-y-2 text-sm text-[var(--fg-muted)]">
                <li>
                  <Link href="/login" className="hover:text-[var(--accent-deep)]">
                    Log in
                  </Link>
                </li>
                <li>
                  <Link href="/signup" className="hover:text-[var(--accent-deep)]">
                    Start free
                  </Link>
                </li>
                <li>
                  <Link href="/#pricing" className="hover:text-[var(--accent-deep)]">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[var(--border)] pt-6 text-xs text-[var(--fg-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Zolvo. All Rights Reserved.</p>
          <p>Sample numbers shown are for preview only.</p>
        </div>
      </div>
    </footer>
  );
}

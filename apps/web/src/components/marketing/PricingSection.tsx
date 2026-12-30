import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export default function PricingSection() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
      <div className="max-w-xl">
        <h2 className="text-[clamp(1.9rem,3.2vw,2.8rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0A0A0A]">
          Free to self-host.
        </h2>
        <p className="mt-2 text-base text-[var(--fg-muted)]">
          No per-employee fees on your own server.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <article className="flex flex-col justify-between rounded-2xl border border-[var(--accent)] bg-[var(--bg-elevated)] p-8">
          <div>
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-xl font-semibold text-[#0A0A0A]">Self-Hosted</h3>
            </div>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="tabular-nums text-5xl font-semibold tracking-tight text-[#0A0A0A]">
                ₹0
              </span>
              <span className="text-sm text-[var(--fg-muted)]">forever</span>
            </div>

            <ul className="mt-6 space-y-3 text-sm text-[#0A0A0A]">
              {[
                "Unlimited staff & contractors",
                "PF, ESI, 28-state PT & income tax",
                "Bonus runs, holds & approvals included",
              ].map((feat) => (
                <li key={feat} className="flex items-center gap-2.5">
                  <Check
                    className="h-4 w-4 shrink-0 text-[var(--accent-deep)]"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <Link href="/signup" className="btn-primary w-full">
              Start for free
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </article>

        <article className="flex flex-col justify-between rounded-2xl border border-[var(--border-strong)] bg-white p-8">
          <div>
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-xl font-semibold text-[#0A0A0A]">Managed Cloud</h3>
            </div>

            <div className="mt-6 flex items-baseline gap-2.5">
              <span className="tabular-nums whitespace-nowrap text-5xl font-semibold tracking-tight text-[#0A0A0A]">
                TBD
              </span>
              <span className="text-sm text-[var(--fg-muted)]">set at launch</span>
            </div>

            <ul className="mt-6 space-y-3 text-sm text-[var(--fg-muted)]">
              {[
                "Automatic hosting & daily backups",
                "Payroll, Billing, GST & Inventory together",
                "Email & WhatsApp delivery add-ons",
              ].map((feat) => (
                <li key={feat} className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <Link href="/products/billing" className="btn-secondary w-full">
              Join waitlist
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}

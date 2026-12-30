import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { auth, currentUser } from "@clerk/nextjs/server";
import { ArrowLeft, ArrowRight } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

export default async function DashboardPage() {
  await auth.protect();
  const user = await currentUser();

  const displayName =
    user?.firstName?.trim() ||
    user?.fullName?.trim() ||
    user?.primaryEmailAddress?.emailAddress ||
    "there";

  const email = user?.primaryEmailAddress?.emailAddress ?? "";

  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <header className="border-b border-[var(--border)] bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
          <Link href="/" className="inline-flex shrink-0 items-center">
            <BrandLogo product="Payroll" height={28} />
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--fg-muted)] hover:text-[var(--fg)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Home
            </Link>
            <UserButton />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-[#0A0A0A]">
            Welcome, {displayName}
          </h1>
          <p className="text-sm text-[var(--fg-muted)]">
            {email ? `Signed in as ${email}` : "Your Zolvo Payroll workspace is ready."}
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6">
            <p className="text-xs font-medium text-[var(--fg-muted)]">Company setup</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums text-[#0A0A0A]">
              Step 1 of 5
            </p>
            <p className="mt-1 text-xs text-[var(--fg-muted)]">
              Add legal entity, TAN, and PF/ESI codes next.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6">
            <p className="text-xs font-medium text-[var(--fg-muted)]">Pay schedule</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-[#0A0A0A]">Monthly</p>
            <p className="mt-1 text-xs text-[var(--fg-muted)]">
              Default India pay cycle ready to customize.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6">
            <p className="text-xs font-medium text-[var(--fg-muted)]">Statutory rules</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-[#0A0A0A]">FY 2026–27</p>
            <p className="mt-1 text-xs text-[var(--fg-muted)]">
              EPF, ESI, state PT, and Income Tax Act 2025 ready.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
          <div>
            <h2 className="text-base font-semibold text-[#0A0A0A]">Explore the payroll preview</h2>
            <p className="mt-1 text-sm text-[var(--fg-muted)]">
              Try the interactive pay run, CTC calculator, and portal exports while onboarding is
              being built.
            </p>
          </div>
          <Link href="/products/payroll" className="btn-primary">
            Open Payroll
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </main>
    </div>
  );
}

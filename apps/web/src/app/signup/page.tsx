"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

export default function SignupPage() {
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !email.trim()) {
      setNotice("Enter your company name and email.");
      return;
    }
    setNotice(
      `Account setup for "${company.trim()}" opens in the next release. Try the live calculator on the home page today.`,
    );
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 py-12 text-[#0A0A0A]">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--fg-muted)] hover:text-[var(--accent-deep)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Zolvo
        </Link>

        <div className="mt-8 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-7 sm:p-8">
          <BrandLogo height={34} />
          <h1 className="mt-6 text-2xl font-semibold tracking-tight text-[#0A0A0A]">
            Start with Zolvo
          </h1>
          <p className="mt-1 text-sm text-[var(--fg-muted)]">Set up payroll in 5 simple steps.</p>

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="signup-company" className="block text-sm font-medium text-[#0A0A0A]">
                Company name
              </label>
              <input
                id="signup-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Your company name"
                className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border-strong)] bg-white px-4 text-sm text-[#0A0A0A] placeholder:text-[var(--fg-muted)] focus:border-[var(--accent-deep)] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="signup-email" className="block text-sm font-medium text-[#0A0A0A]">
                Email
              </label>
              <input
                id="signup-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.in"
                className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border-strong)] bg-white px-4 text-sm text-[#0A0A0A] placeholder:text-[var(--fg-muted)] focus:border-[var(--accent-deep)] focus:outline-none"
              />
            </div>

            <button type="submit" className="btn-primary w-full">
              Get started
            </button>
          </form>

          {notice && (
            <div
              role="status"
              className="mt-5 flex items-start gap-2.5 rounded-xl bg-white border border-[var(--border)] p-3.5 text-xs text-[var(--fg-muted)]"
            >
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-deep)]"
                aria-hidden="true"
              />
              <span>{notice}</span>
            </div>
          )}

          <p className="mt-6 text-center text-sm text-[var(--fg-muted)]">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-[var(--accent-deep)] hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

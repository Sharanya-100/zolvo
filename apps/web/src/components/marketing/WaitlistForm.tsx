"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";

interface WaitlistFormProps {
  productName: string;
}

export default function WaitlistForm({ productName }: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Enter a valid email address.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="flex items-start gap-3 rounded-xl border border-[var(--accent)] bg-[var(--accent-tint)] p-4 text-sm text-[#0A0A0A]"
      >
        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-deep)]" aria-hidden="true" />
        <div>
          <p className="font-semibold">You are on the preview list for {productName}.</p>
          <p className="mt-1 text-xs text-[var(--fg-muted)]">Saved for this browser session.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={`waitlist-${productName}`} className="sr-only">
          Work email for {productName}
        </label>
        <input
          id={`waitlist-${productName}`}
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError(null);
          }}
          placeholder="you@company.in"
          className="h-12 flex-1 rounded-full border border-[var(--border-strong)] bg-white px-5 text-sm text-[#0A0A0A] placeholder:text-[var(--fg-muted)] focus:border-[var(--accent-deep)] focus:outline-none"
        />
        <button type="submit" className="btn-primary shrink-0">
          Notify me
        </button>
      </div>
      {error && (
        <p role="alert" className="text-xs font-medium text-[var(--warning)] pl-2">
          {error}
        </p>
      )}
    </form>
  );
}

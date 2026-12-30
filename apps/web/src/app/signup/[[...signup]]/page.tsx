import { Suspense } from "react";
import Link from "next/link";
import { SignUp } from "@clerk/nextjs";
import { ArrowLeft } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

export default function SignupPage() {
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

        <div className="mt-8 flex flex-col items-center">
          <BrandLogo height={34} />
          <div className="mt-6 flex w-full justify-center">
            <Suspense
              fallback={
                <div
                  className="h-[420px] w-full animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]"
                  aria-label="Loading sign up"
                />
              }
            >
              <SignUp
                path="/signup"
                routing="path"
                signInUrl="/login"
                fallbackRedirectUrl="/dashboard"
              />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}

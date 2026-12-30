import { Check, Minus } from "lucide-react";
import { COMPARISON_ROWS } from "@/lib/marketing-data";

export default function ComparisonSection() {
  return (
    <section id="compare" className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
      <div className="max-w-xl">
        <h2 className="text-[clamp(1.9rem,3.2vw,2.8rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0A0A0A]">
          Zolvo vs Zoho Payroll.
        </h2>
        <p className="mt-2 text-base text-[var(--fg-muted)]">
          An honest side-by-side look at cost and features.
        </p>
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-[var(--border-strong)] bg-white">
        <table className="w-full min-w-[580px] text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--bg-elevated)]">
              <th className="py-4 pl-6 pr-4 font-semibold text-[#0A0A0A] w-[36%]">Feature</th>
              <th className="py-4 px-4 font-semibold text-[var(--accent-deep)] w-[32%]">Zolvo</th>
              <th className="py-4 pl-4 pr-6 font-semibold text-[var(--fg-muted)] w-[32%]">
                Zoho Payroll
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.feature}>
                <td className="py-4 pl-6 pr-4 font-medium text-[#0A0A0A]">{row.feature}</td>
                <td className="py-4 px-4 text-[#0A0A0A]">
                  <span className="inline-flex items-center gap-2">
                    {row.advantage === "zolvo" || row.advantage === "tie" ? (
                      <Check
                        className="h-4 w-4 shrink-0 text-[var(--accent-deep)]"
                        aria-hidden="true"
                      />
                    ) : (
                      <Minus
                        className="h-4 w-4 shrink-0 text-[var(--fg-muted)]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{row.zolvo}</span>
                  </span>
                </td>
                <td className="py-4 pl-4 pr-6 text-[var(--fg-muted)]">
                  <span className="inline-flex items-center gap-2">
                    {row.advantage === "zoho" || row.advantage === "tie" ? (
                      <Check className="h-4 w-4 shrink-0 text-[#0A0A0A]" aria-hidden="true" />
                    ) : (
                      <Minus
                        className="h-4 w-4 shrink-0 text-[var(--fg-muted)]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{row.zoho}</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

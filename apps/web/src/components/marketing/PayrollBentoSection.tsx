"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, FileDown } from "lucide-react";
import type { IndianStateCode, PfCeilingMode, TaxRegime } from "@zolvo/payroll-types";
import { DEMO_PAY_RUN_EMPLOYEES, PORTAL_FILE_PREVIEWS } from "@/lib/marketing-data";
import { FEATURED_PT_STATES, calculateMonthlyBreakup, formatINR } from "@/lib/payroll-preview";
import PayrollChart from "@/components/marketing/PayrollChart";
import SlideToConfirm from "@/components/marketing/SlideToConfirm";

type DemoTab = "payrun" | "ctc" | "exports";
type ExportKey = keyof typeof PORTAL_FILE_PREVIEWS;

export default function PayrollBentoSection() {
  const [activeTab, setActiveTab] = useState<DemoTab>("payrun");
  const [runConfirmed, setRunConfirmed] = useState(false);

  const [annualCtcRupees, setAnnualCtcRupees] = useState(12_00_000);
  const [stateCode, setStateCode] = useState<IndianStateCode>("MH");
  const [regime, setRegime] = useState<TaxRegime>("new");
  const [pfCeilingMode, setPfCeilingMode] = useState<PfCeilingMode>("capped_25000");
  const [exportKey, setExportKey] = useState<ExportKey>("ecr");

  const ctcResult = useMemo(
    () =>
      calculateMonthlyBreakup(annualCtcRupees, {
        state: stateCode,
        regime,
        pfCeilingMode,
      }),
    [annualCtcRupees, stateCode, regime, pfCeilingMode],
  );

  const sampleTotals = useMemo(() => {
    return DEMO_PAY_RUN_EMPLOYEES.reduce(
      (acc, emp) => {
        acc.gross += emp.grossMonthlyPaise;
        acc.deductions +=
          emp.epfEmployeePaise + emp.esiEmployeePaise + emp.ptPaise + emp.tdsMonthlyPaise;
        acc.net += emp.netPayPaise;
        return acc;
      },
      { gross: 0, deductions: 0, net: 0 },
    );
  }, []);

  const currentExport = PORTAL_FILE_PREVIEWS[exportKey];

  return (
    <section id="demo" className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <h2 className="text-[clamp(1.9rem,3.2vw,2.8rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0A0A0A]">
            Try it live.
          </h2>
          <p className="mt-2 text-base text-[var(--fg-muted)]">
            Sample figures calculated right in your browser.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Payroll demo views"
          className="flex w-fit max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] p-1"
        >
          {[
            { id: "payrun" as const, label: "Pay Run" },
            { id: "ctc" as const, label: "CTC Calculator" },
            { id: "exports" as const, label: "Portal Exports" },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 whitespace-nowrap rounded-full px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.97] cursor-pointer ${
                  active
                    ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "text-[var(--fg-muted)] hover:text-[#0A0A0A]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5 sm:p-8">
        {activeTab === "payrun" && (
          <div role="tabpanel" className="space-y-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-semibold text-[#0A0A0A]">December 2026 Pay Run</h3>
                    <span className="text-xs text-[var(--fg-muted)]">Sample data</span>
                  </div>

                  <dl className="mt-5 divide-y divide-[var(--border)]">
                    <div className="flex items-baseline justify-between py-3">
                      <dt className="text-sm text-[var(--fg-muted)]">Gross</dt>
                      <dd className="tabular-nums text-lg font-semibold text-[#0A0A0A]">
                        {formatINR(sampleTotals.gross)}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between py-3">
                      <dt className="text-sm text-[var(--fg-muted)]">Deductions</dt>
                      <dd className="tabular-nums text-lg font-semibold text-[#0A0A0A]">
                        − {formatINR(sampleTotals.deductions)}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between py-3">
                      <dt className="text-sm font-medium text-[#0A0A0A]">Net pay</dt>
                      <dd className="tabular-nums text-2xl font-semibold text-[var(--accent-deep)]">
                        {formatINR(sampleTotals.net)}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-white px-4 py-3 text-xs text-[var(--fg-muted)] border border-[var(--border)]">
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--warning)]"
                      aria-hidden="true"
                    />
                    <span>2 flags: missing UAN (ZLV-003) and 2 unpaid days (ZLV-004).</span>
                  </div>
                </div>

                <div>
                  <SlideToConfirm
                    label="Slide to approve demo pay run"
                    confirmedLabel="Approved · bank & PF files ready"
                    confirmed={runConfirmed}
                    onConfirm={() => setRunConfirmed(true)}
                    onReset={() => setRunConfirmed(false)}
                  />
                </div>
              </div>

              <div className="lg:col-span-7 border-t border-[var(--border)] pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <PayrollChart />
              </div>
            </div>

            <div className="overflow-x-auto border-t border-[var(--border)] pt-6">
              <table className="w-full min-w-[540px] lg:min-w-0 text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--border)] text-xs font-medium text-[var(--fg-muted)]">
                    <th className="pb-3 pr-4">Employee</th>
                    <th className="pb-3 px-3">State</th>
                    <th className="pb-3 px-3 text-right">Gross</th>
                    <th className="pb-3 px-3 text-right">PF / ESI</th>
                    <th className="pb-3 px-3 text-right">PT / Tax</th>
                    <th className="pb-3 px-3 text-right">Net Pay</th>
                    <th className="pb-3 pl-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {DEMO_PAY_RUN_EMPLOYEES.map((emp) => (
                    <tr key={emp.id} className="hover:bg-white/70">
                      <td className="py-3 pr-4">
                        <div className="font-medium text-[#0A0A0A]">{emp.name}</div>
                        <div className="text-xs text-[var(--fg-muted)]">{emp.designation}</div>
                      </td>
                      <td className="py-3 px-3 text-[var(--fg-muted)]">{emp.state}</td>
                      <td className="py-3 px-3 text-right tabular-nums text-[#0A0A0A]">
                        {formatINR(emp.grossMonthlyPaise)}
                      </td>
                      <td className="py-3 px-3 text-right tabular-nums text-[var(--fg-muted)]">
                        {formatINR(emp.epfEmployeePaise + emp.esiEmployeePaise)}
                      </td>
                      <td className="py-3 px-3 text-right tabular-nums text-[var(--fg-muted)]">
                        {formatINR(emp.ptPaise + emp.tdsMonthlyPaise)}
                      </td>
                      <td className="py-3 px-3 text-right tabular-nums font-semibold text-[#0A0A0A]">
                        {formatINR(emp.netPayPaise)}
                      </td>
                      <td className="py-3 pl-3 text-right">
                        {emp.status === "ready" ? (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--success)]">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Ready
                          </span>
                        ) : (
                          <span
                            title={emp.anomalyNote}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--warning)]"
                          >
                            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                            Check
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "ctc" && (
          <div role="tabpanel" className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label htmlFor="ctc-range" className="text-sm font-medium text-[#0A0A0A]">
                    Annual CTC
                  </label>
                  <span className="tabular-nums text-2xl font-semibold text-[var(--accent-deep)]">
                    {formatINR(annualCtcRupees * 100)}
                  </span>
                </div>
                <input
                  id="ctc-range"
                  type="range"
                  min={2_40_000}
                  max={48_00_000}
                  step={30_000}
                  value={annualCtcRupees}
                  onChange={(e) => setAnnualCtcRupees(Number(e.target.value))}
                  className="zolvo-slider mt-4"
                />
                <div className="mt-2 flex justify-between text-xs tabular-nums text-[var(--fg-muted)]">
                  <span>₹2.4L</span>
                  <span>₹12L</span>
                  <span>₹24L</span>
                  <span>₹48L</span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="pt-state-select"
                  className="block text-sm font-medium text-[#0A0A0A]"
                >
                  State
                </label>
                <select
                  id="pt-state-select"
                  value={stateCode}
                  onChange={(e) => setStateCode(e.target.value as IndianStateCode)}
                  className="mt-2 h-11 w-full rounded-xl border border-[var(--border-strong)] bg-white px-3.5 text-sm text-[#0A0A0A] focus:border-[var(--accent-deep)] focus:outline-none"
                >
                  {FEATURED_PT_STATES.map((st) => (
                    <option key={st.code} value={st.code}>
                      {st.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-sm font-medium text-[#0A0A0A]">Tax regime</span>
                  <div className="mt-2 grid grid-cols-2 gap-1 rounded-xl border border-[var(--border)] bg-white p-1">
                    {(["new", "old"] as const).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRegime(r)}
                        className={`rounded-lg py-2 text-xs font-medium transition-colors cursor-pointer ${
                          regime === r
                            ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                            : "text-[var(--fg-muted)] hover:text-[#0A0A0A]"
                        }`}
                      >
                        {r === "new" ? "New" : "Old"}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-medium text-[#0A0A0A]">PF rule</span>
                  <div className="mt-2 grid grid-cols-2 gap-1 rounded-xl border border-[var(--border)] bg-white p-1">
                    {[
                      { id: "capped_25000" as const, label: "₹25k cap" },
                      { id: "actual" as const, label: "Actual" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPfCeilingMode(opt.id)}
                        className={`rounded-lg py-2 text-xs font-medium transition-colors cursor-pointer ${
                          pfCeilingMode === opt.id
                            ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                            : "text-[var(--fg-muted)] hover:text-[#0A0A0A]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-xs text-[var(--fg-muted)]">
                Sample split: Basic 40%, HRA 50% of basic, balance as special allowance.
              </p>
            </div>

            <div className="border-t border-[var(--border)] pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[var(--border)]">
                <div>
                  <h3 className="text-lg font-semibold text-[#0A0A0A]">Monthly Pay Breakup</h3>
                  <p className="text-xs text-[var(--fg-muted)]">
                    {regime === "new" ? "New" : "Old"} regime ·{" "}
                    {ctcResult.monthly.esiEligible ? "ESI applies" : "No ESI"}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-[var(--fg-muted)]">Monthly take-home</p>
                  <p className="tabular-nums text-2xl font-semibold text-[var(--accent-deep)]">
                    {formatINR(ctcResult.monthly.netInHandPaise)}
                  </p>
                </div>
              </div>

              <dl className="mt-4 divide-y divide-[var(--border)] text-sm">
                <div className="flex justify-between py-2.5">
                  <dt className="text-[var(--fg-muted)]">Basic</dt>
                  <dd className="tabular-nums font-medium text-[#0A0A0A]">
                    {formatINR(ctcResult.monthly.basicPaise)}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[var(--fg-muted)]">HRA</dt>
                  <dd className="tabular-nums font-medium text-[#0A0A0A]">
                    {formatINR(ctcResult.monthly.hraPaise)}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[var(--fg-muted)]">Special allowance</dt>
                  <dd className="tabular-nums font-medium text-[#0A0A0A]">
                    {formatINR(ctcResult.monthly.specialAllowancePaise)}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5 font-semibold">
                  <dt className="text-[#0A0A0A]">Gross</dt>
                  <dd className="tabular-nums text-[#0A0A0A]">
                    {formatINR(ctcResult.monthly.grossEarningsPaise)}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[var(--fg-muted)]">Employee PF (12%)</dt>
                  <dd className="tabular-nums text-[var(--fg-muted)]">
                    − {formatINR(ctcResult.monthly.epfEmployeePaise)}
                  </dd>
                </div>
                {ctcResult.monthly.esiEligible && (
                  <div className="flex justify-between py-2.5">
                    <dt className="text-[var(--fg-muted)]">Employee ESI (0.75%)</dt>
                    <dd className="tabular-nums text-[var(--fg-muted)]">
                      − {formatINR(ctcResult.monthly.esiEmployeePaise)}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between py-2.5">
                  <dt className="text-[var(--fg-muted)]">Professional Tax ({stateCode})</dt>
                  <dd className="tabular-nums text-[var(--fg-muted)]">
                    − {formatINR(ctcResult.monthly.ptPaise)}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[var(--fg-muted)]">Income Tax (monthly)</dt>
                  <dd className="tabular-nums text-[var(--fg-muted)]">
                    − {formatINR(ctcResult.monthly.tdsPaise)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        )}

        {activeTab === "exports" && (
          <div role="tabpanel" className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {(Object.keys(PORTAL_FILE_PREVIEWS) as ExportKey[]).map((key) => {
                  const selected = exportKey === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setExportKey(key)}
                      className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        selected
                          ? "border-[var(--accent)] bg-[var(--accent-tint)] text-[#0A0A0A]"
                          : "border-[var(--border)] bg-white text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[#0A0A0A]"
                      }`}
                    >
                      {PORTAL_FILE_PREVIEWS[key].label}
                    </button>
                  );
                })}
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--fg-muted)]">
                <FileDown className="h-4 w-4 text-[var(--accent-deep)]" aria-hidden="true" />
                {currentExport.filename}
              </span>
            </div>

            <pre className="overflow-x-auto rounded-xl border border-[var(--border)] bg-white p-5 font-mono text-xs leading-6 text-[#0A0A0A]">
              <code>{currentExport.content}</code>
            </pre>

            <p className="text-xs text-[var(--fg-muted)]">{currentExport.note}</p>
          </div>
        )}
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import {
  BarChart3,
  CalendarDays,
  FileText,
  LayoutDashboard,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { DEMO_PAY_RUN_EMPLOYEES, PAY_RUN_TREND_MONTHS } from "@/lib/marketing-data";
import { formatINR, formatINRCompact } from "@/lib/payroll-preview";

const SIDEBAR_ITEMS = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Pay Runs", icon: Wallet, active: false },
  { label: "Employees", icon: Users, active: false },
  { label: "Attendance", icon: CalendarDays, active: false },
  { label: "Statutory", icon: ShieldCheck, active: false },
  { label: "Tax & Forms", icon: FileText, active: false },
  { label: "Reports", icon: BarChart3, active: false },
];

const DISTRIBUTION = [
  { label: "Net Payout", pct: 83.8, amount: "₹23.8L", color: "#3ECF8E" },
  { label: "Income Tax", pct: 8.6, amount: "₹2.5L", color: "#0A0A0A" },
  { label: "EPF & EPS", pct: 5.9, amount: "₹1.7L", color: "#158053" },
  { label: "ESI & PT", pct: 1.7, amount: "₹0.5L", color: "#A1A1AA" },
];

export default function HeroDashboardPreview() {
  const [activeMonthIdx, setActiveMonthIdx] = useState(PAY_RUN_TREND_MONTHS.length - 1);
  const maxGross = Math.max(...PAY_RUN_TREND_MONTHS.map((m) => m.grossPaise));
  const activeMonth = PAY_RUN_TREND_MONTHS[activeMonthIdx] ?? PAY_RUN_TREND_MONTHS[0]!;
  const previewRows = DEMO_PAY_RUN_EMPLOYEES.slice(0, 4);

  return (
    <div
      className="mx-auto w-full max-w-6xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-white text-left"
      style={{ boxShadow: "0 24px 64px -24px rgba(10, 10, 10, 0.14)" }}
    >
      {/* Window chrome bar */}
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
        </div>
        <p className="whitespace-nowrap text-xs font-medium text-[var(--fg-muted)]">
          Zolvo Payroll · Dec 2026
        </p>
        <div className="w-10" aria-hidden="true" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Left app sidebar */}
        <aside className="hidden border-r border-[var(--border)] bg-[var(--bg-elevated)] p-4 md:col-span-3 md:flex md:flex-col lg:col-span-2">
          <div className="px-2 pb-5">
            <BrandLogo product="Payroll" height={20} />
          </div>
          <nav aria-label="Dashboard preview navigation" className="space-y-0.5 text-sm">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 font-medium ${
                    item.active
                      ? "bg-[var(--accent-tint)] text-[#0A0A0A]"
                      : "text-[var(--fg-muted)]"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      item.active ? "text-[var(--accent-deep)]" : "text-zinc-400"
                    }`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </nav>
        </aside>

        {/* Main dashboard workspace */}
        <div className="p-5 sm:p-6 md:col-span-9 lg:col-span-10">
          {/* Workspace header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-[#0A0A0A]">
                December 2026 Pay Run
              </h2>
              <p className="text-xs text-[var(--fg-muted)]">25 active employees · Payout 31 Dec</p>
            </div>
            <span className="inline-flex items-center rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[#0A0A0A]">
              Approve &amp; Export
            </span>
          </div>

          {/* 4 hairline KPI metrics */}
          <dl className="grid grid-cols-2 divide-y divide-[var(--border)] border-b border-[var(--border)] sm:grid-cols-4 sm:divide-y-0 sm:divide-x">
            {[
              { label: "Total Gross", value: "₹28,45,000" },
              { label: "Net Disbursal", value: "₹23,84,700", accent: true },
              { label: "PF & ESI", value: "₹2,14,800" },
              { label: "Income Tax", value: "₹2,45,500" },
            ].map((kpi) => (
              <div key={kpi.label} className="min-w-0 py-4 pr-3 sm:px-5 sm:first:pl-0 sm:last:pr-0">
                <dt className="text-xs text-[var(--fg-muted)]">{kpi.label}</dt>
                <dd
                  className={`tabular-nums mt-1 text-base font-semibold sm:text-lg lg:text-xl whitespace-nowrap ${
                    kpi.accent ? "text-[var(--accent-deep)]" : "text-[#0A0A0A]"
                  }`}
                >
                  {kpi.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Charts row */}
          <div className="grid grid-cols-1 gap-6 border-b border-[var(--border)] py-5 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-xs font-semibold text-[#0A0A0A]">
                  Monthly Gross vs Net ({activeMonth.month} 2026)
                </p>
                <p className="tabular-nums text-xs text-[var(--fg-muted)]">
                  Gross {formatINRCompact(activeMonth.grossPaise)} · Net{" "}
                  {formatINRCompact(activeMonth.netPaise)}
                </p>
              </div>

              <svg
                viewBox="0 0 420 132"
                className="h-auto w-full"
                role="img"
                aria-label="Preview bar chart comparing monthly gross and net payroll"
              >
                {[0.33, 0.66, 1].map((f) => {
                  const y = Math.round(108 - f * 96);
                  return (
                    <line
                      key={f}
                      x1={0}
                      y1={y}
                      x2={420}
                      y2={y}
                      stroke="#E4E4E7"
                      strokeDasharray="3 3"
                    />
                  );
                })}
                {PAY_RUN_TREND_MONTHS.map((m, idx) => {
                  const slot = 420 / PAY_RUN_TREND_MONTHS.length;
                  const active = idx === activeMonthIdx;
                  const gH = Math.round((m.grossPaise / maxGross) * 92);
                  const nH = Math.round((m.netPaise / maxGross) * 92);
                  const x = idx * slot + (slot - 40) / 2;

                  return (
                    <g
                      key={m.month}
                      className="cursor-pointer"
                      onMouseEnter={() => setActiveMonthIdx(idx)}
                      onClick={() => setActiveMonthIdx(idx)}
                    >
                      <rect
                        x={idx * slot + 2}
                        y={0}
                        width={slot - 4}
                        height={130}
                        fill="transparent"
                      />
                      <rect
                        x={x}
                        y={108 - gH}
                        width={18}
                        height={gH}
                        rx={4}
                        fill="#3ECF8E"
                        opacity={active ? 1 : 0.62}
                      />
                      <rect
                        x={x + 22}
                        y={108 - nH}
                        width={18}
                        height={nH}
                        rx={4}
                        fill="#0A0A0A"
                        opacity={active ? 0.92 : 0.28}
                      />
                      <text
                        x={idx * slot + slot / 2}
                        y={126}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight={active ? "600" : "400"}
                        fill={active ? "#0A0A0A" : "#71717A"}
                      >
                        {m.month}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="flex flex-col justify-between lg:col-span-5 lg:border-l lg:border-[var(--border)] lg:pl-6">
              <p className="mb-3 text-xs font-semibold text-[#0A0A0A]">Outflow Breakdown</p>
              <div className="space-y-3">
                {DISTRIBUTION.map((item) => (
                  <div key={item.label}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="text-[var(--fg-muted)]">{item.label}</span>
                      <span className="tabular-nums font-medium text-[#0A0A0A]">
                        {item.amount} ({item.pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${item.pct}%`, backgroundColor: item.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Employee payout table preview */}
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[440px] sm:min-w-0 text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--fg-muted)]">
                  <th className="pb-2.5 pr-3 font-medium">Employee</th>
                  <th className="pb-2.5 px-2 font-medium">Department</th>
                  <th className="pb-2.5 px-2 text-right font-medium">Gross</th>
                  <th className="pb-2.5 px-2 text-right font-medium">Deductions</th>
                  <th className="pb-2.5 pl-2 text-right font-medium">Net Pay</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {previewRows.map((emp) => (
                  <tr key={emp.id}>
                    <td className="py-2.5 pr-3 font-medium text-[#0A0A0A] whitespace-nowrap">
                      {emp.name}
                    </td>
                    <td className="py-2.5 px-2 text-[var(--fg-muted)] whitespace-nowrap">
                      {emp.department}
                    </td>
                    <td className="py-2.5 px-2 text-right tabular-nums text-[#0A0A0A] whitespace-nowrap">
                      {formatINR(emp.grossMonthlyPaise)}
                    </td>
                    <td className="py-2.5 px-2 text-right tabular-nums text-[var(--fg-muted)] whitespace-nowrap">
                      −{" "}
                      {formatINR(
                        emp.epfEmployeePaise +
                          emp.esiEmployeePaise +
                          emp.ptPaise +
                          emp.tdsMonthlyPaise,
                      )}
                    </td>
                    <td className="py-2.5 pl-2 text-right tabular-nums font-semibold text-[#0A0A0A] whitespace-nowrap">
                      {formatINR(emp.netPayPaise)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

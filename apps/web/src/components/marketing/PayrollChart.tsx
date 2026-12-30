"use client";

import { useState } from "react";
import { formatINRCompact } from "@/lib/payroll-preview";
import { PAY_RUN_TREND_MONTHS } from "@/lib/marketing-data";

export default function PayrollChart() {
  const [hoveredIdx, setHoveredIdx] = useState<number>(PAY_RUN_TREND_MONTHS.length - 1);

  const maxGross = Math.max(...PAY_RUN_TREND_MONTHS.map((d) => d.grossPaise));
  const chartHeight = 176;
  const chartWidth = 540;
  const barSlot = chartWidth / PAY_RUN_TREND_MONTHS.length;
  const active = PAY_RUN_TREND_MONTHS[hoveredIdx] ?? PAY_RUN_TREND_MONTHS[0];

  if (!active) return null;

  return (
    <div className="flex flex-col">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
        <div>
          <p className="text-sm font-semibold text-[#0A0A0A]">6-Month Outflow (Sample)</p>
          <p className="text-xs text-[var(--fg-muted)]">
            {active.month} 2026 · {active.employees} staff
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs tabular-nums">
          <span className="inline-flex items-center gap-1.5 text-[#0A0A0A]">
            <span className="h-2.5 w-2.5 rounded-sm bg-[var(--accent)]" aria-hidden="true" />
            Gross: <strong>{formatINRCompact(active.grossPaise)}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[var(--fg-muted)]">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#0A0A0A]" aria-hidden="true" />
            Net: <strong>{formatINRCompact(active.netPaise)}</strong>
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight + 28}`}
        className="h-auto w-full"
        role="img"
        aria-label="Six-month sample gross and net payroll outflow bar chart"
      >
        {[0.25, 0.5, 0.75, 1].map((frac) => {
          const y = Math.round(chartHeight - frac * (chartHeight - 16));
          return (
            <line
              key={frac}
              x1={0}
              y1={y}
              x2={chartWidth}
              y2={y}
              stroke="var(--border)"
              strokeDasharray="3 4"
            />
          );
        })}

        {PAY_RUN_TREND_MONTHS.map((point, idx) => {
          const isSelected = idx === hoveredIdx;
          const xBase = idx * barSlot;
          const grossH = Math.round((point.grossPaise / maxGross) * (chartHeight - 20));
          const netH = Math.round((point.netPaise / maxGross) * (chartHeight - 20));
          const barW = 24;
          const groupW = barW * 2 + 6;
          const startX = xBase + (barSlot - groupW) / 2;

          return (
            <g
              key={point.month}
              className="cursor-pointer"
              tabIndex={0}
              role="button"
              aria-label={`${point.month} 2026 gross ${formatINRCompact(point.grossPaise)}, net ${formatINRCompact(point.netPaise)}`}
              onMouseEnter={() => setHoveredIdx(idx)}
              onFocus={() => setHoveredIdx(idx)}
              onClick={() => setHoveredIdx(idx)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setHoveredIdx(idx);
                }
              }}
            >
              <rect
                x={xBase + 4}
                y={0}
                width={barSlot - 8}
                height={chartHeight + 24}
                rx={10}
                fill={isSelected ? "var(--accent-tint)" : "transparent"}
              />
              <rect
                x={startX}
                y={chartHeight - grossH}
                width={barW}
                height={grossH}
                rx={6}
                fill="#3ECF8E"
                opacity={isSelected ? 1 : 0.65}
              />
              <rect
                x={startX + barW + 6}
                y={chartHeight - netH}
                width={barW}
                height={netH}
                rx={6}
                fill="#0A0A0A"
                opacity={isSelected ? 0.9 : 0.28}
              />
              <text
                x={xBase + barSlot / 2}
                y={chartHeight + 18}
                textAnchor="middle"
                fontSize="12"
                fontWeight={isSelected ? "600" : "400"}
                fill={isSelected ? "#0A0A0A" : "#52525B"}
              >
                {point.month}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

import { describe, expect, it } from "vitest";
import {
  answerPayrollAssistantQuery,
  calculateMonthlyBreakup,
  calculateMonthlyPtPaise,
  formatINR,
} from "../payroll-preview";

describe("formatINR", () => {
  it("formats Indian rupee grouping without decimals by default", () => {
    expect(formatINR(0)).toBe("₹0");
    expect(formatINR(1_25_000 * 100)).toBe("₹1,25,000");
    expect(formatINR(1_00_00_000 * 100)).toBe("₹1,00,00,000");
  });

  it("supports optional paise decimals", () => {
    expect(formatINR(1_250 * 100 + 50, { showPaise: true })).toBe("₹1,250.50");
  });
});

describe("calculateMonthlyBreakup (paise integer accuracy)", () => {
  it("keeps gross, deductions, and net balanced with zero float drift", () => {
    const res = calculateMonthlyBreakup(12_00_000, {
      state: "MH",
      regime: "new",
      pfCeilingMode: "capped_25000",
    });

    expect(Number.isInteger(res.monthly.grossEarningsPaise)).toBe(true);
    expect(Number.isInteger(res.monthly.netInHandPaise)).toBe(true);
    expect(res.monthly.netInHandPaise).toBe(
      res.monthly.grossEarningsPaise - res.monthly.totalEmployeeDeductionsPaise,
    );
    expect(res.monthly.basicPaise + res.monthly.hraPaise + res.monthly.specialAllowancePaise).toBe(
      res.monthly.grossEarningsPaise,
    );
  });

  it("applies the ₹25,000 EPF ceiling w.e.f. 17 Sep 2026 in capped mode", () => {
    const capped = calculateMonthlyBreakup(18_00_000, {
      state: "KA",
      regime: "new",
      pfCeilingMode: "capped_25000",
    });
    const actual = calculateMonthlyBreakup(18_00_000, {
      state: "KA",
      regime: "new",
      pfCeilingMode: "actual",
    });

    // Basic on ₹18L CTC is ₹60,000/mo -> capped EPF = 12% of ₹25,000 = ₹3,000
    expect(capped.monthly.epfEmployeePaise).toBe(3_000 * 100);
    // Actual EPF = 12% of ₹60,000 = ₹7,200
    expect(actual.monthly.epfEmployeePaise).toBe(7_200 * 100);
  });

  it("applies ESI only at or below ₹21,000 monthly gross", () => {
    const eligible = calculateMonthlyBreakup(2_40_000, {
      state: "TN",
      regime: "new",
      pfCeilingMode: "capped_25000",
    });
    const ineligible = calculateMonthlyBreakup(6_00_000, {
      state: "TN",
      regime: "new",
      pfCeilingMode: "capped_25000",
    });

    expect(eligible.monthly.esiEligible).toBe(true);
    expect(eligible.monthly.esiEmployeePaise).toBeGreaterThan(0);
    expect(ineligible.monthly.esiEligible).toBe(false);
    expect(ineligible.monthly.esiEmployeePaise).toBe(0);
  });

  it("computes accurate Professional Tax across states", () => {
    expect(calculateMonthlyPtPaise(40_000 * 100, "MH")).toBe(200 * 100);
    expect(calculateMonthlyPtPaise(20_000 * 100, "KA")).toBe(0);
    expect(calculateMonthlyPtPaise(25_000 * 100, "KA")).toBe(200 * 100);
    expect(calculateMonthlyPtPaise(1_00_000 * 100, "DL")).toBe(0);
  });

  it("applies New Regime Section 87A rebate up to ₹12L taxable income", () => {
    const twelveLakh = calculateMonthlyBreakup(12_00_000, {
      state: "DL",
      regime: "new",
      pfCeilingMode: "capped_25000",
    });
    const twentyFourLakh = calculateMonthlyBreakup(24_00_000, {
      state: "DL",
      regime: "new",
      pfCeilingMode: "capped_25000",
    });

    expect(twelveLakh.monthly.tdsPaise).toBe(0);
    expect(twentyFourLakh.monthly.tdsPaise).toBeGreaterThan(0);
  });
});

describe("answerPayrollAssistantQuery", () => {
  it("returns verified EPF Sept 2026 answer", () => {
    const res = answerPayrollAssistantQuery("EPF cap after Sept 2026?");
    expect(res.title).toContain("₹25,000");
    expect(res.sourceNote).toContain("5109(E)");
  });

  it("returns Income Tax Act 2025 form mapping", () => {
    const res = answerPayrollAssistantQuery("What replaced Form 16 and 24Q?");
    expect(res.figures.map((f) => f.label).join(" ")).toContain("Form 130");
    expect(res.figures.map((f) => f.label).join(" ")).toContain("Form 138");
  });

  it("returns a helpful fallback for unknown queries", () => {
    const res = answerPayrollAssistantQuery("What is the weather in Bengaluru?");
    expect(res.title).toContain("Try a payroll question");
  });
});

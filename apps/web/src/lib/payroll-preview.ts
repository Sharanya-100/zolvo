import type {
  AssistantAnswer,
  CtcBreakupOptions,
  CtcBreakupResult,
  IndianStateCode,
  Paise,
  StatutoryRuleConfig,
} from "@zolvo/payroll-types";

export const STATUTORY_RULES_FY_2026_27: StatutoryRuleConfig = {
  effectiveFrom: "2026-09-17",
  epfEmployeeRateBps: 1200, // 12%
  epfEmployerRateBps: 1200, // 12%
  epsEmployerRateBps: 833, // 8.33%
  epfWageCeilingPaise: 25_000 * 100, // ₹25,000 w.e.f. 17 Sep 2026
  esiEmployeeRateBps: 75, // 0.75%
  esiEmployerRateBps: 325, // 3.25%
  esiWageCeilingPaise: 21_000 * 100, // ₹21,000 general
  esiPwdWageCeilingPaise: 25_000 * 100, // ₹25,000 PwD
  sourceCitation: "EPFO Notification S.O. 5109(E) · Code on Social Security · Income Tax Act 2025",
};

export interface StatePtOption {
  code: IndianStateCode;
  name: string;
  maxMonthlyPtPaise: Paise;
  slabSummary: string;
  lwfNote: string;
}

export const FEATURED_PT_STATES: StatePtOption[] = [
  {
    code: "MH",
    name: "Maharashtra",
    maxMonthlyPtPaise: 200 * 100,
    slabSummary: "₹0 up to ₹7,500 · ₹175 (₹7,501–₹10,000) · ₹200 above ₹10,000 (₹300 in Feb)",
    lwfNote: "Half-yearly (Jun & Dec)",
  },
  {
    code: "KA",
    name: "Karnataka",
    maxMonthlyPtPaise: 200 * 100,
    slabSummary: "₹0 below ₹25,000 · ₹200 at or above ₹25,000/month",
    lwfNote: "Annual (Dec)",
  },
  {
    code: "TN",
    name: "Tamil Nadu",
    maxMonthlyPtPaise: 208 * 100,
    slabSummary: "Half-yearly slab equivalent up to ₹208/month above ₹12,500 average monthly gross",
    lwfNote: "Annual (Dec)",
  },
  {
    code: "TS",
    name: "Telangana",
    maxMonthlyPtPaise: 200 * 100,
    slabSummary: "₹0 up to ₹15,000 · ₹150 (₹15,001–₹20,000) · ₹200 above ₹20,000",
    lwfNote: "Annual (Dec)",
  },
  {
    code: "WB",
    name: "West Bengal",
    maxMonthlyPtPaise: 200 * 100,
    slabSummary: "₹0 up to ₹10,000 · ₹110–₹150 mid slabs · ₹200 above ₹40,000",
    lwfNote: "Half-yearly (Jun & Dec)",
  },
  {
    code: "GJ",
    name: "Gujarat",
    maxMonthlyPtPaise: 200 * 100,
    slabSummary: "₹0 up to ₹12,000 · ₹200 above ₹12,000",
    lwfNote: "Half-yearly (Jun & Dec)",
  },
  {
    code: "DL",
    name: "Delhi",
    maxMonthlyPtPaise: 0,
    slabSummary: "No Professional Tax applicable in NCT of Delhi",
    lwfNote: "Half-yearly (Jun & Dec)",
  },
  {
    code: "UP",
    name: "Uttar Pradesh",
    maxMonthlyPtPaise: 0,
    slabSummary: "No Professional Tax applicable in Uttar Pradesh",
    lwfNote: "Not applicable",
  },
];

/**
 * Formats integer paise into Indian Rupee grouping (e.g. ₹1,25,000 or ₹1,25,000.50).
 */
export function formatINR(paise: Paise, options?: { showPaise?: boolean }): string {
  const showPaise = options?.showPaise ?? false;
  const rupees = paise / 100;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: showPaise ? 2 : 0,
    maximumFractionDigits: showPaise ? 2 : 0,
  }).format(rupees);
}

/**
 * Formats integer paise into compact Indian units (e.g. ₹12.5L, ₹1.2Cr).
 */
export function formatINRCompact(paise: Paise): string {
  const rupees = paise / 100;
  if (Math.abs(rupees) >= 1_00_00_000) {
    return `₹${(rupees / 1_00_00_000).toFixed(2)}Cr`;
  }
  if (Math.abs(rupees) >= 1_00_000) {
    return `₹${(rupees / 1_00_000).toFixed(1)}L`;
  }
  return formatINR(paise);
}

/**
 * Returns monthly Professional Tax in paise for major Indian states.
 * Standard non-February month calculation for preview purposes.
 */
export function calculateMonthlyPtPaise(monthlyGrossPaise: Paise, state: IndianStateCode): Paise {
  const rupees = monthlyGrossPaise / 100;
  switch (state) {
    case "MH":
      if (rupees <= 7_500) return 0;
      if (rupees <= 10_000) return 175 * 100;
      return 200 * 100;
    case "KA":
      return rupees >= 25_000 ? 200 * 100 : 0;
    case "TN":
      if (rupees <= 3_500) return 0;
      if (rupees <= 5_000) return 22 * 100;
      if (rupees <= 7_500) return 52 * 100;
      if (rupees <= 10_000) return 115 * 100;
      if (rupees <= 12_500) return 171 * 100;
      return 208 * 100;
    case "TS":
      if (rupees <= 15_000) return 0;
      if (rupees <= 20_000) return 150 * 100;
      return 200 * 100;
    case "WB":
      if (rupees <= 10_000) return 0;
      if (rupees <= 15_000) return 110 * 100;
      if (rupees <= 25_000) return 130 * 100;
      if (rupees <= 40_000) return 150 * 100;
      return 200 * 100;
    case "GJ":
      return rupees <= 12_000 ? 0 : 200 * 100;
    case "DL":
    case "UP":
    case "HR":
    case "RJ":
      return 0;
    default:
      return rupees > 15_000 ? 200 * 100 : 0;
  }
}

function computeProgressiveTaxPaise(
  taxableIncomePaise: Paise,
  slabs: Array<{ upToRupees: number; rateBps: number }>,
): Paise {
  let remaining = Math.max(0, taxableIncomePaise);
  let prevLimitPaise = 0;
  let tax = 0;

  for (const slab of slabs) {
    const limitPaise = slab.upToRupees === Infinity ? Infinity : slab.upToRupees * 100;
    const width =
      limitPaise === Infinity ? remaining : Math.min(remaining, limitPaise - prevLimitPaise);
    if (width <= 0) break;
    tax += Math.round((width * slab.rateBps) / 10_000);
    remaining -= width;
    prevLimitPaise = limitPaise;
  }
  return tax;
}

const NEW_REGIME_SLABS_FY2627 = [
  { upToRupees: 4_00_000, rateBps: 0 },
  { upToRupees: 8_00_000, rateBps: 500 },
  { upToRupees: 12_00_000, rateBps: 1000 },
  { upToRupees: 16_00_000, rateBps: 1500 },
  { upToRupees: 20_00_000, rateBps: 2000 },
  { upToRupees: 24_00_000, rateBps: 2500 },
  { upToRupees: Infinity, rateBps: 3000 },
];

const OLD_REGIME_SLABS = [
  { upToRupees: 2_50_000, rateBps: 0 },
  { upToRupees: 5_00_000, rateBps: 500 },
  { upToRupees: 10_00_000, rateBps: 2000 },
  { upToRupees: Infinity, rateBps: 3000 },
];

/**
 * Computes an exact paise-integer monthly & annual CTC breakup using FY 2026–27 Indian statutory rules.
 * - Basic = 40% of Annual CTC
 * - HRA = 50% of Basic (metro default)
 * - Employer EPF (12% capped at ₹25,000 wage ceiling or actual Basic) + ESI (3.25% if gross <= ₹21,000)
 * - Special Allowance balances gross earnings so Gross + Employer Contributions = CTC
 */
export function calculateMonthlyBreakup(
  annualCtcRupees: number,
  options: CtcBreakupOptions,
): CtcBreakupResult {
  const safeAnnualCtcPaise = Math.max(1_80_000, Math.round(annualCtcRupees)) * 100;
  const monthlyCtcPaise = Math.round(safeAnnualCtcPaise / 12);

  // Basic = 40% of CTC
  const basicPaise = Math.round((monthlyCtcPaise * 4000) / 10_000);
  // HRA = 50% of Basic
  const hraPaise = Math.round((basicPaise * 5000) / 10_000);

  // EPF wage base
  const pfWagePaise =
    options.pfCeilingMode === "capped_25000"
      ? Math.min(basicPaise, STATUTORY_RULES_FY_2026_27.epfWageCeilingPaise)
      : basicPaise;

  const epfEmployeePaise = Math.round(
    (pfWagePaise * STATUTORY_RULES_FY_2026_27.epfEmployeeRateBps) / 10_000,
  );
  const epfEmployerPaise = Math.round(
    (pfWagePaise * STATUTORY_RULES_FY_2026_27.epfEmployerRateBps) / 10_000,
  );
  const epsWagePaise = Math.min(basicPaise, STATUTORY_RULES_FY_2026_27.epfWageCeilingPaise);
  const epsEmployerPaise = Math.round(
    (epsWagePaise * STATUTORY_RULES_FY_2026_27.epsEmployerRateBps) / 10_000,
  );
  const epfEmployerDiffPaise = Math.max(0, epfEmployerPaise - epsEmployerPaise);

  // Preliminary gross without ESI employer contribution
  const grossWithoutEsi = Math.max(basicPaise + hraPaise, monthlyCtcPaise - epfEmployerPaise);

  // ESI check: if gross <= ₹21,000, employer contributes 3.25% inside CTC
  let esiEligible = grossWithoutEsi <= STATUTORY_RULES_FY_2026_27.esiWageCeilingPaise;
  let esiEmployerPaise = 0;
  let grossEarningsPaise = grossWithoutEsi;

  if (esiEligible) {
    // Solve gross * 1.0325 = grossWithoutEsi
    grossEarningsPaise = Math.round((grossWithoutEsi * 10_000) / 10_325);
    if (grossEarningsPaise > STATUTORY_RULES_FY_2026_27.esiWageCeilingPaise) {
      esiEligible = false;
      grossEarningsPaise = grossWithoutEsi;
    } else {
      esiEmployerPaise = Math.max(0, grossWithoutEsi - grossEarningsPaise);
    }
  }

  const specialAllowancePaise = Math.max(0, grossEarningsPaise - basicPaise - hraPaise);
  grossEarningsPaise = basicPaise + hraPaise + specialAllowancePaise;

  // ESI employee rounded UP to nearest rupee per ESIC regulation
  const esiEmployeePaise = esiEligible
    ? Math.ceil(
        (grossEarningsPaise * STATUTORY_RULES_FY_2026_27.esiEmployeeRateBps) / 10_000 / 100,
      ) * 100
    : 0;

  const ptPaise = calculateMonthlyPtPaise(grossEarningsPaise, options.state);

  // Annual Income Tax (TDS)
  const annualGrossPaise = grossEarningsPaise * 12;
  const standardDeductionPaise = options.regime === "new" ? 75_000 * 100 : 50_000 * 100;
  const deduction80CPaise =
    options.regime === "old" ? Math.min(1_50_000 * 100, epfEmployeePaise * 12) : 0;

  const taxableIncomePaise = Math.max(
    0,
    annualGrossPaise - standardDeductionPaise - deduction80CPaise,
  );

  let incomeTaxBeforeCessPaise = computeProgressiveTaxPaise(
    taxableIncomePaise,
    options.regime === "new" ? NEW_REGIME_SLABS_FY2627 : OLD_REGIME_SLABS,
  );
  let rebate87APaise = 0;

  if (options.regime === "new" && taxableIncomePaise <= 12_00_000 * 100) {
    rebate87APaise = Math.min(incomeTaxBeforeCessPaise, 60_000 * 100);
    incomeTaxBeforeCessPaise -= rebate87APaise;
  } else if (options.regime === "old" && taxableIncomePaise <= 5_00_000 * 100) {
    rebate87APaise = Math.min(incomeTaxBeforeCessPaise, 12_500 * 100);
    incomeTaxBeforeCessPaise -= rebate87APaise;
  }

  const cessPaise = Math.round((incomeTaxBeforeCessPaise * 400) / 10_000);
  const totalIncomeTaxPaise = incomeTaxBeforeCessPaise + cessPaise;
  const tdsPaise = Math.round(totalIncomeTaxPaise / 12);

  const totalEmployeeDeductionsPaise = epfEmployeePaise + esiEmployeePaise + ptPaise + tdsPaise;
  const totalEmployerContributionsPaise = epfEmployerPaise + esiEmployerPaise;
  const netInHandPaise = grossEarningsPaise - totalEmployeeDeductionsPaise;

  return {
    annualCtcPaise: safeAnnualCtcPaise,
    monthly: {
      basicPaise,
      hraPaise,
      specialAllowancePaise,
      grossEarningsPaise,
      epfEmployeePaise,
      epfEmployerPaise,
      epsEmployerPaise,
      epfEmployerDiffPaise,
      esiEmployeePaise,
      esiEmployerPaise,
      ptPaise,
      tdsPaise,
      totalEmployeeDeductionsPaise,
      totalEmployerContributionsPaise,
      netInHandPaise,
      esiEligible,
    },
    annual: {
      grossPaise: annualGrossPaise,
      taxableIncomePaise,
      standardDeductionPaise,
      deduction80CPaise,
      incomeTaxBeforeCessPaise,
      rebate87APaise,
      cessPaise,
      totalIncomeTaxPaise,
      employerContributionPaise: totalEmployerContributionsPaise * 12,
      netAnnualInHandPaise: netInHandPaise * 12,
    },
    regime: options.regime,
    state: options.state,
    pfCeilingMode: options.pfCeilingMode,
  };
}

/**
 * Deterministic demo answers for the hero AI Payroll Assistant teaser.
 * Strictly factual rules verified for FY 2026–27; falls back honestly for unknown queries.
 */
export function answerPayrollAssistantQuery(rawQuery: string): AssistantAnswer {
  const q = rawQuery.trim().toLowerCase();

  if (!q) {
    return {
      title: "Pick a question below",
      summary: "Check PF limits, tax forms, or a sample monthly salary breakup.",
      figures: [
        { label: "PF wage limit", value: "₹25,000 / mo" },
        { label: "ESI wage limit", value: "₹21,000 / mo" },
      ],
      sourceNote: "Sample estimate · runs locally.",
    };
  }

  if (q.includes("epf") || q.includes("pf") || q.includes("eps") || q.includes("sept")) {
    return {
      title: "PF limit is ₹25,000/month",
      summary: "Mandatory PF and EPS coverage applies up to ₹25,000/month (from 17 Sep 2026).",
      figures: [
        { label: "Employee PF (12%)", value: "₹3,000 / mo" },
        { label: "Employer EPS (8.33%)", value: "₹2,083 / mo" },
        { label: "Employer PF (3.67%)", value: "₹917 / mo" },
      ],
      sourceNote: "Notification S.O. 5109(E) · sample preview",
    };
  }

  if (q.includes("esi") || q.includes("esic")) {
    return {
      title: "ESI applies up to ₹21,000/month",
      summary: "Covers employees earning ₹21,000/month or less (₹25,000 for PwD).",
      figures: [
        { label: "Employee share", value: "0.75%" },
        { label: "Employer share", value: "3.25%" },
      ],
      sourceNote: "ESIC rule · sample preview",
    };
  }

  if (
    q.includes("form 16") ||
    q.includes("form 130") ||
    q.includes("form 138") ||
    q.includes("24q") ||
    q.includes("124") ||
    q.includes("12bb")
  ) {
    return {
      title: "Updated 2026 tax forms",
      summary: "New form numbers apply from 1 April 2026.",
      figures: [
        { label: "Form 16 → Form 130", value: "Annual TDS certificate" },
        { label: "Form 24Q → Form 138", value: "Quarterly return" },
        { label: "Form 12BB → Form 124", value: "Tax declaration" },
      ],
      sourceNote: "Income Tax Act 2025 · sample preview",
    };
  }

  const ctcMatch = q.match(/(\d+(?:\.\d+)?)\s*(l|lpa|lakh|lakhs)/i);
  if (q.includes("ctc") || q.includes("break") || q.includes("salary") || ctcMatch) {
    const lakhs = ctcMatch ? Math.min(48, Math.max(3, Number(ctcMatch[1]))) : 12;
    const annualRupees = Math.round(lakhs * 1_00_000);
    const state: IndianStateCode =
      q.includes("maha") || q.includes("mumbai") || q.includes("pune")
        ? "MH"
        : q.includes("delhi")
          ? "DL"
          : q.includes("tamil") || q.includes("chennai")
            ? "TN"
            : q.includes("bengal") || q.includes("kolkata")
              ? "WB"
              : q.includes("guj") || q.includes("ahmedabad")
                ? "GJ"
                : "KA";
    const regime = q.includes("old") ? "old" : "new";
    const stateLabel = FEATURED_PT_STATES.find((s) => s.code === state)?.name ?? state;
    const res = calculateMonthlyBreakup(annualRupees, {
      state,
      regime,
      pfCeilingMode: "capped_25000",
    });

    return {
      title: `₹${lakhs}L CTC · ${stateLabel} (${regime === "new" ? "New" : "Old"})`,
      summary: "Basic 40%, HRA 50% of basic, PF capped at ₹25,000/month.",
      figures: [
        { label: "Monthly gross", value: formatINR(res.monthly.grossEarningsPaise) },
        { label: "PF + PT + Tax", value: formatINR(res.monthly.totalEmployeeDeductionsPaise) },
        { label: "Net take-home", value: formatINR(res.monthly.netInHandPaise) },
      ],
      sourceNote: "Sample estimate · runs locally.",
    };
  }

  return {
    title: "Try a payroll question",
    summary: "This preview checks PF, ESI, new tax forms, and sample CTC breakups.",
    figures: [
      { label: "Example", value: "PF limit?" },
      { label: "Example", value: "₹12L CTC breakup" },
    ],
    sourceNote: "Runs locally in your browser.",
  };
}

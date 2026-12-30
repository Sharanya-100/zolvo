/**
 * Integer amount in Indian paise (1 INR = 100 paise).
 * All monetary calculations in Zolvo use paise integers to eliminate floating-point drift.
 */
export type Paise = number;

export type TaxRegime = "new" | "old";

export type ProductSlug = "payroll" | "billing" | "gst" | "inventory";

export type PfCeilingMode = "capped_25000" | "actual";

export type IndianStateCode =
  | "AN"
  | "AP"
  | "AR"
  | "AS"
  | "BR"
  | "CG"
  | "CH"
  | "DD"
  | "DL"
  | "GA"
  | "GJ"
  | "HP"
  | "HR"
  | "JH"
  | "JK"
  | "KA"
  | "KL"
  | "LA"
  | "LD"
  | "MH"
  | "ML"
  | "MN"
  | "MP"
  | "MZ"
  | "NL"
  | "OD"
  | "PB"
  | "PY"
  | "RJ"
  | "SK"
  | "TN"
  | "TR"
  | "TS"
  | "UK"
  | "UP"
  | "WB";

export interface StatutoryRuleConfig {
  effectiveFrom: string;
  epfEmployeeRateBps: number;
  epfEmployerRateBps: number;
  epsEmployerRateBps: number;
  epfWageCeilingPaise: Paise;
  esiEmployeeRateBps: number;
  esiEmployerRateBps: number;
  esiWageCeilingPaise: Paise;
  esiPwdWageCeilingPaise: Paise;
  sourceCitation: string;
}

export interface PayRunPreviewEmployee {
  id: string;
  employeeCode: string;
  name: string;
  designation: string;
  department: string;
  state: IndianStateCode;
  uanMasked: string | null;
  lopDays: number;
  grossMonthlyPaise: Paise;
  epfEmployeePaise: Paise;
  esiEmployeePaise: Paise;
  ptPaise: Paise;
  tdsMonthlyPaise: Paise;
  netPayPaise: Paise;
  status: "ready" | "warning" | "hold";
  anomalyNote?: string;
}

export interface CtcBreakupOptions {
  state: IndianStateCode;
  regime: TaxRegime;
  pfCeilingMode: PfCeilingMode;
}

export interface CtcBreakupResult {
  annualCtcPaise: Paise;
  monthly: {
    basicPaise: Paise;
    hraPaise: Paise;
    specialAllowancePaise: Paise;
    grossEarningsPaise: Paise;
    epfEmployeePaise: Paise;
    epfEmployerPaise: Paise;
    epsEmployerPaise: Paise;
    epfEmployerDiffPaise: Paise;
    esiEmployeePaise: Paise;
    esiEmployerPaise: Paise;
    ptPaise: Paise;
    tdsPaise: Paise;
    totalEmployeeDeductionsPaise: Paise;
    totalEmployerContributionsPaise: Paise;
    netInHandPaise: Paise;
    esiEligible: boolean;
  };
  annual: {
    grossPaise: Paise;
    taxableIncomePaise: Paise;
    standardDeductionPaise: Paise;
    deduction80CPaise: Paise;
    incomeTaxBeforeCessPaise: Paise;
    rebate87APaise: Paise;
    cessPaise: Paise;
    totalIncomeTaxPaise: Paise;
    employerContributionPaise: Paise;
    netAnnualInHandPaise: Paise;
  };
  regime: TaxRegime;
  state: IndianStateCode;
  pfCeilingMode: PfCeilingMode;
}

export interface AssistantAnswer {
  title: string;
  summary: string;
  figures: Array<{ label: string; value: string }>;
  sourceNote: string;
}

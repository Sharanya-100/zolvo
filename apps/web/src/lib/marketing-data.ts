import type { PayRunPreviewEmployee, ProductSlug } from "@zolvo/payroll-types";

export interface SuiteProductInfo {
  slug: ProductSlug;
  name: string;
  lockupSrc: string;
  lockupAlt: string;
  status: "LIVE" | "Coming Soon";
  tagline: string;
  summary: string;
  highlights: string[];
  href: string;
  ctaLabel: string;
}

export const SUITE_PRODUCTS: SuiteProductInfo[] = [
  {
    slug: "payroll",
    name: "Zolvo Payroll",
    lockupSrc: "/brand/zolvo-payroll.png",
    lockupAlt: "Zolvo Payroll",
    status: "LIVE",
    tagline: "Salaries, PF, ESI, PT, and tax on autopilot.",
    summary: "Run monthly payroll in minutes and download bank and portal files for free.",
    highlights: [
      "5-step setup with salary templates",
      "PF, ESI, 28-state PT & income tax",
      "One-click bank & portal file exports",
    ],
    href: "/products/payroll",
    ctaLabel: "Explore Payroll",
  },
  {
    slug: "billing",
    name: "Zolvo Billing",
    lockupSrc: "/brand/zolvo-billing.png",
    lockupAlt: "Zolvo Billing",
    status: "Coming Soon",
    tagline: "GST invoices and payment links in seconds.",
    summary: "Quotes, bills, credit notes, and UPI reminders without clutter.",
    highlights: ["GST B2B & B2C invoices", "Quotes to bills in one click", "UPI links & reminders"],
    href: "/products/billing",
    ctaLabel: "Preview Billing",
  },
  {
    slug: "gst",
    name: "Zolvo GST",
    lockupSrc: "/brand/zolvo-gst.png",
    lockupAlt: "Zolvo GST",
    status: "Coming Soon",
    tagline: "Prepare GST returns with zero API fees.",
    summary: "Spot purchase mismatches and export ready-to-upload return files.",
    highlights: ["GSTR-2B mismatch checks", "GSTR-1 & 3B JSON export", "HSN & e-Invoice sheets"],
    href: "/products/gst",
    ctaLabel: "Preview GST",
  },
  {
    slug: "inventory",
    name: "Zolvo Inventory",
    lockupSrc: "/brand/zolvo-inventory.png",
    lockupAlt: "Zolvo Inventory",
    status: "Coming Soon",
    tagline: "Batch, expiry, and warehouse stock made simple.",
    summary: "Built for pharma, FMCG, and wholesale with fast barcode billing.",
    highlights: [
      "Batch, expiry & MRP tracking",
      "Multi-warehouse stock transfers",
      "Low-stock reorder alerts",
    ],
    href: "/products/inventory",
    ctaLabel: "Preview Inventory",
  },
];

export const PAY_RUN_TREND_MONTHS = [
  { month: "Jul", grossPaise: 24_80_000 * 100, netPaise: 21_12_400 * 100, employees: 22 },
  { month: "Aug", grossPaise: 25_60_000 * 100, netPaise: 21_78_900 * 100, employees: 23 },
  { month: "Sep", grossPaise: 26_90_000 * 100, netPaise: 22_64_100 * 100, employees: 24 },
  { month: "Oct", grossPaise: 27_40_000 * 100, netPaise: 23_01_600 * 100, employees: 24 },
  { month: "Nov", grossPaise: 28_10_000 * 100, netPaise: 23_58_200 * 100, employees: 25 },
  { month: "Dec", grossPaise: 28_45_000 * 100, netPaise: 23_84_700 * 100, employees: 25 },
];

export const DEMO_PAY_RUN_EMPLOYEES: PayRunPreviewEmployee[] = [
  {
    id: "emp-01",
    employeeCode: "ZLV-001",
    name: "Aarav Deshmukh",
    designation: "Staff Engineer",
    department: "Engineering",
    state: "MH",
    uanMasked: "1014••••4821",
    lopDays: 0,
    grossMonthlyPaise: 1_95_000 * 100,
    epfEmployeePaise: 3_000 * 100,
    esiEmployeePaise: 0,
    ptPaise: 200 * 100,
    tdsMonthlyPaise: 19_450 * 100,
    netPayPaise: 1_72_350 * 100,
    status: "ready",
  },
  {
    id: "emp-02",
    employeeCode: "ZLV-002",
    name: "Priya Nair",
    designation: "Product Lead",
    department: "Product",
    state: "KA",
    uanMasked: "1014••••7309",
    lopDays: 0,
    grossMonthlyPaise: 1_72_000 * 100,
    epfEmployeePaise: 3_000 * 100,
    esiEmployeePaise: 0,
    ptPaise: 200 * 100,
    tdsMonthlyPaise: 14_820 * 100,
    netPayPaise: 1_53_980 * 100,
    status: "ready",
  },
  {
    id: "emp-03",
    employeeCode: "ZLV-003",
    name: "Rohan Kulkarni",
    designation: "Accounts Executive",
    department: "Finance",
    state: "MH",
    uanMasked: null,
    lopDays: 0,
    grossMonthlyPaise: 48_000 * 100,
    epfEmployeePaise: 2_304 * 100,
    esiEmployeePaise: 0,
    ptPaise: 200 * 100,
    tdsMonthlyPaise: 0,
    netPayPaise: 45_496 * 100,
    status: "warning",
    anomalyNote: "Missing UAN",
  },
  {
    id: "emp-04",
    employeeCode: "ZLV-004",
    name: "Meera Subramanian",
    designation: "Operations",
    department: "Operations",
    state: "TN",
    uanMasked: "1016••••1140",
    lopDays: 2,
    grossMonthlyPaise: 18_200 * 100,
    epfEmployeePaise: 874 * 100,
    esiEmployeePaise: 137 * 100,
    ptPaise: 208 * 100,
    tdsMonthlyPaise: 0,
    netPayPaise: 16_981 * 100,
    status: "warning",
    anomalyNote: "2 unpaid leave days",
  },
  {
    id: "emp-05",
    employeeCode: "ZLV-005",
    name: "Kabir Malhotra",
    designation: "Sales Manager",
    department: "Growth",
    state: "DL",
    uanMasked: "1013••••9065",
    lopDays: 0,
    grossMonthlyPaise: 1_18_000 * 100,
    epfEmployeePaise: 3_000 * 100,
    esiEmployeePaise: 0,
    ptPaise: 0,
    tdsMonthlyPaise: 3_620 * 100,
    netPayPaise: 1_11_380 * 100,
    status: "ready",
  },
  {
    id: "emp-06",
    employeeCode: "ZLV-006",
    name: "Ananya Banerjee",
    designation: "HR Specialist",
    department: "People",
    state: "WB",
    uanMasked: "1015••••2284",
    lopDays: 0,
    grossMonthlyPaise: 62_000 * 100,
    epfEmployeePaise: 2_976 * 100,
    esiEmployeePaise: 0,
    ptPaise: 200 * 100,
    tdsMonthlyPaise: 0,
    netPayPaise: 58_824 * 100,
    status: "ready",
  },
];

export const PORTAL_FILE_PREVIEWS = {
  ecr: {
    label: "EPFO ECR (.txt)",
    filename: "ZOLVO_ECR_2026_12.txt",
    note: "Upload directly on the EPFO employer portal.",
    content: [
      "101456784821#~#AARAV DESHMUKH#~#195000#~#25000#~#25000#~#25000#~#3000#~#2083#~#917#~#0#~#0",
      "101456787309#~#PRIYA NAIR#~#172000#~#25000#~#25000#~#25000#~#3000#~#2083#~#917#~#0#~#0",
      "101623451140#~#MEERA SUBRAMANIAN#~#18200#~#7280#~#7280#~#7280#~#874#~#606#~#268#~#2#~#0",
      "101390129065#~#KABIR MALHOTRA#~#118000#~#25000#~#25000#~#25000#~#3000#~#2083#~#917#~#0#~#0",
    ].join("\n"),
  },
  neft: {
    label: "Bank NEFT (.csv)",
    filename: "ZOLVO_NEFT_DEC2026.csv",
    note: "Ready for HDFC, ICICI, Axis, SBI, or Kotak bulk payout.",
    content: [
      "TXN_TYPE,BENEFICIARY_NAME,ACCOUNT_NO,IFSC,AMOUNT_INR,VALUE_DATE,REMARK",
      "NEFT,Aarav Deshmukh,50100492817364,HDFC0000240,172350.00,31-12-2026,Salary Dec 2026",
      "NEFT,Priya Nair,004810200038192,ICIC0000048,153980.00,31-12-2026,Salary Dec 2026",
      "NEFT,Kabir Malhotra,918010044219830,UTIB0000022,111380.00,31-12-2026,Salary Dec 2026",
      "NEFT,Ananya Banerjee,38192047182,SBIN0001824,58824.00,31-12-2026,Salary Dec 2026",
    ].join("\n"),
  },
  form130: {
    label: "Form 130 (.csv)",
    filename: "ZOLVO_FORM130_PARTB_FY2627.csv",
    note: "Annual salary tax summary (replaces Form 16).",
    content: [
      "EMP_CODE,PAN_MASKED,REGIME,GROSS_ANNUAL,STD_DEDUCTION,TAXABLE_INCOME,TOTAL_TDS,STATUS",
      "ZLV-001,ABCDE••••F,NEW,2340000,75000,2265000,233400,Ready",
      "ZLV-002,PQRSK••••M,NEW,2064000,75000,1989000,177840,Ready",
      "ZLV-005,LMNOP••••Q,NEW,1416000,75000,1341000,43440,Ready",
      "ZLV-006,ZYXWV••••R,NEW,744000,75000,669000,0,Rebate 87A",
    ].join("\n"),
  },
};

export const COMPARISON_ROWS = [
  {
    feature: "Price",
    zolvo: "₹0 (self-hosted)",
    zoho: "₹1,000–₹5,000/mo + GST",
    advantage: "zolvo" as const,
  },
  {
    feature: "PF, ESI, PT & Form 130/138",
    zolvo: "Included",
    zoho: "Included",
    advantage: "tie" as const,
  },
  {
    feature: "Bonus runs & salary hold",
    zolvo: "Free",
    zoho: "₹3,000+/mo plan",
    advantage: "zolvo" as const,
  },
  {
    feature: "Approval workflows",
    zolvo: "Free",
    zoho: "₹4,000+/mo plan",
    advantage: "zolvo" as const,
  },
  {
    feature: "Bank payout",
    zolvo: "Free NEFT CSV export",
    zoho: "Direct bank APIs",
    advantage: "zoho" as const,
  },
  {
    feature: "Where your data lives",
    zolvo: "Your own server",
    zoho: "Vendor cloud only",
    advantage: "zolvo" as const,
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    num: "01",
    title: "Add company details",
    text: "Enter PAN, TAN, branch states, and pay date in 5 simple steps.",
  },
  {
    num: "02",
    title: "Add your team",
    text: "Import employees from Excel and pick a salary template.",
  },
  {
    num: "03",
    title: "Pay and export",
    text: "Review net pay, lock the run, and download payslips plus bank files.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Is the ₹25,000 PF limit supported?",
    answer:
      "Yes. PF and EPS use the ₹25,000 wage ceiling from 17 September 2026 automatically, while keeping older months unchanged.",
  },
  {
    question: "Does it really cost ₹0?",
    answer:
      "Yes. Self-hosted Zolvo runs on open-source software with no per-employee fees. You download ready-to-upload portal files instead of paying API charges.",
  },
  {
    question: "Can I move mid-year from Zoho Payroll or Excel?",
    answer:
      "Yes. Enter year-to-date totals once during setup so annual tax calculations and Form 130 stay accurate.",
  },
  {
    question: "Where is my payroll data stored?",
    answer:
      "On your own server or cloud account. Employee details and payslips stay under your control.",
  },
  {
    question: "When are Billing, GST, and Inventory launching?",
    answer:
      "Payroll ships first so it is rock solid. Billing, GST, and Inventory follow next—join their waitlists for updates.",
  },
];

export const PAYROLL_ALL_MODULES = [
  {
    title: "Guided Setup",
    detail: "Company details, tax IDs, pay schedule, and PF/ESI setup in 5 steps.",
  },
  {
    title: "Branches & Teams",
    detail: "Work locations, departments, designations, and custom tags.",
  },
  {
    title: "Salary Builder",
    detail: "Earnings, deductions, formulas, flex benefits, and reusable templates.",
  },
  {
    title: "Employees & Contractors",
    detail: "Employee records, Excel import, revisions, exits, and contractor TDS.",
  },
  {
    title: "Indian Statutory",
    detail: "PF (₹25k cap), ESI (₹21k cap), 28-state PT, LWF, bonus, and gratuity.",
  },
  {
    title: "Leave & Attendance",
    detail: "Leave approvals, attendance upload, unpaid leave, and overtime.",
  },
  {
    title: "Pay Runs",
    detail: "Regular, off-cycle, and bonus runs with checks, holds, and payslips.",
  },
  {
    title: "Loans & Claims",
    detail: "Loan EMIs, advances, and receipt-backed reimbursements.",
  },
  {
    title: "Income Tax",
    detail: "New & Old regimes, declarations, proofs, and Form 124/130/138.",
  },
  {
    title: "Employee Portal",
    detail: "Download payslips, upload tax proofs, apply for leave, and claim expenses.",
  },
  {
    title: "Reports",
    detail: "Salary registers, statutory summaries, and Excel/CSV/PDF exports.",
  },
  {
    title: "Access & Logs",
    detail: "Team roles, approval flows, compliance reminders, and full history.",
  },
];

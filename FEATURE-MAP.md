# Zolvo Payroll — Zoho Payroll India Feature Parity Map

> **Phase 0 Deliverable** · Prepared 30 December 2026  
> Scope: Bit-to-bit functional parity with **Zoho Payroll India**, delivered with a faster keyboard-first black & gold UI, paise-integer accuracy, effective-dated Indian statutory rules, and ₹0 open-source/local-first operation.  
> **Zero Zoho assets, copy, or branding are reused.**

---

## 1. Verified Regulatory Baseline (Effective FY 2026–27)

| Regulation                   | Verified Rule                                                                                                              | Effective Date    | Source / Reference                                        |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ----------------- | --------------------------------------------------------- |
| **EPF & EPS Wage Ceiling**   | Increased from ₹15,000 to **₹25,000 / month** (12% employee + 12% employer; EPS 8.33% split capped on wage ceiling)        | 17 Sep 2026       | Ministry of Labour & Employment Notification S.O. 5109(E) |
| **ESI Wage Ceiling**         | **₹21,000 / month** general (**₹25,000 / month** PwD); 0.75% employee + 3.25% employer                                     | Active            | ESIC / Code on Social Security                            |
| **Form 130 (was Form 16)**   | Annual TDS certificate on salary issued via TRACES/e-filing portal                                                         | 1 Apr 2026        | Income Tax Act 2025, Sec 395(4)(b)                        |
| **Form 138 (was Form 24Q)**  | Quarterly salary TDS return (due Jul 31, Oct 31, Jan 31, May 31)                                                           | 1 Apr 2026        | Income Tax Act 2025 rules                                 |
| **Form 124 (was Form 12BB)** | Employee investment, HRA, LTC & home loan declaration statement (strict landlord PAN/Aadhaar disclosure)                   | 1 Apr 2026        | Income Tax Act 2025 rules                                 |
| **New Tax Regime**           | Default regime; ₹75,000 standard deduction; Section 87A rebate up to ₹12,00,000 taxable income; 4% Health & Education Cess | Active FY 2026–27 | Union Budget / Income Tax Act                             |

> All statutory thresholds, rates, slabs, and due dates live in **effective-dated config tables** — never hard-coded in business logic.

---

## 2. Module-by-Module Parity Map (12 Core Modules)

| #   | Module                               | Zoho Payroll India Behaviour                                                                                                                                                                | Zolvo Payroll Route & Implementation                                                                                               | Key UX Upgrade                                                                                                                                         |
| --- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | **Setup & Onboarding (5 Steps)**     | Org profile → Tax info (PAN, TAN, AO code) → Pay schedule (frequency, pay date, work week, first period) → Statutory components → Salary components                                         | `/onboarding` (progress tracker, save & resume, Drizzle `company_onboarding` state)                                                | Inline validation, live pay-date preview accounting for weekends/holidays, instant ₹25k EPF default                                                    |
| 2   | **Organisation Settings**            | Profile, work locations/branches, departments, designations, custom fields, reporting tags                                                                                                  | `/app/settings/organisation`                                                                                                       | Multi-branch state PT mapping directly from branch record; bulk tag assignment                                                                         |
| 3   | **Salary Components & Templates**    | Predefined + custom earnings, deductions, benefits; formula-based; scheduled; pre/post-tax; FBP; reusable CTC templates                                                                     | `/app/settings/salary-components`, `/app/settings/templates`                                                                       | Live CTC builder showing monthly & annual paise-exact breakup side-by-side while editing formulas                                                      |
| 4   | **Employee Master & Contractors**    | Personal info, masked PAN/Aadhaar, UAN, ESIC IP, bank details, salary revisions & arrears, exit/F&F, contractor payroll (194C/194J TDS), Excel bulk import, portal invite                   | `/app/employees`, `/app/employees/[id]`, `/app/contractors`, `/app/employees/import`                                               | Virtualized TanStack Table (10,000+ rows smoothly), keyboard nav, row-level Excel import error report, masked PII with audited reveal                  |
| 5   | **Statutory Engine (India)**         | EPF (12%, EPS split, ECR file), ESI (0.75/3.25%, return file), state-wise PT (28 states), LWF, statutory bonus, gratuity                                                                    | `/app/settings/statutory` + `packages/payroll-engine`                                                                              | Effective-dated versioned slabs (switch smoothly on 17 Sep 2026 EPF change), paise integer math, vitest golden tests for every edge case               |
| 6   | **Attendance, Leave & LOP**          | Leave types, apply/approve, attendance import, LOP deduction, overtime, leave encashment                                                                                                    | `/app/attendance`, `/app/leaves`                                                                                                   | Bulk CSV/Excel attendance sync, automatic LOP pro-rating preview before pay run lock                                                                   |
| 7   | **Pay Runs**                         | Regular, off-cycle, and bonus runs; pre-run checklist; review gross/PF/ESI/PT/TDS/net; approvals; salary hold; payslip generation; bank advice/NEFT; mark paid; payroll journal export      | `/app/pay-runs`, `/app/pay-runs/[id]`                                                                                              | Pre-run anomaly detector (missing UAN, bank IFSC mismatch, negative net, sudden CTC spikes), slide-to-confirm approval, one-click NEFT/ECR/journal ZIP |
| 8   | **Loans, Advances & Reimbursements** | Company loans, automated EMI schedules, perquisite interest rates, manual repayment logging, reimbursement claims & receipt review, letter/certificate templates                            | `/app/loans`, `/app/reimbursements`, `/app/letters`                                                                                | Side-by-side bill zoom drawer, partial approval notes, automatic queue into next regular pay run                                                       |
| 9   | **Income Tax & TDS**                 | Old/New regime toggle (New default), IT declarations & POI proof review, HRA exemption, monthly TDS projection worksheet, Form 124 (12BB), Form 130 (16), Form 138 (24Q), challan recording | `/app/taxes/declarations`, `/app/taxes/tds`, `/app/taxes/forms`                                                                    | Side-by-side Old vs New comparison worksheet, upload signed PDFs (no paid e-sign API required), quarterly challan reconciliation                       |
| 10  | **Employee Self-Service (ESS)**      | Payslips, tax worksheet, Form 130, declarations/POI upload, reimbursement claims, leave apply, contact admin, conversational AI assistant                                                   | `/ess`, `/ess/payslips`, `/ess/taxes`, `/ess/reimbursements`, `/ess/leaves`, `/ess/assistant`                                      | Strictly scoped AI assistant answering from the signed-in employee's own payroll records only (no cross-tenant leakage)                                |
| 11  | **Reports Suite (45+ Reports)**      | Payroll summary, salary register, EPF/ESI/PT/LWF ready-to-file returns, TDS statements, loan/YTD/deduction, F&F, revision history, FBP/POI reports, custom tags                             | `/app/reports`, `/app/reports/custom`                                                                                              | Instant column builder, Excel/CSV/PDF exports, saved report views, zero paywalled exports                                                              |
| 12  | **Admin, RBAC & Audit**              | Roles/permissions per module/action, multi-level approval workflows, payslip template designer, email templates, compliance calendar & reminders, immutable audit log, data backup/export   | `/app/settings/roles`, `/app/settings/approvals`, `/app/settings/templates`, `/app/compliance-calendar`, `/app/settings/audit-log` | Append-only audit log with diff snapshots, Cmd+K global command palette, density toggle (Compact / Comfortable), Dark & Light theme                    |

---

## 3. Free Portal-Upload Strategy (₹0 Operating Cost)

Zolvo v1 deliberately avoids paid GSP/ASP or bank-payout APIs:

- **EPFO ECR**: Generates `#~#` pipe-compatible text file ready for manual upload at `unifiedportal-emp.epfindia.gov.in`.
- **ESIC Return**: Generates monthly contribution CSV/Excel matching ESIC portal import columns.
- **State PT & LWF**: Generates state-wise remittance summary CSV/PDF for all 28 states & applicable UTs.
- **Income Tax (Form 138 / 130)**: Generates quarterly TDS data sheets and structured Form 130 Part B summaries; supports uploading TRACES-signed Part A/B PDFs directly.
- **Bank Disbursal**: Generates standard NEFT/IMPS bulk upload CSV bank advice files compatible with HDFC, ICICI, Axis, SBI, and Kotak corporate net banking.
- **Email / WhatsApp**: v1 provides secure shareable links & copy/export packs; paid SMTP/WhatsApp providers remain off by default.

---

## 4. Honest Pricing & Feature Comparison vs Zoho Payroll India

_Prices sourced from public `zoho.com/in/payroll/pricing` listings (excluding 18% GST)._

| Dimension                                    | Zoho Payroll India                       | Zolvo Payroll (Local-First / Open Source)             |
| -------------------------------------------- | ---------------------------------------- | ----------------------------------------------------- |
| **Free tier**                                | Free for up to 10 employees              | **₹0 forever** — unlimited employees (self-hosted)    |
| **Standard (25 emp)**                        | ₹1,000/mo (annual) · ₹1,250/mo (monthly) | **₹0** (self-hosted)                                  |
| **Professional (50 emp)**                    | ₹3,000/mo (annual) · ₹3,750/mo (monthly) | **₹0** (self-hosted)                                  |
| **Premium (50 emp)**                         | ₹4,000/mo (annual) · ₹5,000/mo (monthly) | **₹0** (self-hosted)                                  |
| **Off-cycle & bonus pay runs**               | Professional tier and above              | Included at ₹0                                        |
| **Salary hold & formula components**         | Professional tier and above              | Included at ₹0                                        |
| **Multi-level approvals**                    | Premium tier only                        | Included at ₹0                                        |
| **EPF ₹25,000 (17 Sep 2026) & Form 130/138** | Supported                                | Built-in via effective-dated config tables            |
| **Direct partner bank API payouts**          | Native ICICI / Axis / HSBC integration   | Manual NEFT bulk file export (free route)             |
| **Connected suite ecosystem**                | Mature (Zoho Books, People, Expense)     | Roadmap: Billing, GST Filing, Inventory (Coming Soon) |
| **Data ownership & hosting**                 | Vendor cloud only                        | Self-host locally (Docker) or Railway + Cloudflare R2 |

---

## 5. Planned Suite Roadmap (Teaser Pages in Phase 1)

1. **Zolvo Payroll** — **LIVE** (Building Phase 2–5 next)
2. **Zolvo Billing** — Coming Soon (GST-ready invoicing, quotes, recurring billing, payment reminders, credit notes)
3. **Zolvo GST** — Coming Soon (GSTR-1/2B/3B reconciliation, e-Invoice/e-Way Bill prep, HSN summary, manual JSON export)
4. **Zolvo Inventory** — Coming Soon (Marg-like batch/expiry/MRP tracking, multi-godown stock, barcode billing, reorder alerts)

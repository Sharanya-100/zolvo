import type { Metadata } from "next";
import ComingSoonProductPage from "@/components/marketing/ComingSoonProductPage";
import { SUITE_PRODUCTS } from "@/lib/marketing-data";

export const metadata: Metadata = {
  title: "Zolvo Billing — Coming Soon",
  description: "GST-compliant invoicing, quotes, recurring billing, and UPI payment links.",
};

export default function BillingProductPage() {
  const product = SUITE_PRODUCTS.find((p) => p.slug === "billing")!;
  return (
    <ComingSoonProductPage
      product={product}
      plannedModules={[
        "B2B & B2C GST invoice builder with HSN/SAC codes",
        "Proforma invoices, quotes & one-click conversion",
        "Delivery challans, credit notes & debit notes",
        "Recurring invoices & automated payment reminders",
        "UPI QR links & customer statement share packs",
        "Direct ledger sync with Zolvo GST & Inventory",
      ]}
    />
  );
}

import type { Metadata } from "next";
import ComingSoonProductPage from "@/components/marketing/ComingSoonProductPage";
import { SUITE_PRODUCTS } from "@/lib/marketing-data";

export const metadata: Metadata = {
  title: "Zolvo GST — Coming Soon",
  description: "GSTR-2B reconciliation, GSTR-1/3B JSON exports, and e-Invoice prep at ₹0 GSP cost.",
};

export default function GstProductPage() {
  const product = SUITE_PRODUCTS.find((p) => p.slug === "gst")!;
  return (
    <ComingSoonProductPage
      product={product}
      plannedModules={[
        "GSTR-2B vs purchase register mismatch flags",
        "Portal-ready GSTR-1 & GSTR-3B offline JSON export",
        "HSN/SAC summary & reverse-charge tracking",
        "e-Invoice & e-Way Bill data preparation sheets",
        "Multi-GSTIN branch dashboard & filing calendar",
        "CA review pack exports with zero recurring GSP fees",
      ]}
    />
  );
}

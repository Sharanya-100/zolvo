import type { Metadata } from "next";
import ComingSoonProductPage from "@/components/marketing/ComingSoonProductPage";
import { SUITE_PRODUCTS } from "@/lib/marketing-data";

export const metadata: Metadata = {
  title: "Zolvo Inventory — Coming Soon",
  description: "Marg-like batch, expiry, MRP, and multi-godown inventory management for India.",
};

export default function InventoryProductPage() {
  const product = SUITE_PRODUCTS.find((p) => p.slug === "inventory")!;
  return (
    <ComingSoonProductPage
      product={product}
      plannedModules={[
        "Batch number, manufacturing, expiry & MRP tracking",
        "Pharma, FMCG & wholesale PTR/PTS pricing tiers",
        "Multi-godown transfers & live stock valuation",
        "Barcode scanning & fast keyboard billing shortcuts",
        "Near-expiry, dead-stock & reorder level alerts",
        "Purchase order, GRN & supplier debit note workflows",
      ]}
    />
  );
}

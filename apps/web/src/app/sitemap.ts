import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "http://localhost:3000";
  const routes = [
    "",
    "/products/payroll",
    "/products/billing",
    "/products/gst",
    "/products/inventory",
    "/login",
    "/signup",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date("2026-12-30"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/products/payroll" ? 0.9 : 0.7,
  }));
}

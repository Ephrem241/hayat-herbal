import type { MetadataRoute } from "next";
import { categories, productHref, products } from "@/data/products";
import { siteUrl } from "@/lib/utils";

/** Add each new top-level route here as it ships. */
const staticRoutes = ["", "/products", "/about", "/gallery", "/contact"];
const legalRoutes = ["/terms", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticRoutes.map((path) => ({
      url: `${siteUrl}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...legalRoutes.map((path) => ({
      url: `${siteUrl}${path}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    ...categories.map((c) => ({
      url: `${siteUrl}/products/${c.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...products.map((p) => ({
      url: `${siteUrl}${productHref(p)}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}

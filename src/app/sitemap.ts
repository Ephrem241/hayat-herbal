import type { MetadataRoute } from "next";
import { categories } from "@/data/products";
import { siteUrl } from "@/lib/utils";

/** Add each new top-level route here as it ships (terms, privacy). */
const staticRoutes = ["", "/products", "/about", "/gallery", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticRoutes.map((path) => ({
      url: `${siteUrl}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...categories.map((c) => ({
      url: `${siteUrl}/products/${c.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}

import type { Metadata } from "next";
import { site } from "@/data/site";

/** Served by src/app/opengraph-image.tsx. */
export const defaultOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name}: ${site.tagline}`,
};

export const baseOpenGraph = {
  type: "website",
  siteName: site.name,
  locale: "en_US",
} as const;

interface PageMetadataInput {
  title: string;
  description: string;
  /** Route path, e.g. "/about". Resolved against metadataBase. */
  path: string;
  /** Share image; falls back to the site-wide OG image. */
  image?: string;
}

/**
 * Next.js replaces (does not merge) `openGraph`/`twitter` objects from parent layouts,
 * so every page builds the full set here to keep siteName, type and the share image.
 */
export function pageMetadata({ title, description, path, image }: PageMetadataInput): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  const images = [image ?? defaultOgImage];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...baseOpenGraph, title: fullTitle, description, url: path, images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}

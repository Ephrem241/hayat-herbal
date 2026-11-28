import type { Metadata } from "next";
import { GalleryShowcase } from "@/components/gallery/GalleryShowcase";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageBanner } from "@/components/ui/PageBanner";
import { galleryItems, galleryPage } from "@/data/gallery";
import { site } from "@/data/site";
import { siteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: galleryPage.title,
  description: galleryPage.metaDescription,
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: galleryPage.title,
    description: galleryPage.metaDescription,
    url: "/gallery",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  url: `${siteUrl}/gallery`,
  name: `${galleryPage.title} | ${site.name}`,
  description: galleryPage.metaDescription,
  about: { "@id": `${siteUrl}/#organization` },
  image: galleryItems.map((item) => ({
    "@type": "ImageObject",
    contentUrl: `${siteUrl}${item.image.src}`,
    name: item.title,
    description: item.alt,
  })),
};

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageBanner
        eyebrow={galleryPage.eyebrow}
        title={galleryPage.title}
        description={galleryPage.intro}
        image={galleryPage.banner}
        crumbs={[{ href: "/", label: "Home" }, { label: galleryPage.title }]}
      />
      <GalleryShowcase
        items={galleryItems}
        content={{ ring: galleryPage.ring, groups: galleryPage.groups }}
      />
    </>
  );
}

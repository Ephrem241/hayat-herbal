import type { Metadata } from "next";
import { LegalContent } from "@/components/legal/LegalContent";
import { PageBanner } from "@/components/ui/PageBanner";
import { termsPage } from "@/data/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: termsPage.title,
  description: termsPage.metaDescription,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageBanner
        title={termsPage.title}
        image={{ src: "/images/brand/leaf-background.jpg", alt: "" }}
        crumbs={[{ href: "/", label: "Home" }, { label: termsPage.title }]}
      />
      <LegalContent page={termsPage} />
    </>
  );
}

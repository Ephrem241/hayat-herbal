import type { Metadata } from "next";
import { LegalContent } from "@/components/legal/LegalContent";
import { PageBanner } from "@/components/ui/PageBanner";
import { privacyPage } from "@/data/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: privacyPage.title,
  description: privacyPage.metaDescription,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageBanner
        title={privacyPage.title}
        image={{ src: "/images/brand/leaf-background.jpg", alt: "" }}
        crumbs={[{ href: "/", label: "Home" }, { label: privacyPage.title }]}
      />
      <LegalContent page={privacyPage} />
    </>
  );
}

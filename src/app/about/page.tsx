import type { Metadata } from "next";
import { AboutStory } from "@/components/about/AboutStory";
import { AboutVideo } from "@/components/about/AboutVideo";
import { AgentCta } from "@/components/about/AgentCta";
import { ValuesStrip } from "@/components/about/ValuesStrip";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageBanner } from "@/components/ui/PageBanner";
import { aboutPage } from "@/data/about";
import { site } from "@/data/site";
import { siteUrl } from "@/lib/utils";
import { AGENT_WHATSAPP_MESSAGE, buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: aboutPage.title,
  description: aboutPage.metaDescription,
  alternates: { canonical: "/about" },
  openGraph: { title: aboutPage.title, description: aboutPage.metaDescription, url: "/about" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: `${siteUrl}/about`,
  name: `${aboutPage.title} | ${site.name}`,
  description: aboutPage.metaDescription,
  about: { "@id": `${siteUrl}/#organization` },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageBanner
        eyebrow={aboutPage.eyebrow}
        title={aboutPage.title}
        description={aboutPage.intro}
        image={aboutPage.banner}
        crumbs={[{ href: "/", label: "Home" }, { label: aboutPage.title }]}
      />
      <AboutStory content={aboutPage.story} paragraphs={site.about} />
      <ValuesStrip title={aboutPage.values.title} items={aboutPage.values.items} />
      <AboutVideo content={aboutPage.video} />
      <AgentCta
        content={aboutPage.agent}
        whatsappHref={buildWhatsAppLink(AGENT_WHATSAPP_MESSAGE)}
      />
    </>
  );
}

import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactFormFromUrl } from "@/components/contact/ContactFormFromUrl";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contactPage } from "@/data/contact";
import { site } from "@/data/site";
import { siteUrl } from "@/lib/utils";
import { buildWhatsAppLink, externalLinkProps } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: contactPage.title,
  description: contactPage.metaDescription,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: contactPage.title,
    description: contactPage.metaDescription,
    url: "/contact",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: `${siteUrl}/contact`,
  name: `${contactPage.title} | ${site.name}`,
  description: contactPage.metaDescription,
  about: { "@id": `${siteUrl}/#organization` },
};

export default function ContactPage() {
  const { form, map } = contactPage;
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageBanner
        eyebrow={contactPage.eyebrow}
        title={contactPage.title}
        description={contactPage.intro}
        image={contactPage.banner}
        crumbs={[{ href: "/", label: "Home" }, { label: contactPage.title }]}
      />

      <section
        aria-labelledby="contact-form-title"
        className="relative overflow-hidden bg-cream-50 section-y"
      >
        {/* The parent observes the viewport: children start off-screen, so they can't. */}
        <Stagger
          gap={0.1}
          className="container-site grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16"
        >
          <Reveal variant="slideLeft" inherit>
            <ContactInfo
              content={contactPage.info}
              email={site.email}
              phones={site.phones}
              address={site.address}
              whatsappHref={buildWhatsAppLink()}
            />
          </Reveal>

          <Reveal
            variant="slideRight"
            inherit
            className="relative rounded-2xl bg-cream-100 p-6 shadow-card md:p-10"
          >
            <h2
              id="contact-form-title"
              className="text-2xl font-semibold text-green-800 md:text-3xl"
            >
              {form.title}
            </h2>
            <p className="mt-2 mb-8 text-sm text-muted">{form.subtitle}</p>
            {/* Search params are only known in the browser; the fallback is the same form. */}
            <Suspense fallback={<ContactForm />}>
              <ContactFormFromUrl />
            </Suspense>
          </Reveal>
        </Stagger>
      </section>

      <section aria-labelledby="map-title" className="bg-cream-100 section-y">
        <div className="container-site">
          <SectionHeading id="map-title">{map.title}</SectionHeading>
          <Reveal className="overflow-hidden rounded-2xl shadow-card">
            <iframe
              src={map.embedSrc}
              title={map.iframeTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block aspect-[4/3] w-full border-0 md:aspect-[21/9]"
            />
          </Reveal>
          <p className="mt-6 text-center">
            <a
              href={map.directionsHref}
              {...externalLinkProps}
              className="inline-flex min-h-11 items-center gap-2 rounded-full font-semibold text-green-700 hover:text-green-600 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:outline-none"
            >
              {map.directionsLabel}
              <ExternalLink aria-hidden="true" className="size-4" />
            </a>
          </p>
        </div>
      </section>
    </>
  );
}

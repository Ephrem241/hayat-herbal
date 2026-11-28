import { AboutTeaser } from "@/components/home/AboutTeaser";
import { CategoryCards } from "@/components/home/CategoryCards";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { OfferCards } from "@/components/home/OfferCards";
import { ProductSliders } from "@/components/home/ProductSliders";
import { Testimonials } from "@/components/home/Testimonials";
import { heroSlides, trustBadges } from "@/data/hero";
import { aboutTeaser, featuredCategories, homeHeadings, offers } from "@/data/home";
import { categories } from "@/data/products";
import { site } from "@/data/site";
import { testimonials } from "@/data/testimonials";
import { siteUrl } from "@/lib/utils";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: site.company,
      alternateName: site.name,
      url: siteUrl,
      email: site.email,
      telephone: site.phones[0],
      slogan: site.tagline,
      sameAs: Object.values(site.socials).filter(Boolean),
    },
    {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#business`,
      name: site.name,
      parentOrganization: { "@id": `${siteUrl}/#organization` },
      url: siteUrl,
      image: `${siteUrl}/images/hero/black-cumin.png`,
      email: site.email,
      telephone: site.phones,
      description: site.description,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.streetAddress,
        addressLocality: site.city,
        addressCountry: "ET",
      },
    },
  ],
};

export default function Home() {
  const featured = featuredCategories
    .map((slug) => categories.find((c) => c.slug === slug))
    .filter((c) => c !== undefined);

  return (
    <>
      <script
        type="application/ld+json"
        // Static, trusted data only; "<" is escaped so the JSON cannot close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <HeroCarousel
        slides={heroSlides}
        trustBadges={trustBadges}
        foundedYear={site.foundedYear}
        city={site.city}
      />
      <OfferCards title={homeHeadings.offers} offers={offers} />
      <CategoryCards title={homeHeadings.categories} items={featured} />
      <ProductSliders
        title={homeHeadings.products.title}
        subtitle={homeHeadings.products.subtitle}
      />
      <AboutTeaser content={aboutTeaser} paragraph={site.about[0]} />
      <Testimonials title={homeHeadings.testimonials} items={testimonials} />
    </>
  );
}

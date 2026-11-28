import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryTabs } from "@/components/products/CategoryTabs";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductsCta } from "@/components/products/ProductsCta";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageBanner } from "@/components/ui/PageBanner";
import { categories, getCategory, getProductsByCategory, productsPage } from "@/data/products";
import { categoryTabs, productListJsonLd, toProductCardData } from "@/lib/productCards";
import { siteUrl } from "@/lib/utils";
import { buildWhatsAppLink } from "@/lib/whatsapp";

/** Unknown slugs fall through to notFound() below. */
export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[category]">): Promise<Metadata> {
  const { category } = await params;
  const info = getCategory(category);
  if (!info) return {};
  const path = `/products/${info.slug}`;
  return {
    title: info.name,
    description: info.blurb,
    alternates: { canonical: path },
    openGraph: { title: info.name, description: info.blurb, url: path, images: [info.image] },
  };
}

export default async function CategoryPage({ params }: PageProps<"/products/[category]">) {
  const { category } = await params;
  const info = getCategory(category);
  if (!info) notFound();

  const items = getProductsByCategory(info.slug);

  return (
    <>
      <JsonLd data={productListJsonLd(items, `${siteUrl}/products/${info.slug}`)} />
      <PageBanner
        eyebrow={productsPage.title}
        title={info.name}
        description={info.blurb}
        image={{ src: info.image, alt: "" }}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/products", label: productsPage.title },
          { label: info.name },
        ]}
      />
      <section aria-labelledby="product-list-title" className="bg-cream-100 section-y">
        <div className="container-site">
          <h2 id="product-list-title" className="sr-only">
            {info.name}
          </h2>
          <div className="mb-10 md:mb-12">
            <CategoryTabs tabs={categoryTabs} active={info.slug} />
          </div>
          <ProductGrid products={items.map(toProductCardData)} />
        </div>
      </section>
      <ProductsCta {...productsPage.cta} href={buildWhatsAppLink()} />
    </>
  );
}

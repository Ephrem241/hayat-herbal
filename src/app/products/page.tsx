import type { Metadata } from "next";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductsCta } from "@/components/products/ProductsCta";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageBanner } from "@/components/ui/PageBanner";
import { products, productsPage } from "@/data/products";
import { categoryTabs, productListJsonLd, toProductCardData } from "@/lib/productCards";
import { siteUrl } from "@/lib/utils";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: productsPage.title,
  description: productsPage.intro,
  alternates: { canonical: "/products" },
  openGraph: { title: productsPage.title, description: productsPage.intro, url: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={productListJsonLd(products, `${siteUrl}/products`)} />
      <PageBanner
        eyebrow={productsPage.eyebrow}
        title={productsPage.title}
        description={productsPage.intro}
        image={productsPage.banner}
        crumbs={[{ href: "/", label: "Home" }, { label: productsPage.title }]}
      />
      <section aria-labelledby="product-list-title" className="bg-cream-100 section-y">
        <div className="container-site">
          <h2 id="product-list-title" className="sr-only">
            {productsPage.gridTitle}
          </h2>
          <ProductGrid products={products.map(toProductCardData)} tabs={categoryTabs} />
        </div>
      </section>
      <ProductsCta {...productsPage.cta} href={buildWhatsAppLink()} />
    </>
  );
}

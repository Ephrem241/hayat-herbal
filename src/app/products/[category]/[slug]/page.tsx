import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageSquareText } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Badge } from "@/components/ui/Badge";
import { ButtonArrow, ButtonLink } from "@/components/ui/Button";
import { CheckList } from "@/components/ui/CheckList";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageBanner } from "@/components/ui/PageBanner";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import {
  formatPrice,
  getCategory,
  getProduct,
  getProductsByCategory,
  productDetailPage as copy,
  productHref,
  products,
  productsPage,
} from "@/data/products";
import { productDetailJsonLd, toProductCardData } from "@/lib/productCards";
import { pageMetadata } from "@/lib/seo";
import { buildWhatsAppLink, productWhatsAppMessage } from "@/lib/whatsapp";

type Props = PageProps<"/products/[category]/[slug]">;

/** Unknown category/slug pairs fall through to notFound() below. */
export function generateStaticParams() {
  return products.map((p) => ({ category: p.category, slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  const product = getProduct(category, slug);
  if (!product) return {};
  return pageMetadata({
    title: product.name,
    description: product.short,
    path: productHref(product),
    image: product.image,
  });
}

export default async function ProductDetailPage({ params }: Props) {
  const { category, slug } = await params;
  const product = getProduct(category, slug);
  const info = getCategory(category);
  if (!product || !info) notFound();

  const related = getProductsByCategory(info.slug).filter((p) => p.slug !== product.slug);

  return (
    <>
      <JsonLd data={productDetailJsonLd(product, info.name)} />
      <PageBanner
        eyebrow={info.name}
        title={product.name}
        image={{ src: info.image, alt: "" }}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/products", label: productsPage.title },
          { href: `/products/${info.slug}`, label: info.name },
          { label: product.name },
        ]}
      />

      <section aria-labelledby="product-about-title" className="bg-cream-50 section-y">
        <div className="container-site grid items-start gap-10 md:grid-cols-2 lg:gap-16">
          {/* Likely LCP element: painted on first load, never hidden behind a reveal (§6.10). */}
          <div>
            <div className="relative aspect-square overflow-hidden rounded-xl bg-cream-100 shadow-card">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(min-width: 1280px) 584px, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <Reveal>
            <div className="flex flex-wrap gap-2">
              {product.featured && <Badge>Featured</Badge>}
              <Badge tone="cream">{info.tab}</Badge>
            </div>
            <h2
              id="product-about-title"
              className="mt-5 font-serif text-3xl font-semibold text-green-800 md:text-4xl"
            >
              {copy.aboutTitle}
            </h2>
            <span aria-hidden="true" className="mt-4 block h-0.5 w-14 rounded-full bg-gold-500" />
            <p className="mt-5 text-base leading-relaxed text-ink md:text-lg">{product.short}</p>

            <CheckList items={copy.highlights} className="mt-6" />

            <dl className="mt-8 rounded-2xl border border-cream-200 bg-white p-5 shadow-card">
              <dt className="text-xs font-semibold tracking-[0.2em] text-muted uppercase">
                {copy.priceTitle}
              </dt>
              <dd className="mt-1 font-serif text-2xl font-semibold text-gold-700">
                {formatPrice(product.price)}
              </dd>
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink
                href={buildWhatsAppLink(productWhatsAppMessage(product.name))}
                external
                variant="green"
                size="lg"
                icon={<WhatsAppIcon className="size-5" />}
                aria-label={`Order ${product.name} on WhatsApp`}
              >
                {copy.orderButton}
              </ButtonLink>
              <ButtonLink
                href="/contact"
                variant="primary"
                size="lg"
                icon={<MessageSquareText aria-hidden="true" className="size-5" />}
              >
                {copy.inquiryButton}
              </ButtonLink>
            </div>
            <p className="mt-4 text-sm text-muted">{copy.orderNote}</p>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="bg-cream-100 section-y">
          <div className="container-site">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <h2
                id="related-title"
                className="font-serif text-3xl font-semibold text-green-900 md:text-4xl"
              >
                {copy.relatedTitle} <span className="text-gold-600">{info.name}</span>
              </h2>
              <Link
                href={`/products/${info.slug}`}
                className="group inline-flex min-h-11 items-center gap-2 font-semibold text-green-700 hover:text-green-900"
              >
                {copy.backToCategory} {info.name}
                <ButtonArrow />
              </Link>
            </div>
            <ProductGrid products={related.map(toProductCardData)} />
          </div>
        </section>
      )}
    </>
  );
}

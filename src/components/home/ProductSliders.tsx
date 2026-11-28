import { ProductSlider } from "@/components/products/ProductSlider";
import type { FlipCardProduct } from "@/components/products/FlipCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories, formatPrice, getProductsByCategory, type Product } from "@/data/products";
import { buildWhatsAppLink, productWhatsAppMessage } from "@/lib/whatsapp";

/** Only the fields a card needs go to the client bundle. */
export const toFlipCardProduct = (p: Product): FlipCardProduct => ({
  slug: p.slug,
  name: p.name,
  short: p.short,
  image: p.image,
  priceLabel: formatPrice(p.price),
  orderHref: buildWhatsAppLink(productWhatsAppMessage(p.name)),
});

export function ProductSliders({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section aria-labelledby="products-title" className="bg-cream-50 section-y">
      <div className="container-site">
        <SectionHeading id="products-title" subtitle={subtitle}>
          {title}
        </SectionHeading>
        <div className="space-y-14 md:space-y-16">
          {categories.map((cat) => (
            <ProductSlider
              key={cat.slug}
              title={cat.name}
              href={`/products/${cat.slug}`}
              products={getProductsByCategory(cat.slug).map(toFlipCardProduct)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

import { LazyProductSlider } from "@/components/products/LazyProductSlider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories, getProductsByCategory } from "@/data/products";
import { toFlipCardProduct } from "@/lib/productCards";

export function ProductSliders({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section aria-labelledby="products-title" className="bg-cream-50 section-y">
      <div className="container-site">
        <SectionHeading id="products-title" subtitle={subtitle}>
          {title}
        </SectionHeading>
        <div className="space-y-14 md:space-y-16">
          {categories.map((cat) => (
            <LazyProductSlider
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

import type { FlipCardProduct } from "@/components/products/FlipCard";
import type { TabOption } from "@/components/products/CategoryTabs";
import type { ProductCardData } from "@/components/products/ProductCard";
import { categories, formatPrice, productsPage, type Product } from "@/data/products";
import { site } from "@/data/site";
import { siteUrl } from "@/lib/utils";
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

export const toProductCardData = (p: Product): ProductCardData => ({
  ...toFlipCardProduct(p),
  category: p.category,
  featured: p.featured ?? false,
  badge: p.featured
    ? "Featured"
    : (categories.find((c) => c.slug === p.category)?.tab ?? p.category),
});

/** "All" + one tab per category, each linking to its page. */
export const categoryTabs: TabOption[] = [
  { value: "all", label: productsPage.allTab, href: "/products" },
  ...categories.map((c) => ({ value: c.slug, label: c.tab, href: `/products/${c.slug}` })),
];

/** schema.org ItemList of Products (no price/offer until prices are known, §10). */
export const productListJsonLd = (items: Product[], pageUrl: string) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  url: pageUrl,
  itemListElement: items.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Product",
      name: p.name,
      description: p.short,
      image: `${siteUrl}${p.image}`,
      brand: { "@type": "Brand", name: site.name },
      manufacturer: { "@type": "Organization", name: site.company },
    },
  })),
});

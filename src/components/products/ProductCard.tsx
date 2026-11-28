import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import type { FlipCardProduct } from "@/components/products/FlipCard";
import type { Category } from "@/data/products";
import { cn } from "@/lib/utils";
import { externalLinkProps } from "@/lib/whatsapp";

export interface ProductCardData extends FlipCardProduct {
  category: Category;
  /** Badge text: "Featured" or the category's short name. */
  badge: string;
  featured: boolean;
}

/** Grid card with hover lift (original `.product-card1:hover`, §6.9). */
export function ProductCard({ product }: { product: ProductCardData }) {
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-cream-200 bg-white shadow-card transition-[transform,box-shadow] duration-200 hover:shadow-card-hover motion-safe:hover:-translate-y-[5px]">
      <div className="relative aspect-square overflow-hidden bg-cream-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1280px) 296px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <Badge tone={product.featured ? "gold" : "cream"} className="absolute top-3 left-3">
          {product.badge}
        </Badge>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-semibold text-green-800">
          {/* Stretched link: the whole card opens the detail page; the order button sits above it. */}
          <Link
            href={product.href}
            className="rounded-sm after:absolute after:inset-0 after:rounded-2xl hover:text-green-600"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{product.short}</p>
        <p className="mt-3 text-sm font-semibold text-gold-700">{product.priceLabel}</p>
        <a
          href={product.orderHref}
          {...externalLinkProps}
          aria-label={`Order ${product.name} on WhatsApp`}
          className={cn(buttonClasses("green", "md"), "relative z-10 mt-5 w-full")}
        >
          <WhatsAppIcon className="size-5" />
          Order on WhatsApp
        </a>
      </div>
    </article>
  );
}

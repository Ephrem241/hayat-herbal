"use client";

import { AnimatePresence, m } from "motion/react";
import { useId, useState } from "react";
import { LayoutMotion } from "@/components/motion/LayoutMotion";
import { ease } from "@/lib/motion";
import { CategoryTabs, type TabOption, type TabValue } from "./CategoryTabs";
import { ProductCard, type ProductCardData } from "./ProductCard";

interface ProductGridProps {
  products: ProductCardData[];
  /** Given: shows filter tabs above the grid and filters client-side. */
  tabs?: TabOption[];
}

const itemTransition = { duration: 0.3, ease };

/** Product grid; items animate in, out and into place when the filter changes (§6.9). */
export function ProductGrid({ products, tabs }: ProductGridProps) {
  const gridId = useId();
  const [active, setActive] = useState<TabValue>("all");
  const visible = active === "all" ? products : products.filter((p) => p.category === active);
  const activeLabel = tabs?.find((t) => t.value === active)?.label;

  return (
    <LayoutMotion>
      {tabs && (
        <div className="mb-10 md:mb-12">
          <CategoryTabs tabs={tabs} active={active} onSelect={setActive} controls={gridId} />
        </div>
      )}

      {/* Announces the result count to screen readers after a filter change. */}
      {tabs && (
        <p aria-live="polite" className="sr-only">
          {`${visible.length} products${active === "all" ? "" : ` in ${activeLabel}`}`}
        </p>
      )}

      <m.ul id={gridId} layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((product) => (
            <m.li
              key={product.slug}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={itemTransition}
            >
              <ProductCard product={product} />
            </m.li>
          ))}
        </AnimatePresence>
      </m.ul>
    </LayoutMotion>
  );
}

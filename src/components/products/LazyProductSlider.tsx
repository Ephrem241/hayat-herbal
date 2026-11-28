"use client";

import { lazy, Suspense, useRef } from "react";
import { useNearViewport } from "@/lib/useNearViewport";
import type { FlipCardProduct } from "./FlipCard";
import { ProductSliderSkeleton } from "./ProductSliderSkeleton";

const ProductSlider = lazy(() =>
  import("./ProductSlider").then((mod) => ({ default: mod.ProductSlider })),
);

interface LazyProductSliderProps {
  title: string;
  href: string;
  products: FlipCardProduct[];
}

/**
 * Keeps the home page's five sliders (about 25 flip cards) out of the initial hydration (§6.10).
 * A same-size skeleton renders first; the slider's code loads and mounts when it is near the viewport.
 */
export function LazyProductSlider(props: LazyProductSliderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useNearViewport(ref);
  const skeleton = (
    <ProductSliderSkeleton title={props.title} href={props.href} count={props.products.length} />
  );

  return (
    <div ref={ref}>
      {near ? (
        <Suspense fallback={skeleton}>
          <ProductSlider {...props} />
        </Suspense>
      ) : (
        skeleton
      )}
    </div>
  );
}

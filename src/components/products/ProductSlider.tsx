"use client";

import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useReducedMotion } from "motion/react";
import { useCallback, useMemo, useRef } from "react";
import { ButtonArrow } from "@/components/ui/Button";
import { CarouselArrow, CarouselDots } from "@/components/ui/CarouselControls";
import { useCarouselState } from "@/lib/useCarouselState";
import { FlipCard, type FlipCardProduct } from "./FlipCard";

interface ProductSliderProps {
  title: string;
  href: string;
  products: FlipCardProduct[];
}

/**
 * Embla port of the original react-slick sliders: loop, 500ms moves, 3 per view on desktop,
 * centred 1.25–1.5 on mobile, pauses on hover and while any card is flipped.
 */
export function ProductSlider({ title, href, products }: ProductSliderProps) {
  const reduce = useReducedMotion() ?? false;
  const plugins = useMemo(
    () => [
      Autoplay({
        delay: 4000,
        playOnInit: !reduce,
        stopOnMouseEnter: true,
        stopOnInteraction: false,
        stopOnFocusIn: true,
      }),
    ],
    [reduce],
  );
  const [viewportRef, api] = useEmblaCarousel(
    {
      loop: true,
      duration: 25,
      align: "center",
      breakpoints: { "(min-width: 1024px)": { align: "start" } },
    },
    plugins,
  );
  const { selected, snapCount, prev, next, goTo } = useCarouselState(api);

  // Count flipped cards so a tap-flipped card on touch keeps the slider still.
  const flippedCount = useRef(0);
  const onFlipChange = useCallback(
    (flipped: boolean) => {
      flippedCount.current = Math.max(0, flippedCount.current + (flipped ? 1 : -1));
      const autoplay = api?.plugins().autoplay;
      // The plugin never initialises with a single snap; play() would then throw.
      if (!autoplay || reduce || api.scrollSnapList().length < 2) return;
      if (flippedCount.current > 0) autoplay.stop();
      // Hover still pauses through the plugin's own mouseenter/mouseleave.
      else if (!api?.rootNode().matches(":hover")) autoplay.play();
    },
    [api, reduce],
  );

  const titleId = `slider-${href.split("/").pop()}`;
  const showControls = snapCount > 1;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-labelledby={titleId}
      className="relative"
    >
      <div className="mb-4 flex items-end justify-between gap-4">
        <h3 id={titleId} className="text-2xl font-semibold text-green-900 md:text-[1.7rem]">
          {title}
        </h3>
        <Link
          href={href}
          className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-green-700 hover:text-green-900"
        >
          View all
          <span className="sr-only"> {title}</span>
          <ButtonArrow />
        </Link>
      </div>

      <div ref={viewportRef} className="-mx-3 overflow-hidden py-4">
        <div className="flex touch-pan-y">
          {products.map((product, i) => (
            <div
              key={product.slug}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${products.length}`}
              className="min-w-0 flex-[0_0_80%] px-3 min-[481px]:flex-[0_0_66%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
            >
              <FlipCard product={product} onFlipChange={onFlipChange} />
            </div>
          ))}
        </div>
      </div>

      {showControls && (
        <div className="mt-2 flex items-center justify-center gap-3">
          <CarouselArrow direction="prev" onClick={prev} label={`Previous ${title}`} tone="dark" />
          <CarouselDots
            count={snapCount}
            selected={selected}
            onSelect={goTo}
            itemLabel={`${title} slide`}
          />
          <CarouselArrow direction="next" onClick={next} label={`Next ${title}`} tone="dark" />
        </div>
      )}
    </div>
  );
}

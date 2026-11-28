import { ProductSliderHeader, slideBasis, sliderTitleId } from "./ProductSliderHeader";

interface ProductSliderSkeletonProps {
  title: string;
  href: string;
  count: number;
}

/**
 * Static stand-in for <ProductSlider> until it mounts. Same header, card height and controls row,
 * so swapping it for the real slider causes no layout shift.
 */
export function ProductSliderSkeleton({ title, href, count }: ProductSliderSkeletonProps) {
  const titleId = sliderTitleId(href);
  return (
    <div role="region" aria-labelledby={titleId} aria-busy="true" className="relative">
      <ProductSliderHeader id={titleId} title={title} href={href} />
      <div className="-mx-3 overflow-hidden py-4">
        <div className="flex">
          {Array.from({ length: Math.min(count, 3) }, (_, i) => (
            <div key={i} aria-hidden="true" className={slideBasis}>
              <div className="flex h-[420px] flex-col items-center rounded-2xl border border-cream-200 bg-cream-100 px-6 pt-8 shadow-card">
                <div className="h-56 w-48 rounded-[50%] border-4 border-white bg-cream-200" />
                <div className="mt-6 h-5 w-40 rounded-full bg-cream-200" />
                <div className="mt-3 h-3.5 w-24 rounded-full bg-cream-200" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden="true" className="mt-2 h-11" />
    </div>
  );
}

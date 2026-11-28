import Link from "next/link";
import { ButtonArrow } from "@/components/ui/Button";

interface ProductSliderHeaderProps {
  id: string;
  title: string;
  href: string;
}

/** Category title + "View all" link above a product slider (shared by the slider and its skeleton). */
export function ProductSliderHeader({ id, title, href }: ProductSliderHeaderProps) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <h3 id={id} className="text-2xl font-semibold text-green-900 md:text-[1.7rem]">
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
  );
}

/** Same slide widths as the original slick breakpoints (§6.4). */
export const slideBasis =
  "min-w-0 flex-[0_0_80%] px-3 min-[481px]:flex-[0_0_66%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%]";

export const sliderTitleId = (href: string) => `slider-${href.split("/").pop()}`;

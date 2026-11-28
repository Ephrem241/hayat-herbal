"use client";

import { m, type Variants } from "motion/react";
import { Star } from "lucide-react";
import { ease, revealViewport, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";

const star: Variants = {
  hidden: { opacity: 0.25, scale: 0.6 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.3, ease } },
};

/** Stars fill one by one when they come into view (stagger 0.05s, §6.6). */
export function StarRating({
  rating,
  max = 5,
  className,
}: {
  rating: number;
  max?: number;
  className?: string;
}) {
  return (
    <m.div
      role="img"
      aria-label={`Rated ${rating} out of ${max}`}
      className={cn("flex gap-1", className)}
      variants={stagger(0.05, 0.1)}
      initial="hidden"
      whileInView="show"
      viewport={revealViewport}
    >
      {Array.from({ length: max }, (_, i) => (
        <m.span key={i} variants={i < rating ? star : undefined}>
          <Star
            aria-hidden="true"
            className={cn(
              "size-4",
              i < rating ? "fill-gold-500 text-gold-500" : "fill-cream-200 text-cream-200",
            )}
          />
        </m.span>
      ))}
    </m.div>
  );
}

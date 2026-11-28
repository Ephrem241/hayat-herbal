"use client";

import useEmblaCarousel from "embla-carousel-react";
import { Quote } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";
import { CarouselArrow, CarouselDots } from "@/components/ui/CarouselControls";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StarRating } from "@/components/ui/StarRating";
import type { Testimonial } from "@/data/testimonials";
import { useCarouselState } from "@/lib/useCarouselState";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="relative flex h-full flex-col rounded-2xl border border-cream-200 bg-white p-6 shadow-card md:p-7">
      <Quote aria-hidden="true" className="absolute top-5 right-5 size-8 text-gold-500/30" />
      <div className="flex items-center gap-4">
        <span
          aria-hidden="true"
          className="grid size-14 shrink-0 place-items-center rounded-full bg-green-800 font-serif text-lg font-semibold text-gold-500 ring-4 ring-cream-100"
        >
          {initials(t.name)}
        </span>
        <figcaption>
          <span className="block font-semibold text-green-900">{t.name}</span>
          <span className="block text-sm text-muted">{t.location}, Ethiopia</span>
        </figcaption>
      </div>
      <blockquote className="mt-5 flex-1 text-[0.95rem] leading-relaxed text-ink/90 italic">
        <p>&ldquo;{t.quote}&rdquo;</p>
      </blockquote>
      <StarRating rating={t.rating} className="mt-5" />
    </figure>
  );
}

export function Testimonials({ title, items }: { title: string; items: Testimonial[] }) {
  const [viewportRef, api] = useEmblaCarousel({ loop: true, duration: 30, align: "center" });
  const { selected, snapCount, prev, next, goTo } = useCarouselState(api);

  return (
    <section aria-labelledby="testimonials-title" className="bg-cream-50 section-y">
      <div className="container-site">
        <SectionHeading id="testimonials-title">{title}</SectionHeading>

        {/* md+: three cards in a row. */}
        <Stagger as="ul" gap={0.15} className="hidden gap-6 md:grid md:grid-cols-3">
          {items.map((t) => (
            <Reveal key={t.name} as="li" inherit>
              <TestimonialCard t={t} />
            </Reveal>
          ))}
        </Stagger>

        {/* Below md: swipeable slider (original translateX track). */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer testimonials"
          className="md:hidden"
        >
          <div ref={viewportRef} className="-mx-2 overflow-hidden">
            <div className="flex touch-pan-y">
              {items.map((t, i) => (
                <div
                  key={t.name}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${items.length}`}
                  className="min-w-0 flex-[0_0_88%] px-2"
                >
                  <TestimonialCard t={t} />
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 flex items-center justify-center gap-3">
            <CarouselArrow
              direction="prev"
              onClick={prev}
              label="Previous testimonial"
              tone="dark"
            />
            <CarouselDots
              count={snapCount}
              selected={selected}
              onSelect={goTo}
              itemLabel="testimonial"
            />
            <CarouselArrow direction="next" onClick={next} label="Next testimonial" tone="dark" />
          </div>
        </div>
      </div>
    </section>
  );
}

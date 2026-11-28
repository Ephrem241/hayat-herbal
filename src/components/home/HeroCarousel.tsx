"use client";

import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { m, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";
import { FlaskConicalOff, Leaf, ShieldCheck, type LucideIcon } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { buttonClasses, ButtonArrow } from "@/components/ui/Button";
import { CarouselArrow, CarouselDots } from "@/components/ui/CarouselControls";
import { LeafSprig, NigellaFlower } from "@/components/ui/Decor";
import type { HeroSlide } from "@/data/hero";
import { dur, ease, fadeUp, HERO_AUTOPLAY_S, popSpring, slideIn, withDelay } from "@/lib/motion";
import { useCarouselState } from "@/lib/useCarouselState";
import { cn } from "@/lib/utils";
import heroBackground from "../../../public/images/brand/leaf-background.jpg";

const trustIcons: LucideIcon[] = [Leaf, FlaskConicalOff, ShieldCheck];

/* Text sequence (§6.1): eyebrow → H1 → subtitle → trust icons → CTA, 0.2s apart from 0.3s. */
const textGroup: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
  exit: {},
};

const textItem: Variants = {
  hidden: fadeUp.hidden,
  show: fadeUp.show,
  // Original `contentOut`; snaps back below once invisible so the next entry rises again.
  exit: {
    opacity: 0,
    y: -60,
    filter: "blur(20px)",
    transition: { duration: dur.fast, ease },
    transitionEnd: { y: 50 },
  },
};

const textItemReduced: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

interface HeroCarouselProps {
  slides: HeroSlide[];
  trustBadges: readonly string[];
  foundedYear: number;
  city: string;
}

export function HeroCarousel({ slides, trustBadges, foundedYear, city }: HeroCarouselProps) {
  const reduce = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);

  const plugins = useMemo(
    () => [
      Autoplay({
        delay: HERO_AUTOPLAY_S * 1000,
        playOnInit: !reduce,
        // Hover/focus pausing is handled below so it covers the whole hero, not just the track.
        stopOnInteraction: false,
        stopOnMouseEnter: false,
        stopOnFocusIn: false,
      }),
    ],
    [reduce],
  );
  const [viewportRef, api] = useEmblaCarousel({ loop: true, duration: 30 }, plugins);
  const { selected, snapCount, prev, next, goTo } = useCarouselState(api);

  /* Pause on hover and focus (hidden tab is handled by the plugin). */
  const hovered = useRef(false);
  const focused = useRef(false);
  const syncPause = useCallback(() => {
    const autoplay = api?.plugins().autoplay;
    // The plugin never initialises with a single snap; play() would then throw.
    if (!autoplay || reduce || api.scrollSnapList().length < 2) return;
    if (hovered.current || focused.current) autoplay.stop();
    else if (!autoplay.isPlaying()) autoplay.play();
  }, [api, reduce]);

  /* Progress bar: restart on every new timer, freeze while stopped. */
  const [timerRun, setTimerRun] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!api) return;
    const onSet = () => {
      // A drag restarts the plugin even while hovered; keep it paused.
      if (hovered.current || focused.current) {
        api.plugins().autoplay?.stop();
        return;
      }
      setTimerRun((r) => r + 1);
      setPlaying(true);
    };
    const onStop = () => setPlaying(false);
    api.on("autoplay:timerset", onSet).on("autoplay:timerstopped", onStop);
    return () => {
      api.off("autoplay:timerset", onSet).off("autoplay:timerstopped", onStop);
    };
  }, [api]);

  const manual = (fn: () => void) => () => {
    fn();
    api?.plugins().autoplay?.reset();
  };

  /* Slow parallax on the decorative layer (max 40px). */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 40]);

  const item = reduce ? textItemReduced : textItem;

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="Featured products"
      className="relative isolate overflow-hidden bg-green-900 text-white"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        hovered.current = true;
        syncPause();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hovered.current = false;
        syncPause();
      }}
      onFocus={() => {
        focused.current = true;
        syncPause();
      }}
      onBlur={(e) => {
        if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
        focused.current = false;
        syncPause();
      }}
    >
      {/* Background: visible on first paint (blur placeholder). The LCP is the first product image. */}
      <Image
        src={heroBackground}
        alt=""
        fill
        loading="eager"
        // Decorative: the blur placeholder covers it, so it must not compete with the LCP image.
        fetchPriority="low"
        placeholder="blur"
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-green-950/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-green-950/90 via-green-900/80 to-green-900/55 lg:bg-linear-to-r lg:from-green-950/95 lg:via-green-900/70 lg:to-green-900/5"
      />

      <div className="relative container-site grid items-center gap-6 pt-28 pb-24 md:pt-32 lg:min-h-[680px] lg:grid-cols-[1.15fr_1fr] lg:gap-8 lg:pb-20">
        {/* ── Text: all slides share one grid cell so the height never jumps (no CLS). */}
        <div className="grid">
          {slides.map((slide, i) => {
            const active = i === selected;
            const Heading = i === 0 ? m.h1 : m.h2;
            return (
              <m.div
                key={slide.id}
                className={cn("col-start-1 row-start-1", !active && "pointer-events-none")}
                variants={textGroup}
                // First slide is already visible on first paint; others wait off-stage.
                initial={i === 0 ? false : "hidden"}
                animate={active ? "show" : "exit"}
                aria-hidden={!active}
                inert={!active}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${slides.length}: ${slide.eyebrow}`}
              >
                <m.p
                  variants={item}
                  className="mb-3 text-sm font-semibold tracking-[0.2em] text-gold-500 uppercase"
                >
                  {slide.eyebrow}
                </m.p>

                <m.div variants={item}>
                  <Heading className="text-4xl leading-[1.1] font-bold text-balance sm:text-5xl lg:text-[3.6rem]">
                    {slide.title.before}
                    <span className="text-gold-500">{slide.title.accent}</span>
                    {slide.title.after}
                  </Heading>
                  <span
                    aria-hidden="true"
                    className="mt-5 block h-1 w-20 rounded-full bg-gold-500"
                  />
                </m.div>

                <m.div variants={item} className="mt-5 max-w-xl">
                  <p className="text-lg text-cream-100 md:text-xl">{slide.subtitle}</p>
                  <p className="mt-2 hidden text-sm text-cream-200/90 sm:block">
                    {slide.points.join(" · ")}
                  </p>
                </m.div>

                <m.ul variants={item} className="mt-7 flex flex-wrap gap-x-7 gap-y-4">
                  {trustBadges.map((label, t) => {
                    const Icon = trustIcons[t] ?? Leaf;
                    return (
                      <li key={label} className="flex w-20 flex-col items-center gap-2 text-center">
                        <span className="grid size-14 place-items-center rounded-full border-2 border-white/80 bg-white/10">
                          <Icon aria-hidden="true" className="size-6 text-leaf" />
                        </span>
                        <span className="text-sm leading-tight font-medium">{label}</span>
                      </li>
                    );
                  })}
                </m.ul>

                <m.div variants={item} className="mt-8">
                  <Link href={slide.cta.href} className={buttonClasses("primary", "lg")}>
                    {slide.cta.label}
                    <ButtonArrow />
                  </Link>
                </m.div>
              </m.div>
            );
          })}
        </div>

        {/* ── Product images: Embla track (drag/swipe). */}
        <div className="relative">
          <m.div
            aria-hidden="true"
            style={{ y: parallaxY }}
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <m.div
              variants={withDelay(slideIn("left"), 0.2)}
              initial={reduce ? false : "hidden"}
              animate="show"
              className="absolute bottom-2 -left-6 w-28 sm:w-40"
            >
              <LeafSprig className="w-full opacity-90" />
            </m.div>
            <m.div
              variants={withDelay(slideIn("right"), 0.4)}
              initial={reduce ? false : "hidden"}
              animate="show"
              className="absolute top-6 -right-4 w-24 sm:w-36"
            >
              <LeafSprig className="w-full -scale-x-100 rotate-12 opacity-80" />
            </m.div>
            <m.div
              variants={withDelay(slideIn("left"), 0.6)}
              initial={reduce ? false : "hidden"}
              animate="show"
              className="absolute bottom-6 left-1/4 w-14 sm:w-20"
            >
              <NigellaFlower className="w-full drop-shadow-lg" />
            </m.div>
          </m.div>

          <div ref={viewportRef} className="overflow-hidden" aria-live="off">
            <div className="flex touch-pan-y">
              {slides.map((slide, i) => (
                <div
                  key={slide.id}
                  className="relative h-[260px] min-w-0 flex-[0_0_100%] sm:h-[360px] lg:h-[500px]"
                  aria-hidden={i !== selected}
                >
                  {/* Original `showImage`: scale 0.6 → 1 instead of growing width/height. */}
                  <m.div
                    className="absolute inset-0"
                    initial={false}
                    animate={
                      i === selected
                        ? { scale: 1, opacity: 1 }
                        : { scale: reduce ? 1 : 0.6, opacity: 0 }
                    }
                    transition={{ duration: reduce ? 0.2 : 0.6, ease }}
                  >
                    <div className="relative size-full motion-safe:animate-float">
                      <Image
                        src={slide.image.src}
                        alt={slide.image.alt}
                        fill
                        // First product image is the LCP element: preload it at high priority.
                        preload={i === 0}
                        fetchPriority={i === 0 ? "high" : undefined}
                        loading={i === 0 ? undefined : "lazy"}
                        sizes="(min-width: 1024px) 40vw, 90vw"
                        className="object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.35)]"
                      />
                    </div>
                  </m.div>
                </div>
              ))}
            </div>
          </div>

          {/* "Since 2005" seal: springs in after the CTA. */}
          <m.div
            initial={reduce ? { opacity: 0 } : { scale: 0, rotate: -20, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={reduce ? { duration: 0.2 } : { ...popSpring, delay: 1.6 }}
            className="absolute top-0 right-0 grid size-20 place-items-center rounded-full border-4 border-gold-600 bg-linear-to-br from-gold-500 to-gold-700 text-center text-green-950 shadow-[0_10px_30px_rgba(0,0,0,0.3)] sm:size-24 lg:size-28"
          >
            <span className="flex flex-col items-center leading-none">
              <Leaf aria-hidden="true" className="mb-0.5 size-4 text-green-800 sm:size-5" />
              <span className="text-[0.65rem] font-semibold sm:text-xs">Since</span>
              <span className="font-serif text-xl font-bold sm:text-2xl lg:text-3xl">
                {foundedYear}
              </span>
              <span className="mt-0.5 text-[0.55rem] font-semibold sm:text-[0.65rem]">{city}</span>
            </span>
          </m.div>
        </div>
      </div>

      {/* Controls */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 hidden -translate-y-1/2 justify-between px-3 md:flex lg:px-5">
        <CarouselArrow
          direction="prev"
          onClick={manual(prev)}
          label="Previous slide"
          className="pointer-events-auto"
        />
        <CarouselArrow
          direction="next"
          onClick={manual(next)}
          label="Next slide"
          className="pointer-events-auto"
        />
      </div>
      <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-3">
        <CarouselArrow
          direction="prev"
          onClick={manual(prev)}
          label="Previous slide"
          className="md:hidden"
        />
        <CarouselDots
          count={snapCount}
          selected={selected}
          onSelect={(i) => manual(() => goTo(i))()}
          itemLabel="slide"
          tone="light"
        />
        <CarouselArrow
          direction="next"
          onClick={manual(next)}
          label="Next slide"
          className="md:hidden"
        />
      </div>

      {/* Autoplay progress (original `.time`): thin gold bar, shrinks each slide. */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
        {!reduce && timerRun > 0 && (
          <div
            key={timerRun}
            className="h-full origin-left bg-gold-500"
            style={{
              animation: `shrink-x ${HERO_AUTOPLAY_S}s linear forwards`,
              animationPlayState: playing ? "running" : "paused",
            }}
          />
        )}
      </div>
    </section>
  );
}

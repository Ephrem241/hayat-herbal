"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { CarouselArrow } from "@/components/ui/CarouselControls";
import type { GalleryItem } from "@/data/gallery";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

/** Original `.carouseltt`: the ring turns one step every 3s. */
const AUTOPLAY_MS = 3000;
/** Card sizes (§6.8): 200×140 on mobile, 250×180 from md. */
const CARD_W = { sm: 200, md: 250 } as const;
/** Horizontal drag, in px, that turns the ring by one step. */
const PX_PER_STEP = 90;
/** Movement below this is a click, not a drag. */
const CLICK_SLOP = 6;

/** Distance from the centre so N cards of width w sit edge to edge, plus a small gap. */
const radiusFor = (count: number, width: number) =>
  Math.round((width / 2 + 12) / Math.tan(Math.PI / count));

const mod = (n: number, m: number) => ((n % m) + m) % m;

interface Gallery3DCarouselProps {
  items: GalleryItem[];
  /** Opens the lightbox on this item. */
  onOpen: (id: string) => void;
}

/**
 * 3D rotating ring (original `.carouseltt`, §6.8): each card sits at
 * rotateY(i·360/N) translateZ(r) and the ring turns 360/N per step.
 * Autoplays every 3s, pauses on hover/focus/hidden tab, turns by drag, swipe,
 * arrows and the keyboard. Reduced motion gets a static grid instead.
 */
export function Gallery3DCarousel({ items, onOpen }: Gallery3DCarouselProps) {
  // Swaps the ring for a grid, so it must not differ between server and hydration.
  const reduce = usePrefersReducedMotion();
  const count = items.length;
  const angle = 360 / count;

  const [step, setStep] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [dragPx, setDragPx] = useState<number | null>(null);

  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  const front = mod(step, count);
  const paused = hovered || focused || tabHidden || dragPx !== null || reduce;

  const prev = useCallback(() => setStep((s) => s - 1), []);
  const next = useCallback(() => setStep((s) => s + 1), []);

  useEffect(() => {
    const sync = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(next, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, next]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { x: e.clientX, moved: false };
    suppressClick.current = false;
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) < CLICK_SLOP) return;
    if (!d.moved) {
      d.moved = true;
      // Capture only once it is a real drag, so plain clicks still reach the card buttons.
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    setDragPx(dx);
  };

  const endDrag = () => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved || dragPx === null) {
      setDragPx(null);
      return;
    }
    suppressClick.current = true;
    // Dragging right brings the previous card to the front, like turning the ring by hand.
    const steps = Math.round(dragPx / PX_PER_STEP) || Math.sign(dragPx);
    setStep((s) => s - steps);
    setDragPx(null);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  const onCardClick = (i: number) => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    if (i === front) {
      onOpen(items[i].id);
    } else {
      // Turn the shortest way round to the clicked card.
      const delta = mod(i - front + count / 2, count) - count / 2;
      setStep((s) => s + Math.round(delta));
    }
  };

  if (reduce) {
    return (
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => onOpen(item.id)}
              className="relative block aspect-[25/18] w-full overflow-hidden rounded-xl bg-cream-200 shadow-card"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover"
              />
            </button>
          </li>
        ))}
      </ul>
    );
  }

  const dragDeg = dragPx === null ? 0 : (dragPx / PX_PER_STEP) * angle;
  const ringStyle = {
    "--r-sm": `${radiusFor(count, CARD_W.sm)}px`,
    "--r-md": `${radiusFor(count, CARD_W.md)}px`,
    transform: `translateZ(calc(var(--r) * -1)) rotateX(-8deg) rotateY(${-step * angle + dragDeg}deg)`,
  } as CSSProperties;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Gallery highlights"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <div
        tabIndex={0}
        aria-label="Use the left and right arrow keys to turn the carousel"
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={cn(
          "relative mx-auto h-[230px] cursor-grab touch-pan-y select-none perspective-1000 md:h-[300px]",
          dragPx !== null && "cursor-grabbing",
        )}
      >
        <div
          style={ringStyle}
          className={cn(
            "absolute top-1/2 left-1/2 h-[140px] w-[200px] -translate-1/2 [--r:var(--r-sm)] preserve-3d md:h-[180px] md:w-[250px] md:[--r:var(--r-md)]",
            // The ring eases between steps but follows the pointer 1:1 while dragging.
            dragPx === null && "transition-transform duration-1000 ease-in-out",
          )}
        >
          {items.map((item, i) => {
            // How far this card is from the front, 0 (front) to 1 (back), for depth dimming.
            const offset = Math.abs(mod(i - front + count / 2, count) - count / 2) / (count / 2);
            const isFront = i === front;
            return (
              <button
                key={item.id}
                type="button"
                tabIndex={isFront ? 0 : -1}
                aria-hidden={isFront ? undefined : true}
                aria-label={isFront ? `Enlarge: ${item.title}` : undefined}
                onClick={() => onCardClick(i)}
                style={
                  {
                    transform: `rotateY(${i * angle}deg) translateZ(var(--r))`,
                    opacity: 1 - offset * 0.55,
                  } as CSSProperties
                }
                className={cn(
                  "absolute inset-0 overflow-hidden rounded-xl bg-cream-200 shadow-[0_18px_40px_rgba(15,46,20,0.35)] transition-opacity duration-1000",
                  isFront && "ring-2 ring-gold-500",
                )}
              >
                <Image
                  src={item.image}
                  alt={isFront ? item.alt : ""}
                  fill
                  draggable={false}
                  placeholder="blur"
                  sizes="(min-width: 768px) 360px, 270px"
                  className="pointer-events-none object-cover"
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <CarouselArrow direction="prev" onClick={prev} label="Turn to previous image" tone="dark" />
        {/* Announce only user-driven turns, not every autoplay step. */}
        <p
          aria-live={paused ? "polite" : "off"}
          className="min-w-0 flex-1 text-center sm:flex-none sm:basis-80"
        >
          <span className="block truncate font-serif text-lg font-semibold text-green-900">
            {items[front].title}
          </span>
          <span className="text-sm text-muted">
            {front + 1} / {count}
          </span>
        </p>
        <CarouselArrow direction="next" onClick={next} label="Turn to next image" tone="dark" />
      </div>
    </div>
  );
}

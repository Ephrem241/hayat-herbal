"use client";

import Image from "next/image";
import Link from "next/link";
import { m, useReducedMotion } from "motion/react";
import { RotateCw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { buttonClasses } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { externalLinkProps } from "@/lib/whatsapp";

export interface FlipCardProduct {
  slug: string;
  name: string;
  short: string;
  image: string;
  priceLabel: string;
  /** Product detail page. */
  href: string;
  orderHref: string;
}

interface FlipCardProps {
  product: FlipCardProduct;
  onFlipChange?: (flipped: boolean) => void;
  className?: string;
}

const flipTransition = { duration: 0.6, ease };
const fadeTransition = { duration: 0.2 };

/**
 * 3D flip card (original `.product-card.flipped`). Flips on mouse hover, and on tap / click /
 * Enter / Space via a full-card toggle button. Reduced motion crossfades the faces instead.
 */
export function FlipCard({ product, onFlipChange, className }: FlipCardProps) {
  const reduce = useReducedMotion() ?? false;
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const lastPointer = useRef("");
  const flipped = hovered || pressed;

  // Report real changes only (not the initial unflipped state).
  const reported = useRef(false);
  useEffect(() => {
    if (reported.current === flipped) return;
    reported.current = flipped;
    onFlipChange?.(flipped);
  }, [flipped, onFlipChange]);

  return (
    <div
      className={cn("relative h-[420px] perspective-1000", className)}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
    >
      {/* Toggle sits under the faces; faces ignore pointer events except the order link. */}
      <button
        type="button"
        aria-pressed={pressed}
        aria-label={`${product.name}: ${flipped ? "hide" : "show"} details`}
        onPointerDown={(e) => (lastPointer.current = e.pointerType)}
        onClick={() => {
          // Mouse users already flip on hover; a click would otherwise un-flip it.
          if (lastPointer.current !== "mouse") setPressed((p) => !p);
          lastPointer.current = "";
        }}
        className="absolute inset-0 z-0 rounded-2xl focus-visible:ring-offset-cream-50"
      />

      <m.div
        className="pointer-events-none relative size-full preserve-3d"
        initial={false}
        animate={reduce ? { scale: 1 } : { rotateY: flipped ? 180 : 0, scale: flipped ? 1.03 : 1 }}
        transition={flipTransition}
      >
        {/* Front */}
        <m.div
          aria-hidden={flipped}
          initial={false}
          animate={reduce ? { opacity: flipped ? 0 : 1 } : undefined}
          transition={fadeTransition}
          className={cn(
            "absolute inset-0 flex flex-col items-center rounded-2xl border border-cream-200 bg-cream-100 px-6 pt-8 pb-6 text-center backface-hidden",
            flipped ? "shadow-card-hover" : "shadow-card",
          )}
        >
          <div className="relative h-56 w-48 overflow-hidden rounded-[50%] border-4 border-white bg-white shadow-[0_8px_20px_rgba(20,61,26,0.15)]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="200px"
              className="object-cover"
            />
          </div>
          <h4 className="mt-6 font-serif text-xl font-semibold text-green-800">{product.name}</h4>
          <p className="mt-2 text-sm font-medium text-gold-700">{product.priceLabel}</p>
          <span className="mt-auto inline-flex items-center gap-1.5 text-xs text-muted">
            <RotateCw aria-hidden="true" className="size-3.5" />
            <span className="[@media(hover:hover)]:hidden">Tap for details</span>
            <span className="hidden [@media(hover:hover)]:inline">Hover for details</span>
          </span>
        </m.div>

        {/* Back */}
        <m.div
          aria-hidden={!flipped}
          inert={!flipped}
          initial={false}
          animate={reduce ? { opacity: flipped ? 1 : 0 } : undefined}
          transition={fadeTransition}
          style={reduce ? { opacity: 0 } : { transform: "rotateY(180deg)" }}
          className="absolute inset-0 flex flex-col rounded-2xl bg-green-800 p-7 text-left text-cream-100 shadow-card-hover backface-hidden"
        >
          <h4 className="font-serif text-xl font-semibold text-white">{product.name}</h4>
          <span aria-hidden="true" className="mt-3 block h-0.5 w-12 rounded-full bg-gold-500" />
          <p className="mt-4 text-sm leading-relaxed">{product.short}</p>
          <p className="mt-4 text-sm font-semibold text-gold-500">{product.priceLabel}</p>
          <a
            href={product.orderHref}
            {...externalLinkProps}
            className={cn(
              buttonClasses("primary", "md"),
              "pointer-events-auto relative z-10 mt-auto",
            )}
          >
            <WhatsAppIcon className="size-5" />
            Order on WhatsApp
          </a>
          <Link
            href={product.href}
            aria-label={`View details for ${product.name}`}
            className="pointer-events-auto relative z-10 mt-3 inline-flex min-h-11 items-center justify-center rounded-full text-sm font-semibold text-cream-100 underline-offset-4 hover:text-gold-500 hover:underline"
          >
            View details
          </Link>
        </m.div>
      </m.div>
    </div>
  );
}

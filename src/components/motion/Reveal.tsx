"use client";

import { m, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { fadeOnly, fadeUp, revealViewport, slideIn } from "@/lib/motion";

export type RevealVariant = "fadeUp" | "slideLeft" | "slideRight" | "slideUp";

const variantsFor: Record<RevealVariant, Variants> = {
  fadeUp,
  slideLeft: slideIn("left"),
  slideRight: slideIn("right"),
  slideUp: slideIn("bottom"),
};

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  /** Set when the parent is a <Stagger>: the parent drives the animation. */
  inherit?: boolean;
  as?: "div" | "li" | "section" | "article";
}

export function Reveal({
  children,
  variant = "fadeUp",
  delay = 0,
  className,
  inherit = false,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const base = reduce ? fadeOnly : variantsFor[variant];
  const variants: Variants =
    delay && !reduce
      ? {
          ...base,
          show: {
            ...(base.show as object),
            transition: { ...((base.show as { transition?: object }).transition ?? {}), delay },
          },
        }
      : base;

  const Component = m[as];
  const viewProps = inherit
    ? {}
    : { initial: "hidden", whileInView: "show", viewport: revealViewport };

  return (
    <Component className={className} variants={variants} {...viewProps}>
      {children}
    </Component>
  );
}

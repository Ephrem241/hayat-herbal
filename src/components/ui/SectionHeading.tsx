"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { fadeOnly, fadeUp, lineGrow, revealViewport } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  children: ReactNode;
  /** Small line under the title. */
  subtitle?: ReactNode;
  as?: "h1" | "h2";
  tone?: "dark" | "light";
  className?: string;
  id?: string;
}

/** Centered serif title flanked by thin gold rules that grow from the centre (§4, §6.2). */
export function SectionHeading({
  children,
  subtitle,
  as = "h2",
  tone = "dark",
  className,
  id,
}: SectionHeadingProps) {
  const reduce = useReducedMotion();
  const Heading = m[as];
  const line = cn(
    "hidden h-px flex-1 max-w-40 sm:block",
    tone === "dark" ? "bg-gold-600" : "bg-gold-500/80",
  );

  return (
    <m.div
      className={cn("mb-10 text-center md:mb-14", className)}
      initial="hidden"
      whileInView="show"
      viewport={revealViewport}
    >
      <div className="flex items-center justify-center gap-4 md:gap-6">
        <m.span
          aria-hidden="true"
          className={line}
          variants={reduce ? fadeOnly : lineGrow("left")}
        />
        <Heading
          id={id}
          variants={reduce ? fadeOnly : fadeUp}
          className={cn(
            "text-3xl font-semibold text-balance md:text-[2.5rem] md:leading-tight",
            tone === "dark" ? "text-green-950" : "text-white",
          )}
        >
          {children}
        </Heading>
        <m.span
          aria-hidden="true"
          className={line}
          variants={reduce ? fadeOnly : lineGrow("right")}
        />
      </div>
      {subtitle && (
        <m.p
          variants={reduce ? fadeOnly : fadeUp}
          className={cn(
            "mx-auto mt-4 max-w-2xl",
            tone === "dark" ? "text-muted" : "text-cream-200",
          )}
        >
          {subtitle}
        </m.p>
      )}
    </m.div>
  );
}

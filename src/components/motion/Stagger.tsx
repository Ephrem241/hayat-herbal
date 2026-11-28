"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { revealViewport, stagger } from "@/lib/motion";

interface StaggerProps {
  children: ReactNode;
  gap?: number;
  delay?: number;
  className?: string;
  as?: "div" | "ul" | "ol";
}

/** Parent that staggers child <Reveal inherit> elements when scrolled into view. */
export function Stagger({ children, gap = 0.15, delay = 0, className, as = "div" }: StaggerProps) {
  const reduce = useReducedMotion();
  const Component = m[as];
  return (
    <Component
      className={className}
      variants={stagger(reduce ? 0 : gap, reduce ? 0 : delay)}
      initial="hidden"
      whileInView="show"
      viewport={revealViewport}
    >
      {children}
    </Component>
  );
}

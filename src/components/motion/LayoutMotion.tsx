"use client";

import { LazyMotion } from "motion/react";
import type { ReactNode } from "react";

const loadDomMax = () => import("@/lib/motionFeatures").then((mod) => mod.default);

/**
 * The site-wide <MotionProvider> only loads domAnimation, which has no `layout` / `layoutId` support.
 * Wrap components that need layout animations in this; it loads domMax on demand, so only the
 * pages that use it pay for it.
 */
export function LayoutMotion({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadDomMax} strict>
      {children}
    </LazyMotion>
  );
}

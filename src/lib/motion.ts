import type { Transition, Variants } from "motion/react";

/** easeOutQuint — the single easing used across the site. */
export const ease = [0.22, 1, 0.36, 1] as const;

export const dur = { fast: 0.3, base: 0.5, slow: 0.8 } as const;

/** Seconds each hero slide stays up (original 3s, slowed for reading, §6.1). */
export const HERO_AUTOPLAY_S = 6;

/** Spring used for pop-ins (badge, WhatsApp FAB). */
export const popSpring: Transition = { type: "spring", stiffness: 260, damping: 18 };

/** Original `showContent`: rise + blur-in. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 50, filter: "blur(20px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: dur.base, ease } },
};

/** Original `contentOut`. */
export const fadeOutUp: Variants = {
  exit: { opacity: 0, y: -60, filter: "blur(20px)", transition: { duration: dur.fast, ease } },
};

export type SlideFrom = "left" | "right" | "bottom";

/** Original `slideInAnimation` 1/2/3 (2.5s, shortened to 1.2s). */
export const slideIn = (from: SlideFrom): Variants => ({
  hidden: {
    opacity: 0,
    x: from === "left" ? "-100%" : from === "right" ? "100%" : 0,
    y: from === "bottom" ? "100%" : 0,
  },
  show: { opacity: 1, x: 0, y: 0, transition: { duration: 1.2, ease } },
});

export const stagger = (gap = 0.2, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

/** Reduced-motion fallback: a short plain fade. */
export const fadeOnly: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.2 } },
};

/** Gold side-lines on SectionHeading grow from the centre. */
export const lineGrow = (origin: "left" | "right"): Variants => ({
  hidden: { scaleX: 0, originX: origin === "left" ? 1 : 0 },
  show: { scaleX: 1, transition: { duration: 0.6, delay: 0.2, ease } },
});

/** Shared in-view settings for scroll reveals. */
export const revealViewport = { once: true, amount: 0.25 } as const;

/** Copy of `variants` whose `show` transition starts after `delay` seconds. */
export const withDelay = (variants: Variants, delay: number): Variants => {
  const show = variants.show as { transition?: Transition } & Record<string, unknown>;
  return { ...variants, show: { ...show, transition: { ...show.transition, delay } } };
};

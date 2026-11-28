"use client";

import Link from "next/link";
import { m } from "motion/react";
import { useEffect, useRef } from "react";
import { LayoutMotion } from "@/components/motion/LayoutMotion";
import type { Category } from "@/data/products";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type TabValue = Category | "all";

export interface TabOption {
  value: TabValue;
  label: string;
  href: string;
}

interface CategoryTabsProps {
  tabs: TabOption[];
  active: TabValue;
  /** Given: tabs are filter buttons. Omitted: tabs are links to the category pages. */
  onSelect?: (value: TabValue) => void;
  /** id of the region the buttons filter. */
  controls?: string;
}

const pillTransition = { duration: 0.35, ease };

/** Filter pills; the gold active pill slides between tabs via a shared layoutId (§5). */
export function CategoryTabs({ tabs, active, onSelect, controls }: CategoryTabsProps) {
  const scroller = useRef<HTMLDivElement>(null);

  // On narrow screens the strip scrolls sideways: keep the active pill in view.
  useEffect(() => {
    const el = scroller.current;
    const item = el?.querySelector<HTMLElement>("[data-active='true']");
    if (!el || !item || el.scrollWidth <= el.clientWidth) return;
    el.scrollLeft = item.offsetLeft - (el.clientWidth - item.offsetWidth) / 2;
  }, [active]);

  return (
    <LayoutMotion>
      <div
        ref={scroller}
        className="relative -mx-4 scrollbar-none overflow-x-auto px-4 py-2 md:mx-0 md:px-0"
      >
        <ul
          aria-label="Product categories"
          className="mx-auto flex w-max gap-1 rounded-full border border-cream-200 bg-white p-1.5 shadow-card"
        >
          {tabs.map((tab) => {
            const isActive = tab.value === active;
            const className = cn(
              "relative flex min-h-11 items-center rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors duration-200 md:px-5",
              isActive ? "text-green-950" : "text-green-800 hover:text-green-600",
            );
            const inner = (
              <>
                {isActive && (
                  <m.span
                    layoutId="category-tab-pill"
                    transition={pillTransition}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-gold-500"
                  />
                )}
                <span className="relative">{tab.label}</span>
              </>
            );

            return (
              <li key={tab.value} data-active={isActive}>
                {onSelect ? (
                  <button
                    type="button"
                    aria-pressed={isActive}
                    aria-controls={controls}
                    onClick={() => onSelect(tab.value)}
                    className={className}
                  >
                    {inner}
                  </button>
                ) : (
                  <Link
                    href={tab.href}
                    aria-current={isActive ? "page" : undefined}
                    className={className}
                  >
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </LayoutMotion>
  );
}

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Tone = "light" | "dark";

interface ArrowProps {
  direction: "prev" | "next";
  onClick: () => void;
  label: string;
  tone?: Tone;
  className?: string;
}

/** Round translucent arrow that fills on hover (original `.arrows button`, 0.5s). */
export function CarouselArrow({
  direction,
  onClick,
  label,
  tone = "light",
  className,
}: ArrowProps) {
  const Icon = direction === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-full border transition-[background-color,color,border-color,transform] duration-500 motion-safe:active:scale-95",
        tone === "light"
          ? "border-white/40 bg-white/15 text-white backdrop-blur-sm hover:border-gold-500 hover:bg-gold-500 hover:text-green-950"
          : "border-green-700 bg-green-700 text-white hover:border-green-900 hover:bg-green-900",
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-5" />
    </button>
  );
}

interface DotsProps {
  count: number;
  selected: number;
  onSelect: (index: number) => void;
  /** Used in each dot's label: "Go to {itemLabel} 2". */
  itemLabel: string;
  tone?: Tone;
  className?: string;
}

/** Dots with the active one widened into a gold pill. Each dot has a 44px tap target. */
export function CarouselDots({
  count,
  selected,
  onSelect,
  itemLabel,
  tone = "dark",
  className,
}: DotsProps) {
  if (count < 2) return null;
  return (
    <div className={cn("flex items-center justify-center", className)}>
      {Array.from({ length: count }, (_, i) => {
        const active = i === selected;
        return (
          <button
            key={i}
            type="button"
            onClick={() => onSelect(i)}
            aria-label={`Go to ${itemLabel} ${i + 1}`}
            aria-current={active ? "true" : undefined}
            className="group grid h-11 min-w-6 place-items-center px-1"
          >
            <span
              aria-hidden="true"
              className={cn(
                // Width snaps (never animated, §6.0); only the colour transitions.
                "block h-2.5 rounded-full transition-colors duration-300",
                active
                  ? "w-7 bg-gold-500"
                  : cn(
                      "w-2.5",
                      tone === "light" ? "bg-white/70" : "bg-green-900/25",
                      "group-hover:bg-gold-600",
                    ),
              )}
            />
          </button>
        );
      })}
    </div>
  );
}

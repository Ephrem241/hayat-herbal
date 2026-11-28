import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "gold" | "green" | "cream";

const tones: Record<BadgeTone, string> = {
  gold: "bg-gold-500 text-green-950",
  green: "bg-green-700 text-white",
  cream: "bg-cream-200 text-green-900",
};

export function Badge({
  children,
  tone = "gold",
  className,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

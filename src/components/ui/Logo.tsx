import Link from "next/link";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

/** Two-leaf brand mark (recreated as SVG). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <path
        d="M23 43C10.5 39.5 4.5 27.5 7.5 9.5c12.5 3.5 18.5 15 15.5 33.5Z"
        fill="var(--color-leaf)"
      />
      <path
        d="M25 43c1-17 8.5-28.5 18-33.5 2.5 18-4.5 30.5-18 33.5Z"
        fill="var(--color-green-500)"
      />
      <path
        d="M24 44c-1.5-9-5-18-12.5-27M25 44c2-9 6.5-18 14-25"
        stroke="var(--color-green-900)"
        strokeOpacity="0.35"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface LogoProps {
  /** light = for dark backgrounds (header/footer), dark = for cream backgrounds. */
  tone?: "light" | "dark";
  size?: "md" | "lg";
  className?: string;
  /** Render as a home link (default) or plain block. */
  link?: boolean;
}

export function Logo({ tone = "light", size = "md", className, link = true }: LogoProps) {
  const content = (
    <>
      <LogoMark className={cn("shrink-0", size === "lg" ? "size-14" : "size-10 md:size-11")} />
      <span className="flex flex-col leading-none whitespace-nowrap">
        <span
          className={cn(
            "font-serif font-semibold tracking-tight",
            size === "lg" ? "text-3xl md:text-4xl" : "text-xl md:text-2xl",
            tone === "light" ? "text-white" : "text-green-900",
          )}
        >
          {site.name}
        </span>
        <span
          className={cn(
            "mt-1 font-medium",
            size === "lg" ? "text-sm" : "text-[0.7rem] md:text-xs",
            tone === "light" ? "text-cream-200" : "text-muted",
          )}
        >
          {site.company}
        </span>
      </span>
    </>
  );

  const classes = cn("inline-flex items-center gap-2.5", className);

  return link ? (
    <Link href="/" className={classes} aria-label={`${site.name} home`}>
      {content}
    </Link>
  ) : (
    <span className={classes}>{content}</span>
  );
}

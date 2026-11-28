import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { externalLinkProps } from "@/lib/whatsapp";

export type ButtonVariant = "primary" | "outline" | "outline-gold" | "green";
export type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  // Gold always carries dark text for AA contrast.
  primary: "bg-gold-500 text-green-950 hover:bg-gold-600 shadow-card",
  outline: "border border-white/80 text-white hover:bg-white hover:text-green-950",
  "outline-gold": "border-2 border-gold-500 text-white hover:bg-gold-500 hover:text-green-950",
  green: "bg-green-700 text-white hover:bg-green-800 shadow-card",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-11 px-4 text-sm",
  md: "min-h-11 px-6 text-sm md:text-base",
  lg: "min-h-12 px-7 text-base",
};

/** Hover lift 1.03 / tap 0.97 / arrow nudge 4px (§6.9), done in CSS so it works in Server Components. */
export const buttonClasses = (variant: ButtonVariant = "primary", size: ButtonSize = "md") =>
  cn(
    "group inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap",
    "transition-[background-color,color,transform,box-shadow] duration-200",
    "motion-safe:hover:scale-[1.03] motion-safe:active:scale-[0.97]",
    variants[variant],
    sizes[size],
  );

export function ButtonArrow() {
  return (
    <ArrowRight
      aria-hidden="true"
      className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
    />
  );
}

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
  /** Opens in a new tab with rel="noopener noreferrer". */
  external?: boolean;
  icon?: ReactNode;
  className?: string;
  "aria-label"?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  external = false,
  icon,
  className,
  ...rest
}: ButtonLinkProps) {
  const classes = cn(buttonClasses(variant, size), className);
  const inner = (
    <>
      {icon}
      {children}
      {arrow && <ButtonArrow />}
    </>
  );

  if (external) {
    return (
      <a href={href} className={classes} {...externalLinkProps} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {inner}
    </Link>
  );
}

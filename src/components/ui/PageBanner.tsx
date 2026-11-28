import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface Crumb {
  href?: string;
  label: string;
}

interface PageBannerProps {
  title: string;
  eyebrow?: string;
  description?: string;
  image: { src: string; alt: string };
  crumbs?: Crumb[];
}

/**
 * Dark full-bleed page header (original `.headerimg`) with a slow Ken Burns zoom (§6.9).
 * The title is painted on first load so it never delays LCP; only the background moves.
 */
export function PageBanner({ title, eyebrow, description, image, crumbs }: PageBannerProps) {
  return (
    <section className="relative isolate overflow-hidden bg-green-950 text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10 motion-safe:animate-ken-burns">
        <Image
          src={image.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-green-950/90 via-green-900/70 to-green-950/95"
      />

      <div className="container-site pt-32 pb-14 md:pt-40 md:pb-20">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-cream-200">
              {crumbs.map((crumb, i) => (
                <li key={crumb.label} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight aria-hidden="true" className="size-3.5 text-gold-500" />}
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-gold-500">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-white">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && (
          <p className="text-sm font-semibold tracking-[0.2em] text-gold-500 uppercase">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-2 max-w-3xl text-4xl font-bold text-balance md:text-6xl">{title}</h1>
        <span aria-hidden="true" className="mt-5 block h-1 w-20 rounded-full bg-gold-500" />
        {description && (
          <p className="mt-5 max-w-2xl text-base text-cream-100 md:text-lg">{description}</p>
        )}
      </div>
    </section>
  );
}

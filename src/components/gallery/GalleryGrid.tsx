"use client";

import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import type { GalleryItem } from "@/data/gallery";
import { cn } from "@/lib/utils";

interface GalleryGridProps {
  items: GalleryItem[];
  onOpen: (id: string) => void;
  className?: string;
}

/** Masonry grid (CSS columns). Each tile opens the lightbox; captions show on hover and focus. */
export function GalleryGrid({ items, onOpen, className }: GalleryGridProps) {
  return (
    <ul className={cn("columns-1 gap-5 sm:columns-2 lg:columns-3", className)}>
      {items.map((item) => (
        <Reveal key={item.id} as="li" className="mb-5 break-inside-avoid">
          <button
            type="button"
            onClick={() => onOpen(item.id)}
            aria-label={`Enlarge: ${item.title}`}
            className="group relative block w-full overflow-hidden rounded-xl bg-cream-200 shadow-card transition-[box-shadow,translate] duration-200 hover:-translate-y-1.25 hover:shadow-card-hover"
          >
            <Image
              src={item.image}
              alt={item.alt}
              placeholder="blur"
              sizes="(min-width: 1024px) 26rem, (min-width: 640px) 50vw, 100vw"
              className="h-auto w-full transition-transform duration-600 ease-out group-hover:scale-105 group-focus-visible:scale-105"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-end bg-linear-to-t from-green-950/85 via-green-950/20 to-transparent p-4 text-left opacity-100 transition-opacity duration-300 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:opacity-100"
            >
              <span className="flex w-full items-center justify-between gap-3">
                <span className="text-sm font-medium text-white">{item.title}</span>
                <ZoomIn className="size-5 shrink-0 text-gold-500" />
              </span>
            </span>
          </button>
        </Reveal>
      ))}
    </ul>
  );
}

"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { GalleryGroup, GalleryItem, galleryPage } from "@/data/gallery";
import { GalleryGrid } from "./GalleryGrid";

/** Split into their own chunks (§6.10). The ring is still server-rendered, so no layout shift. */
const Gallery3DCarousel = dynamic(() =>
  import("./Gallery3DCarousel").then((mod) => mod.Gallery3DCarousel),
);
const GalleryLightbox = dynamic(() => import("./GalleryLightbox"), { ssr: false });

const groupOrder: GalleryGroup[] = ["facility", "certificates"];

interface GalleryShowcaseProps {
  items: GalleryItem[];
  content: Pick<typeof galleryPage, "ring" | "groups">;
}

/** 3D ring + grouped masonry grids sharing one lightbox. */
export function GalleryShowcase({ items, content }: GalleryShowcaseProps) {
  const [openIndex, setOpenIndex] = useState(-1);

  const open = useCallback(
    (id: string) => setOpenIndex(items.findIndex((item) => item.id === id)),
    [items],
  );
  const close = useCallback(() => setOpenIndex(-1), []);

  return (
    <>
      <section
        aria-labelledby="gallery-ring-title"
        className="overflow-hidden bg-cream-100 section-y"
      >
        <div className="container-site">
          <SectionHeading id="gallery-ring-title" subtitle={content.ring.subtitle}>
            {content.ring.title}
          </SectionHeading>
          <Gallery3DCarousel items={items.filter((item) => item.ring)} onOpen={open} />
        </div>
      </section>

      {groupOrder.map((group, i) => {
        const groupItems = items.filter((item) => item.group === group);
        if (groupItems.length === 0) return null;
        const id = `gallery-${group}-title`;
        return (
          <section
            key={group}
            aria-labelledby={id}
            className={i % 2 === 0 ? "bg-cream-50 section-y" : "bg-cream-100 section-y"}
          >
            <div className="container-site">
              <SectionHeading id={id} subtitle={content.groups[group].subtitle}>
                {content.groups[group].title}
              </SectionHeading>
              <GalleryGrid items={groupItems} onOpen={open} />
            </div>
          </section>
        );
      })}

      {openIndex >= 0 && <GalleryLightbox items={items} index={openIndex} onClose={close} />}
    </>
  );
}

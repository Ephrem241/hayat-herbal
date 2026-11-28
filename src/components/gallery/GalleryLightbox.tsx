"use client";

import { getImageProps } from "next/image";
import { useMemo } from "react";
import Lightbox, { type SlideImage } from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import type { GalleryItem } from "@/data/gallery";

/** Optimised srcSet for a slide, so the lightbox never loads the multi-MB originals. */
function toSlide(item: GalleryItem): SlideImage {
  const { width, height } = item.image;
  const { props } = getImageProps({ src: item.image, alt: item.alt, sizes: "100vw" });
  const srcSet = (props.srcSet ?? "")
    .split(", ")
    .map((entry) => {
      const [src, w] = entry.split(" ");
      const w2 = Number.parseInt(w ?? "", 10);
      return { src, width: w2, height: Math.round((w2 * height) / width) };
    })
    .filter((s) => s.src && s.width > 0 && s.width <= width);

  return {
    src: props.src,
    alt: item.alt,
    width,
    height,
    srcSet,
    title: item.title,
  };
}

interface GalleryLightboxProps {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
}

/** Loaded with next/dynamic only when an image is opened (§6.10). */
export default function GalleryLightbox({ items, index, onClose }: GalleryLightboxProps) {
  const slides = useMemo(() => items.map(toSlide), [items]);

  return (
    <Lightbox
      open
      index={index}
      close={onClose}
      slides={slides}
      plugins={[Captions, Zoom]}
      captions={{ descriptionTextAlign: "center" }}
      zoom={{ maxZoomPixelRatio: 2 }}
      styles={{ container: { backgroundColor: "rgba(15, 46, 20, 0.96)" } }}
      labels={{ Close: "Close image viewer" }}
    />
  );
}

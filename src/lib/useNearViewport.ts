"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * `true` once the element comes within `rootMargin` of the viewport, and it stays `true`.
 * Used to mount heavy client widgets just before the visitor scrolls to them.
 */
export function useNearViewport(ref: RefObject<Element | null>, rootMargin = "800px 0px") {
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin, near]);

  return near;
}

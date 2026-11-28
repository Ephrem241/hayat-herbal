"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { Play, X } from "lucide-react";
import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { dur, ease } from "@/lib/motion";
import { useModal } from "@/lib/useModal";
import { cn } from "@/lib/utils";

interface VideoModalProps {
  src: string;
  title: string;
  className?: string;
}

const noopSubscribe = () => () => {};
/** True after hydration; keeps the portal out of the server HTML. */
const useIsClient = () =>
  useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

/** Pulsing play button that opens a fullscreen video overlay (original `.video-player`). */
export function VideoModal({ src, title, className }: VideoModalProps) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion() ?? false;
  const panelRef = useRef<HTMLDivElement>(null);
  const playRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useModal(panelRef, open, close, playRef);
  const isClient = useIsClient();

  return (
    <>
      <button
        ref={playRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className={cn(
          "group relative grid size-20 place-items-center rounded-full bg-gold-500 text-green-950 shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform duration-200 motion-safe:hover:scale-105 md:size-24",
          className,
        )}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-gold-500/70 motion-safe:animate-ping-slow"
        />
        <Play aria-hidden="true" className="relative ml-1 size-8 fill-current md:size-9" />
        <span className="sr-only">Play video: {title}</span>
      </button>

      {isClient &&
        createPortal(
          <AnimatePresence>
            {open && (
              <m.div
                key="video-modal"
                ref={panelRef}
                role="dialog"
                aria-modal="true"
                aria-label={title}
                className="fixed inset-0 z-[70] grid place-items-center bg-black/90 p-4 md:p-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0.15 : dur.fast }}
                onClick={(e) => e.target === e.currentTarget && close()}
              >
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close video"
                  className="absolute top-4 right-4 grid size-12 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-gold-500 hover:text-green-950"
                >
                  <X aria-hidden="true" className="size-6" />
                </button>
                <m.div
                  className="w-full max-w-5xl"
                  initial={reduce ? false : { scale: 0.9 }}
                  animate={{ scale: 1 }}
                  exit={reduce ? undefined : { scale: 0.9 }}
                  transition={{ duration: dur.base, ease }}
                >
                  {/* Unmounted on close, which also stops playback. */}
                  <video
                    src={src}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    className="aspect-video w-full rounded-xl bg-black shadow-2xl"
                  />
                </m.div>
              </m.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}

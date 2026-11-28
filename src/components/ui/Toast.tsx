"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { CheckCircle2, X, XCircle } from "lucide-react";
import { useEffect } from "react";
import { dur, ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface ToastMessage {
  id: number;
  tone: "success" | "error";
  text: string;
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
  dismissLabel: string;
  /** Auto-hide after this many ms. */
  duration?: number;
}

/** A single bottom-left toast (the WhatsApp button owns bottom-right). */
export function Toast({ toast, onDismiss, dismissLabel, duration = 7000 }: ToastProps) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(onDismiss, duration);
    return () => window.clearTimeout(t);
  }, [toast, onDismiss, duration]);

  const Icon = toast?.tone === "error" ? XCircle : CheckCircle2;

  return (
    // The live region stays mounted so screen readers announce new messages.
    <div
      aria-live={toast?.tone === "error" ? "assertive" : "polite"}
      role={toast?.tone === "error" ? "alert" : "status"}
      className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex justify-start md:inset-x-6 md:bottom-6"
    >
      <AnimatePresence>
        {toast && (
          <m.div
            key={toast.id}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: reduce ? 0.2 : dur.fast, ease }}
            className={cn(
              "pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl p-4 pr-3 text-sm shadow-card-hover",
              toast.tone === "error" ? "bg-[#7A1F1F] text-white" : "bg-green-900 text-white",
            )}
          >
            <Icon
              aria-hidden="true"
              className={cn(
                "mt-0.5 size-5 shrink-0",
                toast.tone === "error" ? "text-red-200" : "text-leaf",
              )}
            />
            <p className="flex-1">{toast.text}</p>
            <button
              type="button"
              onClick={onDismiss}
              aria-label={dismissLabel}
              className="-my-1 grid size-8 shrink-0 place-items-center rounded-full hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:outline-none"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

"use client";

import { m } from "motion/react";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { popSpring } from "@/lib/motion";
import { externalLinkProps } from "@/lib/whatsapp";

/** Floating WhatsApp button: springs in after 1.5s, soft pulse ring every 4s (§6.9). */
export function WhatsAppFab({ href }: { href: string }) {
  return (
    <m.a
      href={href}
      {...externalLinkProps}
      aria-label="Chat with Hayat Herbal on WhatsApp"
      className="fixed right-4 bottom-4 z-30 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(15,46,20,0.35)] md:right-6 md:bottom-6"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ ...popSpring, delay: 1.5 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[#25D366] motion-safe:animate-pulse-ring"
      />
      <WhatsAppIcon className="relative size-7" />
    </m.a>
  );
}

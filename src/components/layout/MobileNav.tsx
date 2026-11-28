"use client";

import Link from "next/link";
import { AnimatePresence, m, type Variants } from "motion/react";
import { X } from "lucide-react";
import { useRef } from "react";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { buttonClasses } from "@/components/ui/Button";
import { dur, ease, stagger } from "@/lib/motion";
import { useModal } from "@/lib/useModal";
import { cn } from "@/lib/utils";
import { externalLinkProps } from "@/lib/whatsapp";
import { isActive, type NavItem } from "./nav";

interface MobileNavProps {
  id: string;
  open: boolean;
  onClose: () => void;
  items: NavItem[];
  pathname: string | null;
  whatsappHref: string;
}

const linkVariant: Variants = {
  hidden: { opacity: 0, x: 24 },
  show: { opacity: 1, x: 0, transition: { duration: dur.fast, ease } },
};

/** Slide-in drawer from the right with a dimmed backdrop; links stagger in (§6.3). */
export function MobileNav({ id, open, onClose, items, pathname, whatsappHref }: MobileNavProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  useModal(panelRef, open, onClose);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <m.div
            aria-hidden="true"
            className="absolute inset-0 bg-green-950/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: dur.fast }}
            onClick={onClose}
          />
          <m.div
            ref={panelRef}
            id={id}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="absolute inset-y-0 right-0 flex w-[min(22rem,88vw)] flex-col bg-green-900 text-white shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: dur.base, ease }}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <Logo />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="grid size-11 place-items-center rounded-full transition-colors hover:bg-white/10"
              >
                <X className="size-6" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-4">
              <m.ul
                className="space-y-1"
                variants={stagger(0.06, 0.15)}
                initial="hidden"
                animate="show"
              >
                {items.map((item) => (
                  <m.li key={item.href} variants={linkVariant}>
                    <DrawerLink
                      href={item.href}
                      active={isActive(pathname, item.href) && !item.children}
                      onClick={onClose}
                      className="text-lg"
                    >
                      {item.label}
                    </DrawerLink>
                    {item.children && (
                      <ul className="mt-1 mb-2 ml-4 space-y-0.5 border-l border-white/15 pl-3">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <DrawerLink
                              href={child.href}
                              active={isActive(pathname, child.href)}
                              onClick={onClose}
                              className="text-[0.95rem] text-cream-100"
                            >
                              {child.label}
                            </DrawerLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </m.li>
                ))}
              </m.ul>
            </nav>

            <div className="border-t border-white/10 p-5">
              <a
                href={whatsappHref}
                {...externalLinkProps}
                className={cn(buttonClasses("primary", "lg"), "w-full")}
              >
                <WhatsAppIcon className="size-5" />
                Chat on WhatsApp
              </a>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function DrawerLink({
  href,
  active,
  onClick,
  className,
  children,
}: {
  href: string;
  active: boolean;
  onClick: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex min-h-11 items-center rounded-full px-4 font-medium transition-colors",
        active ? "bg-gold-500 text-green-950" : "hover:bg-white/10 hover:text-gold-500",
        className,
        active && "text-green-950",
      )}
    >
      {children}
    </Link>
  );
}

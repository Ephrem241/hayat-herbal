"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, useMotionValueEvent, useScroll } from "motion/react";
import { ChevronDown, Menu } from "lucide-react";
import { useCallback, useId, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { buttonClasses } from "@/components/ui/Button";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { externalLinkProps } from "@/lib/whatsapp";
import { MobileNav } from "./MobileNav";
import { isActive, overlayRoutes, type NavItem } from "./nav";

export interface HeaderProps {
  items: NavItem[];
  whatsappHref: string;
}

const SCROLL_SOLID = 50;
const SCROLL_HIDE = 200;

/** Reads the pathname; wrapped in <Suspense> by the layout with <HeaderShell pathname={null}> as fallback. */
export function Header(props: HeaderProps) {
  const pathname = usePathname();
  return <HeaderShell {...props} pathname={pathname} />;
}

export function HeaderShell({
  items,
  whatsappHref,
  pathname,
}: HeaderProps & { pathname: string | null }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { scrollY } = useScroll();

  // §6.3: solid past 50px; on mobile, hide on scroll down and reveal on scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > SCROLL_SOLID);
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    setHidden(mobile && y > SCROLL_HIDE && y > prev);
  });

  const overlay = pathname !== null && overlayRoutes.includes(pathname);
  const solid = scrolled || !overlay;
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,padding,transform] duration-500",
          solid
            ? "bg-green-900/95 py-2 shadow-[0_6px_24px_rgba(15,46,20,0.35)] backdrop-blur-md"
            : "bg-transparent py-3 md:py-4",
          hidden && !drawerOpen && "-translate-y-full",
        )}
      >
        <div className="container-site flex items-center justify-between gap-4">
          <Logo />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {items.map((item) => (
                <li key={item.href}>
                  {item.children ? (
                    <NavDropdown item={item} pathname={pathname} />
                  ) : (
                    <NavLink href={item.href} active={isActive(pathname, item.href)}>
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsappHref}
              {...externalLinkProps}
              className={cn(buttonClasses("outline-gold", "sm"), "max-sm:hidden")}
            >
              <WhatsAppIcon className="size-5 text-leaf group-hover:text-green-950" />
              Chat on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav"
              className="grid size-11 place-items-center rounded-full text-white transition-colors hover:bg-white/10 lg:hidden"
            >
              <Menu className="size-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Pages without a dark hero start below the fixed header. */}
      {!overlay && <div aria-hidden="true" className="h-[68px] md:h-[76px]" />}

      <MobileNav
        id="mobile-nav"
        open={drawerOpen}
        onClose={closeDrawer}
        items={items}
        pathname={pathname}
        whatsappHref={whatsappHref}
      />
    </>
  );
}

function NavLink({
  href,
  active,
  children,
  onClick,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "inline-flex min-h-11 items-center rounded-full px-4 text-[0.95rem] font-medium transition-colors duration-300",
        active ? "bg-gold-500 text-green-950" : "text-white hover:bg-white/10 hover:text-gold-500",
      )}
    >
      {children}
    </Link>
  );
}

/** Products ▾ — opens on hover (pointer) and on click / Enter / Space (touch, keyboard). Esc closes. */
function NavDropdown({ item, pathname }: { item: NavItem; pathname: string | null }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const lastPointer = useRef<string>("");
  const active = isActive(pathname, item.href);
  const close = () => setOpen(false);

  return (
    <div
      className="relative"
      // Hover only for real mice; touch "hover" would fight the tap toggle.
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && close()}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          close();
          toggleRef.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) close();
      }}
    >
      <div
        className={cn(
          "flex items-center rounded-full transition-colors duration-300",
          active ? "bg-gold-500 text-green-950" : "text-white hover:bg-white/10",
        )}
      >
        <Link
          href={item.href}
          onClick={close}
          aria-current={active ? "page" : undefined}
          className={cn(
            "inline-flex min-h-11 items-center pr-1 pl-4 text-[0.95rem] font-medium",
            !active && "hover:text-gold-500",
          )}
        >
          {item.label}
        </Link>
        <button
          ref={toggleRef}
          type="button"
          onPointerDown={(e) => (lastPointer.current = e.pointerType)}
          // A mouse click lands after hover already opened the menu, so keep it open;
          // touch, pen and keyboard (Enter/Space) toggle.
          onClick={() => {
            if (lastPointer.current === "mouse") setOpen(true);
            else setOpen((o) => !o);
            lastPointer.current = "";
          }}
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={`${item.label} menu`}
          className="grid min-h-11 place-items-center rounded-full pr-3 pl-1"
        >
          <ChevronDown
            aria-hidden="true"
            className={cn("size-4 transition-transform duration-200", open && "rotate-180")}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <m.ul
            id={menuId}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease }}
            className="absolute top-full left-1/2 mt-2 w-60 -translate-x-1/2 overflow-hidden rounded-2xl border border-white/10 bg-green-900 py-2 shadow-[0_16px_40px_rgba(15,46,20,0.4)]"
          >
            {item.children?.map((child) => {
              const childActive = isActive(pathname, child.href);
              return (
                <li key={child.href}>
                  <Link
                    href={child.href}
                    onClick={close}
                    aria-current={childActive ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center px-5 text-sm transition-colors",
                      childActive
                        ? "font-semibold text-gold-500"
                        : "text-cream-100 hover:bg-white/5 hover:text-gold-500",
                    )}
                  >
                    {child.label}
                  </Link>
                </li>
              );
            })}
          </m.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

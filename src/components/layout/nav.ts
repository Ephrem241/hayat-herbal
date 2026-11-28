export interface NavChild {
  href: string;
  label: string;
}

export interface NavItem {
  href: string;
  label: string;
  children?: NavChild[];
}

/** Active when on the route itself or one of its sub-routes ("/" only matches exactly). */
export const isActive = (pathname: string | null, href: string) =>
  pathname !== null &&
  (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

/** Routes whose first section is a dark full-bleed banner, so the header can sit on top transparently. */
export const overlayRoutes = ["/"];

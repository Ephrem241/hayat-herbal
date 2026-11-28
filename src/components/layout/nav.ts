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

/** Routes (and their sub-routes) whose first section is a dark full-bleed banner. */
const overlayRoutes = ["/", "/products", "/about", "/gallery", "/contact"];

/** True when the header can sit transparently on top of the page's first section. */
export const isOverlayRoute = (pathname: string | null) =>
  overlayRoutes.some((href) => isActive(pathname, href));

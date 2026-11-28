/** Join class names, dropping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hayat-herbals.com";

/** "+251 972 585 858" → "tel:+251972585858" */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

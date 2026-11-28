import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header, HeaderShell } from "@/components/layout/Header";
import type { NavItem } from "@/components/layout/nav";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { categories } from "@/data/products";
import { navLinks, site } from "@/data/site";
import { baseOpenGraph } from "@/lib/seo";
import { siteUrl } from "@/lib/utils";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

// Only below-the-fold headings use it, so it is not preloaded and stays off the LCP path.
const playfairItalic = Playfair_Display({
  variable: "--font-playfair-italic",
  subsets: ["latin"],
  weight: ["600"],
  style: "italic",
  display: "swap",
  preload: false,
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Hayat Herbal | Pure Ethiopian Black Cumin Oil & Herbal Products",
    template: "%s | Hayat Herbal",
  },
  description: site.description,
  applicationName: site.name,
  openGraph: { ...baseOpenGraph, url: siteUrl },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#143D1A",
};

const navItems: NavItem[] = navLinks.map((link) => ({
  href: link.href,
  label: link.label,
  children:
    "dropdown" in link && link.dropdown
      ? categories.map((c) => ({ href: `/products/${c.slug}`, label: c.name }))
      : undefined,
}));

const whatsappHref = buildWhatsAppLink();

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${playfair.variable} ${playfairItalic.variable} ${poppins.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-gold-500 px-4 py-2 font-semibold text-green-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Suspense
            fallback={<HeaderShell items={navItems} whatsappHref={whatsappHref} pathname={null} />}
          >
            <Header items={navItems} whatsappHref={whatsappHref} />
          </Suspense>
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppFab href={whatsappHref} />
        </MotionProvider>
      </body>
    </html>
  );
}

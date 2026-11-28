import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { site } from "@/data/site";
import { siteUrl } from "@/lib/utils";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  display: "swap",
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
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: siteUrl,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#143D1A",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <MotionProvider>
          {/* TODO(next step): <Header /> */}
          <main id="main" className="flex-1">
            {children}
          </main>
          {/* TODO(next step): <Footer /> <WhatsAppFab /> */}
        </MotionProvider>
      </body>
    </html>
  );
}

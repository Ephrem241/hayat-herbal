import { site } from "./site";

export type ValueIcon = "leaf" | "droplet" | "map-pin" | "hand-coins";

export interface ValueItem {
  title: (typeof site.values)[number];
  text: string;
  icon: ValueIcon;
}

export const aboutPage = {
  title: "About Us",
  eyebrow: site.company,
  intro: site.tagline,
  metaDescription:
    "Hayat Cosmo Industry PLC makes 100% natural herbal oils, essential oils, hair oils and handmade herbal soaps in Addis Ababa, Ethiopia.",
  banner: { src: "/images/brand/leaf-background.jpg", alt: "" },

  story: {
    eyebrow: "Our Story",
    title: "Beauty and health from nature's gift",
    image: {
      src: "/images/gallery/factory-2.webp",
      alt: "Stainless-steel steam distillation unit used to extract essential oils at the Hayat facility",
    },
  },

  values: {
    title: "What We Stand For",
    items: [
      {
        title: "Natural",
        text: "100% natural and pure, with no preservatives, additives or artificial flavor.",
        icon: "leaf",
      },
      {
        title: "Cold-pressed",
        text: "Our black cumin oil is pressed from 99% cleaned seed by mechanical means only.",
        icon: "droplet",
      },
      {
        title: "Ethiopian-sourced",
        text: "Made in Addis Ababa from carefully selected Ethiopian herbs and seeds.",
        icon: "map-pin",
      },
      {
        title: "Affordable",
        text: "Reliable, affordable beauty and wellness care straight from nature.",
        icon: "hand-coins",
      },
    ] satisfies ValueItem[],
  },

  video: {
    eyebrow: "Watch",
    title: "Get to know Hayat Herbal",
    text: "A short introduction to Hayat Cosmo Industry and the products we make.",
    poster: {
      src: "/images/gallery/factory-3.webp",
      alt: "The Hayat production floor with mixing tanks, a filling table and the finished goods store",
    },
    /** Set to undefined to hide the play button when there is no video. */
    file: {
      src: "/video/hayat-intro.mp4",
      title: "Hayat Herbal introduction video",
    } as { src: string; title: string } | undefined,
  },

  agent: {
    title: "Become an Agent, Distributor or Reseller",
    text: "Interested in selling Hayat Herbal products? Message us on WhatsApp or send an inquiry and our team will get back to you.",
    whatsappLabel: "Chat on WhatsApp",
    formLabel: "Send an Inquiry",
    formHref: "/contact?inquiry=agent",
  },
};

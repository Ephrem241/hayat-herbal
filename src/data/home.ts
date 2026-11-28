import type { Category } from "./products";

export interface OfferCard {
  title: string;
  points: string[];
  image: { src: string; alt: string };
  href: string;
}

/** "What We Offer" cards (mockup order). */
export const offers: OfferCard[] = [
  {
    title: "Hayat Black Cumin Oil",
    points: [
      "1st Grade Ethiopian Black Cumin",
      "Cold Pressed",
      "No Preservatives",
      "100% Natural & Pure",
    ],
    image: { src: "/images/hero/black-cumin.webp", alt: "Bottle of Hayat Black Cumin Oil" },
    href: "/products/black-cumin",
  },
  {
    title: "Eucalyptus Essential Oil",
    points: ["Respiratory Relief", "Immune Boost", "Mental Clarity"],
    image: { src: "/images/hero/eucalyptus.webp", alt: "Hakeem Eucalyptus Essential Oil bottle" },
    href: "/products/essential-oils",
  },
  {
    title: "Organic Hair and Skin Care",
    points: ["Rosemary, Carrot, Aloe Vera Oils", "Herbal Soaps & More"],
    image: {
      src: "/images/hero/hair-oils.webp",
      alt: "Hayat clove, red onion and myrtus hair oils",
    },
    href: "/products/hair-oils",
  },
];

/** Categories shown as large image cards on the home page. */
export const featuredCategories: Category[] = ["hair-oils", "soaps", "hakeem"];

export const aboutTeaser = {
  eyebrow: "About Hayat Cosmo",
  title: "Exposing Nature's Gift to the Community",
  image: {
    // TODO: confirm with client — swap for lifestyle photos (highlands, woman in traditional dress) when available
    src: "/images/gallery/factory-processing-room.webp",
    alt: "Stainless-steel mixing tanks and freshly filled hair oil bottles in the Hayat processing room",
  },
  /** Set to undefined to hide the play button when there is no video. */
  video: {
    src: "/video/hayat-intro.mp4",
    title: "Hayat Herbal introduction video",
  } as { src: string; title: string } | undefined,
  /** srLabel completes the link text for screen readers (visible text stays as in the mockup). */
  cta: { label: "Learn More", srLabel: " about Hayat Cosmo", href: "/about" },
};

export const homeHeadings = {
  offers: "What We Offer",
  categories: "Our Product Categories",
  products: {
    title: "Our Products",
    subtitle: "Hover or tap a product to see details and order on WhatsApp.",
  },
  testimonials: "What Our Customers Say",
};

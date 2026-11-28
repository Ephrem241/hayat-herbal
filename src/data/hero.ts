export interface HeroSlide {
  id: string;
  eyebrow: string;
  /** Title split so the accent word can be coloured gold. */
  title: { before: string; accent: string; after: string };
  subtitle: string;
  points: string[];
  image: { src: string; alt: string };
  cta: { label: string; href: string };
}

export const trustBadges = ["100% Natural", "No Additives", "Safe & Trusted"] as const;

// The mockup shows 3 dots; 4 slides per AGENTS.md §7. Drop "hakeem-essential-oils" if the client prefers 3.
export const heroSlides: HeroSlide[] = [
  {
    id: "black-cumin",
    eyebrow: "Black Cumin Oil",
    title: { before: "Exposing ", accent: "Nature's", after: " Gift to the Community" },
    subtitle: "100% Natural & Pure Ethiopian Herbal Oils, Essential Oils & Artisanal Soaps",
    points: [
      "1st Grade Ethiopian Black Cumin Oil",
      "Cold Pressed",
      "Obtained from 99% cleaned seed by mechanical means only",
      "No preservatives, no additives, no artificial flavor",
      "100% Natural & Pure",
    ],
    image: {
      src: "/images/hero/black-cumin.webp",
      alt: "Bottle of Hayat Black Cumin Oil with black cumin seeds",
    },
    cta: { label: "Explore Our Products", href: "/products" },
  },
  {
    id: "hair-oils",
    eyebrow: "Herbal Hair Oils",
    title: {
      before: "Maintain the Strength of Your Hair with ",
      accent: "Hayat",
      after: " Hair Oil",
    },
    subtitle: "Hair and skin care made from natural ingredients.",
    points: ["Rosemary", "Carrot", "Aloe Vera", "Avocado", "& more"],
    image: { src: "/images/hero/hair-oils.webp", alt: "Range of Hayat herbal hair oil bottles" },
    cta: { label: "Explore Hair Oils", href: "/products/hair-oils" },
  },
  {
    id: "hakeem-essential-oils",
    eyebrow: "Hakeem Essential Oils",
    title: { before: "Organic Essential Oils from ", accent: "Nature", after: "" },
    subtitle:
      "Organic essential oils that use the therapeutic properties of plants to promote healing and well-being.",
    points: ["Eucalyptus", "Lemongrass", "Rosemary", "& more"],
    image: { src: "/images/hero/eucalyptus.webp", alt: "Hayat Eucalyptus Essential Oil bottle" },
    cta: { label: "Explore Essential Oils", href: "/products/essential-oils" },
  },
  {
    id: "soaps",
    eyebrow: "Hayat Herbal Soaps",
    title: { before: "Handmade ", accent: "Herbal", after: " Soaps for Natural Skin Care" },
    subtitle:
      "Herbal skin care made with plant-based ingredients for a cleanse that respects the skin's natural balance.",
    points: ["Garlic", "Turmeric", "Adey Abeba", "Myrrh Resin", "& more"],
    image: { src: "/images/hero/soaps.webp", alt: "Assortment of Hayat handmade herbal soaps" },
    cta: { label: "Explore Herbal Soaps", href: "/products/soaps" },
  },
];

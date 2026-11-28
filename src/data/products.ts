export type Category = "black-cumin" | "hair-oils" | "soaps" | "hakeem" | "essential-oils";

export interface Product {
  slug: string;
  name: string;
  category: Category;
  short: string;
  image: string;
  price?: number;
  featured?: boolean;
}

export interface CategoryInfo {
  slug: Category;
  /** Long name used in nav, headings and banners. */
  name: string;
  /** Short name used on filter tabs. */
  tab: string;
  blurb: string;
  image: string;
}

export const categories: CategoryInfo[] = [
  {
    slug: "black-cumin",
    name: "Black Cumin Oil",
    tab: "Black Cumin",
    blurb: "1st grade Ethiopian black cumin oil, cold pressed and 100% natural.",
    image: "/images/categories/black-cumin.jpg",
  },
  {
    slug: "hair-oils",
    name: "Herbal Hair Oils",
    tab: "Hair Oils",
    blurb: "Maintain the strength of your hair with Hayat hair oil.",
    image: "/images/categories/hair-oils.jpg",
  },
  {
    slug: "soaps",
    name: "Herbal Soaps",
    tab: "Soaps",
    blurb: "Plant-based soaps for a cleanse that respects the skin's natural balance.",
    image: "/images/categories/soaps.jpg",
  },
  {
    slug: "hakeem",
    name: "Hakeem Products",
    tab: "Hakeem",
    blurb: "Nourishing Hakeem hair oils made from natural ingredients.",
    image: "/images/categories/hakeem.jpg",
  },
  {
    slug: "essential-oils",
    name: "Essential Oils",
    tab: "Essential Oils",
    blurb: "Organic essential oils that use the therapeutic properties of plants.",
    image: "/images/categories/essential-oils.jpg",
  },
];

const img = (cat: Category, slug: string) => `/images/products/${cat}/${slug}.jpg`;

export const products: Product[] = [
  // Black Cumin
  {
    slug: "hayat-black-cumin-oil",
    name: "Hayat Black Cumin Oil",
    category: "black-cumin",
    featured: true,
    short:
      "1st grade Ethiopian black cumin, cold pressed from 99% clean seed by mechanical pressing. No preservatives, additives or artificial flavor. 100% natural and pure.",
    image: img("black-cumin", "hayat-black-cumin-oil"),
  },

  // Herbal Hair Oils
  {
    slug: "red-onion-hair-oil",
    name: "Red Onion Hair Oil",
    category: "hair-oils",
    short:
      "Helps promote hair growth, strengthens follicles, reduces dandruff and adds shine by nourishing the scalp with its rich sulfur content and antioxidants.",
    image: img("hair-oils", "red-onion-hair-oil"),
  },
  {
    slug: "carrot-hair-oil",
    name: "Carrot Hair Oil",
    category: "hair-oils",
    short:
      "Nourishes the scalp, promotes hair growth, strengthens strands and adds natural shine thanks to its rich vitamin A and antioxidant content.",
    image: img("hair-oils", "carrot-hair-oil"),
  },
  {
    slug: "black-cumin-hair-oil",
    name: "Black Cumin Hair Oil",
    category: "hair-oils",
    short:
      "Helps nourish the scalp, strengthen hair roots, reduce hair loss and promote healthy, shiny hair with its anti-inflammatory, antioxidant and moisturizing properties.",
    image: img("hair-oils", "black-cumin-hair-oil"),
  },
  {
    slug: "myrtus-cumin-hair-oil",
    name: "Myrtus Cumin Hair Oil",
    category: "hair-oils",
    short:
      "Helps stimulate scalp circulation, reduce dandruff, promote healthy hair growth and improve hair texture with its antimicrobial and nourishing properties.",
    image: img("hair-oils", "myrtus-cumin-hair-oil"),
  },
  {
    slug: "avocado-hair-oil",
    name: "Avocado Hair Oil",
    category: "hair-oils",
    short:
      "Nourishes and revitalizes the scalp and hair, promoting growth, reducing dandruff and improving overall hair health.",
    image: img("hair-oils", "avocado-hair-oil"),
  },
  {
    slug: "clove-hair-oil",
    name: "Clove Hair Oil",
    category: "hair-oils",
    short:
      "Promotes a healthy scalp, stimulates hair growth and adds shine, and may help reduce hair loss.",
    image: img("hair-oils", "clove-hair-oil"),
  },

  // Herbal Soaps
  {
    slug: "sulfur-soap",
    name: "Sulfur Soap",
    category: "soaps",
    short:
      "Stimulates scalp circulation, promotes healthy hair growth, reduces dandruff and strengthens follicles.",
    image: img("soaps", "sulfur-soap"),
  },
  {
    slug: "myrrh-resin-soap",
    name: "Myrrh Resin Soap",
    category: "soaps",
    short:
      "Cleanses and revitalizes skin. Anti-inflammatory and antioxidant properties soothe irritation and support a healthy, glowing complexion.",
    image: img("soaps", "myrrh-resin-soap"),
  },
  {
    slug: "turmeric-soap",
    name: "Turmeric Soap",
    category: "soaps",
    short: "Gently cleanses and nourishes, helps brighten the complexion and reduce acne.",
    image: img("soaps", "turmeric-soap"),
  },
  {
    slug: "black-cumin-soap",
    name: "Black Cumin Soap",
    category: "soaps",
    short: "Gently cleanses and nourishes skin, leaving it soft, smooth and healthy.",
    image: img("soaps", "black-cumin-soap"),
  },
  {
    slug: "adey-abeba-soap",
    name: "Adey Abeba Soap",
    category: "soaps",
    short:
      "Gently cleanses and nourishes, providing hydration and protection with plant-based ingredients.",
    image: img("soaps", "adey-abeba-soap"),
  },
  {
    slug: "garlic-soap",
    name: "Garlic Soap",
    category: "soaps",
    short:
      "Helps cleanse and detoxify skin. Antimicrobial and anti-inflammatory benefits help combat acne for a clearer complexion.",
    image: img("soaps", "garlic-soap"),
  },

  // Hakeem Products
  {
    slug: "argan-hair-oil",
    name: "Argan Hair Oil",
    category: "hakeem",
    short:
      "Deeply moisturizes and nourishes hair, repairs damage, reduces frizz and enhances shine.",
    image: img("hakeem", "argan-hair-oil"),
  },
  {
    slug: "garlic-hair-oil",
    name: "Garlic Hair Oil",
    category: "hakeem",
    short: "Helps strengthen hair, promote growth, reduce dandruff and improve scalp health.",
    image: img("hakeem", "garlic-hair-oil"),
  },
  {
    slug: "olive-hair-oil",
    name: "Olive Hair Oil",
    category: "hakeem",
    // TODO: confirm with client — the current site reuses the garlic oil text here
    short: "Nourishes and softens hair and scalp with natural olive oil.",
    image: img("hakeem", "olive-hair-oil"),
  },
  {
    slug: "rosemary-hair-oil",
    name: "Rosemary Hair Oil",
    category: "hakeem",
    short:
      "Helps slow premature hair loss and graying and prevent dandruff, leaving hair nourished and revitalized.",
    image: img("hakeem", "rosemary-hair-oil"),
  },
  {
    slug: "aloe-vera-hair-oil",
    name: "Aloe Vera Hair Oil",
    category: "hakeem",
    short:
      "Deeply nourishes the scalp, hydrates and strengthens strands, reduces dandruff and soothes irritation.",
    image: img("hakeem", "aloe-vera-hair-oil"),
  },

  // Essential Oils
  {
    slug: "eucalyptus-essential-oil",
    name: "Eucalyptus Essential Oil",
    category: "essential-oils",
    featured: true,
    short:
      "Steam distilled. Supports respiratory relief, immune boost, mental clarity, and focus, concentration and alertness. Soothes sore muscles.",
    image: img("essential-oils", "eucalyptus-essential-oil"),
  },
  {
    slug: "lemongrass-essential-oil",
    name: "Lemongrass Essential Oil",
    category: "essential-oils",
    // TODO: confirm with client — description needed
    short: "Pure lemongrass essential oil from Hayat Herbal.",
    // TODO: confirm with client — no product photo yet; generic Hakeem essential oil image
    image: "/images/categories/essential-oils.jpg",
  },
  {
    slug: "rosemary-essential-oil",
    name: "Rosemary Essential Oil",
    category: "essential-oils",
    // TODO: confirm with client — description needed
    short: "Pure rosemary essential oil from Hayat Herbal.",
    // TODO: confirm with client — no product photo yet; generic Hakeem essential oil image
    image: "/images/categories/essential-oils.jpg",
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

export const getProductsByCategory = (slug: Category) =>
  products.filter((p) => p.category === slug);

export const getProduct = (category: string, slug: string) =>
  products.find((p) => p.category === category && p.slug === slug);

export const formatPrice = (price?: number) =>
  price === undefined ? "Ask for price" : `${price.toLocaleString("en-US")} ETB`;

/** Copy for /products and the category pages. */
export const productsPage = {
  eyebrow: "100% Natural & Pure",
  title: "Our Products",
  intro:
    "Herbal oils, essential oils, hair oils and handmade herbal soaps, made in Ethiopia from carefully selected herbs.",
  banner: { src: "/images/brand/banner-background.jpg", alt: "" },
  allTab: "All",
  gridTitle: "Product list",
  cta: {
    title: "Can't find what you're looking for?",
    text: "Ask us about availability, prices or becoming an agent, distributor or reseller.",
    button: "Chat on WhatsApp",
  },
};

export const productHref = (p: Pick<Product, "category" | "slug">) =>
  `/products/${p.category}/${p.slug}`;

/** Copy for the product detail page. */
export const productDetailPage = {
  aboutTitle: "About this product",
  priceTitle: "Price",
  orderButton: "Order on WhatsApp",
  inquiryButton: "Send an inquiry",
  orderNote:
    "Orders and price questions are answered on WhatsApp, by phone or through the contact form.",
  highlights: ["100% natural", "Made in Ethiopia", "By Hayat Cosmo Industry PLC"],
  relatedTitle: "More from",
  backToCategory: "View all",
};

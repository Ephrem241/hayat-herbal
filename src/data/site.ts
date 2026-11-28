export const site = {
  name: "Hayat Herbal",
  company: "Hayat Cosmo Industry PLC",
  tagline: "Exposing Nature's Gift to the Community",
  description:
    "100% natural and pure Ethiopian herbal oils, essential oils, hair oils and handmade herbal soaps from Hayat Cosmo Industry PLC, Addis Ababa.",
  email: "hayatherbals544@gmail.com",
  phones: ["+251 972 585 858", "+251 952 686 868"],
  whatsapp: "251972585858", // TODO: confirm with client which number is on WhatsApp
  address: "18 Mazoriya, Kolfe Keraniyo, Addis Ababa, Ethiopia",
  streetAddress: "18 Mazoriya, Kolfe Keraniyo",
  city: "Addis Ababa",
  // TODO: confirm with client — "Since 2005" appears only in the mockup
  foundedYear: 2005,
  socials: {
    // TODO: confirm with client — real social URLs
    facebook: "",
    youtube: "",
    telegram: "",
    tiktok: "",
  },
  contactIntro:
    "Feel free to reach out through the contact form or use the contact details below. Your feedback, questions and suggestions matter to us as we work to provide quality products to the community.",
  about: [
    "Discover transformative herbal cosmetics and essential oils through our wide range of products. Our production method is designed to extract every essential drop from carefully selected herbs, bringing beauty and health from nature's gift.",
    "With a focus on innovation, recommended methods and customized packaging, our products offer reliable, affordable beauty and wellness care straight from nature.",
    "Whether you want to become our agent, distributor, reseller or customer, our range offers the right mix of care and shine.",
  ],
  values: ["Natural", "Cold-pressed", "Ethiopian-sourced", "Affordable"],
} as const;

export type SocialKey = keyof typeof site.socials;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products", dropdown: true },
  { href: "/contact", label: "Contact Us" },
] as const;

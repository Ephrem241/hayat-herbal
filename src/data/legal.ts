import { site } from "./site";

export interface LegalSection {
  heading: string;
  /** Each string is one paragraph. */
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalPage {
  title: string;
  metaDescription: string;
  intro: string;
  lastUpdated: string;
  sections: LegalSection[];
}

// TODO: confirm with client — both pages are placeholders and need review by the client
// (and ideally a lawyer) before launch.
const lastUpdated = "28 November 2026";

export const termsPage: LegalPage = {
  title: "Terms of Use",
  metaDescription: `The terms that apply when you use the ${site.name} website.`,
  intro: `These terms apply to your use of the ${site.name} website, run by ${site.company}. By using the site you agree to them.`,
  lastUpdated,
  sections: [
    {
      heading: "About this website",
      paragraphs: [
        `This website introduces ${site.company} and its natural herbal oils, essential oils, hair oils and herbal soaps. It is a product catalog only. No purchases are made on the website itself.`,
      ],
    },
    {
      heading: "Orders and prices",
      paragraphs: [
        "Orders and inquiries are handled through WhatsApp, phone or the contact form. A product shown on the website is not a promise that it is in stock.",
        "Where a price is not shown, please ask us. Prices, availability and delivery are confirmed with you directly before any order is final.",
      ],
    },
    {
      heading: "Product information",
      paragraphs: [
        "We describe our products as accurately as we can. Product descriptions are general information and are not medical advice. If you are pregnant, nursing, taking medication or have a health condition, talk to a doctor before use.",
        "Our products are for external or personal care use as shown on each label. Test a small amount on your skin first and stop using a product if irritation occurs. Keep products out of reach of children.",
      ],
    },
    {
      heading: "Agents, distributors and resellers",
      paragraphs: [
        "Becoming an agent, distributor or reseller is subject to a separate agreement with us. Sending an inquiry through this website does not create a business relationship.",
      ],
    },
    {
      heading: "Intellectual property",
      paragraphs: [
        `The ${site.name} name, logo, product photos and text on this website belong to ${site.company}. Please do not copy or reuse them without our written permission.`,
      ],
    },
    {
      heading: "Links to other services",
      paragraphs: [
        "The website links to services we do not control, such as WhatsApp, Google Maps and social media. Their own terms and privacy policies apply when you use them.",
      ],
    },
    {
      heading: "Limitation of liability",
      paragraphs: [
        "We work to keep the website accurate and available, but we cannot guarantee it is always free of errors or interruptions. To the extent the law allows, we are not responsible for losses that come from using the website.",
      ],
    },
    {
      heading: "Changes and governing law",
      paragraphs: [
        "We may update these terms from time to time. The date at the top shows the latest version. These terms are governed by the laws of the Federal Democratic Republic of Ethiopia.",
      ],
    },
  ],
};

export const privacyPage: LegalPage = {
  title: "Privacy Policy",
  metaDescription: `How ${site.name} collects and uses the information you share through this website.`,
  intro: `This policy explains what information ${site.company} collects through this website, why, and what choices you have.`,
  lastUpdated,
  sections: [
    {
      heading: "Information you give us",
      paragraphs: ["When you use the contact form we receive:"],
      bullets: [
        "Your name",
        "Your phone number",
        "The type of inquiry (consumer, agent, distributor or reseller)",
        "Your message",
      ],
    },
    {
      heading: "How we use it",
      paragraphs: [
        "We use this information only to reply to you, answer your questions and handle orders or partnership requests. We do not sell it or use it for advertising.",
      ],
    },
    {
      heading: "Services that process your information",
      bullets: [
        "Form messages are delivered to our email inbox by an email delivery service (Resend).",
        "The website is hosted on Vercel, which keeps standard technical logs such as IP address and browser type to run and protect the site.",
        "The map on the contact page is provided by Google Maps, which may set its own cookies when it loads.",
        "Chatting with us on WhatsApp is covered by WhatsApp's own privacy policy.",
      ],
    },
    {
      heading: "Cookies",
      paragraphs: [
        "This website does not use advertising or analytics cookies. Embedded third-party services, such as the Google map, may set their own.",
      ],
    },
    {
      heading: "How long we keep it",
      paragraphs: [
        "We keep messages only as long as we need them to deal with your inquiry and any order that follows, unless the law requires us to keep them longer.",
      ],
    },
    {
      heading: "Your choices",
      paragraphs: [
        `You can ask us to show, correct or delete the information you sent us. Email ${site.email} or call ${site.phones[0]}.`,
      ],
    },
    {
      heading: "Changes to this policy",
      paragraphs: [
        "We may update this policy from time to time. The date at the top shows the latest version.",
      ],
    },
  ],
};

export const notFoundPage = {
  code: "404",
  title: "Page not found",
  text: "The page you are looking for has moved or no longer exists. Try one of these instead:",
  links: [
    { href: "/", label: "Back to Home" },
    { href: "/products", label: "Browse Products" },
  ],
} as const;

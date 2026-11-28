import { site } from "@/data/site";

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello Hayat Herbal, I'd like to know more about your products.";

export const AGENT_WHATSAPP_MESSAGE =
  "Hello, I'm interested in becoming a Hayat Herbal agent/distributor.";

export const buildWhatsAppLink = (msg: string = DEFAULT_WHATSAPP_MESSAGE) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export const productWhatsAppMessage = (productName: string) =>
  `Hello, I'm interested in "${productName}". Is it available, and what is the price?`;

/** Spread onto every external WhatsApp <a>. */
export const externalLinkProps = { target: "_blank", rel: "noopener noreferrer" } as const;

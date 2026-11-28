import { site } from "./site";

/** Inquiry types offered in the contact form. `value` is what the server receives. */
export const inquiryTypes = [
  { value: "consumer", label: "Consumer" },
  { value: "agent", label: "Agent" },
  { value: "distributor", label: "Distributor" },
  { value: "reseller", label: "Reseller" },
] as const;

export type InquiryType = (typeof inquiryTypes)[number]["value"];

export const MESSAGE_MAX = 1000;

export const contactPage = {
  title: "Contact Us",
  eyebrow: "Get in Touch",
  intro: site.contactIntro,
  metaDescription:
    "Contact Hayat Herbal in Kolfe Keraniyo, Addis Ababa: call, chat on WhatsApp or send us a message about our natural herbal oils and soaps.",
  banner: { src: "/images/brand/banner-background.jpg", alt: "" },

  info: {
    title: "Contact Details",
    whatsappLabel: "Chat on WhatsApp",
    labels: { phone: "Phone", email: "Email", address: "Address", whatsapp: "WhatsApp" },
  },

  map: {
    title: "Find Us",
    iframeTitle: "Map showing Hayat Herbal in Kolfe Keraniyo, Addis Ababa",
    embedSrc:
      "https://www.google.com/maps?q=Kolfe%20Keraniyo%2C%20Addis%20Ababa%2C%20Ethiopia&z=14&output=embed",
    directionsHref:
      "https://www.google.com/maps/search/?api=1&query=Kolfe%20Keraniyo%2C%20Addis%20Ababa%2C%20Ethiopia",
    directionsLabel: "Open in Google Maps",
  },

  form: {
    title: "Send Us a Message",
    subtitle: "Fields marked * are required.",
    fields: {
      name: { label: "Name", placeholder: "Your full name" },
      phone: { label: "Phone", placeholder: "09XXXXXXXX" },
      inquiry: { label: "Inquiry type" },
      message: { label: "Message", placeholder: "How can we help you?" },
    },
    submit: "Send Message",
    sending: "Sending…",
    success: "Thank you! Your message has been sent. We will get back to you soon.",
    error: "Sorry, your message could not be sent. Please try again or contact us on WhatsApp.",
    dismiss: "Dismiss notification",
  },

  errors: {
    nameRequired: "Please enter your name.",
    nameTooLong: "Name must be 100 characters or fewer.",
    phoneInvalid: "Enter a valid Ethiopian phone number, for example 0912345678 or +251912345678.",
    messageRequired: "Please enter a message.",
    messageTooLong: `Message must be ${MESSAGE_MAX} characters or fewer.`,
  },
};

"use client";

import { useSearchParams } from "next/navigation";
import { isInquiryType } from "@/lib/contactSchema";
import { ContactForm } from "./ContactForm";

/** Preselects the inquiry type from `?inquiry=agent` (used by the About page CTA). */
export function ContactFormFromUrl() {
  const inquiry = useSearchParams().get("inquiry");
  return <ContactForm defaultInquiry={isInquiryType(inquiry) ? inquiry : undefined} />;
}

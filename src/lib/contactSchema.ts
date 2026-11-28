import { z } from "zod";
import { contactPage, inquiryTypes, MESSAGE_MAX, type InquiryType } from "@/data/contact";

const { errors } = contactPage;

const inquiryValues = inquiryTypes.map((t) => t.value) as [InquiryType, ...InquiryType[]];

/**
 * Ethiopian mobile numbers: +2519XXXXXXXX / 09XXXXXXXX (Ethio Telecom), plus the
 * 7-prefixed Safaricom range. Spaces and dashes are ignored.
 */
const ET_PHONE = /^(?:\+251|0)[79]\d{8}$/;

/** Shared by the client form and the Server Action so both validate identically. */
export const contactSchema = z.object({
  name: z.string().trim().min(1, errors.nameRequired).max(100, errors.nameTooLong),
  phone: z
    .string()
    .transform((v) => v.replace(/[\s-]/g, ""))
    .pipe(z.string().regex(ET_PHONE, errors.phoneInvalid)),
  inquiry: z.enum(inquiryValues),
  message: z.string().trim().min(1, errors.messageRequired).max(MESSAGE_MAX, errors.messageTooLong),
  /** Honeypot: hidden from people, so any value means a bot (checked in the Server Action). */
  website: z.string().optional(),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

export const isInquiryType = (value: string | null): value is InquiryType =>
  value !== null && (inquiryValues as string[]).includes(value);

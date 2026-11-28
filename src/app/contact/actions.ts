"use server";

import { Resend } from "resend";
import { inquiryTypes } from "@/data/contact";
import { site } from "@/data/site";
import { contactSchema, type ContactInput } from "@/lib/contactSchema";

export type ContactResult =
  | { ok: true }
  | { ok: false; reason: "invalid"; fieldErrors: Partial<Record<keyof ContactInput, string>> }
  | { ok: false; reason: "failed" };

/** Validates again on the server (never trust the client), then emails the inquiry via Resend. */
export async function sendContact(input: ContactInput): Promise<ContactResult> {
  // Bots fill every field. Pretend it worked so they don't retry.
  if (input.website) return { ok: true };

  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof ContactInput, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ContactInput | undefined;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { ok: false, reason: "invalid", fieldErrors };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? site.email;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set; message not sent.");
    return { ok: false, reason: "failed" };
  }

  const { name, phone, inquiry, message } = parsed.data;
  const inquiryLabel = inquiryTypes.find((t) => t.value === inquiry)?.label ?? inquiry;

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: process.env.CONTACT_FROM_EMAIL ?? `${site.name} Website <onboarding@resend.dev>`,
      to,
      subject: `New ${inquiryLabel} inquiry from ${name}`,
      // Plain text only: user input is never rendered as HTML.
      text: [
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Inquiry type: ${inquiryLabel}`,
        "",
        "Message:",
        message,
        "",
        `Sent from the contact form on ${site.name}.`,
      ].join("\n"),
    });
    if (error) {
      console.error("[contact] Resend error:", error.name, error.message);
      return { ok: false, reason: "failed" };
    }
    return { ok: true };
  } catch (err) {
    console.error("[contact] Failed to send:", err);
    return { ok: false, reason: "failed" };
  }
}

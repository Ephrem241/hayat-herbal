"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { useCallback, useId, useState, useTransition } from "react";
import { useForm, useWatch, type FieldError } from "react-hook-form";
import { sendContact } from "@/app/contact/actions";
import { buttonClasses } from "@/components/ui/Button";
import { Toast, type ToastMessage } from "@/components/ui/Toast";
import { contactPage, inquiryTypes, MESSAGE_MAX, type InquiryType } from "@/data/contact";
import { contactSchema, type ContactData, type ContactInput } from "@/lib/contactSchema";
import { cn } from "@/lib/utils";

const copy = contactPage.form;

const inputClasses = (invalid: boolean) =>
  cn(
    "block w-full rounded-xl border bg-white px-4 py-3 text-ink placeholder:text-muted/70",
    "transition-[border-color,box-shadow] duration-200",
    "focus:border-green-600 focus:ring-2 focus:ring-gold-500 focus:outline-none",
    invalid ? "border-red-700" : "border-cream-200",
  );

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: FieldError;
  hint?: React.ReactNode;
  children: React.ReactNode;
}

function Field({ id, label, required, error, hint, children }: FieldProps) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-green-950">
          {label}
          {required && (
            <span aria-hidden="true" className="ml-0.5 text-red-700">
              *
            </span>
          )}
        </label>
        {hint}
      </div>
      {children}
      {error?.message && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">
          {error.message}
        </p>
      )}
    </div>
  );
}

interface ContactFormProps {
  defaultInquiry?: InquiryType;
}

export function ContactForm({ defaultInquiry = "consumer" }: ContactFormProps) {
  const uid = useId();
  const ids = {
    name: `${uid}-name`,
    phone: `${uid}-phone`,
    inquiry: `${uid}-inquiry`,
    message: `${uid}-message`,
    website: `${uid}-website`,
  };

  const [pending, startTransition] = useTransition();
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const dismiss = useCallback(() => setToast(null), []);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    control,
    formState: { errors },
  } = useForm<ContactInput, unknown, ContactData>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", phone: "", inquiry: defaultInquiry, message: "", website: "" },
  });

  const messageLength = useWatch({ control, name: "message" })?.length ?? 0;

  const onSubmit = (data: ContactData) =>
    startTransition(async () => {
      const result = await sendContact(data).catch(
        () => ({ ok: false, reason: "failed" }) as const,
      );
      if (result.ok) {
        reset({ name: "", phone: "", inquiry: data.inquiry, message: "", website: "" });
        setToast({ id: Date.now(), tone: "success", text: copy.success });
        return;
      }
      if (result.reason === "invalid") {
        for (const [key, message] of Object.entries(result.fieldErrors)) {
          setError(key as keyof ContactInput, { message }, { shouldFocus: true });
        }
        return;
      }
      setToast({ id: Date.now(), tone: "error", text: copy.error });
    });

  const describedBy = (key: keyof typeof ids, extra?: string) =>
    [errors[key as keyof ContactInput] ? `${ids[key]}-error` : null, extra]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5" aria-busy={pending}>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id={ids.name} label={copy.fields.name.label} required error={errors.name}>
            <input
              id={ids.name}
              type="text"
              autoComplete="name"
              placeholder={copy.fields.name.placeholder}
              aria-required="true"
              aria-invalid={!!errors.name}
              aria-describedby={describedBy("name")}
              className={inputClasses(!!errors.name)}
              {...register("name")}
            />
          </Field>

          <Field id={ids.phone} label={copy.fields.phone.label} required error={errors.phone}>
            <input
              id={ids.phone}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder={copy.fields.phone.placeholder}
              aria-required="true"
              aria-invalid={!!errors.phone}
              aria-describedby={describedBy("phone")}
              className={inputClasses(!!errors.phone)}
              {...register("phone")}
            />
          </Field>
        </div>

        <Field id={ids.inquiry} label={copy.fields.inquiry.label} error={errors.inquiry}>
          <select
            id={ids.inquiry}
            aria-invalid={!!errors.inquiry}
            aria-describedby={describedBy("inquiry")}
            className={cn(inputClasses(!!errors.inquiry), "appearance-auto")}
            {...register("inquiry")}
          >
            {inquiryTypes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id={ids.message}
          label={copy.fields.message.label}
          required
          error={errors.message}
          hint={
            <span
              id={`${ids.message}-count`}
              className={cn(
                "text-xs tabular-nums",
                messageLength > MESSAGE_MAX ? "font-semibold text-red-700" : "text-muted",
              )}
            >
              {messageLength}/{MESSAGE_MAX}
            </span>
          }
        >
          <textarea
            id={ids.message}
            rows={6}
            placeholder={copy.fields.message.placeholder}
            aria-required="true"
            aria-invalid={!!errors.message}
            aria-describedby={describedBy("message", `${ids.message}-count`)}
            className={cn(inputClasses(!!errors.message), "resize-y")}
            {...register("message")}
          />
        </Field>

        {/* Honeypot: off-screen and skipped by keyboard and screen readers. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={ids.website}>Website</label>
          <input
            id={ids.website}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        <button
          type="submit"
          disabled={pending}
          className={cn(
            buttonClasses("primary", "lg"),
            "w-full focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-wait disabled:opacity-80 sm:w-auto",
          )}
        >
          {pending ? (
            <Loader2 aria-hidden="true" className="size-5 motion-safe:animate-spin" />
          ) : (
            <Send aria-hidden="true" className="size-5" />
          )}
          {pending ? copy.sending : copy.submit}
        </button>
      </form>

      <Toast toast={toast} onDismiss={dismiss} dismissLabel={copy.dismiss} />
    </>
  );
}

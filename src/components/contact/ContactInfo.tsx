import { Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import type { contactPage } from "@/data/contact";
import { telHref } from "@/lib/utils";

interface ContactInfoProps {
  content: typeof contactPage.info;
  email: string;
  phones: readonly string[];
  address: string;
  whatsappHref: string;
}

function Row({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <Reveal inherit as="li" className="flex items-start gap-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-green-700 text-white">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold tracking-wide text-muted uppercase">{label}</p>
        <div className="mt-1 text-ink">{children}</div>
      </div>
    </Reveal>
  );
}

/** Email, phones, address and the WhatsApp CTA. */
export function ContactInfo({ content, email, phones, address, whatsappHref }: ContactInfoProps) {
  const link =
    "rounded-sm hover:text-green-600 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:outline-none";
  return (
    <div>
      <h2 className="text-2xl font-semibold text-green-800 md:text-3xl">{content.title}</h2>
      <Stagger as="ul" gap={0.1} className="mt-6 space-y-6">
        <Row icon={<Phone aria-hidden="true" className="size-5" />} label={content.labels.phone}>
          <ul className="space-y-1">
            {phones.map((phone) => (
              <li key={phone}>
                <a href={telHref(phone)} className={link}>
                  {phone}
                </a>
              </li>
            ))}
          </ul>
        </Row>
        <Row icon={<Mail aria-hidden="true" className="size-5" />} label={content.labels.email}>
          <a href={`mailto:${email}`} className={`${link} break-all`}>
            {email}
          </a>
        </Row>
        <Row icon={<MapPin aria-hidden="true" className="size-5" />} label={content.labels.address}>
          <address className="not-italic">{address}</address>
        </Row>
      </Stagger>
      <ButtonLink
        href={whatsappHref}
        external
        variant="green"
        size="lg"
        className="mt-8"
        icon={<WhatsAppIcon className="size-5" />}
      >
        {content.whatsappLabel}
      </ButtonLink>
    </div>
  );
}

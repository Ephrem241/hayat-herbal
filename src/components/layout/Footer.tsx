import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { FacebookIcon, TelegramIcon, TikTokIcon, YouTubeIcon } from "@/components/ui/SocialIcons";
import { site, type SocialKey } from "@/data/site";
import { telHref } from "@/lib/utils";
import { externalLinkProps } from "@/lib/whatsapp";

const socials: { key: SocialKey; label: string; Icon: ComponentType<SVGProps<SVGSVGElement>> }[] = [
  { key: "facebook", label: "Facebook", Icon: FacebookIcon },
  { key: "youtube", label: "YouTube", Icon: YouTubeIcon },
  { key: "telegram", label: "Telegram", Icon: TelegramIcon },
  { key: "tiktok", label: "TikTok", Icon: TikTokIcon },
];

const iconCircle =
  "grid size-11 place-items-center rounded-full bg-white text-green-900 transition-[background-color,transform] duration-200";

/** Decorative leaf sprig bleeding into the footer corners (§4). */
function LeafSprig({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={className}>
      <path d="M10 190C60 140 110 110 190 100" stroke="#6BBF3A" strokeWidth="3" fill="none" />
      <path d="M60 150c-10-40 10-70 50-80-5 40-20 65-50 80Z" fill="#3E9B3F" />
      <path d="M110 118c5-40 35-60 75-55-15 35-40 55-75 55Z" fill="#6BBF3A" />
      <path d="M40 170c-35-15-45-45-30-80 25 25 35 50 30 80Z" fill="#2E7D32" />
    </svg>
  );
}

/** Cached so the static prerender can read the clock; refreshed on each build/revalidation. */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-green-900 to-green-950 text-cream-100">
      <LeafSprig className="pointer-events-none absolute -bottom-6 -left-10 size-40 opacity-50 md:size-56" />
      <LeafSprig className="pointer-events-none absolute -top-8 -right-8 size-40 -scale-x-100 rotate-180 opacity-40 md:size-64" />

      <Stagger
        gap={0.12}
        className="relative container-site grid gap-10 py-14 md:grid-cols-2 md:py-16 lg:grid-cols-[1.3fr_1.4fr_0.9fr_auto] lg:gap-0 lg:divide-x lg:divide-white/15"
      >
        <Reveal inherit className="lg:pr-10">
          <Logo size="lg" />
          <p className="mt-4 font-serif text-lg text-gold-500 italic md:text-xl">{site.tagline}</p>
        </Reveal>

        <Reveal inherit className="lg:px-10">
          <h2 className="mb-4 font-sans text-lg font-semibold text-white">Contact Us</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <Mail aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-gold-500" />
              <a href={`mailto:${site.email}`} className="break-all hover:text-gold-500">
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Phone aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-gold-500" />
              <span className="flex flex-wrap gap-x-2">
                {site.phones.map((phone, i) => (
                  <span key={phone}>
                    <a href={telHref(phone)} className="hover:text-gold-500">
                      {phone}
                    </a>
                    {i < site.phones.length - 1 && (
                      <span aria-hidden="true" className="ml-2 text-white/40">
                        |
                      </span>
                    )}
                  </span>
                ))}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-gold-500" />
              <address className="not-italic">{site.address}</address>
            </li>
          </ul>
        </Reveal>

        <Reveal inherit className="lg:px-10">
          <h2 className="mb-4 font-sans text-lg font-semibold text-white">Follow Us</h2>
          <ul className="flex gap-3">
            {socials.map(({ key, label, Icon }) => {
              const url = site.socials[key];
              return (
                <li key={key}>
                  {url ? (
                    <a
                      href={url}
                      {...externalLinkProps}
                      aria-label={`Hayat Herbal on ${label}`}
                      className={`${iconCircle} hover:bg-gold-500 motion-safe:hover:-translate-y-0.5`}
                    >
                      <Icon className="size-5" />
                    </a>
                  ) : (
                    // TODO: confirm with client — social URL not provided yet
                    <span className={`${iconCircle} opacity-60`} title={`${label} coming soon`}>
                      <Icon className="size-5" />
                      <span className="sr-only">{label} (coming soon)</span>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal inherit className="flex items-start lg:pl-10">
          <ButtonLink href="/contact" arrow>
            Get in Touch
          </ButtonLink>
        </Reveal>
      </Stagger>

      <div className="relative border-t border-gold-500/30 bg-green-950/80">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-5 text-sm sm:flex-row">
          <p>
            © <CopyrightYear /> {site.name}. All rights reserved.
          </p>
          <nav aria-label="Legal">
            <ul className="flex items-center gap-3">
              <li>
                <Link href="/terms" className="hover:text-gold-500">
                  Terms of Service
                </Link>
              </li>
              <li aria-hidden="true" className="text-white/40">
                |
              </li>
              <li>
                <Link href="/privacy" className="hover:text-gold-500">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}

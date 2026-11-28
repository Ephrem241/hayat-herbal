import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { LeafSprig } from "@/components/ui/Decor";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import type { aboutPage } from "@/data/about";

interface AgentCtaProps {
  content: typeof aboutPage.agent;
  whatsappHref: string;
}

/** "Become an Agent / Distributor / Reseller" call-to-action: WhatsApp + contact form. */
export function AgentCta({ content, whatsappHref }: AgentCtaProps) {
  return (
    <section aria-labelledby="agent-title" className="bg-cream-100 pb-16 md:pb-24">
      <div className="container-site">
        <Reveal className="relative overflow-hidden rounded-2xl bg-green-900 px-6 py-12 text-center shadow-card md:px-12 md:py-16">
          <LeafSprig className="pointer-events-none absolute -right-10 -bottom-10 size-48 -scale-x-100 opacity-25 md:size-64" />
          <LeafSprig className="pointer-events-none absolute -top-10 -left-10 size-40 rotate-180 opacity-15" />
          <h2
            id="agent-title"
            className="relative mx-auto max-w-3xl text-3xl font-semibold text-balance text-white md:text-4xl"
          >
            {content.title}
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-cream-200">{content.text}</p>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink
              href={whatsappHref}
              external
              size="lg"
              icon={<WhatsAppIcon className="size-5" />}
            >
              {content.whatsappLabel}
            </ButtonLink>
            <ButtonLink href={content.formHref} variant="outline" size="lg" arrow>
              {content.formLabel}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

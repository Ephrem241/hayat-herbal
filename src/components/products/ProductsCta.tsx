import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";

interface ProductsCtaProps {
  title: string;
  text: string;
  button: string;
  href: string;
}

/** Closing WhatsApp call-to-action under the product grid. */
export function ProductsCta({ title, text, button, href }: ProductsCtaProps) {
  return (
    <section className="bg-cream-100 pb-16 md:pb-24">
      <div className="container-site">
        <Reveal className="flex flex-col items-center gap-6 rounded-2xl bg-green-900 px-6 py-10 text-center shadow-card md:flex-row md:justify-between md:px-12 md:text-left">
          <div>
            <h2 className="text-2xl font-semibold text-white md:text-3xl">{title}</h2>
            <p className="mt-2 text-cream-200">{text}</p>
          </div>
          <ButtonLink
            href={href}
            external
            size="lg"
            icon={<WhatsAppIcon className="size-5" />}
            className="shrink-0"
          >
            {button}
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

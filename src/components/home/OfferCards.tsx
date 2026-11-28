import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";
import { CheckList } from "@/components/ui/CheckList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { OfferCard } from "@/data/home";

export function OfferCards({ title, offers }: { title: string; offers: OfferCard[] }) {
  return (
    <section aria-labelledby="offers-title" className="bg-cream-50 section-y">
      <div className="container-site">
        <SectionHeading id="offers-title">{title}</SectionHeading>

        <Stagger as="ul" gap={0.15} className="grid gap-6 md:grid-cols-3">
          {offers.map((offer) => (
            <Reveal key={offer.title} as="li" inherit>
              <Link
                href={offer.href}
                className="group flex h-full flex-col rounded-2xl border border-cream-200 bg-cream-100 p-6 shadow-card transition-[transform,box-shadow] duration-200 hover:shadow-card-hover motion-safe:hover:-translate-y-[5px] md:p-7"
              >
                <div className="relative mb-5 h-40">
                  <Image
                    src={offer.image.src}
                    alt={offer.image.alt}
                    fill
                    sizes="(min-width: 768px) 30vw, 90vw"
                    className="object-contain drop-shadow-[0_12px_14px_rgba(20,61,26,0.25)] transition-transform duration-500 motion-safe:group-hover:scale-105"
                  />
                </div>
                <h3 className="mb-4 text-center text-xl font-semibold text-green-800 md:text-[1.35rem]">
                  {offer.title}
                </h3>
                <CheckList items={offer.points} animated className="mx-auto w-fit" />
              </Link>
            </Reveal>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

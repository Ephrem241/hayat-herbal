import type { Metadata } from "next";
import Image from "next/image";
import { LogoMark } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { notFoundPage } from "@/data/legal";

export const metadata: Metadata = {
  title: notFoundPage.title,
  robots: { index: false },
};

export default function NotFound() {
  const [primary, secondary] = notFoundPage.links;
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden bg-green-950 text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image
          src="/images/brand/leaf-background.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-linear-to-b from-green-950/80 via-green-900/70 to-green-950" />
      </div>

      <div className="container-site pt-32 pb-20 text-center md:pt-40">
        <LogoMark className="mx-auto size-16" />
        <p className="mt-6 font-serif text-7xl font-bold text-gold-500 md:text-8xl">
          {notFoundPage.code}
        </p>
        <h1 className="mt-4 text-3xl font-semibold md:text-5xl">{notFoundPage.title}</h1>
        <p className="mx-auto mt-4 max-w-xl text-cream-100">{notFoundPage.text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href={primary.href} arrow>
            {primary.label}
          </ButtonLink>
          <ButtonLink href={secondary.href} variant="outline">
            {secondary.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

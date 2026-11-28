import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";
import { VideoModal } from "@/components/motion/VideoModal";
import { ButtonLink } from "@/components/ui/Button";
import { LeafSprig } from "@/components/ui/Decor";
import type { aboutTeaser } from "@/data/home";

interface AboutTeaserProps {
  content: typeof aboutTeaser;
  paragraph: string;
}

export function AboutTeaser({ content, paragraph }: AboutTeaserProps) {
  return (
    <section aria-labelledby="about-teaser-title" className="relative overflow-hidden bg-cream-100">
      {/* Trigger on the section: the halves start off-screen (x ±100%) and could never enter view themselves. */}
      <Stagger gap={0.1} className="grid lg:grid-cols-2">
        <Reveal
          variant="slideLeft"
          inherit
          className="relative min-h-[300px] sm:min-h-[380px] lg:min-h-[460px]"
        >
          <Image
            src={content.image.src}
            alt={content.image.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-green-950/40 to-transparent lg:bg-linear-to-r lg:from-transparent lg:to-cream-100/20"
          />
          {content.video && (
            <div className="absolute inset-0 grid place-items-center">
              <VideoModal src={content.video.src} title={content.video.title} />
            </div>
          )}
        </Reveal>

        <div className="relative flex items-center">
          <LeafSprig className="pointer-events-none absolute -right-10 -bottom-10 size-48 -scale-x-100 opacity-30 md:size-64" />
          <Reveal
            variant="slideRight"
            inherit
            className="relative px-4 py-14 sm:px-8 md:px-12 lg:max-w-2xl lg:py-16 xl:px-16"
          >
            <p className="font-serif text-lg font-semibold tracking-[0.12em] text-green-950 uppercase">
              {content.eyebrow}
            </p>
            <h2
              id="about-teaser-title"
              className="mt-2 text-3xl font-semibold text-green-700 italic md:text-[2.5rem] md:leading-tight"
            >
              {content.title}
            </h2>
            <span aria-hidden="true" className="mt-5 block h-0.5 w-16 rounded-full bg-gold-500" />
            <p className="mt-5 leading-relaxed text-ink/85">{paragraph}</p>
            <ButtonLink href={content.cta.href} arrow className="mt-8">
              {content.cta.label}
              <span className="sr-only">{content.cta.srLabel}</span>
            </ButtonLink>
          </Reveal>
        </div>
      </Stagger>
    </section>
  );
}

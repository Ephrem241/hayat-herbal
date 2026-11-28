import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { VideoModal } from "@/components/motion/VideoModal";
import type { aboutPage } from "@/data/about";

/** Wide poster image with the pulsing play button (§6.7). Hidden play button when no video. */
export function AboutVideo({ content }: { content: typeof aboutPage.video }) {
  return (
    <section aria-labelledby="video-title" className="bg-cream-100 section-y">
      <div className="container-site">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-gold-700 uppercase">
            {content.eyebrow}
          </p>
          <h2
            id="video-title"
            className="mt-2 text-3xl font-semibold text-green-950 md:text-[2.5rem]"
          >
            {content.title}
          </h2>
          <p className="mt-4 text-muted">{content.text}</p>
        </Reveal>

        <Reveal className="relative mx-auto aspect-video max-w-5xl overflow-hidden rounded-2xl shadow-card-hover">
          <Image
            src={content.poster.src}
            alt={content.poster.alt}
            fill
            sizes="(min-width: 1024px) 64rem, 100vw"
            className="object-cover"
          />
          <span aria-hidden="true" className="absolute inset-0 bg-green-950/35" />
          {content.file && (
            <div className="absolute inset-0 grid place-items-center">
              <VideoModal src={content.file.src} title={content.file.title} />
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

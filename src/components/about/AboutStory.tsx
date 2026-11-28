import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";
import { LeafSprig } from "@/components/ui/Decor";
import type { aboutPage } from "@/data/about";

interface AboutStoryProps {
  content: typeof aboutPage.story;
  paragraphs: readonly string[];
}

/** Company story: image slides in from the left, text from the right (§6.2). */
export function AboutStory({ content, paragraphs }: AboutStoryProps) {
  return (
    <section
      aria-labelledby="story-title"
      className="relative overflow-hidden bg-cream-50 section-y"
    >
      <LeafSprig className="pointer-events-none absolute -top-8 -left-12 size-48 opacity-20 md:size-64" />
      {/* The parent triggers: halves start off-screen (x ±100%) and would never enter view themselves. */}
      <Stagger
        gap={0.1}
        className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
      >
        <Reveal
          variant="slideLeft"
          inherit
          className="relative aspect-[1057/915] overflow-hidden rounded-xl shadow-card"
        >
          <Image
            src={content.image.src}
            alt={content.image.alt}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </Reveal>

        <Reveal variant="slideRight" inherit>
          <p className="text-sm font-semibold tracking-[0.2em] text-gold-700 uppercase">
            {content.eyebrow}
          </p>
          <h2
            id="story-title"
            className="mt-2 text-3xl font-semibold text-green-700 italic md:text-[2.5rem] md:leading-tight"
          >
            {content.title}
          </h2>
          <span aria-hidden="true" className="mt-5 block h-0.5 w-16 rounded-full bg-gold-500" />
          <div className="mt-6 space-y-4 leading-relaxed text-ink/85">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
      </Stagger>
    </section>
  );
}

import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/data/site";

// Temporary foundation check page; replaced by the real Home sections in the next step.
export default function Home() {
  return (
    <section className="bg-green-900 pt-36 pb-24 text-white">
      <div className="container-site text-center">
        <Reveal>
          <h1 className="text-4xl font-bold md:text-6xl">
            Exposing <span className="text-gold-500">Nature&apos;s</span> Gift to the Community
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 text-cream-100">{site.description}</p>
        </Reveal>
      </div>
    </section>
  );
}

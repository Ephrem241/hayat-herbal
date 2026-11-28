import { Droplet, HandCoins, Leaf, MapPin, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ValueIcon, ValueItem } from "@/data/about";

const icons: Record<ValueIcon, LucideIcon> = {
  leaf: Leaf,
  droplet: Droplet,
  "map-pin": MapPin,
  "hand-coins": HandCoins,
};

/** Natural · Cold-pressed · Ethiopian-sourced · Affordable, on a dark green band. */
export function ValuesStrip({ title, items }: { title: string; items: ValueItem[] }) {
  return (
    <section aria-labelledby="values-title" className="bg-green-900 section-y">
      <div className="container-site">
        <SectionHeading id="values-title" tone="light">
          {title}
        </SectionHeading>
        <Stagger as="ul" gap={0.12} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = icons[item.icon];
            return (
              <Reveal
                key={item.title}
                as="li"
                inherit
                className="rounded-2xl border border-white/10 bg-green-800/60 p-6 text-center"
              >
                <span className="mx-auto grid size-14 place-items-center rounded-full bg-gold-500 text-green-950">
                  <Icon aria-hidden="true" className="size-7" />
                </span>
                <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream-200">{item.text}</p>
              </Reveal>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

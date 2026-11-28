import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Droplet,
  Droplets,
  FlaskConical,
  Leaf,
  Sprout,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Category, CategoryInfo } from "@/data/products";

const icons: Record<Category, LucideIcon> = {
  "black-cumin": Sprout,
  "hair-oils": Droplets,
  soaps: Leaf,
  hakeem: FlaskConical,
  "essential-oils": Droplet,
};

/** Only hide the hover caption on devices that can hover; touch always shows it (§6.5). */
const hoverReveal =
  "[@media(hover:hover)]:translate-y-5 [@media(hover:hover)]:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100";

export function CategoryCards({ title, items }: { title: string; items: CategoryInfo[] }) {
  return (
    <section aria-labelledby="categories-title" className="bg-cream-100 section-y">
      <div className="container-site">
        <SectionHeading id="categories-title">{title}</SectionHeading>

        <Stagger as="ul" gap={0.15} className="grid gap-6 md:grid-cols-3">
          {items.map((cat) => {
            const Icon = icons[cat.slug];
            return (
              <Reveal key={cat.slug} as="li" inherit>
                <Link
                  href={`/products/${cat.slug}`}
                  className="group relative block aspect-[4/3] overflow-hidden rounded-2xl shadow-card focus-visible:ring-offset-cream-100"
                >
                  <Image
                    src={cat.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 32vw, 92vw"
                    className="object-cover transition-transform duration-600 ease-out motion-safe:group-hover:scale-[1.08]"
                  />
                  {/* Green gradient overlay fades in on hover. */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-green-950/85 via-green-900/40 to-transparent opacity-40 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  {/* "View products" caption (original `.program:hover .caption`). */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-1/2 -mt-6 flex justify-center transition-[opacity,transform] duration-400 ${hoverReveal}`}
                  >
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-green-950/40 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
                      View products <ArrowRight className="size-4" />
                    </span>
                  </span>

                  {/* Overlapping dark-green label bar. */}
                  <span className="absolute inset-x-6 bottom-4 flex items-center justify-center gap-3 rounded-xl bg-green-900/95 px-4 py-3 text-white shadow-[0_8px_20px_rgba(15,46,20,0.35)]">
                    <Icon aria-hidden="true" className="size-6 shrink-0 text-leaf" />
                    <span className="text-lg font-semibold">{cat.name}</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-5 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

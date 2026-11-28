import { Check } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";
import { cn } from "@/lib/utils";

interface CheckListProps {
  items: readonly string[];
  className?: string;
  /** Stagger items in when scrolled into view (0.08s, §6.2). */
  animated?: boolean;
}

function CheckItem({ text }: { text: string }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-green-600 text-white"
      >
        <Check className="size-3.5" strokeWidth={3} />
      </span>
      <span>{text}</span>
    </>
  );
}

export function CheckList({ items, className, animated = false }: CheckListProps) {
  const listClass = cn("space-y-2 text-sm text-ink md:text-[0.95rem]", className);
  const itemClass = "flex items-start gap-3";

  if (!animated) {
    return (
      <ul className={listClass}>
        {items.map((item) => (
          <li key={item} className={itemClass}>
            <CheckItem text={item} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <Stagger as="ul" gap={0.08} delay={0.2} className={listClass}>
      {items.map((item) => (
        <Reveal key={item} as="li" inherit className={itemClass}>
          <CheckItem text={item} />
        </Reveal>
      ))}
    </Stagger>
  );
}

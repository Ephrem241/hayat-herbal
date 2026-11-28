import Link from "next/link";
import { CheckList } from "@/components/ui/CheckList";
import type { LegalPage } from "@/data/legal";
import { site } from "@/data/site";

/** Readable single-column body for the Terms and Privacy pages. Static, no animation needed. */
export function LegalContent({ page }: { page: LegalPage }) {
  return (
    <section className="bg-cream-50 section-y">
      <div className="container-site">
        <article className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow-card md:p-10">
          <p className="text-sm text-muted">
            Last updated: <time>{page.lastUpdated}</time>
          </p>
          <p className="mt-4 text-lg text-ink">{page.intro}</p>

          {page.sections.map((section) => (
            <section key={section.heading} className="mt-10">
              <h2 className="text-2xl font-semibold text-green-800">{section.heading}</h2>
              {section.paragraphs?.map((p) => (
                <p key={p} className="mt-3 leading-relaxed text-ink/90">
                  {p}
                </p>
              ))}
              {section.bullets && <CheckList items={section.bullets} className="mt-4" />}
            </section>
          ))}

          <p className="mt-12 border-t border-cream-200 pt-6 text-sm text-muted">
            Questions? Write to{" "}
            <a href={`mailto:${site.email}`} className="font-medium text-green-700 underline">
              {site.email}
            </a>{" "}
            or use our{" "}
            <Link href="/contact" className="font-medium text-green-700 underline">
              contact form
            </Link>
            .
          </p>
        </article>
      </div>
    </section>
  );
}

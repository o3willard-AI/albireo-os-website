import { createFileRoute } from "@tanstack/react-router";

import { PageOpening } from "@/components/PageOpening";
import { yourControl } from "@/content/your-control";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/your-control")({
  head: () => pageHead(yourControl.meta, "/your-control"),
  component: YourControlPage,
});

function YourControlPage() {
  return (
    <>
      <PageOpening {...yourControl.opening} />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <h2 className="text-[clamp(2rem,5vw,3rem)] leading-tight font-medium tracking-tight">
            {yourControl.rules.heading}
          </h2>
          <ol className="mt-10 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {yourControl.rules.items.map((rule) => (
              <li key={rule.title} className="border-t border-navy/25 pt-6">
                <h3 className="text-2xl leading-tight font-medium">{rule.title}</h3>
                <p className="mt-3 text-lg text-ink-muted">{rule.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-14">
        {yourControl.sections.map((section) => (
          <section
            key={section.heading}
            className="grid gap-3 border-b border-rule py-10 last:border-b-0 md:grid-cols-[2fr_3fr] md:gap-12 md:py-14"
          >
            <h2 className="text-[1.75rem] leading-tight font-medium sm:text-[2rem]">
              {section.heading}
            </h2>
            <p className="max-w-2xl text-xl leading-relaxed text-ink-muted">{section.body}</p>
          </section>
        ))}
      </div>
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";

import { PageOpening } from "@/components/PageOpening";
import { howItWorks } from "@/content/how-it-works";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/how-it-works")({
  head: () => pageHead(howItWorks.meta, "/how-it-works"),
  component: HowItWorksPage,
});

function HowItWorksPage() {
  return (
    <>
      <PageOpening {...howItWorks.opening} />
      <div className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-14">
          {howItWorks.sections.map((section) => (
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
      </div>
    </>
  );
}

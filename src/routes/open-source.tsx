import { createFileRoute } from "@tanstack/react-router";

import { buttonClass } from "@/components/ButtonLink";
import { PageOpening } from "@/components/PageOpening";
import { openSource } from "@/content/open-source";
import { getInvolved } from "@/lib/get-involved";
import { pageHead } from "@/lib/seo";
import { siteConfig } from "@/site.config";

export const Route = createFileRoute("/open-source")({
  head: () => pageHead(openSource.meta, "/open-source"),
  component: OpenSourcePage,
});

function OpenSourcePage() {
  const involved = getInvolved(siteConfig.repositoryUrl);

  return (
    <>
      <PageOpening {...openSource.opening} />

      <div className="bg-white">
        <section className="mx-auto grid max-w-6xl gap-3 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[2fr_3fr] md:gap-12">
          <h2 className="text-[1.75rem] leading-tight font-medium sm:text-[2rem]">
            {openSource.build.heading}
          </h2>
          <p className="max-w-2xl text-xl leading-relaxed text-ink-muted">
            {openSource.build.body}
          </p>
        </section>
      </div>

      <section className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 sm:py-28">
        <h2 className="text-lg font-medium tracking-wide text-ink-muted">
          {openSource.getInvolved.heading}
        </h2>
        <p className="mt-4 font-display text-[clamp(1.875rem,5vw,3rem)] leading-[1.12] font-medium tracking-tight text-balance">
          {involved.text}
        </p>
        {involved.button && (
          <div className="mt-10">
            <a href={involved.button.href} rel="noopener" className={buttonClass("light", "main")}>
              {involved.button.label}
            </a>
          </div>
        )}
      </section>
    </>
  );
}

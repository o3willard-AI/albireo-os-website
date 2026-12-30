import { createFileRoute } from "@tanstack/react-router";

import { ButtonLink } from "@/components/ButtonLink";
import { DesktopIllustration } from "@/components/DesktopIllustration";
import { StarPair } from "@/components/StarPair";
import { StatusLabel } from "@/components/StatusLabel";
import { Telescope } from "@/components/Telescope";
import { home } from "@/content/home";
import { shared } from "@/content/shared";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => pageHead(home.meta, "/"),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      {/* Opening: dark navy */}
      <section className="on-dark starfield bg-navy text-white">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-16 sm:px-8 sm:pt-16 sm:pb-24">
          <div className="mx-auto max-w-3xl text-center">
            <StatusLabel />
            <h1 className="mt-7 text-[clamp(2.75rem,8vw,5.25rem)] leading-[1.02] font-medium tracking-tight">
              {home.opening.heading}
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-xl leading-relaxed text-on-navy-muted sm:text-[1.375rem]">
              {home.opening.body}
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <ButtonLink to={shared.mainButton.to} tone="dark">
                {shared.mainButton.label}
              </ButtonLink>
              <ButtonLink to={shared.secondButton.to} tone="dark" kind="second">
                {shared.secondButton.label}
              </ButtonLink>
            </div>
          </div>

          <div className="mt-14 sm:mt-20">
            <DesktopIllustration />
          </div>
        </div>
      </section>

      {/* Three ideas */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <h2 className="sr-only">{home.ideas.heading}</h2>
        <ul className="grid gap-12 md:grid-cols-3 md:gap-10">
          {home.ideas.items.map((idea) => (
            <li key={idea.title} className="border-t border-navy/25 pt-6">
              <h3 className="text-[1.75rem] leading-tight font-medium">{idea.title}</h3>
              <p className="mt-4 text-lg text-ink-muted">{idea.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* The name */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 md:grid-cols-2 md:gap-16">
          <Telescope />
          <div>
            <h2 className="text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.08] font-medium tracking-tight">
              {home.name.heading}
            </h2>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-ink-muted">
              {home.name.body}
            </p>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-32">
        <StarPair className="text-2xl" />
        <h2 className="mt-6 text-[clamp(2.25rem,6vw,4rem)] leading-[1.06] font-medium tracking-tight">
          {home.closing.heading}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-xl leading-relaxed text-ink-muted">
          {home.closing.body}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink to={shared.mainButton.to} tone="light">
            {shared.mainButton.label}
          </ButtonLink>
          <ButtonLink to={shared.secondButton.to} tone="light" kind="second">
            {shared.secondButton.label}
          </ButtonLink>
        </div>
      </section>
    </>
  );
}

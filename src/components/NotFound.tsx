import { ButtonLink } from "./ButtonLink";
import { notFound } from "@/content/not-found";

export function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-center justify-center px-5 py-20 text-center sm:px-8">
      {/* One lone star, off the map. */}
      <span aria-hidden="true" className="size-3 rounded-full bg-gold" />
      <h1 className="mt-8 text-[clamp(2.25rem,6vw,3.75rem)] leading-tight font-medium tracking-tight">
        {notFound.heading}
      </h1>
      <p className="mt-4 text-xl text-ink-muted">{notFound.body}</p>
      <div className="mt-10">
        <ButtonLink to={notFound.button.to} tone="light">
          {notFound.button.label}
        </ButtonLink>
      </div>
    </section>
  );
}

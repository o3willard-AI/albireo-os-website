import { StatusLabel } from "./StatusLabel";

/** The opening of every page except home: the status label, one heading and one sentence. */
export function PageOpening({ heading, body }: { heading: string; body: string }) {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-14 pb-14 sm:px-8 sm:pt-24 sm:pb-20">
      <StatusLabel tone="light" />
      <h1 className="mt-6 max-w-4xl text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.05] font-medium tracking-tight">
        {heading}
      </h1>
      <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink-muted sm:text-2xl sm:leading-relaxed">
        {body}
      </p>
    </section>
  );
}

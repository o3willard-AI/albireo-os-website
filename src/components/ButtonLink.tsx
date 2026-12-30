import { Link, type LinkProps } from "@tanstack/react-router";
import type { ReactNode } from "react";

type Tone = "dark" | "light";
type Kind = "main" | "second";

const base =
  "inline-flex min-h-12 items-center justify-center rounded-full px-6 py-2.5 text-center font-medium no-underline transition-colors";

const styles: Record<Tone, Record<Kind, string>> = {
  // On navy backgrounds
  dark: {
    main: "bg-gold text-navy hover:bg-white",
    second: "border border-white/45 text-white hover:border-white hover:bg-white/10",
  },
  // On paper and white backgrounds
  light: {
    main: "bg-blue text-white hover:bg-navy",
    second: "border border-navy/40 text-navy hover:border-navy hover:bg-navy/5",
  },
};

export function buttonClass(tone: Tone, kind: Kind): string {
  return `${base} ${styles[tone][kind]}`;
}

export function ButtonLink({
  to,
  tone,
  kind = "main",
  children,
}: {
  to: NonNullable<LinkProps["to"]>;
  tone: Tone;
  kind?: Kind;
  children: ReactNode;
}) {
  return (
    <Link to={to} className={buttonClass(tone, kind)}>
      {children}
    </Link>
  );
}

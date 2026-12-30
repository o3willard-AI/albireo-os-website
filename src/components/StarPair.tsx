/**
 * The accent: a small gold star and a smaller blue one, as plain discs.
 * Decorative only. This is not the logo; the logo files are used unchanged.
 */
export function StarPair({ onDark = false, className = "" }: { onDark?: boolean; className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-flex items-end gap-[0.3em] ${className}`}>
      <span className="size-[0.7em] rounded-full bg-gold" />
      <span
        className={`mb-[0.45em] size-[0.45em] rounded-full ${onDark ? "bg-sky" : "bg-blue"}`}
      />
    </span>
  );
}

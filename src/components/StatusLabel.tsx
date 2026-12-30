import { shared } from "@/content/shared";

/** "In early development", shown at the top of every page. */
export function StatusLabel({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <p
      className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 text-[0.9375rem] font-medium ${
        tone === "dark" ? "border-white/25 text-white" : "border-navy/25 text-navy"
      }`}
    >
      <span aria-hidden="true" className="size-2 rounded-full bg-gold" />
      {shared.statusLabel}
    </p>
  );
}

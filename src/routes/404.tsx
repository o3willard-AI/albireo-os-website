import { createFileRoute } from "@tanstack/react-router";

import { NotFound } from "@/components/NotFound";
import { notFound } from "@/content/not-found";
import { hiddenPageHead } from "@/lib/seo";

// Prerendered to 404.html so a static host can serve it for unknown addresses.
// Unknown addresses inside the running app use the same component (see __root.tsx).
export const Route = createFileRoute("/404")({
  head: () => hiddenPageHead(notFound.meta),
  component: NotFound,
});

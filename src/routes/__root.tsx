import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
  useLocation,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import interFont from "../assets/fonts/inter-latin-wght-normal.woff2?url";
import outfitFont from "../assets/fonts/outfit-latin-wght-normal.woff2?url";
import appCss from "../styles.css?url";
import { NotFound } from "@/components/NotFound";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buttonClass } from "@/components/ButtonLink";
import { home } from "@/content/home";
import { notFound } from "@/content/not-found";
import { shared } from "@/content/shared";

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-center justify-center px-5 py-20 text-center sm:px-8">
      <h1 className="text-4xl font-medium tracking-tight">{shared.errorTitle}</h1>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className={buttonClass("light", "main")}
        >
          {shared.errorRetry}
        </button>
        <a href="/" className={buttonClass("light", "second")}>
          {notFound.button.label}
        </a>
      </div>
    </section>
  );
}

export const Route = createRootRoute({
  // Site-wide tags only. Each page sets its own title, description, canonical
  // address and link preview through pageHead() in src/lib/seo.ts.
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0D182A" },
      { title: shared.siteName },
      { name: "description", content: home.meta.description },
      { property: "og:site_name", content: shared.siteName },
    ],
    links: [
      {
        rel: "preload",
        href: outfitFont,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      { rel: "preload", href: interFont, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon-48.png", type: "image/png", sizes: "48x48" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  // Hosts serve 404.html at whatever address was asked for, which never matches
  // the /404 it was built from. It does not load the app's JavaScript, so React
  // does not try to take it over and fail. Its links work as ordinary links.
  const isNotFoundPage = useLocation({
    select: (location) => /^\/404\/?$/.test(location.pathname),
  });

  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        {!isNotFoundPage && <Scripts />}
      </body>
    </html>
  );
}

function RootComponent() {
  const isHome = useLocation({ select: (location) => location.pathname === "/" });

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-medium focus:text-navy"
      >
        {shared.skipLink}
      </a>
      <SiteHeader tone={isHome ? "dark" : "light"} />
      <main id="content" tabIndex={-1}>
        {/* Required: pages render here. */}
        <Outlet />
      </main>
      <SiteFooter />
    </>
  );
}

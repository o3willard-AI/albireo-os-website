import { Link } from "@tanstack/react-router";

import { shared } from "@/content/shared";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-navy text-white">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
          <Link to="/" aria-label={shared.homeLinkLabel} className="-ml-3 block shrink-0">
            <img
              src="/brand/logo-dark.svg"
              alt=""
              width={214}
              height={60}
              loading="lazy"
              className="h-15 w-auto"
            />
          </Link>
          <nav aria-label={shared.footerNavLabel}>
            <ul className="flex flex-wrap gap-x-8 font-medium">
              {shared.navigation.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-11 items-center text-white underline-offset-8 hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 border-t border-white/15 pt-8 text-[0.9375rem] text-on-navy-muted">
          <p className="font-medium text-white">{shared.statusLabel}</p>
          <p className="mt-2 max-w-3xl">{shared.footer}</p>
        </div>
      </div>
    </footer>
  );
}

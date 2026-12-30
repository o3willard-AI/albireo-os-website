import { Link } from "@tanstack/react-router";

import { shared } from "@/content/shared";

/** The header is dark above the home page opening and light everywhere else. */
export function SiteHeader({ tone }: { tone: "dark" | "light" }) {
  const dark = tone === "dark";
  const logo = dark ? "/brand/logo-dark.svg" : "/brand/logo-light.svg";
  const symbol = dark ? "/brand/symbol-dark.svg" : "/brand/symbol-light.svg";

  return (
    <header className={dark ? "on-dark bg-navy text-white" : "bg-paper text-navy"}>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-3 sm:px-8">
        <Link to="/" aria-label={shared.homeLinkLabel} className="-ml-1 block shrink-0">
          {/* Symbol alone on phones, full logo from tablets up. Files are used unchanged. */}
          <img src={symbol} alt="" width={48} height={48} className="size-12 sm:hidden" />
          <img
            src={logo}
            alt=""
            width={214}
            height={60}
            className="hidden h-15 w-auto sm:block"
          />
        </Link>
        <nav aria-label={shared.mainNavLabel} className="w-full sm:w-auto">
          <ul className="flex flex-wrap items-center justify-between gap-x-3 text-sm font-medium min-[360px]:text-[0.9375rem] sm:justify-start sm:gap-x-8 sm:text-base">
            {shared.navigation.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={`inline-flex min-h-11 items-center underline-offset-8 hover:underline aria-[current=page]:underline aria-[current=page]:decoration-2 ${
                    dark
                      ? "text-white aria-[current=page]:decoration-gold"
                      : "text-navy aria-[current=page]:decoration-blue"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

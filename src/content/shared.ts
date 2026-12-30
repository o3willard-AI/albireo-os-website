/** Wording shared by every page. Source: docs/site-content.md. */
export const shared = {
  siteName: "Albireo OS",
  navigation: [
    { label: "How it works", to: "/how-it-works" },
    { label: "Your control", to: "/your-control" },
    { label: "Open source", to: "/open-source" },
  ],
  statusLabel: "In early development",
  mainButton: { label: "See how it works", to: "/how-it-works" },
  secondButton: { label: "Get involved", to: "/open-source" },
  footer:
    "Albireo OS is an independent open source project. Ubuntu is a trademark of Canonical Ltd. Albireo OS is not affiliated with or endorsed by Canonical.",

  // Functional labels (not marketing wording).
  skipLink: "Skip to content",
  homeLinkLabel: "Albireo OS home",
  mainNavLabel: "Main",
  footerNavLabel: "Footer",
  errorTitle: "This page didn't load.",
  errorRetry: "Try again",
} as const;

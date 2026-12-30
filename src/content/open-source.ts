/** Wording for Open source (/open-source). Source: docs/site-content.md. */
export const openSource = {
  meta: {
    title: "Albireo OS is open source",
    description:
      "Albireo OS is released under the MIT license and is being built in the open. Find out how to get involved.",
  },
  opening: {
    heading: "Open from the start.",
    body: "Albireo OS is released under the MIT license. Anyone can read the code, learn from it and improve it.",
  },
  build: {
    heading: "A new way to build",
    body: "Albireo OS is being built by AI agents, with people setting the direction and approving stable releases. Every change must pass automated tests and an independent review.",
  },
  getInvolved: {
    heading: "Get involved",
    /** Shown when repositoryUrl in src/site.config.ts is set. */
    withRepository: {
      text: "Follow the work, report a problem or suggest an idea.",
      button: "Visit the repository",
    },
    /** Shown while repositoryUrl is empty. No button. */
    withoutRepository: {
      text: "The code repository link is not available.",
    },
  },
} as const;

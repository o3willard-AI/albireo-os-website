/** Wording for How it works (/how-it-works). Source: docs/site-content.md. */
export const howItWorks = {
  meta: {
    title: "How Albireo OS works",
    description:
      "One desktop, shared by you and an AI collaborator. See how chats, apps and voice are designed to work together.",
  },
  opening: {
    heading: "One desktop, shared.",
    body: "A background, a taskbar and a chat window. That is where everything starts.",
  },
  sections: [
    {
      heading: "Chats that become apps",
      body: "Any chat is designed to stay a chat, or open an app. When it opens one, the conversation moves to a panel beside the app, and you can fold it away.",
    },
    {
      heading: "Each chat knows its place",
      body: "The main chat is designed to see every open window. An app's own chat sees only that app.",
    },
    {
      heading: "Files, without the filing",
      body: "The plan is that you ask for a file by describing it. Your files and folders still exist underneath in ordinary form, so nothing is locked in.",
    },
    {
      heading: "Voice, when you want it",
      body: "The microphone is designed to open only when you open it. There is no wake word. Speech recognition is designed to run on your own computer, and you can choose an online service instead. You can always type.",
    },
    {
      heading: "Your choice of AI",
      body: "Albireo OS needs an AI model to work. You choose it: one that runs on your own computer, an online service, or both. You can change it at any time.",
    },
    {
      heading: "Built on Ubuntu",
      body: "Underneath is Ubuntu Linux, with its familiar software and updates.",
    },
    {
      heading: "Where it is heading",
      body: "The long-term goal is hands-free computing, where looking and blinking could take the place of pointing and clicking.",
    },
  ],
} as const;

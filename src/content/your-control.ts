/** Wording for Your control (/your-control). Source: docs/site-content.md. */
export const yourControl = {
  meta: {
    title: "Your control and privacy in Albireo OS",
    description:
      "How Albireo OS is designed to ask, explain and give way, and what it means to choose an online AI service.",
  },
  opening: {
    heading: "Helpful, with limits you can see.",
    body: "An AI that can act on your computer needs clear rules. These are designed into the system itself, not left to the AI's judgment.",
  },
  rules: {
    heading: "The rules",
    items: [
      {
        title: "Every action has a reason.",
        body: "What the AI does is recorded with why it did it, so you can ask at any time.",
      },
      {
        title: "Private folders stay private.",
        body: "Documents is protected from the start. The AI needs your permission to look inside, and you choose whether new folders are private too.",
      },
      {
        title: "It asks before going online.",
        body: "Each website or remote system needs your approval, once per session. You can lift this for a single session, but the AI never can.",
      },
      {
        title: "Spending always needs you.",
        body: "Every payment or transfer needs its own approval, by click, tap or key press. Never by voice.",
      },
      {
        title: "Some things are off limits.",
        body: "The AI cannot change the rules, the record of its actions or your spending limit.",
      },
      {
        title: "You set the AI budget.",
        body: "Counters beside the clock show how much AI use you have left. Only you can reset them.",
      },
    ],
  },
  sections: [
    {
      heading: "What to know about online AI",
      body: "If you choose an online AI service, what is on your screen can be sent to that service so it can help. Password fields are designed to be hidden from the AI, and you will be able to hide any window. If you use only a model on your own computer, that content does not need to leave it for the AI to work.",
    },
    {
      heading: "Screen contents",
      body: "Albireo OS is designed to keep screen contents in memory only, and not to save them except where a small detail is needed to explain an action. Chats are saved on your computer, and you can delete them.",
    },
  ],
} as const;

/** Wording for the home page (/). Source: docs/site-content.md. */

export type ChatMessage = { from: "you" | "albireo"; text: string };

/**
 * Which picture the illustrated desktop shows for an example:
 * - "chat": the main chat alone.
 * - "activity": the main chat, then three apps opening side by side.
 * - "document": one app with its own chat in a panel on the right.
 */
export type ExampleScene = "chat" | "activity" | "document";

export type Example = {
  id: string;
  title: string;
  scene: ExampleScene;
  messages: readonly ChatMessage[];
};

const examples: readonly Example[] = [
  {
    id: "find",
    title: "Find without searching",
    scene: "chat",
    messages: [
      { from: "you", text: "When does my lease end?" },
      {
        from: "albireo",
        text: "Your lease may be in Documents, which is private. May I look there?",
      },
      { from: "you", text: "Yes." },
      { from: "albireo", text: "It ends on August 31. Would you like to see the page?" },
    ],
  },
  {
    id: "activity",
    title: "Start a whole activity",
    scene: "activity",
    messages: [
      { from: "you", text: "Let's plan the Lisbon trip." },
      { from: "albireo", text: "I've opened your browser, notes and budget side by side." },
    ],
  },
  {
    id: "point",
    title: "Point with words",
    scene: "document",
    messages: [
      { from: "you", text: "Make this paragraph friendlier." },
      { from: "albireo", text: "Done. I changed only the paragraph you selected." },
    ],
  },
  {
    id: "care",
    title: "Let the computer look after itself",
    scene: "chat",
    messages: [
      { from: "you", text: "Why is it slow today?" },
      {
        from: "albireo",
        text: "One program was stuck and using most of the processor. I stopped it.",
      },
    ],
  },
  {
    id: "reason",
    title: "Ask for the reason",
    scene: "chat",
    messages: [
      { from: "you", text: "Why did you do that?" },
      {
        from: "albireo",
        text: "You asked why the computer was slow, and that program was the cause. It's in the activity log.",
      },
    ],
  },
];

export const home = {
  meta: {
    title: "Albireo OS: a computer you talk with",
    description:
      "An open source operating system, in development, where you and an AI collaborator share one desktop and work through conversation.",
  },
  opening: {
    heading: "Just say what you want to do.",
    body: "Albireo OS is an open source operating system where you and an AI collaborator share the same desktop. No hunting through folders and menus. You talk, and you work on it together.",
  },
  illustration: {
    caption: "Concept illustration. Albireo OS is in early development.",
    examples,
    // The trip note drawn inside the "document" example. Filler for the
    // picture, not page wording: the two selected lines are the paragraph the
    // example's exchange rewrites ("Make this paragraph friendlier.").
    documentNote: {
      opening: "Four days in Lisbon, staying in Alfama, a short walk from the tram stop.",
      selectedBefore: "The tram was crowded and we had to stand the whole way to Alfama.",
      selectedAfter:
        "The tram was busy, so we stood the whole way to Alfama, and it was worth it for the view.",
      closing: "We kept the last evening free for the miradouro at sunset.",
    },
    // Functional labels and the placeholder names drawn inside the illustration.
    labels: {
      heading: "Example conversations",
      choose: "Choose an example conversation",
      desktop: "Illustrated Albireo OS desktop",
      pause: "Pause",
      play: "Play",
      you: "You",
      albireo: "Albireo",
      mainChat: "Main chat",
      appChat: "App chat",
      chat: "Chat",
      document: { window: "Trip notes", title: "Lisbon in spring" },
      apps: { browser: "Browser", notes: "Notes", budget: "Budget" },
      aiUseLeft: "AI use left",
      clock: "10:42",
      transcript: "All five example conversations",
    },
  },
  ideas: {
    heading: "Three ideas",
    items: [
      {
        title: "You both see the same thing.",
        body: "Your collaborator follows what is on screen as you work, so \u201Cthis paragraph\u201D means the one you selected.",
      },
      {
        title: "Conversation comes first.",
        body: "Speak or type. The mouse is there for arranging windows and choosing which chat to talk to.",
      },
      {
        title: "You always have the final say.",
        body: "You can work at the same time, and it gives way the moment you step in.",
      },
    ],
  },
  name: {
    heading: "One star. Look closer, and it's two.",
    body: "To the naked eye, Albireo is a single star in the constellation Cygnus. Through a small telescope it becomes two, one gold and one blue. Albireo OS is the same idea: one computer, two partners.",
  },
  closing: {
    heading: "It should feel like an epiphany, not an upgrade.",
    body: "Albireo OS is being designed in the open for everyday computer users, not just technical ones.",
  },
} as const;

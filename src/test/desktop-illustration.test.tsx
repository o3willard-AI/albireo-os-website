import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { DesktopIllustration } from "@/components/DesktopIllustration";
import { home } from "@/content/home";

const { labels, documentNote, examples } = home.illustration;
const example = examples.find((item) => item.id === "point")!;

/**
 * The app window that draws the trip note. Found from the note's own heading
 * outwards, so the assertions below are about the document scene and not about
 * the budget or browser windows the other examples use.
 */
function documentWindow(container: HTMLElement): HTMLElement {
  const heading = screen.getByText(labels.document.title);
  let node: HTMLElement | null = heading;
  while (node && !node.className.includes("shadow-window")) node = node.parentElement;
  if (!node) throw new Error("the document window was not rendered");
  return node;
}

function showDocumentExample(container: HTMLElement): HTMLElement {
  fireEvent.click(screen.getByRole("button", { name: example.title }));
  return documentWindow(container);
}

describe("the document example (Point with words)", () => {
  it("shows the trip note as real paragraphs, with the selected one marked", () => {
    const { container } = render(<DesktopIllustration />);
    const window_ = showDocumentExample(container);

    for (const line of [
      documentNote.opening,
      documentNote.selectedBefore,
      documentNote.selectedAfter,
      documentNote.closing,
    ]) {
      expect(within(window_).getByText(line)).toBeInTheDocument();
    }

    // The selected paragraph keeps the scene's own selection and rewrite
    // styling: the highlight sweeps (scene-rewrite) while the friendlier
    // wording arrives with the reply (scene-in).
    const selection = window_.querySelector(".bg-selection");
    expect(selection).not.toBeNull();
    expect(window_.querySelector(".scene-rewrite")).not.toBeNull();
    const arriving = window_.querySelector<HTMLElement>(".scene-in");
    expect(arriving?.textContent).toBe(documentNote.selectedAfter);
    expect(arriving?.style.getPropertyValue("--delay")).not.toBe("");
  });

  it("no longer leaves the note as blank placeholder bars", () => {
    const { container } = render(<DesktopIllustration />);
    const window_ = showDocumentExample(container);

    // The old scene drew the body and the selection as grey bars.
    expect(window_.querySelectorAll("span.rounded-full")).toHaveLength(0);
    expect(window_.querySelectorAll(".bg-selection-line")).toHaveLength(0);
    expect(window_.querySelectorAll(".bg-rule")).toHaveLength(0);
  });

  it("shows the approved exchange in the app's chat", () => {
    const { container } = render(<DesktopIllustration />);
    const window_ = showDocumentExample(container);

    for (const message of example.messages) {
      expect(within(window_).getAllByText(message.text).length).toBeGreaterThan(0);
    }
    expect(within(window_).getAllByText(labels.appChat).length).toBeGreaterThan(0);
  });

  it("gives the note a taller strip on phones so the paragraph fits", () => {
    // jsdom does not lay out, so the fit itself was measured in a real browser:
    // the selected paragraph sits fully inside the window at 390px (162px tall
    // window, no overflow) and at 320px. What is pinned here is the intent, so
    // a later edit cannot quietly go back to the short strip the empty bars
    // used to fit into.
    const { container } = render(<DesktopIllustration />);
    expect(showDocumentExample(container).parentElement?.className).toContain("h-44");

    // The other examples keep the short strip.
    fireEvent.click(screen.getByRole("button", { name: examples[0].title }));
    const scene = screen.getByRole("group", { name: `${labels.desktop}: ${examples[0].title}` });
    const strip = scene.children[1] as HTMLElement | undefined;
    expect(strip?.className).toContain("h-36");
    expect(strip?.className).not.toContain("h-44");
  });

  it("keeps the approved wording untouched", () => {
    // The wording of every example is approved in docs/site-content.md; this
    // slice only fills in the picture around it.
    expect(example.messages.map((message) => `${message.from}: ${message.text}`)).toEqual([
      "you: Make this paragraph friendlier.",
      "albireo: Done. I changed only the paragraph you selected.",
    ]);
    const all = examples.flatMap((item) => item.messages.map((message) => message.text));
    expect(all).not.toContain(documentNote.selectedAfter);
  });
});

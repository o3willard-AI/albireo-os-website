import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

import { home, type Example } from "@/content/home";

/**
 * The illustrated desktop on the home page. A scripted picture, not a product:
 * no microphone, no text box and no AI. Visitors pick one of the example
 * conversations and it plays out in the chat.
 *
 * Motion is plain CSS (see .scene-in in styles.css), so the first example also
 * shows without JavaScript. It never starts by itself for people who prefer
 * reduced motion, and the Pause button stops it for everyone.
 */

const { examples, labels, caption, documentNote } = home.illustration;

// Timing, in seconds.
const FIRST_MESSAGE = 0.5;
const BETWEEN_MESSAGES = 1.5;
const REST_AFTER_LAST = 4;

function delay(step: number, extra = 0): CSSProperties {
  return { "--delay": `${FIRST_MESSAGE + step * BETWEEN_MESSAGES + extra}s` } as CSSProperties;
}

function playTimeMs(example: Example): number {
  return (FIRST_MESSAGE + example.messages.length * BETWEEN_MESSAGES + REST_AFTER_LAST) * 1000;
}

export function DesktopIllustration() {
  const [index, setIndex] = useState(0);
  const [run, setRun] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [frozen, setFrozen] = useState(false);
  const [ready, setReady] = useState(false);

  // Start playing through the examples only when motion is welcome.
  useEffect(() => {
    setReady(true);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAutoPlay(true);
  }, []);

  const example = examples[index] ?? examples[0];

  useEffect(() => {
    if (!autoPlay || !example) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % examples.length);
      setRun((current) => current + 1);
    }, playTimeMs(example));
    return () => window.clearTimeout(timer);
  }, [autoPlay, example, run]);

  if (!example) return null;

  function choose(next: number) {
    setIndex(next);
    setRun((current) => current + 1);
    setAutoPlay(false);
    setFrozen(false);
  }

  function togglePlay() {
    if (autoPlay) {
      setAutoPlay(false);
      setFrozen(true);
      return;
    }
    setAutoPlay(true);
    if (frozen) setFrozen(false);
    else setRun((current) => current + 1);
  }

  return (
    <div>
      <h2 className="sr-only">{labels.heading}</h2>

      <div
        role="group"
        aria-label={labels.choose}
        className="js-only flex flex-wrap justify-center gap-2 sm:gap-3"
      >
        {examples.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={i === index}
            onClick={() => choose(i)}
            className={`min-h-11 rounded-full border px-4 py-2 text-[0.9375rem] leading-tight font-medium transition-colors ${
              i === index
                ? "border-white bg-white text-navy"
                : "border-white/35 text-white hover:border-white hover:bg-white/10"
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>

      <figure className="mt-6 sm:mt-8">
        <div className="@container">
          <div aria-live={autoPlay ? "off" : "polite"}>
            <Scene key={`${example.id}-${run}`} example={example} frozen={frozen} />
          </div>
        </div>

        <div className="mt-4 flex min-h-11 flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <figcaption className="text-[0.9375rem] text-on-navy-muted">{caption}</figcaption>
          {ready && (
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-white/35 px-4 text-[0.9375rem] font-medium text-white transition-colors hover:border-white hover:bg-white/10"
            >
              <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 fill-current">
                {autoPlay ? (
                  <path d="M1.5 1h3v10h-3zM7.5 1h3v10h-3z" />
                ) : (
                  <path d="M2 1l9 5-9 5z" />
                )}
              </svg>
              {autoPlay ? labels.pause : labels.play}
            </button>
          )}
        </div>
      </figure>

      {/* Without JavaScript the examples cannot be switched, so list them all. */}
      <noscript>
        <style>{".js-only{display:none!important}"}</style>
        <div className="mt-10 border-t border-white/15 pt-8">
          <h3 className="text-xl font-medium">{labels.transcript}</h3>
          <ol className="mt-6 grid gap-8 text-[0.9375rem] sm:grid-cols-2">
            {examples.map((item) => (
              <li key={item.id}>
                <p className="font-medium">{item.title}</p>
                <ul className="mt-2 space-y-1 text-on-navy-muted">
                  {item.messages.map((message, i) => (
                    <li key={i}>
                      <span className="font-medium text-white">
                        {message.from === "you" ? labels.you : labels.albireo}:
                      </span>{" "}
                      {message.text}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </noscript>
    </div>
  );
}

/* ---------- The desktop ---------- */

function Scene({ example, frozen }: { example: Example; frozen: boolean }) {
  return (
    <div
      role="group"
      aria-label={`${labels.desktop}: ${example.title}`}
      data-frozen={frozen}
      className="scene relative flex flex-col rounded-2xl border border-white/15 bg-desk text-[0.9375rem] md:aspect-[16/10] md:text-[clamp(0.8125rem,1.5cqw,1.0625rem)]"
    >
      <div aria-hidden="true" className="starfield absolute inset-0 rounded-[inherit]" />

      {/* Open apps. On phones this stays a short strip so the chat is easy to read. */}
      <div
        className={`relative flex gap-[1.6%] px-[4%] pt-[4%] md:h-auto md:min-h-0 md:flex-1 md:px-[6%] ${
          // The document scene draws a real note on phones, so its strip has to
          // fit the selected paragraph as well as the window title.
          example.scene === "document" ? "h-44" : "h-36"
        }`}
      >
        {example.scene === "document" && <DocumentApp example={example} />}
        {example.scene === "activity" && <ActivityApps example={example} />}
      </div>

      <div className="relative py-[3.5%] md:py-[2.2%]">
        <MainChat example={example} />
      </div>

      <Taskbar example={example} />
    </div>
  );
}

function Messages({ example, className = "" }: { example: Example; className?: string }) {
  return (
    <ol className={`flex flex-col gap-[0.55em] ${className}`}>
      {example.messages.map((message, i) => (
        <li
          key={i}
          style={delay(i)}
          className={`scene-in max-w-[88%] px-[0.95em] py-[0.55em] leading-snug ${
            message.from === "you"
              ? "self-end rounded-[1.1em] rounded-br-[0.3em] bg-blue text-white"
              : "self-start rounded-[1.1em] rounded-bl-[0.3em] bg-bubble text-navy"
          }`}
        >
          <span className="sr-only">{message.from === "you" ? labels.you : labels.albireo}: </span>
          {message.text}
        </li>
      ))}
    </ol>
  );
}

/** The chat window that floats, centered, just above the taskbar. */
function MainChat({ example }: { example: Example }) {
  // In the "document" example the conversation belongs to the app's own chat.
  // Desktop shows it in the app's side panel; phones show it here instead.
  const inApp = example.scene === "document";
  return (
    <div className="mx-auto min-h-[21.5rem] w-[92%] rounded-[0.9em] border-t-[3px] border-gold bg-white text-navy shadow-window md:min-h-0 md:w-[50%]">
      <div className="px-[1.1em] pt-[0.8em] font-display font-semibold">
        <span className={inApp ? "hidden md:inline" : ""}>{labels.mainChat}</span>
        {inApp && <span className="md:hidden">{labels.appChat}</span>}
      </div>
      <Messages
        example={example}
        className={`px-[1.1em] pt-[0.7em] pb-[1.1em] ${inApp ? "md:hidden" : ""}`}
      />
      {inApp && <div className="hidden h-[0.8em] md:block" />}
    </div>
  );
}

function AppWindow({
  title,
  children,
  side,
  style,
  className = "",
}: {
  title: string;
  children: ReactNode;
  side?: ReactNode;
  style?: CSSProperties;
  className?: string;
}) {
  return (
    <div
      style={style}
      className={`flex min-w-0 flex-1 flex-col overflow-hidden rounded-[0.8em] bg-white text-navy shadow-window ${className}`}
    >
      <div
        aria-hidden="true"
        className="truncate bg-bubble px-[1em] py-[0.45em] text-[0.85em] font-medium"
      >
        {title}
      </div>
      <div className="flex min-h-0 flex-1">
        <div aria-hidden="true" className="min-w-0 flex-1 p-[1em] md:p-[1.3em]">
          {children}
        </div>
        {side}
      </div>
    </div>
  );
}

/** A grey bar standing in for a line of text. */
function Line({ width, className = "" }: { width: string; className?: string }) {
  return (
    <span
      className={`mt-[0.6em] block h-[0.5em] rounded-full bg-rule ${className}`}
      style={{ width }}
    />
  );
}

/** One app with a selected paragraph, and its own chat in a panel on the right. */
function DocumentApp({ example }: { example: Example }) {
  const rewritten = (from: string, to: string): CSSProperties =>
    ({ "--from": from, "--to": to, ...delay(1, 0.2) }) as CSSProperties;

  return (
    <AppWindow
      title={labels.document.window}
      side={
        <div className="hidden w-[36%] shrink-0 flex-col border-l border-rule p-[0.9em] md:flex">
          <div className="mb-[0.7em] font-display font-semibold">{labels.appChat}</div>
          <Messages example={example} />
        </div>
      }
    >
      <div className="font-display text-[1.3em] leading-tight font-semibold">
        {labels.document.title}
      </div>
      <p className="mt-[0.9em] hidden leading-snug text-ink-muted md:block">
        {documentNote.opening}
      </p>
      {/*
        The paragraph the person selected. Its highlight sweeps away and back
        (scene-rewrite, unchanged) while the wording becomes the friendlier
        version, timed to the reply like the rest of the scene. Both lines share
        one grid cell, so the window does not jump as the text changes.
      */}
      <div className="relative mt-[0.8em] -mx-[0.5em] grid px-[0.5em] pt-[0.1em] pb-[0.6em]">
        <span
          aria-hidden="true"
          className="scene-rewrite absolute inset-y-0 left-0 rounded-[0.5em] bg-selection"
          style={rewritten("100%", "100%")}
        />
        <p className="relative col-start-1 row-start-1 leading-snug">
          {documentNote.selectedBefore}
        </p>
        <p
          className="scene-in relative col-start-1 row-start-1 bg-selection leading-snug"
          style={delay(1, 0.55)}
        >
          {documentNote.selectedAfter}
        </p>
      </div>
      <p className="mt-[1em] hidden leading-snug text-ink-muted md:block">{documentNote.closing}</p>
    </AppWindow>
  );
}

/** Browser, notes and budget, opening side by side once Albireo replies. */
function ActivityApps({ example }: { example: Example }) {
  const replyStep = Math.max(example.messages.length - 1, 0);
  const side = (
    <div
      aria-hidden="true"
      className="hidden w-[28%] shrink-0 border-l border-rule p-[0.5em] md:block"
    >
      <div className="text-[0.7em] font-medium text-ink-muted">{labels.chat}</div>
      <span className="mt-[0.5em] ml-auto block h-[0.9em] w-[80%] rounded-full bg-selection" />
      <span className="mt-[0.4em] block h-[0.9em] w-[85%] rounded-full bg-bubble" />
    </div>
  );

  return (
    <>
      <AppWindow
        title={labels.apps.browser}
        side={side}
        style={delay(replyStep, 0.2)}
        className="scene-in"
      >
        <span className="block h-[1em] rounded-full bg-bubble" />
        <span className="mt-[0.7em] block h-[3.2em] rounded-[0.4em] bg-selection md:h-[5.5em]" />
        <Line width="90%" />
        <Line width="64%" />
      </AppWindow>
      <AppWindow
        title={labels.apps.notes}
        side={side}
        style={delay(replyStep, 0.4)}
        className="scene-in"
      >
        <span className="block h-[0.8em] w-[62%] rounded-full bg-navy/70" />
        <Line width="92%" className="mt-[0.9em]" />
        <Line width="80%" />
        <Line width="88%" />
        <Line width="52%" />
      </AppWindow>
      <AppWindow
        title={labels.apps.budget}
        side={side}
        style={delay(replyStep, 0.6)}
        className="scene-in"
      >
        {["58%", "44%", "66%", "50%"].map((width, i) => (
          <span key={i} className="mb-[0.6em] flex items-center justify-between gap-[0.6em]">
            <span className="block h-[0.5em] rounded-full bg-rule" style={{ width }} />
            <span className="block h-[0.5em] w-[18%] shrink-0 rounded-full bg-selection-line" />
          </span>
        ))}
        <span className="mt-[0.2em] flex items-center justify-between gap-[0.6em] border-t border-rule pt-[0.6em]">
          <span className="block h-[0.55em] w-[30%] rounded-full bg-navy/70" />
          <span className="block h-[0.55em] w-[24%] shrink-0 rounded-full bg-gold" />
        </span>
      </AppWindow>
    </>
  );
}

function Chip({
  active = false,
  children,
  style,
  className = "",
}: {
  active?: boolean;
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
}) {
  return (
    <span
      style={style}
      className={`rounded-[0.5em] px-[0.8em] py-[0.35em] whitespace-nowrap ${
        active ? "bg-sky font-medium text-navy" : "bg-white/10 text-white"
      } ${className}`}
    >
      {children}
    </span>
  );
}

/** Full-width taskbar: chats on the left, AI use and the clock on the right. */
function Taskbar({ example }: { example: Example }) {
  const replyStep = Math.max(example.messages.length - 1, 0);
  const appNames = [labels.apps.browser, labels.apps.notes, labels.apps.budget];

  return (
    <div
      aria-hidden="true"
      className="relative mt-auto flex items-center justify-between gap-[1em] rounded-b-[inherit] bg-navy-raised px-[0.8em] py-[0.5em] text-[0.85em] text-white"
    >
      <div className="flex min-w-0 items-center gap-[0.5em]">
        <Chip active={example.scene !== "document"}>{labels.mainChat}</Chip>
        {example.scene === "document" && <Chip active>{labels.document.window}</Chip>}
        {example.scene === "activity" &&
          appNames.map((name, i) => (
            <Chip
              key={name}
              style={delay(replyStep, 0.2 + i * 0.2)}
              className="scene-in hidden md:inline-block"
            >
              {name}
            </Chip>
          ))}
      </div>
      <div className="flex shrink-0 items-center gap-[1.2em]">
        <span className="hidden items-center gap-[0.6em] sm:flex">
          {labels.aiUseLeft}
          <span className="block h-[0.4em] w-[4em] rounded-full bg-white/20">
            <span className="block h-full w-[70%] rounded-full bg-gold" />
          </span>
        </span>
        <span className="font-semibold tabular-nums">{labels.clock}</span>
      </div>
    </div>
  );
}

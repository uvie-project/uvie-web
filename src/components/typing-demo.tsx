"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

type DemoWord = { raw: string; rendered: string };

const WORDS: DemoWord[] = [
  { raw: "chaof", rendered: "chào" },
  { raw: "nghieengs", rendered: "nghiếng" },
  { raw: "dduowcj", rendered: "được" },
  { raw: "hoas", rendered: "hoá" },
  { raw: "viets", rendered: "viết" },
];

type State = { word: number; keys: number; done: boolean };

// Deterministic initial state: first word fully typed. Identical on the
// server and on first client render - no hydration mismatch, and the
// Vietnamese text is present in the SSR HTML for crawlers.
const INITIAL: State = { word: 0, keys: WORDS[0].raw.length, done: true };

const KEY_MS = 240;
const HOLD_MS = 2000;

export function TypingDemo() {
  const [state, setState] = useState<State>(INITIAL);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    let timer: ReturnType<typeof setTimeout>;
    let cancelled = false;

    function tick(current: State) {
      if (cancelled) return;
      const word = WORDS[current.word];
      if (current.keys < word.raw.length) {
        timer = setTimeout(() => {
          if (cancelled) return;
          const next = { ...current, keys: current.keys + 1 };
          next.done = next.keys >= WORDS[current.word].raw.length;
          setState(next);
          tick(next);
        }, KEY_MS);
      } else {
        timer = setTimeout(() => {
          if (cancelled) return;
          const nextWord = (current.word + 1) % WORDS.length;
          const next = { word: nextWord, keys: 1, done: false };
          setState(next);
          tick(next);
        }, HOLD_MS);
      }
    }
    // Start asynchronously so the SSR state (first word completed) paints first.
    const start: State = { word: 0, keys: 1, done: false };
    timer = setTimeout(() => {
      setState(start);
      tick(start);
    }, HOLD_MS);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [reduce]);

  const current = WORDS[state.word];
  const isTypingRaw = !state.done;
  const visible = isTypingRaw
    ? current.raw.slice(0, state.keys)
    : current.rendered;

  return (
    <div className="relative w-full rounded-2xl border border-border bg-card shadow-2xl shadow-primary/10">
      <div
        aria-hidden
        className="absolute -inset-8 -z-10 rounded-[2.5rem] bg-[radial-gradient(50%_50%_at_50%_50%,color-mix(in_oklch,var(--primary)_18%,transparent),transparent)] blur-2xl"
      />
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs font-medium text-muted-foreground">
          Telex
        </span>
        <span className="ml-auto rounded-md bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-accent-foreground">
          V
        </span>
      </div>

      <div className="flex min-h-24 items-center px-6 py-5">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.p
            key={`${state.word}-${state.done}`}
            initial={reduce ? false : { opacity: 0.6, filter: "blur(4px)" }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            exit={reduce ? undefined : { opacity: 0, filter: "blur(6px)", y: 4 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="font-heading text-4xl font-bold tracking-tight"
          >
            {visible}
            <span className="ml-0.5 inline-block h-8 w-0.5 translate-y-1 animate-caret rounded-full bg-primary" />
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-1.5 border-t border-border px-5 py-3.5">
        {current.raw.split("").map((ch, i) => {
          const pressed = i < state.keys;
          return (
            <motion.kbd
              key={`${state.word}-${i}`}
              animate={{ scale: pressed ? 0.92 : 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 22 }}
              className={`inline-flex h-8 min-w-8 items-center justify-center rounded-md border px-2 font-mono text-sm transition-colors duration-150 ${
                pressed
                  ? "border-primary/40 bg-accent text-accent-foreground shadow-sm"
                  : "border-border bg-muted/50 text-muted-foreground/60"
              }`}
            >
              {ch}
            </motion.kbd>
          );
        })}
        <span className="ml-auto text-[11px] text-muted-foreground">
          {state.done ? `→ ${current.rendered}` : "\u00A0"}
        </span>
      </div>
    </div>
  );
}

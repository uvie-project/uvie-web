"use client";

import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { Dictionary } from "@/lib/i18n";

// Recorded with uvie-host at v3.1.10, Telex, macros off. The host passes Space
// through after committing, so the engine suffix for that step is empty.
const trace = [
  { key: "c", remove: 0, suffix: "c", text: "c" },
  { key: "h", remove: 0, suffix: "h", text: "ch" },
  { key: "a", remove: 0, suffix: "a", text: "cha" },
  { key: "o", remove: 0, suffix: "o", text: "chao" },
  { key: "f", remove: 2, suffix: "ào", text: "chào" },
  { key: " ", remove: 0, suffix: "", text: "chào " },
];

type Props = { copy: Dictionary["architecture"]["trace"]; source: string };

export function KeyTrace({ copy, source }: Props) {
  const [index, setIndex] = useState(4);
  const { key, remove, suffix, text } = trace[index];
  const pass = key === " ";
  const edit = pass ? "commit_with_boundary_diff" : "feed_diff";
  const actions = [remove && `Backspace(${remove})`, suffix && `Text("${suffix}")`].filter(Boolean);
  const before = trace[index - 1]?.text ?? "";
  return (
    <figure className="trace">
      <figcaption>
        <strong>{copy.title}</strong>
        <span>uvie-rs v3.1.10</span>
      </figcaption>
      <fieldset>
        <legend>{copy.hint}</legend>
        <div className="trace-keys">
          {trace.map((step, i) => (
            <button key={step.key} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>
              {step.key === " " ? "Space" : step.key}
            </button>
          ))}
        </div>
      </fieldset>
      <ol aria-live="polite" aria-atomic="true">
        <li>
          <span>{copy.input}</span>
          <code>{`KeyEvent::char('${key}')`}</code>
        </li>
        <li>
          <ArrowDown aria-hidden />
          <span>{copy.edit} · uvie</span>
          <code>{`${edit}('${key}') → (${remove}, "${suffix}")`}</code>
        </li>
        <li>
          <ArrowDown aria-hidden />
          <span>{copy.plan} · uvie-host</span>
          <code>{pass ? "Pass" : "Consume"}([{actions.join(", ")}])</code>
          <small>{pass ? copy.pass : copy.consume}</small>
        </li>
        <li>
          <ArrowDown aria-hidden />
          <span>{copy.result}</span>
          <div className="trace-output" lang="vi">
            <span>{before || "∅"}</span><ArrowRight aria-hidden /><strong>{text}</strong>
          </div>
        </li>
      </ol>
      <div className="trace-files">
        <a href={`${source}/src/diff/mod.rs#L241`}>feed_diff <ArrowUpRight /></a>
        <a href={`${source}/crates/uvie-host/src/dispatcher.rs#L185`}>Dispatcher::handle <ArrowUpRight /></a>
      </div>
    </figure>
  );
}

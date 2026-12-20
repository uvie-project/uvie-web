"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/lib/i18n";

type Labels = Pick<Dictionary["platforms"], "copy" | "copied" | "copyFailed">;

// Earlier releases linked directly to #linux and #windows.
export function GuideLinks() {
  useEffect(() => {
    function openGuide() {
      const guide = document.getElementById(location.hash.slice(1));
      if (guide instanceof HTMLDetailsElement) guide.open = true;
    }
    openGuide();
    window.addEventListener("hashchange", openGuide);
    return () => window.removeEventListener("hashchange", openGuide);
  }, []);
  return null;
}

export function Commands({ title, lines, labels }: { title: string; lines: string[]; labels: Labels }) {
  const [result, setResult] = useState<keyof Labels>("copy");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const text = lines.join("\n");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setResult("copied");
    } catch {
      setResult("copyFailed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setResult("copy"), 3000);
  }
  return (
    <div className="commands">
      <div>
        <strong>{title}</strong>
        <button type="button" onClick={copy}>
          {result === "copied" ? <Check /> : <Copy />}<span aria-live="polite">{labels[result]}</span>
        </button>
      </div>
      <pre><code>{text}</code></pre>
    </div>
  );
}

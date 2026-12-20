"use client";

import { RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { Typewriter } from "./landing/typewriter";

const sequence = "Xin chaof!";
const greeting = "Xin chào!";

export function TypingDemo({ replay }: { replay: string }) {
  const [step, setStep] = useState(sequence.length);
  const done = step === sequence.length;
  useEffect(() => {
    if (done) return;
    const timer = window.setTimeout(() => setStep(step + 1), 160);
    return () => window.clearTimeout(timer);
  }, [step, done]);

  return (
    <figure className="greeting">
      <Typewriter text={step < 9 ? sequence.slice(0, step) : greeting.slice(0, step - 1)}
        active={done ? "" : sequence.charAt(step - 1).toUpperCase()} />
      <figcaption>
        <span>Telex</span>
        <code>{sequence}</code>
        <span aria-hidden="true">→</span>
        <strong lang="vi">{greeting}</strong>
        <button type="button" aria-label={replay} title={replay} onClick={() => setStep(0)}>
          <RotateCcw size={16} />
        </button>
      </figcaption>
    </figure>
  );
}

"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";

const syllables = ["ma", "má", "mà", "mả", "mã", "mạ"];
const methods = {
  Telex: ["", "s", "f", "r", "x", "j"],
  VNI: ["", "1", "2", "3", "4", "5"],
  "Simple Telex": ["", "s", "f", "r", "x", "j"],
};

export function Tones({ copy, label }: { copy: Dictionary["writing"]; label: string }) {
  const [method, setMethod] = useState<keyof typeof methods>("Telex");
  const [tone, setTone] = useState(1);
  const keys = `ma${methods[method][tone]}`;
  return (
    <div className="tones">
      <fieldset className="methods">
        <legend className="sr-only">{label}</legend>
        {(Object.keys(methods) as (keyof typeof methods)[]).map((name) => (
          <button type="button" key={name} aria-pressed={method === name}
            onClick={() => setMethod(name)}>{name}</button>
        ))}
      </fieldset>
      <div className="specimen" aria-hidden="true">
        <span>{keys.split("").map((key) => <kbd key={key}>{key}</kbd>)}</span>
        <ArrowRight />
        <em lang="vi">{syllables[tone]}</em>
      </div>
      <output className="sr-only">{method}: {keys} → {syllables[tone]}</output>
      <fieldset className="tone-options">
        <legend className="sr-only">{copy.label}</legend>
        {syllables.map((syllable, i) => (
          <button key={syllable} type="button" aria-pressed={tone === i} onClick={() => setTone(i)}>
            <span lang="vi">{syllable}</span>{copy.tones[i]}
          </button>
        ))}
      </fieldset>
    </div>
  );
}

import { ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import type { Releases } from "@/lib/releases";
import { LINKS } from "@/lib/site";
import { KeyTrace } from "./key-trace";
import { SectionHeading } from "./section-heading";
import { Performance } from "./performance";

function Paragraph({ text }: { text: string }) {
  return <p>{text.split(/`([^`]+)`/).map((part, i) => i % 2 ? <code key={i}>{part}</code> : part)}</p>;
}

export function Architecture({
  dict,
  releases,
}: {
  dict: Dictionary;
  releases: Releases;
}) {
  const a = dict.architecture;
  const src = `${LINKS.repoRs}/blob/v3.1.10`;
  const adapters = [
    ["Windows", a.windows, `${LINKS.repoWin}/blob/v1.4.6/crates/uvie-win/src/app.rs#L223-L235`],
    ["Linux", a.linux, `${LINKS.repoLinux}/blob/v1.3.6/crates/uvie-ffi/src/dispatch.rs#L114-L162`],
    ["macOS", a.mac, `${LINKS.repoMac}/blob/v3.1.6/Sources/UVieMac/Core/EngineBridge.swift`],
  ];
  return (
    <div className="frame">
      <section id="architecture" className="engine-story" aria-label={dict.nav.architecture}>
        <div className="walkthrough">
          <div>
            <SectionHeading eyebrow={dict.nav.architecture} title={a.title} subtitle={a.intro} />
            <Paragraph text={a.core} />
            <Paragraph text={a.host} />
            <Paragraph text={a.boundary} />
            <a className="text-link" href={`${LINKS.repoRs}/blob/master/src/ARCHITECT.md`}>
              {a.source} <ArrowUpRight />
            </a>
          </div>
          <KeyTrace copy={a.trace} source={src} />
        </div>
        <h3>{a.adapters}</h3>
        <dl className="adapters">
          {adapters.map(([os, text, url]) => (
            <div key={os}>
              <dt><a className="text-link" href={url}>{os} <ArrowUpRight /></a></dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <div className="spread benchmarks">
        <div>
          <SectionHeading eyebrow="Benchmark" title={dict.performance.title} subtitle={dict.performance.subtitle} />
          <a className="text-link" href={LINKS.repoRs}>
            uvie-rs v{releases.engine.version} <ArrowUpRight />
          </a>
        </div>
        <Performance dict={dict} />
      </div>
    </div>
  );
}

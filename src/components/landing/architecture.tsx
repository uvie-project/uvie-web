import { ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import type { Releases } from "@/lib/releases";
import { LINKS } from "@/lib/site";
import { SectionHeading } from "./section-heading";
import { Performance } from "./performance";

export function Architecture({
  dict,
  releases,
}: {
  dict: Dictionary;
  releases: Releases;
}) {
  return (
    <section className="frame spread" id="architecture">
      <div>
        <SectionHeading eyebrow={dict.nav.performance} title={dict.performance.title}
          subtitle={dict.performance.subtitle} />
        <a className="text-link" href={LINKS.repoRs}>
          uvie-rs v{releases.engine.version} <ArrowUpRight />
        </a>
      </div>
      <Performance dict={dict} />
    </section>
  );
}

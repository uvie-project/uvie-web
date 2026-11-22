import { ArrowUpRight, Cpu } from "lucide-react";
import { GithubIcon } from "@/components/github-icon";
import { BeamPath, Reveal, StaggerGroup, StaggerItem } from "@/components/motion";
import { SectionHeading } from "@/components/landing/section-heading";
import type { Dictionary } from "@/lib/i18n";
import type { Releases } from "@/lib/releases";
import { LINKS } from "@/lib/site";

export function Architecture({
  dict,
  releases,
}: {
  dict: Dictionary;
  releases: Releases;
}) {
  const a = dict.architecture;
  return (
    <section id="architecture" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <SectionHeading eyebrow={a.eyebrow} title={a.title} subtitle={a.subtitle} />

        <Reveal variant="scale" className="relative mx-auto mt-14 max-w-4xl">
          {/* Mobile vertical connector behind the stacked nodes */}
          <div
            aria-hidden
            className="absolute left-1/2 top-44 bottom-6 w-px -translate-x-1/2 border-l-2 border-dashed border-primary/40 md:hidden"
          />

          <div className="relative flex flex-col items-center">
            <div className="relative z-10 flex w-64 flex-col items-center rounded-2xl border-2 border-primary/40 bg-card px-6 py-5 text-center shadow-lg shadow-primary/10">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Cpu className="size-5" />
              </span>
              <span className="mt-2 font-heading text-lg font-extrabold">
                {a.engineName}
                <span className="ml-2 font-mono text-xs font-semibold text-muted-foreground">
                  v{releases.engine.version}
                </span>
              </span>
              <span className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {a.engineDesc}
              </span>
            </div>

            {/* Beam spacer: starts at engine card bottom-center, ends at
                each node column's top-center (16.67% / 50% / 83.33%). */}
            <div aria-hidden className="relative h-24 w-full md:h-28">
              <svg
                viewBox="0 0 900 112"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
              >
                <BeamPath d="M450 0 C 450 56, 150 56, 150 112" />
                <BeamPath d="M450 0 L 450 112" delay={0.15} />
                <BeamPath d="M450 0 C 450 56, 750 56, 750 112" delay={0.3} />
              </svg>
            </div>

            <div className="relative z-10 grid w-full gap-10 md:grid-cols-3 md:gap-6">
              {a.nodes.map((node) => (
                <div
                  key={node.name}
                  className="flex flex-col items-center rounded-2xl border border-border bg-card px-5 py-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="font-mono text-sm font-bold">{node.name}</span>
                  <span className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {node.tech}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <StaggerGroup className="mx-auto mt-14 grid max-w-4xl gap-5 sm:grid-cols-3">
          {a.points.map((pt) => (
            <StaggerItem key={pt.title} className="text-center">
              <h3 className="font-heading font-bold">{pt.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {pt.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal className="mt-10 text-center">
          <a
            href={LINKS.repoRs}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-border px-4 text-sm font-semibold transition-colors duration-200 hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
          >
            <GithubIcon className="size-4" />
            {a.cta}
            <ArrowUpRight className="size-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

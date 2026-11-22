import { Zap } from "lucide-react";
import { BenchBar, Reveal, StaggerGroup, StaggerItem } from "@/components/motion";
import { SectionHeading } from "@/components/landing/section-heading";
import type { Dictionary } from "@/lib/i18n";

export function Performance({ dict }: { dict: Dictionary }) {
  const perf = dict.performance;
  const maxNs = Math.max(...perf.bench.map((b) => b.ns));

  return (
    <section id="performance" className="scroll-mt-20 border-y border-border bg-muted/30">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div>
          <SectionHeading
            align="left"
            eyebrow={perf.eyebrow}
            title={perf.title}
            subtitle={perf.subtitle}
          />
          <StaggerGroup className="mt-8 space-y-4">
            {perf.bullets.map((b) => (
              <StaggerItem key={b.title} className="flex gap-3">
                <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Zap className="size-3.5" />
                </span>
                <div>
                  <h3 className="font-heading font-bold">{b.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {b.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        <Reveal variant="scale">
          <div className="animate-gradient-pan rounded-2xl bg-gradient-to-br from-primary/40 via-border to-chart-2/40 p-px">
            <div className="rounded-[calc(1rem-1px)] bg-card p-6 sm:p-8">
              <h3 className="font-heading text-lg font-bold">{perf.benchTitle}</h3>
              <div className="mt-6 space-y-5">
                {perf.bench.map((row) => {
                  const pct = Math.max(6, Math.sqrt(row.ns / maxNs) * 100);
                  return (
                    <div key={row.scenario}>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-sm font-medium">{row.scenario}</span>
                        <span className="shrink-0 font-mono text-sm font-bold text-primary">
                          {row.time}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-center gap-3">
                        <BenchBar pct={pct} className="flex-1" />
                        <span className="w-14 shrink-0 text-right font-mono text-[11px] text-muted-foreground">
                          {row.note}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
                {perf.benchFootnote}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

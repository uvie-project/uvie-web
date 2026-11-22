import { CountUp, StaggerGroup, StaggerItem } from "@/components/motion";
import type { Dictionary } from "@/lib/i18n";

export function Stats({ dict }: { dict: Dictionary }) {
  return (
    <section aria-label="Key numbers">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <StaggerGroup className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {dict.stats.items.map((item) => (
            <StaggerItem key={item.label}>
              <div className="rounded-2xl border border-transparent bg-gradient-to-b from-primary/15 via-border to-transparent p-px">
                <div className="rounded-[calc(1rem-1px)] bg-card px-4 py-6 text-center">
                  <CountUp
                    value={item.value}
                    className="font-heading text-3xl font-extrabold tracking-tight text-primary sm:text-4xl"
                  />
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {item.label}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

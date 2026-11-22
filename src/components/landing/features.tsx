import {
  AppWindow,
  ArrowRightToLine,
  Command,
  Keyboard,
  Languages,
  Pause,
  PenLine,
  RotateCcw,
  Search,
  Sparkles,
  Wand2,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SpotlightCard, StaggerGroup, StaggerItem } from "@/components/motion";
import { SectionHeading } from "@/components/landing/section-heading";
import { cn } from "cn";
import type { Dictionary } from "@/lib/i18n";

const ICONS: Record<string, LucideIcon> = {
  keyboard: Keyboard,
  sparkles: Sparkles,
  wand: Wand2,
  pen: PenLine,
  undo: RotateCcw,
  languages: Languages,
  zap: Zap,
  appwindow: AppWindow,
  pause: Pause,
  arrowtoright: ArrowRightToLine,
  command: Command,
  search: Search,
};

function KeyChip({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex h-7 items-center rounded-md border border-border bg-muted px-2 font-mono text-xs font-semibold">
      {children}
    </kbd>
  );
}

function Visual({ kind }: { kind: string }) {
  if (kind === "esc") {
    return (
      <div className="mt-auto flex items-center gap-2 pt-4">
        <KeyChip>viêt</KeyChip>
        <span className="rounded-md bg-accent px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-accent-foreground">
          Esc
        </span>
        <KeyChip>vieet</KeyChip>
      </div>
    );
  }
  if (kind === "edit") {
    return (
      <div className="mt-auto flex items-center gap-2 pt-4 font-mono text-lg">
        <span className="font-bold">do</span>
        <span className="inline-block h-5 w-0.5 translate-y-1 animate-caret rounded-full bg-primary" />
        <span className="font-bold">n</span>
        <KeyChip>s</KeyChip>
        <span aria-hidden className="text-primary">→</span>
        <span className="font-bold">dón</span>
      </div>
    );
  }
  return (
    <div className="mt-auto flex items-center gap-2 pt-4 font-mono text-sm">
      <KeyChip>mk</KeyChip>
      <span aria-hidden className="text-primary">→</span>
      <span className="font-bold">mình không</span>
    </div>
  );
}

export function Features({ dict }: { dict: Dictionary }) {
  return (
    <section id="features" className="scroll-mt-20 border-y border-border bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <SectionHeading
          eyebrow={dict.features.eyebrow}
          title={dict.features.title}
          subtitle={dict.features.subtitle}
        />

        <StaggerGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {dict.features.items.map((item, i) => {
            const Icon = ICONS[item.icon] ?? Sparkles;
            // Wide cards keep the 6-col bento rows gap-free (2+2+2 / 3+3).
            const wide = Boolean(item.visual) || i === 5 || i >= 10;
            return (
              <StaggerItem
                key={item.title}
                className={cn(wide ? "sm:col-span-2 lg:col-span-3" : "lg:col-span-2")}
              >
                <SpotlightCard className="h-full rounded-2xl">
                  <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                        <Icon className="size-5" />
                      </span>
                      {item.tag && (
                        <span className="rounded-full border border-border bg-muted px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                    {item.visual && <Visual kind={item.visual} />}
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}

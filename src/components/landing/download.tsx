import { ArrowUpRight, Download } from "lucide-react";
import { AppleIcon, LinuxIcon, WindowsIcon } from "@/components/os-icons";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion";
import type { Dictionary } from "@/lib/i18n";
import type { Releases } from "@/lib/releases";
import { LINKS } from "@/lib/site";

export function DownloadSection({
  dict,
  releases,
}: {
  dict: Dictionary;
  releases: Releases;
}) {
  const buttons = [
    { name: "macOS", version: `v${releases.mac.version}`, link: releases.mac.dmg, Icon: AppleIcon },
    { name: "Windows", version: `v${releases.win.version}`, link: releases.win.installer, Icon: WindowsIcon },
    { name: "Linux", version: `v${releases.linux.version}`, link: LINKS.aptRepo, Icon: LinuxIcon },
  ];
  const d = dict.download;
  return (
    <section id="download" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-chart-3 to-chart-2 px-6 py-14 text-center text-primary-foreground shadow-2xl shadow-primary/25 sm:px-12">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="dot-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(70%_80%_at_50%_50%,black,transparent)]" />
              <div className="animate-aurora-a absolute -top-16 -left-16 size-72 rounded-full bg-white/15 blur-3xl" />
              <div className="animate-aurora-b absolute -bottom-20 -right-10 size-80 rounded-full bg-chart-4/30 blur-3xl" />
            </div>

            <div className="relative">
              <p className="text-sm font-semibold uppercase tracking-widest text-white/80">
                {d.eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
                {d.title}
              </h2>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/85">
                {d.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                {buttons.map(({ name, version, link, Icon }) => (
                  <a
                    key={name}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-xl bg-white px-5 font-semibold text-zinc-900 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-white active:translate-y-0"
                  >
                    <Icon className="size-5 text-zinc-900" />
                    <span className="flex flex-col leading-tight">
                      <span className="text-sm">{name}</span>
                      <span className="text-[10px] font-medium text-zinc-500">
                        {version}
                      </span>
                    </span>
                    <Download className="size-4 text-zinc-500" />
                  </a>
                ))}
              </div>
              <a
                href={LINKS.releases}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-white/85 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-white"
              >
                {d.allReleases}
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </Reveal>

        <p className="mt-12 text-center text-sm font-semibold uppercase tracking-widest text-primary">
          {d.stepsLabel}
        </p>
        <StaggerGroup className="relative mx-auto mt-8 grid max-w-4xl gap-8 sm:grid-cols-3">
          <div
            aria-hidden
            className="absolute left-[16%] right-[16%] top-6 hidden border-t-2 border-dashed border-primary/30 sm:block"
          />
          {d.steps.map((step, i) => (
            <StaggerItem key={step.title} className="relative text-center">
              <span className="mx-auto flex size-12 items-center justify-center rounded-full border-2 border-primary/30 bg-background font-heading text-lg font-extrabold text-primary shadow-sm">
                {i + 1}
              </span>
              <h3 className="mt-4 font-heading font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

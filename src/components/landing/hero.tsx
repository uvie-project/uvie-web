import { ArrowRight, Download } from "lucide-react";
import { GithubIcon } from "@/components/github-icon";
import { AppleIcon, LinuxIcon, WindowsIcon } from "@/components/os-icons";
import { Bob, Reveal, StaggerGroup, StaggerItem, Tilt } from "@/components/motion";
import { TypingDemo } from "@/components/typing-demo";
import type { Dictionary } from "@/lib/i18n";
import type { Releases } from "@/lib/releases";
import { LINKS } from "@/lib/site";

export function Hero({ dict, releases }: { dict: Dictionary; releases: Releases }) {
  const platformButtons = [
    { name: "macOS", version: `v${releases.mac.version}`, link: releases.mac.dmg, Icon: AppleIcon },
    { name: "Windows", version: `v${releases.win.version}`, link: releases.win.installer, Icon: WindowsIcon },
    { name: "Linux", version: `v${releases.linux.version}`, link: LINKS.aptRepo, Icon: LinuxIcon },
  ];
  const titleWords = dict.hero.title.split(" ");
  const highlightWords = dict.hero.titleHighlight.split(" ");

  return (
    <section className="relative overflow-hidden">
      {/* Aurora blobs + dot grid backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(70%_60%_at_50%_30%,black,transparent)]" />
        <div className="animate-aurora-a absolute -top-24 left-[8%] size-[28rem] rounded-full bg-primary/20 blur-3xl" />
        <div className="animate-aurora-b absolute top-10 right-[4%] size-[24rem] rounded-full bg-chart-2/20 blur-3xl" />
        <div className="animate-aurora-c absolute bottom-0 left-[35%] size-[22rem] rounded-full bg-chart-4/15 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pb-28 lg:pt-24">
        <div>
          <StaggerGroup>
            <StaggerItem blur>
              <a
                href={LINKS.releases}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-full border border-border bg-card/80 py-1 pl-1 pr-3 text-xs font-medium shadow-sm backdrop-blur transition-colors duration-200 hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-ring"
              >
                <span className="rounded-full bg-primary px-2 py-0.5 font-bold text-primary-foreground">
                  {dict.hero.newsTag}
                </span>
                <span className="text-muted-foreground transition-colors duration-200 group-hover:text-foreground">
                  {dict.hero.newsLabel}
                </span>
                <ArrowRight className="size-3.5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5" />
                <span
                  aria-hidden
                  className="animate-shimmer absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />
              </a>
            </StaggerItem>

            <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              {titleWords.map((w) => (
                <StaggerItem key={w} blur className="inline-block">
                  {w}
                  {"\u00A0"}
                </StaggerItem>
              ))}
              <span className="animate-gradient-pan bg-gradient-to-r from-primary via-chart-2 to-primary bg-clip-text text-transparent">
                {highlightWords.map((w) => (
                  <StaggerItem key={w} blur className="inline-block">
                    {w}
                    {"\u00A0"}
                  </StaggerItem>
                ))}
              </span>
            </h1>

            <StaggerItem blur>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
                {dict.hero.subtitle}
              </p>
            </StaggerItem>

            <StaggerItem blur>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {platformButtons.map(({ name, version, link, Icon }) => (
                  <a
                    key={name}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn relative inline-flex h-12 cursor-pointer items-center gap-2.5 overflow-hidden rounded-xl bg-primary px-5 font-semibold text-primary-foreground shadow-md shadow-primary/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 focus-visible:outline-2 focus-visible:outline-ring active:translate-y-0"
                  >
                    <Icon className="size-5" />
                    <span className="flex flex-col leading-tight">
                      <span className="text-sm">{name}</span>
                      <span className="text-[10px] font-medium opacity-80">
                        {version}
                      </span>
                    </span>
                    <Download className="size-4 opacity-70" />
                    <span
                      aria-hidden
                      className="absolute inset-y-0 w-1/3 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/btn:translate-x-[300%]"
                    />
                  </a>
                ))}
                <a
                  href={LINKS.repoRs}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-xl border border-border bg-card/70 px-5 text-sm font-semibold backdrop-blur transition-colors duration-200 hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <GithubIcon className="size-4" />
                  {dict.hero.ctaGithub}
                </a>
              </div>
            </StaggerItem>

            <StaggerItem blur>
              <p className="mt-5 text-sm text-muted-foreground">
                {dict.hero.ctaNote}
              </p>
            </StaggerItem>
          </StaggerGroup>
        </div>

        <Reveal
          delay={0.2}
          variant="scale"
          className="relative w-full max-w-[30rem] self-center lg:justify-self-end"
        >
          <div className="relative">
            <Tilt max={4}>
              <TypingDemo />
            </Tilt>
            {dict.hero.chips.map((chip, i) => (
              <Bob
                key={chip}
                delay={i * 0.5}
                className={
                  i === 0
                    ? "absolute -top-5 -left-2 sm:-left-8"
                    : i === 1
                      ? "absolute -right-2 top-1/2 sm:-right-8"
                      : "absolute -bottom-5 left-10"
                }
              >
                <span className="inline-flex items-center rounded-full border border-border bg-card/90 px-3 py-1.5 font-mono text-[11px] font-semibold shadow-lg backdrop-blur">
                  {chip}
                </span>
              </Bob>
            ))}
          </div>
          <p className="mt-5 text-center text-xs text-muted-foreground">
            {dict.hero.demoHint}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

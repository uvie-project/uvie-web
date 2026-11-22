import Image from "next/image";
import { Check, Download, Terminal } from "lucide-react";
import { GithubIcon } from "@/components/github-icon";
import { AppleIcon, LinuxIcon, WindowsIcon } from "@/components/os-icons";
import {
  CopyButton,
  Reveal,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
  Tilt,
} from "@/components/motion";
import { SectionHeading } from "@/components/landing/section-heading";
import type { Dictionary } from "@/lib/i18n";
import type { Releases } from "@/lib/releases";
import { href, LINKS } from "@/lib/site";

function TerminalBlock({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-zinc-950 shadow-lg dark:bg-zinc-900">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 flex items-center gap-1.5 text-xs font-medium text-zinc-400">
          <Terminal className="size-3.5" />
          {title}
        </span>
      </div>
      <div className="space-y-1 p-4 font-mono text-xs leading-relaxed text-zinc-100">
        {lines.map((line, i) => (
          <div key={i} className="group/line flex items-start gap-2">
            <span className="mt-px shrink-0 select-none text-primary">$</span>
            <code className="min-w-0 flex-1 break-all">{line}</code>
            <CopyButton text={line} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Platforms({
  dict,
  releases,
}: {
  dict: Dictionary;
  releases: Releases;
}) {
  const p = dict.platforms;
  const cardMeta = [
    {
      Icon: AppleIcon,
      version: `v${releases.mac.version}`,
      download: releases.mac.dmg,
      source: LINKS.repoMac,
    },
    {
      Icon: WindowsIcon,
      version: `v${releases.win.version}`,
      download: releases.win.installer,
      source: LINKS.repoWin,
    },
    {
      Icon: LinuxIcon,
      version: `v${releases.linux.version}`,
      download: LINKS.aptRepo,
      source: LINKS.repoLinux,
    },
  ];
  return (
    <section id="platforms" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <SectionHeading
          eyebrow={p.eyebrow}
          title={p.title}
          subtitle={p.subtitle}
        />

        <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-3">
          {p.cards.map((card, i) => {
            const meta = cardMeta[i];
            return (
              <StaggerItem key={card.name}>
                <SpotlightCard className="h-full rounded-2xl">
                  <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                        <meta.Icon className="size-6" />
                      </span>
                      <div>
                        <h3 className="font-heading text-lg font-bold">
                          {card.name}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {card.tagline}
                        </p>
                      </div>
                      <span className="ml-auto rounded-full border border-border bg-muted px-2.5 py-1 font-mono text-[11px] font-semibold">
                        {meta.version}
                      </span>
                    </div>
                    <p className="mt-4 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      {card.requirement}
                    </p>
                    <ul className="mt-4 flex-1 space-y-2.5">
                      {card.bullets.map((b) => (
                        <li key={b} className="flex gap-2.5 text-sm">
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                          <span className="leading-relaxed">{b}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex items-center gap-2.5">
                      <a
                        href={meta.download}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-ring active:translate-y-px"
                      >
                        <Download className="size-4" />
                        {p.ctaDownload}
                      </a>
                      <a
                        href={meta.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium transition-colors duration-200 hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
                      >
                        <GithubIcon className="size-4" />
                        {p.ctaSource}
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Windows showcase */}
        <Reveal className="mt-16" variant="left">
          <div id="windows" className="grid items-center gap-8 scroll-mt-24 lg:grid-cols-2">
            <div>
              <h3 className="font-heading text-2xl font-extrabold tracking-tight">
                {p.winShowcase.title}
              </h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {p.winShowcase.note}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={releases.win.installer}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-ring active:translate-y-px"
                >
                  <Download className="size-4" />
                  {p.ctaDownload} · v{releases.win.version}
                </a>
                <a
                  href={releases.win.zip}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium transition-colors duration-200 hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {p.winShowcase.zipCta}
                </a>
              </div>
            </div>
            <Tilt max={5}>
              <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-primary/10">
                <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
                  <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="size-2.5 rounded-full bg-[#febc2e]" />
                  <span className="size-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-3 text-xs font-medium text-muted-foreground">
                    uvie-win
                  </span>
                </div>
                <Image
                  src={href("/images/uvie-win-settings.png")}
                  alt={p.winShowcase.screenshotAlt}
                  width={765}
                  height={592}
                  className="h-auto w-full"
                />
              </div>
            </Tilt>
          </div>
        </Reveal>

        {/* Linux install */}
        <Reveal className="mt-16 scroll-mt-24" variant="right">
          <div id="linux" className="scroll-mt-24">
            <h3 className="font-heading text-2xl font-extrabold tracking-tight">
              {p.linux.title}
            </h3>
            <p className="mt-3 text-sm font-semibold uppercase tracking-widest text-primary">
              {p.linux.pathsLabel}
            </p>
            <StaggerGroup className="mt-4 grid gap-3 sm:grid-cols-3">
              {p.linux.paths.map((path) => (
                <StaggerItem
                  key={path.name}
                  className="flex items-start gap-2.5 rounded-xl border border-border bg-card p-3.5"
                >
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <Check className="size-3.5" />
                  </span>
                  <span className="text-sm">
                    <code className="font-mono font-semibold">{path.name}</code>
                    <span className="mt-0.5 block text-muted-foreground">
                      {path.desc}
                    </span>
                  </span>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              <TerminalBlock
                title={p.linux.debianTitle}
                lines={p.linux.debianSteps}
              />
              <TerminalBlock
                title={p.linux.otherTitle}
                lines={p.linux.otherSteps}
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={LINKS.aptRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-ring active:translate-y-px"
              >
                {p.linux.cta}
              </a>
              <a
                href={releases.linux.tarball}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium transition-colors duration-200 hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
              >
                <Download className="size-4" />
                tarball · v{releases.linux.version}
              </a>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              {p.linux.footnote}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

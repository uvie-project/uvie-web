import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import { Commands, GuideLinks } from "@/components/commands";
import type { Dictionary } from "@/lib/i18n";
import type { Releases } from "@/lib/releases";
import { href, LINKS } from "@/lib/site";
import { SectionHeading } from "./section-heading";

export function Platforms({
  dict,
  releases,
}: {
  dict: Dictionary;
  releases: Releases;
}) {
  const p = dict.platforms;
  const { linux, winShowcase, copy, copied, copyFailed } = p;
  const labels = { copy, copied, copyFailed };
  return (
    <section id="platforms" className="install">
      <div className="frame spread">
        <SectionHeading eyebrow={dict.nav.platforms} title={p.title} />
        <div className="guides">
          <GuideLinks />
          {[
            { id: "macos", name: "macOS", repo: LINKS.repoMac, history: LINKS.releases, url: releases.mac.dmg, content: (
              <><p>{p.mac}</p><p>{p.imk}</p></>
            ) },
            { id: "windows", name: "Windows", repo: LINKS.repoWin, history: LINKS.releasesWin, url: releases.win.installer, content: (
              <>
                <p>{winShowcase.note}</p>
                <a className="text-link" href={releases.win.zip}>{winShowcase.zipCta}<ArrowUpRight /></a>
                <Image className="settings" src={href("/images/uvie-win-settings.png")}
                  alt={winShowcase.screenshotAlt} width={765} height={592} />
              </>
            ) },
            { id: "linux", name: "Linux", repo: LINKS.repoLinux, history: LINKS.releasesLinux, url: releases.linux.tarball, content: (
              <>
                <p>{linux.pathsLabel}</p>
                <ul>
                  {linux.paths.map(({ name, desc }) => <li key={name}><code>{name}</code>: {desc}</li>)}
                </ul>
                <Commands title={linux.debianTitle} lines={linux.debianSteps} labels={labels} />
                <a href={LINKS.aptRepo} className="text-link">{linux.cta}<ArrowUpRight /></a>
                <Commands title={linux.otherTitle} lines={linux.otherSteps} labels={labels} />
                <p>{linux.footnote}</p>
              </>
            ) },
          ].map(({ id, name, repo, history, url, content }) => (
            <details id={id} key={id}>
              <summary>{name}<Plus aria-hidden /></summary>
              <div className="guide">
                {content}
                <div className="actions">
                  <a className="text-link" href={url}>{p.ctaDownload} {name}<ArrowUpRight /></a>
                  <a className="text-link" href={history}>{dict.footer.releases}<ArrowUpRight /></a>
                  <a className="text-link" href={repo}>{p.ctaSource}<ArrowUpRight /></a>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

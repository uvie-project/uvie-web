import { ArrowDownToLine } from "lucide-react";
import { AppleIcon, LinuxIcon, WindowsIcon } from "@/components/os-icons";
import type { Dictionary } from "@/lib/i18n";
import type { Releases } from "@/lib/releases";

export function DownloadSection({
  dict,
  releases,
}: {
  dict: Dictionary;
  releases: Releases;
}) {
  const options = [
    { os: "macOS", Icon: AppleIcon, url: releases.mac.dmg, version: releases.mac.version, info: "13+ · Apple Silicon & Intel", ext: "DMG" },
    { os: "Windows", Icon: WindowsIcon, url: releases.win.installer, version: releases.win.version, info: "10 (1809+) / 11 · x64", ext: "EXE" },
    { os: "Linux", Icon: LinuxIcon, url: releases.linux.tarball, version: releases.linux.version, info: "X11 / Wayland · x86_64", ext: "TAR.GZ" },
  ];
  return (
    <section id="download" className="downloads" aria-label={dict.nav.download}>
      <div className="frame downloads-line">
        {options.map(({ os, Icon, url, version, info, ext }) => (
          <a key={os} href={url}>
            <Icon className="os-icon" />
            <span>
              <span className="sr-only">{dict.nav.download} </span>
              <strong>{os}</strong> <code>v{version}</code>
              <small>{info}</small>
            </span>
            <span className="file-tag"><ArrowDownToLine />{ext}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

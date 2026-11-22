export const SITE_URL = "https://uvie-project.github.io";

// Single place to bump release versions; download URLs interpolate these.
export const VERSIONS = {
  mac: "3.0.2",
  win: "1.4.2",
  linux: "1.3.2",
  engine: "3.1.5",
} as const;

export const LINKS = {
  githubOrg: "https://github.com/uvie-project",
  repoMac: "https://github.com/uvie-project/uvie-mac",
  repoRs: "https://github.com/uvie-project/uvie-rs",
  repoWin: "https://github.com/uvie-project/uvie-win",
  repoLinux: "https://github.com/uvie-project/uvie-linux",
  releases: "https://github.com/uvie-project/uvie-mac/releases",
  releasesWin: "https://github.com/uvie-project/uvie-win/releases",
  releasesLinux: "https://github.com/uvie-project/uvie-linux/releases",
  linuxDownload:
    "https://github.com/uvie-project/uvie-linux/releases/latest/download/uvie-for-linux-x86_64.tar.gz",
  aptRepo: "https://uvie-project.github.io/uvie-linux",
  winDownload:
    "https://github.com/uvie-project/uvie-win/releases/latest/download/uvie-for-windows-x86_64.zip",
  winInstaller: `https://github.com/uvie-project/uvie-win/releases/latest/download/uvie-win-${VERSIONS.win}-x64-setup.exe`,
  macDownload: `https://github.com/uvie-project/uvie-mac/releases/latest/download/UVieMac-${VERSIONS.mac}-universal.dmg`,
  issues: "https://github.com/uvie-project/uvie-mac/issues",
} as const;

export function href(path: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") ?? "";
  return `${basePath}${path}`;
}

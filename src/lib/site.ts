export const SITE_URL = "https://uvie-project.github.io";

// Used only when the GitHub Releases API is unreachable at build time.
export const FALLBACK_VERSIONS = {
  mac: "3.1.6",
  win: "1.4.6",
  linux: "1.3.6",
  engine: "3.1.10",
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
  aptRepo: "https://uvie-project.github.io/uvie-linux",
  issues: "https://github.com/uvie-project/uvie-mac/issues",
} as const;

export function href(path: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") ?? "";
  return `${basePath}${path}`;
}

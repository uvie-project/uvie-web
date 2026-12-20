import { cache } from "react";
import { FALLBACK_VERSIONS } from "@/lib/site";

export type Releases = {
  mac: { version: string; dmg: string };
  win: { version: string; installer: string; zip: string };
  linux: { version: string; tarball: string };
  engine: { version: string };
};

const API_BASE =
  process.env.UVIE_RELEASES_API ?? "https://api.github.com";

const REPOS = {
  mac: "uvie-mac",
  win: "uvie-win",
  linux: "uvie-linux",
  engine: "uvie-rs",
} as const;

type RepoKey = keyof typeof REPOS;

type Asset = { name?: string; browser_download_url?: string };
type ReleaseJson = { tag_name?: string; assets?: Asset[] };

function fallbackFor(repo: RepoKey, reason: string): Releases[RepoKey] {
  console.warn(`[releases] ${repo}: using fallback (${reason})`);
  const v = FALLBACK_VERSIONS[repo];
  switch (repo) {
    case "mac":
      return {
        version: v,
        dmg: `https://github.com/uvie-project/uvie-mac/releases/download/v${v}/UVieMac-${v}-universal.dmg`,
      };
    case "win":
      return {
        version: v,
        installer: `https://github.com/uvie-project/uvie-win/releases/download/v${v}/uvie-win-${v}-x64-setup.exe`,
        zip: `https://github.com/uvie-project/uvie-win/releases/download/v${v}/uvie-for-windows-x86_64.zip`,
      };
    case "linux":
      return {
        version: v,
        tarball: `https://github.com/uvie-project/uvie-linux/releases/download/v${v}/uvie-for-linux-x86_64.tar.gz`,
      };
    case "engine":
      return { version: v };
  }
}

function assetUrl(
  assets: Asset[] | undefined,
  match: (name: string) => boolean,
): string | undefined {
  const asset = assets?.find((a) => a.name && match(a.name));
  return asset?.browser_download_url;
}

async function fetchRepo(repo: RepoKey): Promise<Releases[RepoKey]> {
  let json: ReleaseJson;
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }
    // Static export fetches once at build time. A persistent force-cache
    // otherwise keeps pointing at the previous release on incremental builds.
    const res = await fetch(
      `${API_BASE}/repos/uvie-project/${REPOS[repo]}/releases/latest`,
      { headers, signal: AbortSignal.timeout(8000) },
    );
    if (!res.ok) return fallbackFor(repo, `HTTP ${res.status}`);
    json = await res.json();
  } catch (e) {
    return fallbackFor(repo, e instanceof Error ? e.message : "fetch failed");
  }

  const version = json.tag_name?.replace(/^v/, "");
  if (!version || !Array.isArray(json.assets)) {
    return fallbackFor(repo, "malformed response");
  }

  switch (repo) {
    case "mac": {
      const dmg = assetUrl(json.assets, (n) => n.endsWith("-universal.dmg"));
      if (!dmg) return fallbackFor(repo, "dmg asset missing");
      return { version, dmg };
    }
    case "win": {
      const installer = assetUrl(json.assets, (n) =>
        n.endsWith("-x64-setup.exe"),
      );
      const zip = assetUrl(
        json.assets,
        (n) => n === "uvie-for-windows-x86_64.zip",
      );
      if (!installer || !zip) {
        return fallbackFor(repo, "installer/zip asset missing");
      }
      return { version, installer, zip };
    }
    case "linux": {
      const tarball = assetUrl(
        json.assets,
        (n) => n === "uvie-for-linux-x86_64.tar.gz",
      );
      if (!tarball) return fallbackFor(repo, "tarball asset missing");
      return { version, tarball };
    }
    case "engine":
      return { version };
  }
}

export const getReleases = cache(async (): Promise<Releases> => {
  const [mac, win, linux, engine] = (await Promise.all([
    fetchRepo("mac"),
    fetchRepo("win"),
    fetchRepo("linux"),
    fetchRepo("engine"),
  ])) as [Releases["mac"], Releases["win"], Releases["linux"], Releases["engine"]];
  return { mac, win, linux, engine };
});

import { currentReleasePair, engines, publishedVersion } from "../data/site";

export interface ReleaseInfo {
  product: "Core" | "Agent";
  tag: string;
  url: string;
  publishedAt: string;
  prerelease: boolean;
  assets: { name: string; url: string }[];
  live: boolean;
}

interface GitHubRelease {
  tag_name: string;
  html_url: string;
  published_at: string;
  draft: boolean;
  prerelease: boolean;
  assets: { name: string; browser_download_url: string }[];
}

const requiredAssetPatterns: Record<"Core" | "Agent", RegExp[]> = {
  Core: [
    /^certael-godot-4\.8-.*\.zip$/,
    /^certael-unity-6000\.3-.*\.tgz$/,
    /^certael-unreal-5\.8-.*\.zip$/,
    /^certael-setup-win-x64-.*\.zip$/,
    /^certael-setup-linux-x64-.*\.tar\.gz$/,
    /^certael-setup-osx-arm64-.*\.tar\.gz$/,
    /^certael-setup-osx-x64-.*\.tar\.gz$/,
    /^checksums-sha256\.txt$/,
  ],
  Agent: [
    /^certael-agent-windows-x86_64\.zip$/,
    /^certael-agent-linux-x86_64\.tar\.gz$/,
    /^certael-agent-macos-arm64\.tar\.gz$/,
    /^certael-agent-macos-x86_64\.tar\.gz$/,
    /^checksums-sha256\.txt$/,
  ],
};

export function missingReleaseAssets(product: "Core" | "Agent", assetNames: string[]): string[] {
  return requiredAssetPatterns[product]
    .filter((pattern) => !assetNames.some((name) => pattern.test(name)))
    .map((pattern) => pattern.source);
}

export const fallbackReleases: ReleaseInfo[] = [
  {
    product: "Core",
    ...currentReleasePair.core,
    publishedAt: publishedVersion === "v1.0.0" ? "2026-12-26" : "2026-12-14",
    prerelease: publishedVersion.includes("-"),
    assets: [],
    live: false,
  },
  {
    product: "Agent",
    ...currentReleasePair.agent,
    publishedAt: publishedVersion === "v1.0.0" ? "2026-12-26" : "2026-12-14",
    prerelease: publishedVersion.includes("-"),
    assets: [],
    live: false,
  },
];

export function selectRelease(releases: GitHubRelease[], target?: string): GitHubRelease | undefined {
  return releases.find((release) => !release.draft && (!target || release.tag_name === target));
}

async function fetchRelease(product: "Core" | "Agent", repository: string): Promise<ReleaseInfo> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "Certael-Website",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  const response = await fetch(`https://api.github.com/repos/violetweather/${repository}/releases?per_page=10`, {
    headers,
    signal: AbortSignal.timeout(8_000),
  });
  if (!response.ok) throw new Error(`GitHub release lookup failed for ${repository}: ${response.status}`);
  const target = product === "Core" ? currentReleasePair.core.tag : currentReleasePair.agent.tag;
  const release = selectRelease((await response.json()) as GitHubRelease[], target);
  if (!release) throw new Error(`No published release found for ${repository}`);
  if (release.prerelease !== target.includes("-")) throw new Error("Unexpected GitHub release channel");
  const missing = missingReleaseAssets(product, release.assets.map((asset) => asset.name));
  if (product === "Core") {
    for (const file of [`certael-godot-4.7-${target}.zip`, `certael-suite-${target}.signed.json`, `certael-server-sdks-${target}.tar.gz`]) {
      if (!release.assets.some(asset => asset.name === file)) missing.push(file);
    }
    for (const { artifact } of engines) {
      if (!release.assets.some(asset => asset.name === artifact)) missing.push(artifact);
    }
  }
  if (missing.length > 0) throw new Error(`${repository} ${release.tag_name} is missing expected release assets: ${missing.join(", ")}`);
  return {
    product,
    tag: release.tag_name,
    url: release.html_url,
    publishedAt: release.published_at,
    prerelease: release.prerelease,
    assets: release.assets.map((asset) => ({ name: asset.name, url: asset.browser_download_url })),
    live: true,
  };
}

let releasePromise: Promise<ReleaseInfo[]> | undefined;

async function resolveReleases(): Promise<ReleaseInfo[]> {
  try {
    return await Promise.all([
      fetchRelease("Core", "Certael"),
      fetchRelease("Agent", "Certael-Agent"),
    ]);
  } catch (error) {
    if (process.env.REQUIRE_LIVE_RELEASES === "1") throw error;
    console.warn(`Using checked-in release fallback: ${String(error)}`);
    return fallbackReleases;
  }
}

export function getReleases(): Promise<ReleaseInfo[]> {
  releasePromise ??= resolveReleases();
  return releasePromise;
}

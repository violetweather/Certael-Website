# Certael Website

Source repository for Certael's public GitHub Pages site. The site introduces [Certael Core](https://github.com/violetweather/Certael), the optional [Certael Agent](https://github.com/violetweather/Certael-Agent), and the supported Godot, Unity, and Unreal installation paths.

The website hosts the complete public getting-started, operations, integration,
and extension guides. Core and Agent security contracts in their source
repositories remain normative when a guide and an implementation differ.

The changelog tracks every public Core and Agent tag, including tag-only release
engineering iterations, implementations, fixes, breaking changes, and migration
guidance. Add its entry in the same change that introduces a future public tag.

The documentation is versioned with the Website release and names its supported
Core and Agent pair in `src/data/site.ts`.

## Release pair for 0.5.0-alpha.1

[Core packages](https://github.com/violetweather/Certael/releases/tag/v0.5.0-alpha.1) ·
[Agent packages](https://github.com/violetweather/Certael-Agent/releases/tag/v0.5.0-alpha.1) ·
[Upgrade guide](https://violetweather.github.io/Certael-Website/docs/platform-upgrade/)

The guide covers the direct move from Core 0.4.0-alpha.4 and Agent
0.4.0-alpha.1, backup rehearsal, migrations 026 through 028, coordinator
003 and same-prefix Agent recovery. Fresh installations start at Get Started.
Use Node.js 22 or newer. Verify both release tags, their archives and checksum
files before deploying the site.

## Local development

```bash
npm ci
npm run dev
```

The project-site base path is `/Certael-Website/`. Open `http://localhost:4321/Certael-Website/`.

## Verification

```bash
npm run verify
npx playwright install --with-deps chromium
npm run test:e2e
```

Normal local builds fall back to checked-in release metadata if GitHub is unavailable. Pages deployment sets `REQUIRE_LIVE_RELEASES=1`, so it fails instead of publishing stale or broken release links.

## Publishing

`main` deploys through the least-privilege Pages workflow. Configure **Settings → Pages → Source → GitHub Actions**. The repository and deployed website are public.

Do not store signing keys, production configuration, private vulnerabilities, player data, or unpublished security findings here. Browser-delivered HTML, CSS, JavaScript, and assets are public even when the source repository is private.

## Updating release guides

The [upgrade guide](src/data/docs.ts) takes Core 0.4.0-alpha.4 and optional
Agent 0.4.0-alpha.1 directly to 0.5.0-alpha.1. Open
`/Certael-Website/docs/platform-upgrade/` locally. Confirm that Get Started,
the installation guide and the desktop Agent guide link to that same route.
Check both mobile and desktop layouts and the rollback section.

Published downloads are maintained independently in `src/data/site.ts`.
Follow [AGENTS.md](AGENTS.md) when promoting verified releases.

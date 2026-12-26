# Changelog

## [Unreleased]

## [1.0.0] - 2026-12-26

- Added the direct Core and Agent upgrade from 0.5.0-alpha.1, including installation diagnostics, unchanged schema journals, optional Vault signing and rollback.
- Added 1.0.0 release limitations, gameplay examples and rule comparison guidance. All eight homepages link to the rollout instructions.
- Kept download selection independent of the guide. Verify both published asset sets before changing the release pair.

## [0.5.0-alpha.1] - 2026-12-14

- Updated the release cards, engine downloads and setup instructions to the matching Core and Agent prereleases. Added separate migration notes for both products.

- Clarified when to stop for pending Agent updates, how to test a shared installation as a player and how rollback swaps the two slots.

- Added a direct upgrade guide from Core 0.4.0-alpha.4 and Agent 0.4.0-alpha.1 to 0.5.0-alpha.1. It covers backup, migrations, game packages, desktop activation and rollback.

## [0.4.0-alpha.4] - 2026-12-12

- Replaced the Certael mark with the new seal: a gradient C with a check inside. The header, footer, favicon, and social preview image use it.
- Added translated homepages in Spanish, French, German, Brazilian Portuguese, Italian, Polish, and Russian, with localized navigation, footer, and capability cards, `hreflang` links, and a footer language switcher. Installation guides and documentation stay in English and are labeled as such.
- Added a responsive game landscape, direct links to all three engine guides and a console gallery with keyboard-accessible enlarged views.
- Updated the setup tool, engine packages and release history to Core v0.4.0-alpha.4. The Godot guide links to the desktop package for both 4.8 and 4.7.
- Fixed the code sample layout on narrow phones and added browser tests for guide links, screenshot themes, zoom and mobile copy controls.
- Shortened the homepage summary to 20 words in every language, removed numbered and decorative labels, and replaced em dashes in page titles and homepage copy.
- Made the comparison table and setup code samples keyboard-focusable scroll regions on narrow screens.
- Redesigned every page with a light and a dark theme. The site follows the system setting, and a header button switches themes and remembers the choice without a flash on the next page.
- Rebuilt the color tokens with `light-dark()`. Violet is the only accent and marks links, selected controls, focus rings, check marks, and verified results on every page. Green, amber, and red appear only in status pills.
- Paired Core and Agent with a sticky gallery. The capability grid, comparison table, footer and code samples adapt components from Magic UI, Hirael and Kibo UI.
- Added full-width console screenshots to the Core page (signed rule packs and protection profiles) and the Security page (audit log), and gave every inner page the same page header.
- Added a Canvas UI Decrypt Reveal lens to the Cases screenshot. Inside the lens the screenshot shows as hex bytes, and outside it the real image is untouched. Its code is 7.2 kB gzip, loads after the page has loaded, pauses off-screen and in hidden tabs, and does not run under reduced motion or without WebGL2. The plain screenshot shows instead.
- Added platform tabs and copy buttons to the Agent install and registration commands, the setup builder, engine guides, and documentation code samples.
- Added previous and next links to documentation articles and grouped the capability list on the Core and Status pages by product.
- Replaced numbered engine guide labels with plain section names, and replaced the remaining em dashes in documentation summaries.
- Loaded fewer font files: Geist and Geist Mono now ship only the latin, latin-ext, and cyrillic subsets, and the page preloads latin Geist.
- Pinned every dependency that was set to `latest` to the version in the lockfile, and added `@phosphor-icons/react`. See `THIRD_PARTY_NOTICES.md` for copied component source and licenses.
- Updated dependencies inside their version ranges to clear the high and critical npm advisories: Astro 7.0.9 to 7.3.8, React 19.2.7 to 19.3.1, Vitest 4.1.10 to 4.1.12, Playwright 1.61.1 to 1.65.1, and axe-core 4.12.1 to 4.14.0. One moderate Astro advisory remains. Its fix is in Astro 7.4.7, which needs Node.js 22.23.4 or later.
- Fixed the phone menu button. Its accessible name was "Open navigation" while its visible text was "Menu" (WCAG 2.5.3). The name is now the visible text.
- Added end-to-end tests for the theme toggle, the reduced-motion canvas fallback, lazy loading of the canvas code, and keyboard use of the code tabs.

## [0.4.0-alpha.2] - 2026-07-18

- Added a complete hosted documentation system with 15 searchable guides covering installation, Auth0 console access, evidence and cases, economy/collusion, engine SDKs, Unreal Blueprints, TypeScript, backend providers, WASM, platform proofs, multi-region continuity, and release verification.
- Reworked the full public site through the Impeccable workflow with documented product and design context, a restrained technical-publication direction, responsive navigation, WCAG 2.2 AA behavior, and no unresolved hard-ban patterns.
- Updated the supported release pair to Core `v0.4.0-alpha.2` and Agent `v0.4.0-alpha.1`, including the native setup archives and protected-launch splash.
- Expanded desktop and mobile accessibility coverage to the documentation shell and interactive guide search.
- Hardened the deployed responsive experience with opaque mobile navigation, a compact documentation disclosure, complete Blueprint search matching, and a warning-free interactive system map.

[0.4.0-alpha.2]: https://github.com/violetweather/Certael-Website/compare/v0.4.0-alpha.1...v0.4.0-alpha.2

## [0.4.0-alpha.1] - 2026-07-17

- Published the Core `v0.4.0-alpha.1` platform release entry and migration guidance.
- Updated current Core downloads for Godot, Unity, and Unreal while retaining Agent `v0.3.0-alpha.3` compatibility.
- Documented the durable evidence pipeline, investigation console, economy/collusion protections, integration packages, TypeScript/WASM extensibility, platform-proof distinction, and regional continuity boundary.

[0.4.0-alpha.1]: https://github.com/violetweather/Certael-Website/compare/v0.3.0-alpha.3...v0.4.0-alpha.1

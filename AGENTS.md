# Certael Website maintenance

## Direct upgrade to 1.0.0

Document one step from Core `0.5.0-alpha.1` and optional Agent `0.5.0-alpha.1`
to `1.0.0` for both. Keep the source versions fixed in this guide
even after later releases. The release cards show available downloads.

- Edit `src/data/docs.ts` under `platform-upgrade`. Keep the existing URL
  and section anchors. Check the Get Started page, Docs search and related
  installation, SDK, Agent and multi-region links under the Astro base path.
- Confirm the API journal stays at 028, the optional coordinator
  migration 003, the same-prefix Agent install and rollback. Keep fresh
  credential generation out of upgrade steps.
- Verify source tags and actual assets independently for Core and Agent.
  Do not send readers to missing downloads. Check the guide on mobile and desktop.

## Publication checks

1. Inspect the actual Core and Agent releases, uploaded artifacts and verification evidence separately. A branch, tag or successful local build alone cannot supply a public download.
2. Keep the verified public pair in `src/data/site.ts` until matching packages exist. When publishing a change, update the changelog, engine snippets, setup builder, translated copy and version tests together.
3. Verify both new-install and upgrade paths against the exact artifact names. Keep the API journal at 028 and coordinator at 003 on both versions. Agent is optional and has its own version.
4. Use Node 22 or newer and run `npm ci`, `npm run verify`, then `npm run test:e2e` with Chromium available. Check the base path, mobile navigation and links to the upgrade guide. Record any untested platforms.

## Publishing 1.0.0

The guide may precede the binaries. Keep `publishedVersion` on the previous
verified pair during staging. Set it to `v1.0.0` only after both repositories
publish non-draft releases with all required archives, checksums and provenance.
Run `REQUIRE_LIVE_RELEASES=1 npm run verify` followed by the browser suite.
Check both product changelogs and the release URLs in the built site.
Preserve historical dates, archived checksums and the screenshot's real version.

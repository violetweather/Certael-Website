---
name: Certael Public Website
description: A precise public product and documentation system for a server-authoritative security platform.
colors:
  # Each token is light-dark(light value, dark value). Source of truth: src/styles/global.css.
  canvas: "light-dark(#f8f9fe, #090e1c)"
  surface: "light-dark(#fefeff, #101729)"
  raised: "light-dark(#eef1fa, #182036)"
  code: "light-dark(#f3f5fb, #070c18)"
  line: "light-dark(#dce1ef, #232d44)"
  line-strong: "light-dark(#bdc6df, #3a4562)"
  ink: "light-dark(#10162c, #f4f6ff)"
  ink-2: "light-dark(#39435f, #c8d0e6)"
  ink-3: "light-dark(#535f7a, #9daac6)"
  accent: "light-dark(#5240c5, #b1acff)"
  ok: "light-dark(oklch(47% 0.11 155), oklch(80% 0.11 155))"
  warn: "light-dark(oklch(50% 0.11 70), oklch(82% 0.12 78))"
  fail: "light-dark(oklch(51% 0.17 25), oklch(74% 0.14 24))"
typography:
  display:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 600
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 400
  code:
    fontFamily: "Geist Mono Variable, ui-monospace, Cascadia Code, Consolas, monospace"
    fontWeight: 400
rounded:
  control: "8px"
  panel: "12px"
  sheet: "20px"
  pill: "999px"
spacing:
  section: "6rem (4rem below 680px)"
  frame: "clamp(20px, 4vw, 40px)"
---

# Design System: Certael Public Website

## Design direction

Certael is an open-source anti-cheat project for game developers. The homepage opens with an illustrated multiplayer world and a clear explanation of server authority. Installation guides and the operator console provide the technical detail. Keep the product mark and Geist type family consistent across the site.

| Dial | Value | Reason |
|---|---|---|
| DESIGN_VARIANCE | 7 | A wide landscape and an asymmetric console gallery lead into structured guides. |
| MOTION_INTENSITY | 4 | Short entrances and control feedback leave the illustration still and the copy readable. |
| VISUAL_DENSITY | 4 | The overview has room for the artwork. Documentation uses a tighter reading layout. |

## Imagery

The illustrated landscape in `src/assets/portal.png` is decorative. Use an empty alt and serve responsive WebP sizes. On desktop, the dark left side carries the headline. On small screens, place the player and portal below the buttons. The illustration stays the same across themes.

Use actual console captures for the product. The Cases screen follows manual theme changes. Its optional Decrypt Reveal lens loads only when the screen enters view after page load. Disable the effect for reduced motion or when WebGL2 is unavailable. The enlarged view shows the plain capture so the visitor can read small text.

## Color

- Tokens are CSS custom properties built with `light-dark()`. The page follows `prefers-color-scheme`. The header toggle sets `data-theme` on `<html>` and stores the choice in `localStorage`; a 0.3 kB inline script in `<head>` applies it before first paint, so there is no flash.
- Violet identifies links, selection and focus. Primary actions have a solid violet background and white text. The illustration uses its own high-contrast foreground colors in both themes.
- Green, amber, and red appear only in status pills (available, in progress, unverified, tag only, breaking). Each pill also says its state in words.
- No pure black or white. Shadows are tinted with the graphite hue.

## Type

- Geist for all text; Geist Mono for code, versions, tags, file names, and dates.
- Headlines: 600 weight, tight tracking, max two lines in a hero. Sentence case everywhere.
- One small label (eyebrow) per page, above the page headline, in sentence case. Section headers are a headline with one short paragraph stacked below.
- Only the latin Geist file is preloaded. Other subsets load by `unicode-range` when a page needs them.

## Shape

Controls and buttons 8px, panels and screenshots 12px, large sheets (the screenshot bezel) 20px, status pills fully round. Nothing else.

## Components and where they came from

| Piece | Source | Used in |
|---|---|---|
| Bento grid and card | Magic UI Bento Grid (21st.dev, MIT) | Homepage capabilities |
| Comparison table | Hirael Comparison 02 (21st.dev, MIT) | Homepage proof section, security page |
| Footer | Hirael Footer 02 (21st.dev, MIT) | Every page |
| Code tabs with copy | Kibo UI Snippet (21st.dev, MIT) | Agent page, setup tool, documentation code samples |
| Decrypt Reveal | Canvas UI (MIT + Commons Clause) | Cases gallery screenshot |

All were rebuilt as Astro markup or restyled React with Certael tokens; none ships in its default look. See `THIRD_PARTY_NOTICES.md`. Icons come from Phosphor (`@phosphor-icons/react`, rendered to static SVG at build time), regular weight.

## Rules

- Product screenshots are real: operator console screenshots from `src/assets/screens`, captioned as sample data, served through `astro:assets` with explicit dimensions. No div-built product mockups and no invented metrics, customers, or telemetry.
- No em or en dashes in visible copy, titles included. Titles use "Certael: Topic" or "Topic | Certael".
- One primary button per view. The install action is labeled "Install Certael" in the header and homepage.
- No numbered labels ("01 / Download"), no decorative dots, no glows, no gradient text, no glass panels, no decorative grids.

## Homepage composition

Six sections, each a different layout family. Section backgrounds alternate between canvas and two surface tones, so the page reads as chapters in both themes.

1. Introductory artwork, headline and actions followed by direct links to all three engine guides.
2. Core and Agent descriptions alongside a sticky console gallery. Cases, Economy and Audit log can each be enlarged. Mobile places the gallery before the product descriptions.
3. Capability bento (four columns, six cells): the rules cell with the economy screenshot spans two rows, the actions cell shows a crop of the evidence table, the runtime cell lists real engine versions, and the Agent cell carries the accent wash.
4. The interactive setup builder (English only).
5. Proof: a stacked heading above a typographic comparison table. Rows are divided by hairlines, with no boxes, and the "what it establishes" column carries the accent rule.
6. Releases: two tiles with the current Core and Agent versions (English), or the English guides notice (translated homepages).

Inner pages use the same parts: `PageHero` for the page headline, `ScreenBand` for a full-width real screenshot (Core and Security), and `CapabilityList` for the grouped capability list.

## Documentation composition

- A persistent category rail, a reading column capped near 72 characters, and an on-page contents rail on wide screens.
- Below 980px the rail becomes a "Browse documentation" disclosure.
- Code samples are real, copyable, horizontally scrollable, keyboard focusable, and labeled by purpose.
- Notes, warnings, and security boundaries are bordered panels with a labeled icon; no colored side stripes.

## Interaction and motion

- Focus rings: 2px accent outline with 3px offset, always visible on keyboard focus.
- Motion: hero entrance (opacity and transform, 0.7s), scroll-linked reveals through `animation-timeline: view()` where supported, 1px button lift, bento cell lift with a slight screenshot zoom on hover, and the Decrypt Reveal lens on the Cases screenshot. Only transform and opacity animate.
- Reduced motion: no animation, no canvas, immediate state changes.
- Touch targets are at least 44 by 44 CSS pixels.

## Responsive behavior

- At 1280px and wider, the desktop navigation fits on one line in a 74px header.
- For English, the menu collapses at 1080px. Longer translations collapse at 1260px.
- At 980px the console gallery stacks and the documentation sidebar becomes a disclosure.
- At 760px the artwork moves underneath the text. The engine links remain side by side.
- Keep code in keyboard-accessible horizontal scroll areas. Keep copy controls within the viewport.
- Text zoom to 200% keeps reading order and access to navigation and search.

## Illustration source

The built-in image generator created `src/assets/portal.png` with the following prompt.

> Create an ultra wide cinematic 2.4:1 horizontal full-bleed landscape illustration for an indie multiplayer game developer homepage. Art only, absolutely NO typography or UI. A beautiful, atmospheric painterly fantasy adventure game key visual at indigo blue hour, crisp stylized angular strokes and art-directed silhouettes, like hand painted environment concept art. Strictly asymmetric: the ENTIRE LEFT 48% is deep, quiet midnight navy negative space, a shadowed pine forest and mountains disappearing into very dark atmospheric haze for white type later. All the action and all the light is on the RIGHT. At x=74%, y=44%, a colossal mysterious, nearly complete floating circular stone portal ring made from broken thick dark basalt arc segments with bright slender icy lavender illuminated inlays on the rim, suspended stone fragments, floats above a misty valley. Make the ring a PERFECT CIRCLE seen straight on, diameter about 53% of image HEIGHT. Through the open center we see the distant violet alpine peaks and a brilliant soft peach dawn at the horizon. At x=74% y=69%, a small but clearly legible lone hooded adventurer from behind, silhouetted with a flowing scarlet red cloak blowing toward the right, standing on the edge of a craggy rocky ledge jutting from the right, facing the ring. Distant glacial river winding between layered cliff faces and dark fir trees. Scattered stars, luminous wisps and subtle broken clouds in a rich ultramarine periwinkle sky. Dark inky foreground and corners. Lush illustrated stylized video game landscape, tactile brushwork, atmospheric perspective, rim lit, immersive sense of scale, strong graphic readability. No buildings, no weapons, no brands, no logos, no letters, no text, no borders. Do not center the portal, keep the left half dark and very low contrast.

## Upgrade checks

Keep the 0.5.0-alpha.1 upgrade path distinct from new-install commands. In narrow layouts retain visible version labels, keyboard focus and a readable route back to the recovery section.

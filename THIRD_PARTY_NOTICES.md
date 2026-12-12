# Third-party notices

The Certael website includes source code copied from the projects below. Each entry names the file in this repository, where the code came from, and its license. Copyright notices are reproduced exactly as published.

## Copied component source

### Decrypt Reveal and canvas helpers (Canvas UI)

- Files: `src/lib/canvas-ui/DecryptRevealVanilla.ts`, `src/lib/canvas-ui/canvas-viewport.ts`, `src/lib/canvas-ui/html-in-canvas.ts`
- Used by: `src/components/effects/DecryptScreen.astro` (homepage hero screenshot)
- Source: https://canvasui.dev/docs/components/decrypt-reveal, https://github.com/DavidHDev/canvas-ui (`src/lib/DecryptReveal/DecryptRevealVanilla.ts`, `src/lib/canvas-viewport.ts`, `src/lib/html-in-canvas.ts`)
- License: MIT + Commons Clause License Condition v1.0. The full text is in `src/lib/canvas-ui/LICENSE.md`, kept next to the copied files.
- Copyright (c) 2026 David Haz
- Changes to `DecryptRevealVanilla.ts`: added an `image` option so a static image is the content texture, an `invert` option so the cipher shows only inside the lens, and `setPointer()` to move the lens from code; the pointer rectangle is read on pointer move; the render loop stops while the document is hidden and while an inverted lens is idle. The file header lists the changes. The two helper files are unmodified.
- Commons Clause note: the component is used as part of this website. It is not sold, sublicensed, or redistributed as a component.

### Bento Grid (Magic UI), via 21st.dev

- Files: `src/components/ui/BentoGrid.astro`, `src/components/ui/BentoCard.astro`
- Source: https://21st.dev/@dillionverma/components/bento-grid, https://github.com/magicuidesign/magicui (`apps/www/registry/magicui/bento-grid.tsx`)
- License: MIT. Copyright (c) Magic UI
- Changes: rebuilt in Astro with plain CSS and Certael tokens; the call to action is always visible; the hover state is a small lift.

### Comparison 02 (Hirael), via 21st.dev

- File: `src/components/ui/ComparisonTable.astro`
- Source: https://21st.dev/@mohammadshehadeh/components/comparison-02, https://github.com/MohammadShehadeh/hirael (`registry/hirael/bases/base/blocks/comparison-02/comparison-02.tsx`)
- License: MIT. Copyright (c) 2026 Mohammad Shehadeh
- Changes: rebuilt in Astro with text cells and Certael tokens; no badge, footer call to action, or entrance animation; rows stack into labelled blocks below 640px.

### Footer 02 (Hirael), via 21st.dev

- File: `src/components/Footer.astro`
- Source: https://21st.dev/@mohammadshehadeh/components/footer-02, https://github.com/MohammadShehadeh/hirael (`registry/hirael/bases/base/blocks/footer-02/footer-02.tsx`)
- License: MIT. Copyright (c) 2026 Mohammad Shehadeh
- Changes: rebuilt in Astro with Certael link columns and tokens; no radial glow or entrance animation; the language switcher sits in the meta row.

### Snippet (Kibo UI), via 21st.dev

- Files: `src/components/ui/CodeTabs.astro`, and the code block inside `src/components/SetupBuilder.tsx`
- Source: https://21st.dev/@haydenbleasel/components/snippet, https://github.com/shadcnblocks/kibo (`packages/snippet/index.tsx`)
- License: MIT. Copyright (c) 2023 — Present shadcnblocks
- Changes: Astro markup with a small script in place of React and Radix Tabs (WAI-ARIA tabs keyboard pattern); the copy button is always visible; a single tab renders as a plain label; Certael tokens.

The 21st.dev registry endpoints require an API key, so these four components were taken from the upstream repositories that their 21st.dev listings name.

### MIT License text (Magic UI, Hirael, Kibo UI)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## Packages bundled into the site

These are installed through npm, not copied, and keep their own license files in `node_modules`:

- `@phosphor-icons/react` (MIT), rendered to static SVG at build time and inside the setup builder.
- `@fontsource-variable/geist` and `@fontsource-variable/geist-mono` (SIL Open Font License 1.1).
- `react` and `react-dom` (MIT), for the setup builder island.

## Engine marks

Godot Engine, Unity and Unreal Engine SVGs in `src/assets/engines/` come from [Simple Icons 13.21.0](https://github.com/simple-icons/simple-icons/tree/13.21.0/icons) (CC0 1.0). The marks identify the corresponding integrations. Their respective owners retain trademark rights.

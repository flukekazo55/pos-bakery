---
name: pos-bakery-design
description: Use this skill to generate well-branded interfaces and assets for POS-Bakery (a bilingual Thai+English bakery point-of-sale app for web/phone/iPad), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick map
- `readme.md` — full design guide: product context, content & visual foundations, iconography, manifest.
- `styles.css` — single CSS entry point; link it and use the CSS custom properties (`--brand`, `--text-primary`, `--surface-card`, `--font-display`, `--radius-lg`, …). Dark mode via `[data-theme="dark"]`.
- `tokens/` — colors, typography, spacing, fonts, base reset.
- `guidelines/` — foundation specimen cards (open in a browser to see swatches/specimens).
- `components/` — React primitives. Load `_ds_bundle.js`, then read from `window.POSBakeryDesignSystem_63c9c4` (e.g. `const { Button, ProductTile } = window.POSBakeryDesignSystem_63c9c4`). Each component has a `.prompt.md` with usage.
- `ui_kits/pos/` — full click-through POS app to copy patterns from.
- `assets/` — logo mark + lockup (SVG).

## Brand in one breath
Bilingual Thai-led, refined-minimal. Warm off-white canvas, **raspberry `#E0457B`** accent, warm-grey neutrals. Display serif **Trirong**, UI **IBM Plex Sans Thai**, figures **IBM Plex Mono** (tabular). Soft warm shadows, moderate radii, 44px tap targets, quick calm motion. No emoji, no blue-purple gradients. Currency: `฿245` (tabular).

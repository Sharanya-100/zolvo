# Zolvo Design System (`DESIGN.md`)

> Updated 30 December 2026 · Rebranded to **Zolvo** · Light-only `#FFFFFF` + `#1F9D66 → #3ECF8E` palette.

## 1. Brand Identity

- **Name:** Zolvo (`zolvo`)
- **Suite:** Zolvo Payroll / Zolvo Billing / Zolvo GST / Zolvo Inventory
- **Mark:** Open `O` ring + green flame (`#1F9D66 → #3ECF8E`) inside `zolvo`.
- **Logo:** Proportionate, transparent inline SVG ([BrandLogo.tsx](apps/web/src/components/BrandLogo.tsx)) using exact geometry from `zolvo-primary-light.svg` and `zolvo-app-icon.svg`. Zero opaque background boxes.

## 2. Colour Tokens (Light Mode Only)

| Token             | Value                    | Usage                                              |
| ----------------- | ------------------------ | -------------------------------------------------- |
| `--bg`            | `#FFFFFF`                | Primary page canvas                                |
| `--bg-elevated`   | `#F8FAF9`                | Clean cards and panels                             |
| `--bg-subtle`     | `#EFF4F1`                | Soft tint surfaces                                 |
| `--fg`            | `#0A0A0A`                | Headings and primary ink                           |
| `--fg-muted`      | `#52525B`                | Secondary text                                     |
| `--border`        | `rgba(10, 10, 10, 0.09)` | Hairline borders                                   |
| `--border-strong` | `rgba(10, 10, 10, 0.16)` | Interactive borders                                |
| `--accent`        | `#3ECF8E`                | Primary buttons, flame, active pills, bars         |
| `--accent-bright` | `#2EB87A`                | Button hover state                                 |
| `--accent-deep`   | `#158053`                | WCAG-safe green text links and highlights on white |
| `--accent-ink`    | `#0A0A0A`                | High-contrast text inside `#3ECF8E` buttons        |

## 3. Typography & Motion

- **Font:** Google Sans Variable (`next/font/local`, SIL OFL).
- **Numerals:** Always `tabular-nums` for money and metrics.
- **Hero:** React Bits `ParticleRays` WebGL2 (`lightMode`, `#3ECF8E` rays + `#7BE4B2` luminous particles on `#FFFFFF`) + realistic `HeroDashboardPreview`.
- **Preloader:** `ZolvoLoader` (adapted from `zolvo-loader.html`) on `#FFFFFF` with a subtle emerald radial glow, Google Sans `#0A0A0A` letters (`z`, `l`, `v`, `o`), stroke-drawn `#0A0A0A` open `O` ring, `#1F9D66 → #3ECF8E` flame ignite, tagline, emerald progress bar, and smooth upward curtain exit.

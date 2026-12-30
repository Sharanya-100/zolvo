# Zolvo

Zolvo is an Indian business software suite built around **Zolvo Payroll** (with Billing, GST, and Inventory planned next).

## Repository Structure

- `apps/web` — Next.js App Router marketing site (`@zolvo/web`)
- `packages/payroll-types` — Shared TypeScript domain types using integer paise (`@zolvo/payroll-types`)
- [DESIGN.md](./DESIGN.md) — Brand tokens, typography, and motion guidelines
- [FEATURE-MAP.md](./FEATURE-MAP.md) — Zolvo Payroll module map and FY 2026–27 Indian statutory rules

## Quick Start

Requires Node.js `>=20` and `pnpm@10.34.10`.

```bash
pnpm install
pnpm dev
```

## Checks & Build

```bash
pnpm format:check   # Prettier formatting check
pnpm typecheck      # TypeScript strict check
pnpm lint           # ESLint (--max-warnings=0)
pnpm test           # Vitest unit tests
pnpm build          # Next.js production build
```

All pull requests targeting `main` run these checks via [GitHub Actions](./.github/workflows/ci.yml) and must pass before merging.

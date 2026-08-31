# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository State & Commands

This is a pnpm workspace with a single package so far: `packages/ui` (`@tumbati/tola-ui`), ported from Tumbati's sibling Cedar monorepo (`../cedar/packages/ui`) as the starting point for restyling. There is no CLI, registry, or docs site yet — those are described as the eventual goal in `Design-&-Restyling-Instructions.md` but don't exist in this repo.

```bash
pnpm install                          # install workspace deps
pnpm --filter @tumbati/tola-ui lint   # tsc --noEmit — the only check that currently exists (no test suite, no separate build step)
```

## What Tola Is

Tola is Tumbati's open-source, source-first UI component system (`npx tola init`, `npx tola add button`). It follows the **shadcn/ui model**: components are copied into the consumer's project as editable source rather than installed as a runtime dependency. The design instructions describe restyling an *existing* component set — so treat the ported code as "components to be restyled," not a library to build from scratch.

**Important divergence from the instructions doc:** the instructions describe a "Radix architecture" to preserve, but the actual ported code uses **Base UI** (`@base-ui/react`) as its headless primitive layer, not Radix — there are zero Radix imports anywhere in `packages/ui/src`. Treat every mention of "Radix" in the instructions doc as meaning Base UI.

## Core Working Principle

Before modifying any component: understand its existing public API, accessibility behavior, Base UI primitive dependency, and variants — then preserve functionality and only change the visual/interaction layer, unless there is a compelling reason to change the API. Never drop variants, sizes, keyboard behavior, ref forwarding, or TypeScript types while restyling.

## Architecture

- `packages/ui/src/index.ts` — the single barrel export; every public component, hook, and util is re-exported from here. Add new components here or consumers won't see them.
- `packages/ui/src/components/ui/` — the component set itself (button, dialog, select, data-table, sidebar, etc.), each a flat `.tsx` file. `packages/ui/src/components/theme-provider.tsx` wraps `next-themes`.
- `packages/ui/src/components/flags/` — static country-flag SVGs consumed by `flag.tsx` / `country-picker.tsx`, keyed by ISO code; paired with the external `@tumbati/countries-metadata` npm package for country data.
- `packages/ui/src/lib/` — `utils.ts` (`cn` = `clsx` + `tailwind-merge`), plus `motion.ts`, `date.ts`, `number.ts` helpers shared across components.
- `packages/ui/src/hooks/use-mobile.ts` — the one shared hook.
- `packages/ui/src/styles/globals.css` — Tailwind v4 (`@theme`) token definitions; this is where the design-token work from the instructions doc (section 6) lands, not in individual components.
- Styling stack: Tailwind CSS v4, `class-variance-authority` for variant APIs, `tailwind-merge`/`clsx` via `cn()`. Motion via the `motion` package (Framer Motion's successor), not CSS-only transitions, for the spring/physical interactions the instructions doc calls for.
- Data-heavy components (`data-table.tsx`) use `@tanstack/react-table`; `command.tsx`/`combobox.tsx` use `cmdk`; `calendar.tsx`/`date-picker.tsx` use `react-day-picker` + `date-fns`; charts would use `recharts` (already a dependency).

## Design Language

Tola's identity: **shadcn's ownership + Cloudflare Kumo's system thinking + Apple's interaction polish + Tumbati's brand**, but must not clone any of them (no Cloudflare colors/branding, no Apple assets).

- **Brand colors**: primary accent `#42C26A` (use sparingly, as accent only — not flooded across the UI), core dark `#0A0A0A`, core light `#FAFAFA`.
- **Tone**: clean, premium, calm, precise, minimal, technical-but-friendly. Avoid generic SaaS look, heavy gradients/glassmorphism/shadows, neon, excessive animation or roundedness. When uncertain between two treatments, choose the simpler one.
- **Tokens**: all styling should route through a centralized semantic token system (`--background`, `--foreground`, `--card`, `--popover`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--input`, `--ring`, plus radius/shadow/typography/spacing/motion tokens). Don't hard-code colors inside individual components.
- **Motion**: centralized duration tokens (`--duration-fast: 120ms`, `--duration-normal: 180ms`, `--duration-slow: 280ms`), spring-like/ease-out easing inspired by Apple, always respecting `prefers-reduced-motion`. Motion should communicate state change, hierarchy, or feedback — never decorative.
- **Dark mode**: a layered surface hierarchy (background / surface / elevated surface / popover / border / muted surface) with subtle differences — not pure black with white text.
- **System cohesion**: Button, Input, Select, Dialog, Dropdown, Tabs, Card, Table, Toast, Tooltip must visibly share typography, radius, spacing, borders, focus treatment, and motion — consistency across components outranks individual flashiness.

Full detail (component anatomy, forms, tables, dashboards, responsive behavior, documentation format, and the per-component 10-step restyling process) is in `Design-&-Restyling-Instructions.md` — read it before doing substantial component work, since this summary omits most of its specifics.

## Design Decision Priority

When principles conflict, resolve in this order: accessibility > usability > consistency > performance > responsiveness > motion > visual polish.

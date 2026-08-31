# Tola

Tumbati's open-source, source-first UI component system — inspired by shadcn/ui's ownership model, Cloudflare Kumo's system thinking, and Apple's interaction polish, with Tumbati's own brand identity.

Components are copied into your project via a CLI, not installed as a runtime dependency. You own the code from the moment it lands.

## What's in this repo

```
packages/ui/    @tumbati/tola-ui — the component source (Base UI primitives + Tailwind v4 + class-variance-authority)
packages/cli/   tola — the CLI (`tola init`, `tola add <component>`), with a registry generated from packages/ui/src
apps/docs/      Next.js showcase rendering every component live
```

See [`Design-&-Restyling-Instructions.md`](./Design-&-Restyling-Instructions.md) for the full design philosophy — tokens, motion, dark mode, and the per-component restyling process — and [`CLAUDE.md`](./CLAUDE.md) for repo-level guidance on working in this codebase.

## Getting started

```bash
pnpm install
pnpm dev:docs      # run the component showcase at localhost:3000
pnpm lint          # typecheck packages/ui
```

## Using the CLI

```bash
node packages/cli/dist/index.js init              # seed design tokens, cn() helper, components.json
node packages/cli/dist/index.js add button card    # copy component source into your project
node packages/cli/dist/index.js list               # see every available component
```

Run `pnpm --filter tola build` first to produce `dist/`. Once published, this becomes `npx tola init` / `npx tola add button`, per the CLI philosophy in the design doc.

## Design tokens

Primary brand color is Tumbati green (`#42C26A`), used as an accent rather than flooding the interface. Every component reads from a centralized semantic token set in `packages/ui/src/styles/globals.css` — `--background`, `--card`, `--primary`, `--success`/`--warning`/`--info`, radius and motion scales — rather than hard-coding colors. Motion follows an Apple-flavored spring system (`packages/ui/src/lib/motion.ts`) with `prefers-reduced-motion` respected throughout.

## Stack

React 19, Tailwind CSS v4, [Base UI](https://base-ui.com) for headless primitives, `class-variance-authority` for variant APIs, `motion` for spring-based interactions, `@tanstack/react-table` for the data table, `react-day-picker` for the calendar, `cmdk` for the command palette.

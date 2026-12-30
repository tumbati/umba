# CLAUDE.md

Tola is the Tumbati design system. It is a pnpm workspace with the component package, a command line tool that copies component source, and a documentation site.

## Commands

```bash
pnpm install
pnpm build        # packages/ui and packages/cli
pnpm typecheck
pnpm test
pnpm dev          # documentation site, which reads the built ui package
pnpm build:docs
```

## Structure

- `packages/ui/src/components` holds one flat file per component. `src/index.ts` exports them.
- `phone-input` and `country-select` are separate entry points because they need optional packages. Keep them out of `src/index.ts`.
- `packages/ui/src/styles.css` holds the whole theme.
- `packages/cli` copies the ui sources into its own build, so a new component needs no registration there.
- `apps/docs/lib/catalog.ts` lists the documented components. Each entry points at an exported object in `apps/docs/examples`, and the site shows both the running example and its source.

## Component rules

- One import does the whole job. Prefer props such as `title`, `footer`, `items` and `options` over parts that callers assemble.
- Interactive behaviour comes from Base UI (`@base-ui/react`). Do not add Radix, cva, motion or another component library.
- Components do not import a router. Accept the link through a `render` prop.
- Every overlay works both on its own and controlled through `open` and `onOpenChange`.
- Controls work inside and outside a `Field`, and post their value in a native form.
- Use theme colours only. A test rejects literal colours and `dark:` classes in components, and checks the contrast of the theme in light and dark.
- Panels with a title or footer use the tray, which is a `bg-surface` frame around a raised `bg-card` panel.
- Green is for the brand, focus and selection. Primary actions stay black or white.
- Text is written in complete sentences and explains itself without pointing to other documents.

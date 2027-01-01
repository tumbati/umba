# CLAUDE.md

Umba is the Tumbati design system. It is a pnpm workspace with the component package, a command line tool that copies component source, and a documentation site.

## Commands

```bash
pnpm install
pnpm build        # packages/ui and packages/cli
pnpm typecheck
pnpm test
pnpm dev          # documentation site, which reads the built ui package
pnpm build:docs
pnpm release      # publishes both packages and creates the GitHub release
```

## Structure

- `packages/ui/src/components` holds one flat file per component. `src/index.ts` exports them.
- `phone-input`, `country-select`, `map-view`, `qr-code` and `qr-scanner` are separate entry points because they need optional packages. Keep them out of `src/index.ts`.
- `packages/ui/src/styles.css` holds the default theme. `themes.css` holds the optional colours, greys and corner sizes, which are chosen with `data-` attributes.
- `packages/cli` copies the ui sources into its own build, so a new component needs no registration there.
- `apps/docs/app/lib/catalog.ts` lists the documented components. Each entry points at an exported object in `apps/docs/app/examples`, and the site shows both the running example and its source. An object whose name would be a reserved word, such as `switch`, ends in `Example`.
- `apps/docs/app/lib/pages.ts` lists the guides in reading order. Each one is a route in `apps/docs/app/routes/docs` that passes its sections to `DocsPage`. The navigation, search, footer and page turner all read this list.
- `apps/docs/app/lib/frameworks.ts` holds the framework installation guides. `routes/docs/setup.tsx` displays them.
- `apps/docs/app/lib/site.ts` holds the metadata for search engines. Pages set `searchTitle` and `summary` in `pages.ts`. `VITE_SITE_URL` gives the public address at build time.
- `apps/docs/share-images.ts` draws the picture that social networks show for each page, from the title and description of the page, when the site is built with `VITE_SITE_URL`.
- The Manual tab on component pages follows imports with `packages/cli/src/modules.ts`, the same code that the command line tool uses.
- `apps/docs/app/lib/reference.ts` describes the components, frameworks and theme as text. The command line tool saves it at build time for its MCP server, and `apps/docs/text-pages.ts` writes it as the `.md` version of each page.
- `apps/docs/app/screens` holds whole example pages. `apps/docs/app/lib/screens.ts` lists them, and each is served on its own at `/examples/<slug>` and previewed with its source at `/examples`.
- `apps/docs/public/samples` holds the drawings and sample documents the examples use.
- The props tables are read from the component source at build time, so a comment on a prop appears on the site.
- `apps/docs` uses React Router 8 in framework mode. Every page is rendered to static HTML at build time, so loaders run only during the build.

- `CHANGELOG.md` is the only source for the changelog page and the notes of each GitHub release. Describe changes that affect users under `Unreleased`.
- `scripts/release.ts` publishes both packages with one version. Start it with the Release workflow on GitHub or with `pnpm release`, and only by hand. Run all other checks on a computer and not in GitHub Actions.

## Component rules

- One import does the whole job. Prefer props such as `title`, `footer`, `items` and `options` over parts that callers assemble.
- Interactive behaviour comes from Base UI (`@base-ui/react`). Do not add Radix, cva, motion or another component library.
- Components do not import a router. Accept the link through a `render` prop.
- Every overlay works both on its own and controlled through `open` and `onOpenChange`.
- Controls work inside and outside a `Field`, and post their value in a native form.
- `packages/ui/test/accessibility.test.tsx` checks every documentation example against the WCAG 2.2 AA rules. Show focus with `focusRing`, and add `forced-color-adjust-none` where a background colour is the only sign of a state.
- Use theme colours only. A test rejects literal colours and `dark:` classes in components, and checks the contrast of the theme in light and dark.
- Panels with a title or footer use the tray, which is a `bg-surface` frame holding a raised `bg-card` panel that reaches its edges. Build it from `trayClass` and `trayPanelClass`.
- Pages sit on one flat `bg-background` canvas divided by hairline borders that reach the edges. Do not float the page inside a rounded panel.
- The accent colour is for focus and selection, and is green by default. Primary actions stay black or white unless the project sets `data-primary="accent"`.
- Use `selected` for solid fills and `selected-strong` for coloured text and icons, because a chosen shade may be too light to read.
- Text is written in complete sentences and explains itself without pointing to other documents.

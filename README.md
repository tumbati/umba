<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="apps/docs/public/brand/umba-logo-dark.svg">
    <img src="apps/docs/public/brand/umba-logo-light.svg" alt="Umba" height="56">
  </picture>
</p>

<p align="center">
  Accessible React components for Tailwind CSS.<br>
  Copy one into your project, or install them all.
</p>

<p align="center">
  <a href="https://umba.tumbati.com">Documentation</a> ·
  <a href="https://umba.tumbati.com/components">Components</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#theming">Theming</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="#contributing">Contributing</a> ·
  <a href="LICENSE">MIT licence</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@tumbati/umba-ui"><img src="https://img.shields.io/npm/v/%40tumbati%2Fumba-ui?label=umba-ui&color=42c26a" alt="Version of @tumbati/umba-ui on npm"></a>
  <a href="https://www.npmjs.com/package/@tumbati/umba"><img src="https://img.shields.io/npm/v/%40tumbati%2Fumba?label=umba%20cli&color=42c26a" alt="Version of @tumbati/umba on npm"></a>
  <a href="https://github.com/tumbati/umba/releases"><img src="https://img.shields.io/github/v/release/tumbati/umba?label=release&color=42c26a" alt="Latest release on GitHub"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/tumbati/umba?label=licence&color=42c26a" alt="MIT licence"></a>
</p>

Umba is an open source design system for building web applications with React. It covers the everyday controls, such as buttons, forms and dialogs, and the larger parts that business applications need, such as data tables, invoices, file imports, permissions and change history.

You own the code you copy. Use the components as they are, adjust them through the theme, or edit their source.

## Features

- **Install only what you need.** One command adds a single component to an existing project, with the files and packages it uses.
- **Every Tailwind CSS colour.** Choose from 26 colours in 11 shades, nine sets of greys and five corner sizes, for a whole page or a single component.
- **Light and dark themes.** Both are included, and automated tests check the contrast of text.
- **Accessible behaviour.** Keyboard interaction and focus are built on [Base UI](https://base-ui.com).
- **Simple imports.** `Dialog` accepts its trigger, title and buttons, and `Menu` accepts a list of items. There are few parts to assemble.
- **Native forms.** Form controls submit their values with a standard HTML form.
- **Any router.** Components that navigate accept a link element from the router you use.

## Quick start

Umba needs React 19 and Tailwind CSS 4.2 or later.

### Add a component to a project

Run this command from the folder that contains `package.json`.

```bash
npx @tumbati/umba add button
```

The command copies the button and the files it uses, imports the theme in your main stylesheet and installs the required packages. Existing files are kept. Add `--dry-run` to see the changes first.

```tsx
import { Button } from "./components/ui/button";

<Button variant="primary">Save changes</Button>;
```

Run `npx @tumbati/umba list` to see every component.

### Install the whole package

Use the package when a project needs most of the components and should receive updates.

```bash
npm install @tumbati/umba-ui
```

```css
@import "tailwindcss";
@import "@tumbati/umba-ui/styles.css";
@import "@tumbati/umba-ui/themes.css";
```

```tsx
import { Button } from "@tumbati/umba-ui";
```

Some components need an additional package, so they have their own entry points.

| Import from `@tumbati/umba-ui` | Also install |
| --- | --- |
| `/phone-input` | `@tumbati/countries-metadata` and `libphonenumber-js` |
| `/country-select` | `@tumbati/countries-metadata` |
| `/qr-code` | `uqr` |
| `/qr-scanner` | `jsqr` |
| `/map-view` | `leaflet` |

### Run from source

```bash
git clone https://github.com/tumbati/umba.git
cd umba
pnpm install
pnpm build
node packages/cli/dist/index.js add button --cwd ../my-app
```

Replace `../my-app` with the path to your project.

## Components

| Group | Examples |
| --- | --- |
| Actions | Button, menu, segmented control, copy |
| Forms | Field, select, combobox, date picker, file upload, form wizard, signature pad |
| Overlays | Dialog, sheet, popover, tooltip, toast, command palette |
| Data | Data table, charts, stat, card, timeline, tree view |
| Records and workflows | Scheduler, board, print layout, import wizard, QR codes, permission table, map view |
| Navigation | App shell, tabs, breadcrumbs, steps, pagination |
| Feedback | Alert, banner, notifications, progress, spinner, skeleton, empty state |

The [documentation](https://umba.tumbati.com/components) has a page for each component, with live examples, source code and props. It also includes complete [example pages](https://umba.tumbati.com/examples).

## Theming

Set attributes on the `html` element to change the whole application, or on one component to change only that component.

```html
<html data-accent="violet" data-neutral="slate" data-radius="large">
```

```tsx
<Button variant="primary" data-primary="accent" data-accent="rose">
  Book a delivery
</Button>
```

Every colour, corner and shadow is a CSS variable that you can override. `ThemePicker` lets the users of your application choose their own theme.

## Contributing

Contributions are welcome, from corrections to new components.

- **Report a problem or suggest a component** by opening an [issue](https://github.com/tumbati/umba/issues). For a problem, include the steps that cause it.
- **Propose a change** with a pull request. For a new component or a large change, open an issue first so that the approach can be agreed.

To work on Umba, install [pnpm](https://pnpm.io) and run these commands.

```bash
pnpm install
pnpm build
pnpm dev
```

The documentation reads the built package, so run `pnpm build` again after changing a component. Before opening a pull request, check that these commands pass.

```bash
pnpm typecheck
pnpm test
pnpm build:docs
```

Describe each change that affects users under **Unreleased** in the [changelog](CHANGELOG.md).

| Folder | Contents |
| --- | --- |
| `packages/ui` | The components and the theme |
| `packages/cli` | The command line tool |
| `apps/docs` | The documentation and example pages |
| `scripts` | The release command |

To publish the documentation, set its public address at build time. Canonical addresses, the sitemap and share images need it.

```bash
VITE_SITE_URL=https://your-domain.example pnpm build:docs
```

## Releases

Every version is listed on the [releases page](https://github.com/tumbati/umba/releases) and published to npm as [`@tumbati/umba-ui`](https://www.npmjs.com/package/@tumbati/umba-ui) and [`@tumbati/umba`](https://www.npmjs.com/package/@tumbati/umba). Both packages share the same version number.

| Change | Example | Contents |
| --- | --- | --- |
| Patch | 0.1.0 to 0.1.1 | Corrections |
| Minor | 0.1.0 to 0.2.0 | New components, and changes that may need an update to your code |

After version 1.0.0, changes that need an update to your code will increase the first number instead.

Every release is started by a maintainer. Merging a change does not publish it.

On GitHub, open **Actions**, choose **Release**, then **Run workflow**, and select the kind of release. Select the practice option to run every check without publishing.

The same release can be started from a computer, on the `master` branch.

```bash
pnpm release minor --dry-run
pnpm release minor
```

Both run every check, update both packages and the changelog, publish to npm and create the GitHub release. If a release stops before the end, choose **finish a stopped release** on GitHub, or run `pnpm release`.

## About the project

Umba is created and maintained by [Tumbati](https://github.com/tumbati). We build several products that need the same custom components, so we brought them together in one design system and use it across our own projects. We share it so that other teams can use it, adapt it and help to improve it.

The name comes from the Swahili/Tumbuka/Chewa word *umba*, which means to create or to shape.

## Licence

Umba is available under the [MIT licence](LICENSE). You can use it in personal and commercial projects.

The package manager icons in the documentation come from [Devicon](https://github.com/devicons/devicon) (MIT) and [SVG Logos](https://github.com/gilbarbara/logos) (CC0).

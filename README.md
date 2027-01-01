<img src="apps/docs/public/brand/umba-logo-light.svg#gh-light-mode-only" alt="Umba" height="40">
<img src="apps/docs/public/brand/umba-logo-dark.svg#gh-dark-mode-only" alt="Umba" height="40">

# Umba

Umba is an open source set of accessible React components for Tailwind CSS. Copy one component into an existing project, or install them all.

Each component is a single import. For example, `Dialog` accepts its trigger, title and buttons, and `Menu` accepts a list of items.

## Setup

The package needs React 19 and Tailwind CSS 4.2 or later.

```bash
pnpm add @tumbati/umba-ui
```

```css
@import "tailwindcss";
@import "@tumbati/umba-ui/styles.css";
```

```tsx
import { Button, Dialog, DialogClose, Field, Input } from "@tumbati/umba-ui";

<Dialog
  trigger={<Button variant="primary">Add a car</Button>}
  title="Add a car"
  form={<form action={addCar} />}
  footer={
    <>
      <DialogClose />
      <Button type="submit" variant="primary">Add car</Button>
    </>
  }
>
  <Field label="Name" required>
    <Input name="name" required />
  </Field>
</Dialog>;
```

Place `ThemeScript` in the document head to keep the chosen theme between visits, and place `Toaster` once at the end of the body to show toasts.

`PhoneInput` and `CountrySelect` have their own entry points, `@tumbati/umba-ui/phone-input` and `@tumbati/umba-ui/country-select`. They need `@tumbati/countries-metadata`, and the phone input also needs `libphonenumber-js`.

`QrCode` and `QrScanner` also have their own entry points. `@tumbati/umba-ui/qr-code` needs `uqr`, and `@tumbati/umba-ui/qr-scanner` needs `jsqr`.

`MapView` is at `@tumbati/umba-ui/map-view`. It needs `leaflet`, its stylesheet `leaflet/dist/leaflet.css`, and the address of a map tile provider.

## Links

Components that navigate accept a link element from any router.

```tsx
<Button render={<Link href="/cars" />}>Cars</Button>
```

## Copied components

A project can install only the components it needs instead of the whole package. The command line tool copies their source code, where it can be changed freely, and installs the packages they require.

```bash
npx @tumbati/umba add button
```

The command works in an existing project. It copies the button and the files it uses, imports the theme in the stylesheet that imports Tailwind CSS, installs the required packages and records the locations in `umba.json`. Add `--dry-run` to see the changes first.

## Theme

Colours, corners and shadows are CSS variables in `packages/ui/src/styles.css`. Primary actions are black in light mode and white in dark mode. Tumbati green identifies the focused element and selected items. A project can override any variable in its own stylesheet.

Import `@tumbati/umba-ui/themes.css` to use any Tailwind CSS colour. The attributes work on the `html` element or on a single component.

```html
<html data-accent="violet" data-shade="600" data-neutral="slate" data-primary="accent" data-radius="large">
```

`ThemePicker` lets users choose these options themselves.

The theme follows the device by default. Setting `data-theme` to `light` or `dark` on the `html` element fixes it.

## Publishing the documentation

Set the public address of the site when building it. Canonical addresses, share images and the sitemap need it, and are left out without it.

```bash
VITE_SITE_URL=https://your-domain.example pnpm build:docs
```

## Development

```bash
pnpm install
pnpm build
pnpm dev
pnpm typecheck
pnpm test
```

The documentation reads the built package, so run `pnpm build` after changing a component.

| Folder | Contents |
| --- | --- |
| `packages/ui` | The components and the theme |
| `packages/cli` | The command line tool |
| `apps/docs` | The documentation, with interactive component examples |

# Umba

Umba is the Tumbati design system. It provides React components that share one theme, so that Tumbati products look and behave consistently.

Each component is a single import. For example, `Dialog` accepts its trigger, title and buttons, and `Menu` accepts a list of items.

## Setup

The package needs React 19 and Tailwind CSS 4.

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

Use the package by default. A project that needs to change a component can copy its source with the command line tool.

```bash
npx @tumbati/umba list
npx @tumbati/umba add dialog
```

## Theme

Colours, corners and shadows are CSS variables in `packages/ui/src/styles.css`. Primary actions are black in light mode and white in dark mode. Tumbati green identifies the brand, the focused element and selected items. A project can override any variable in its own stylesheet.

The theme follows the device by default. Setting `data-theme` to `light` or `dark` on the `html` element fixes it.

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

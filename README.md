# Tola

Tola is the Tumbati design system. It is a set of React components that share one theme, so every Tumbati project looks and behaves the same.

Each component does a whole job in a single import. A dialog is one `Dialog` that takes its trigger, title and buttons, and a menu is one `Menu` that takes a list of items.

## Setup

The package needs React 19 and Tailwind CSS 4.

```bash
pnpm add @tumbati/tola-ui
```

```css
@import "tailwindcss";
@import "@tumbati/tola-ui/styles.css";
```

```tsx
import { Button, Dialog, DialogClose, Field, Input } from "@tumbati/tola-ui";

<Dialog
  trigger={<Button variant="primary">Add a car</Button>}
  title="Add a car"
  form={<form action={addCar} />}
  footer={
    <>
      <DialogClose />
      <Button type="submit" variant="primary">Save</Button>
    </>
  }
>
  <Field label="Name" required>
    <Input name="name" required />
  </Field>
</Dialog>;
```

Place `ThemeScript` in the document head to keep the chosen theme between visits, and place `Toaster` once at the end of the body to show toasts.

`PhoneInput` and `CountrySelect` have their own entry points, `@tumbati/tola-ui/phone-input` and `@tumbati/tola-ui/country-select`. They need `@tumbati/countries-metadata`, and the phone input also needs `libphonenumber-js`.

## Links

Components that navigate accept the link to draw, so they work with any router.

```tsx
<Button render={<Link href="/cars" />}>Cars</Button>
```

## Copied components

The package is the default. A project that has to change a component itself can copy its source with the command line tool.

```bash
npx @tumbati/tola list
npx @tumbati/tola add dialog
```

## Theme

Colours, corners and shadows are CSS variables in `packages/ui/src/styles.css`. Primary actions are black in light mode and white in dark mode. Tumbati green marks the brand, the focus ring and whatever is selected. A project can override any variable in its own stylesheet.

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
| `apps/docs` | The documentation, with a live example of every component |

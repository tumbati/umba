# Umba

Accessible React components for Tailwind CSS, with light and dark themes in every Tailwind CSS colour.

[Documentation](https://umba.tumbati.com) · [Components](https://umba.tumbati.com/components) · [GitHub](https://github.com/tumbati/umba)

## Installation

Umba needs React 19 and Tailwind CSS 4.2 or later.

```bash
npm install @tumbati/umba-ui
```

Import the theme in your main stylesheet.

```css
@import "tailwindcss";
@import "@tumbati/umba-ui/styles.css";
@import "@tumbati/umba-ui/themes.css";
```

## Usage

```tsx
import { Button } from "@tumbati/umba-ui";

<Button variant="primary">Save changes</Button>;
```

To copy the source code of a single component into a project instead, use the [command line tool](https://www.npmjs.com/package/@tumbati/umba).

## Licence

MIT

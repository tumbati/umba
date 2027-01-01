# Umba command line tool

Adds the source code of [Umba](https://umba.tumbati.com) React components to a project. The code is yours to edit.

[Documentation](https://umba.tumbati.com/docs/cli) · [Components](https://umba.tumbati.com/components) · [GitHub](https://github.com/tumbati/umba)

## Usage

The project needs React 19 and Tailwind CSS 4.2 or later. Run the command from the folder that contains `package.json`.

```bash
npx @tumbati/umba add button
```

The command copies the component and the files it uses, imports the theme in your main stylesheet and installs the required packages. Existing files are kept.

| Command | Result |
| --- | --- |
| `npx @tumbati/umba list` | Shows every component |
| `npx @tumbati/umba add button dialog` | Adds several components |
| `npx @tumbati/umba add button --dry-run` | Shows the changes without making them |

## Licence

MIT

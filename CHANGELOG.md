# Changelog

Changes to Umba, with the most recent first. `@tumbati/umba-ui` and `@tumbati/umba` always share the same version.

## Unreleased

## 0.2.0 (1 January 2027)

### Components

- [HoverCard](https://umba.tumbati.com/components/hover-card) shows a summary beside a link, and can load its content when it opens.

### AI assistants

- `npx @tumbati/umba mcp` starts an MCP server. Claude Code, Cursor, VS Code and other AI tools can use it to search the components, read their props and examples, and add them to a project. The [guide](https://umba.tumbati.com/docs/ai) explains how to connect it.
- Every page of the documentation has a plain text version. Add `.md` to its address, or start from [llms.txt](https://umba.tumbati.com/llms.txt).

### Changes

- [Code and CodeBlock](https://umba.tumbati.com/components/code) have their own file, so `add code` copies them. They were part of the `copy` file before. Imports from the package stay the same.

### Accessibility

- The focus outline is solid and meets the contrast rule in every theme.
- Windows high contrast mode shows every control. Switches, sliders, radio buttons, progress bars, selected tabs and the edges of buttons and panels were not visible before.
- [OtpInput](https://umba.tumbati.com/components/otp-input) gives the `aria-label` to the first box, [DateRangePicker](https://umba.tumbati.com/components/date-picker) reads the selected range, and [TreeView](https://umba.tumbati.com/components/tree-view) reads the detail of each row.
- Calendars, filters and lists of options have accessible names. `Popover` accepts a `label` for a popover without a title.
- `AppShell` accepts a `navLabel`, and `embedded` for a preview inside another page.

### Fixes

- [PrintLayout](https://umba.tumbati.com/components/print-layout) places its page size in the head of the document.
- [NumberInput](https://umba.tumbati.com/components/number-input) shrinks to fit a narrow space, so the prices in [LineItems](https://umba.tumbati.com/components/line-items) stay on the screen on a phone.

## 0.1.0 (1 January 2027)

The first public release of the component package and the command line tool.

### Components

- More than 60 components for forms, tables, charts, overlays, navigation and feedback. Each one is a single import that accepts its content as props.
- [DataTable](https://umba.tumbati.com/components/data-table) can hide columns, expand rows, add a totals row and keep its header in view.
- [LineItems](https://umba.tumbati.com/components/line-items), [PrintLayout](https://umba.tumbati.com/components/print-layout) and [SignaturePad](https://umba.tumbati.com/components/signature-pad) prepare invoices, reports and signed documents.
- [ImportWizard](https://umba.tumbati.com/components/import-wizard) imports records from a CSV file, and [FormWizard](https://umba.tumbati.com/components/form-wizard) divides a long form into steps.
- [Gallery](https://umba.tumbati.com/components/gallery), [DocumentViewer](https://umba.tumbati.com/components/document-viewer), [Scheduler](https://umba.tumbati.com/components/scheduler), [Board](https://umba.tumbati.com/components/board) and [Conversation](https://umba.tumbati.com/components/conversation) display records and workflows.
- [PermissionTable](https://umba.tumbati.com/components/permission-table) sets the permissions of each role, and [ChangeHistory](https://umba.tumbati.com/components/change-history) shows who changed a record.
- [TreeView](https://umba.tumbati.com/components/tree-view), [SortableList](https://umba.tumbati.com/components/sortable-list) and [TagInput](https://umba.tumbati.com/components/tag-input) display and edit lists.
- [QrCode and QrScanner](https://umba.tumbati.com/components/qr-codes) display and scan QR codes, and [MapView](https://umba.tumbati.com/components/map-view) displays places and a route on a map.
- [Typeset](https://umba.tumbati.com/docs/typeset) styles rendered Markdown and other plain HTML.

### Themes

- The [theme](https://umba.tumbati.com/docs/theming) includes every Tailwind CSS colour and shade, nine sets of greys and five corner sizes. They can be set for a page or for a single component.
- Every component supports light and dark themes.
- [ThemePicker](https://umba.tumbati.com/components/theme) lets users choose and save their own colours.

### Command line tool

- The [command line tool](https://umba.tumbati.com/docs/cli) adds a single component to an existing project with one command. It imports the theme and installs the required packages.

### Requirements

- React 19
- Tailwind CSS 4.2 or later

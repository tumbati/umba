import { accents, ThemeSwitch, Typeset } from "@tumbati/umba-ui";
import { Link } from "react-router";
import { TableFrame } from "~/table-frame";
import { DocsPage } from "~/docs-page";
import { guideAt } from "~/lib/pages";
import { metaFor } from "~/lib/site";
import { snippets } from "~/lib/source.server";
import { readTokens, type Token } from "~/lib/theme.server";
import { SnippetBlock } from "~/snippet";
import { ThemeStudio } from "~/theme-studio";
import type { Route } from "./+types/theming";

const page = guideAt("/docs/theming");

export const meta = () => metaFor(page);

export async function loader() {
	return {
		tokens: readTokens(),
		code: await snippets({
			install: ["css", `@import "tailwindcss";\n@import "@tumbati/umba-ui/styles.css";\n@import "@tumbati/umba-ui/themes.css";`],
			choose: ["html", `<html data-accent="violet" data-neutral="slate" data-radius="large">`],
			single: [
				"tsx",
				`<Button variant="primary" data-primary="accent" data-accent="violet">
  Save changes
</Button>

<Card data-accent="amber" data-shade="500" title="Delivery">
  <Progress label="Customs clearance" value={72} />
</Card>`,
			],
			own: ["css", `:root {\n  --tint-light: #1d3557;\n  --tint-dark: #a8c5e6;\n}`],
			picker: ["tsx", `import { ThemePicker } from "@tumbati/umba-ui";\n\n<ThemePicker />`],
			style: ["tsx", `<Button className="rounded-full px-6 font-semibold">Save changes</Button>`],
			pair: ["tsx", `<div className="bg-primary text-primary-foreground">Saved</div>`],
			override: [
				"css",
				`@import "tailwindcss";
@import "@tumbati/umba-ui/styles.css";

:root,
[data-theme] {
  --radius: 0.375rem;
  --primary: light-dark(#1d3557, #dce8f5);
  --primary-hover: light-dark(#27466f, #bed3e8);
  --primary-foreground: light-dark(#ffffff, #0b1a2b);
}`,
			],
			add: [
				"css",
				`:root,
[data-theme] {
  --premium: light-dark(#7a5200, #f2c14e);
}

@theme inline {
  --color-premium: var(--premium);
}`,
			],
			use: ["tsx", `<span className="text-premium">Premium</span>`],
			fonts: ["css", `@theme {\n  --font-sans: "Inter Variable", sans-serif;\n  --font-mono: "JetBrains Mono", monospace;\n}`],
			fixed: ["html", `<html data-theme="dark">`],
			hook: [
				"tsx",
				`import { useTheme } from "@tumbati/umba-ui";

const { theme, setTheme } = useTheme();
setTheme("dark");`,
			],
			section: ["tsx", `<section data-theme="dark" className="bg-background text-foreground">\n  This section always uses the dark theme.\n</section>`],
		}),
	};
}

const purposes: Record<string, string> = {
	background: "Page background.",
	foreground: "Main text and icons.",
	surface: "Card frames, table toolbars and dialog footers.",
	"surface-foreground": "Supporting text on a surface.",
	card: "Panels, and secondary buttons.",
	popover: "Menus, popovers and toasts.",
	primary: "Primary buttons.",
	"primary-hover": "Primary buttons on hover.",
	"primary-foreground": "Text on primary buttons.",
	secondary: "Subtle backgrounds.",
	muted: "Progress tracks, skeletons and code.",
	"muted-foreground": "Hints, captions and placeholders.",
	accent: "Rows and menu items on hover.",
	border: "Dividing lines and borders.",
	"border-strong": "Checkbox borders and stronger lines.",
	input: "Form field borders.",
	field: "Form field backgrounds.",
	selected: "Selection, focus and progress.",
	"selected-foreground": "The tick on a selected control.",
	"selected-strong": "Coloured text, icons and the focus ring.",
	"selected-muted": "Selected rows and cards.",
	success: "Success messages and statuses.",
	warning: "Warnings.",
	destructive: "Errors and destructive actions.",
	"destructive-solid": "Solid destructive buttons.",
	info: "Informational messages.",
};

export default function Theming({ loaderData: { tokens, code } }: Route.ComponentProps) {
	return (
		<DocsPage
			page={page}
			sections={[
				{
					id: "try-it",
					title: "Theme editor",
					description: "Choose the options to change this site, then copy the attributes into your project.",
					body: (
						<div data-visual>
							<ThemeStudio />
						</div>
					),
				},
				{
					id: "colours",
					title: "Colours and shades",
					description: "The themes.css stylesheet contains every Tailwind CSS colour. Import it after the theme, then set attributes on the html element.",
					body: (
						<div className="grid min-w-0 grid-cols-1 gap-4">
							<SnippetBlock snippet={code.install} title="app.css" />
							<SnippetBlock snippet={code.choose} title="index.html" />
							<OptionTable />
							<div data-visual className="min-w-0">
								<ColourChart />
							</div>
						</div>
					),
				},
				{
					id: "single-component",
					title: "Change a single component",
					body: (
						<Typeset className="max-w-2xl">
							<p>The same attributes can be set on any component or section, and apply to everything inside it.</p>
							<SnippetBlock snippet={code.single} />
							<p>
								Every component also accepts a <code>className</code>, and its classes replace the default ones. Menus and dialogs
								open at the end of the page, so they use the colours of the page.
							</p>
							<SnippetBlock snippet={code.style} />
							<p>
								To change the structure or behaviour of a component, <Link to="/docs/cli">copy its source code</Link> into the project.
							</p>
						</Typeset>
					),
				},
				{
					id: "picker",
					title: "Let users choose",
					description: "ThemePicker displays the options in a menu. The choice is saved and applied on the next visit by the theme script.",
					body: <SnippetBlock snippet={code.picker} />,
				},
				{
					id: "own-colour",
					title: "Use your own colour",
					description: "Set one colour for the light theme and one for the dark theme, after importing themes.css. Text on the colour becomes black or white automatically.",
					body: <SnippetBlock snippet={code.own} title="app.css" />,
				},
				{
					id: "how-it-works",
					title: "Colour roles",
					body: (
						<Typeset className="max-w-2xl">
							<p>
								Components refer to colours by role, such as <code>card</code> or <code>primary</code>. Changing the value of a
								role updates every component that uses it.
							</p>
							<p>
								Many roles have a matching <code>-foreground</code> role for the text displayed on them. Automated tests check
								the contrast of the default theme.
							</p>
							<SnippetBlock snippet={code.pair} />
						</Typeset>
					),
				},
				{
					id: "change",
					title: "Override a value",
					description: "Redefine the variable after the import. In light-dark(), the first colour applies to the light theme and the second to the dark theme. The data-theme selector applies the change to sections with a fixed theme.",
					body: <SnippetBlock snippet={code.override} title="app.css" />,
				},
				{
					id: "tokens",
					title: "Theme roles",
					body: <TokenTable tokens={tokens} />,
				},
				{
					id: "corners",
					title: "Corners",
					body: (
						<Typeset className="max-w-2xl">
							<p>
								The <code>--radius</code> variable sets the corner size of controls. The smaller corners of checkboxes and the
								larger corners of panels are calculated from it.
							</p>
						</Typeset>
					),
				},
				{
					id: "dark-mode",
					title: "Light and dark themes",
					body: (
						<Typeset className="max-w-2xl">
							<p>The theme follows the device setting by default. <code>ThemeSwitch</code> allows users to choose a theme.</p>
							<div className="not-typeset flex justify-center rounded-xl p-8 shadow-raised">
								<ThemeSwitch size="md" />
							</div>
							<p>
								Set <code>data-theme</code> on the <code>html</code> element to fix the theme, or use <code>useTheme</code> to read and
								change it.
							</p>
							<SnippetBlock snippet={code.fixed} />
							<SnippetBlock snippet={code.hook} />
							<p>The attribute can also fix the theme of a single section.</p>
							<SnippetBlock snippet={code.section} />
							<div data-theme="dark" className="not-typeset rounded-xl bg-background p-6 text-sm text-foreground shadow-raised">
								This section always uses the dark theme.
							</div>
						</Typeset>
					),
				},
				{
					id: "fonts",
					title: "Fonts",
					description: "The theme uses Geist and Geist Mono. Load other fonts and set these variables to replace them.",
					body: <SnippetBlock snippet={code.fonts} title="app.css" />,
				},
				{
					id: "add",
					title: "Add a role",
					description: "Define the variable, then register it with Tailwind CSS to create the matching utility classes.",
					body: (
						<div className="grid min-w-0 grid-cols-1 gap-4">
							<SnippetBlock snippet={code.add} title="app.css" />
							<SnippetBlock snippet={code.use} />
						</div>
					),
				},
			]}
		/>
	);
}

const attributes = [
	{ name: "data-accent", text: "The colour of selected items and focus, such as violet or rose." },
	{ name: "data-shade", text: "The shade of solid colour, from 50 to 950. A readable shade is chosen when it is omitted." },
	{ name: "data-neutral", text: "The greys of pages, panels and text, such as slate, stone or mist." },
	{ name: "data-primary", text: "Set it to accent to display primary buttons in the accent colour." },
	{ name: "data-radius", text: "The corner size. Use none, small, medium, large or full." },
];

function OptionTable() {
	return (
		<dl className="divide-y border-y text-sm">
			{attributes.map(({ name, text }) => (
				<div key={name} className="grid gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[12rem_minmax(0,1fr)]">
					<dt className="font-mono text-ui font-medium">{name}</dt>
					<dd className="text-muted-foreground">{text}</dd>
				</div>
			))}
		</dl>
	);
}

const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

function ColourChart() {
	return (
		<TableFrame label="Accent colours" className="p-4">
			<table aria-label="Accent colours" className="w-full border-separate border-spacing-1 text-xs">
				<thead className="text-muted-foreground">
					<tr>
						<th scope="col" className="text-left font-medium">
							Name
						</th>
						{steps.map((step) => (
							<th key={step} scope="col" className="min-w-9 font-medium tabular-nums">
								{step}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{accents.map((accent) => (
						<tr key={accent} data-accent={accent}>
							<th scope="row" className="pr-3 text-left font-mono font-normal">
								{accent}
							</th>
							{steps.map((step) => (
								<td key={step} className="h-7 rounded-sm" style={{ background: `var(--tint-${step})` }} />
							))}
						</tr>
					))}
				</tbody>
			</table>
		</TableFrame>
	);
}

function TokenTable({ tokens }: { tokens: Token[] }) {
	return (
		<TableFrame label="Theme roles">
			<table aria-label="Theme roles" className="w-full text-left text-ui">
				<thead className="border-b text-muted-foreground *:*:px-4 *:*:py-2.5 *:*:font-medium">
					<tr>
						<th scope="col">Role</th>
						<th scope="col">Used for</th>
						<th scope="col">Light</th>
						<th scope="col">Dark</th>
					</tr>
				</thead>
				<tbody className="divide-y *:*:px-4 *:*:py-2.5">
					{tokens
						.filter(({ name }) => purposes[name])
						.map(({ name, light, dark }) => (
							<tr key={name}>
								<td className="font-mono whitespace-nowrap">{name}</td>
								<td className="min-w-52 text-muted-foreground">{purposes[name]}</td>
								<Swatch colour={light} />
								<Swatch colour={dark} />
							</tr>
						))}
				</tbody>
			</table>
		</TableFrame>
	);
}

function Swatch({ colour }: { colour: string }) {
	return (
		<td className="whitespace-nowrap">
			<span className="inline-flex items-center gap-2 font-mono text-xs">
				<span aria-hidden="true" className="size-4 rounded-sm shadow-raised" style={{ background: colour }} />
				{colour}
			</span>
		</td>
	);
}

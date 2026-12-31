import { ThemeSwitch, Typeset } from "@tumbati/umba-ui";
import { DocsPage } from "~/docs-page";
import { guideAt, metaFor } from "~/lib/pages";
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
			section: ["tsx", `<section data-theme="dark" className="bg-background text-foreground">\n  This part of the page is always dark.\n</section>`],
		}),
	};
}

const purposes: Record<string, string> = {
	background: "The page itself.",
	foreground: "Main text and icons.",
	surface: "Trays, table toolbars and dialog footers.",
	"surface-foreground": "Supporting text on a tray.",
	card: "Panels, and secondary buttons.",
	popover: "Menus, popovers and toasts.",
	primary: "The main action.",
	"primary-hover": "The main action under the pointer.",
	"primary-foreground": "Text on the main action.",
	secondary: "Quiet fills.",
	muted: "Tracks, skeletons and code.",
	"muted-foreground": "Hints, captions and placeholders.",
	accent: "Rows and items under the pointer.",
	border: "Every hairline.",
	"border-strong": "Checkboxes, and lines that need more weight.",
	input: "The edge of a field.",
	field: "The inside of a field.",
	selected: "Selection, focus and progress.",
	"selected-foreground": "The tick on a selected control.",
	"selected-muted": "Selected rows and cards.",
	success: "Something went well.",
	warning: "Something needs care.",
	destructive: "Something failed, or cannot be undone.",
	"destructive-solid": "The button that deletes.",
	info: "Something worth knowing.",
};

export default function Theming({ loaderData: { tokens, code } }: Route.ComponentProps) {
	return (
		<DocsPage
			page={page}
			sections={[
				{
					id: "try-it",
					title: "Try it",
					description: "Pick a selection colour and a corner size, then copy the result into your stylesheet. It works in light and dark.",
					body: <ThemeStudio />,
				},
				{
					id: "how-it-works",
					title: "How it works",
					body: (
						<Typeset className="max-w-2xl">
							<p>
								Components never name a colour. They name a role, such as <code>card</code> or <code>primary</code>, and the
								theme decides what that role looks like. Change the role once and every component follows.
							</p>
							<p>
								Roles come in pairs. The plain name is the surface, and the name ending in <code>-foreground</code> is the
								text on top of it. Tests check that the pairs Umba ships stay readable.
							</p>
							<SnippetBlock snippet={code.pair} />
						</Typeset>
					),
				},
				{
					id: "change",
					title: "Change a value",
					description: "Set the variable again after the import. The first colour is for light and the second is for dark. The second selector carries the change into sections with a fixed theme.",
					body: <SnippetBlock snippet={code.override} title="app.css" />,
				},
				{
					id: "tokens",
					title: "Every role",
					description: "These values are read from the theme itself.",
					body: <TokenTable tokens={tokens} />,
				},
				{
					id: "corners",
					title: "Corners",
					body: (
						<Typeset className="max-w-2xl">
							<p>
								One variable, <code>--radius</code>, sets them all. Controls use it as it is, small parts such as checkboxes
								use less of it, and panels use a little more, so nested corners always sit well together.
							</p>
						</Typeset>
					),
				},
				{
					id: "dark-mode",
					title: "Light and dark",
					body: (
						<Typeset className="max-w-2xl">
							<p>The theme follows the device until someone chooses. Give people the choice with one component.</p>
							<div className="not-typeset flex justify-center rounded-xl p-8 shadow-raised">
								<ThemeSwitch size="md" />
							</div>
							<p>
								Set <code>data-theme</code> on the page to fix it, or read and change it from code.
							</p>
							<SnippetBlock snippet={code.fixed} />
							<SnippetBlock snippet={code.hook} />
							<p>The same attribute works on any element, so one part of a page can stay dark.</p>
							<SnippetBlock snippet={code.section} />
							<div data-theme="dark" className="not-typeset rounded-xl bg-background p-6 text-sm text-foreground shadow-raised">
								This part of the page is always dark.
							</div>
						</Typeset>
					),
				},
				{
					id: "fonts",
					title: "Fonts",
					description: "The theme asks for Geist and Geist Mono. Load your own fonts and name them here to replace both.",
					body: <SnippetBlock snippet={code.fonts} title="app.css" />,
				},
				{
					id: "add",
					title: "Add a role",
					description: "Define the variable, then hand it to Tailwind. It becomes a class like any other colour.",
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

function TokenTable({ tokens }: { tokens: Token[] }) {
	return (
		<div className="overflow-x-auto rounded-xl bg-card shadow-raised">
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
		</div>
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

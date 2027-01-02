import { Typeset } from "@tumbati/umba-ui";
import { Link } from "react-router";
import { TableFrame } from "~/table-frame";
import { DocsPage } from "~/docs-page";
import { LinkGrid } from "~/link-grid";
import { guideAt, setupGuides } from "~/lib/pages";
import { metaFor } from "~/lib/site";
import { snippets } from "~/lib/source.server";
import { gutter } from "~/page";
import manualIcon from "~/setup-icons/manual.svg";
import nextIcon from "~/setup-icons/next.svg";
import reactRouterIcon from "~/setup-icons/react-router.svg";
import viteIcon from "~/setup-icons/vite.svg";
import { PackageCommand, SnippetBlock } from "~/snippet";
import type { Route } from "./+types/installation";

const page = guideAt("/docs/installation");

export const meta = () => metaFor(page);

export const loader = () =>
	snippets({
		qr: ["tsx", `import { QrCode } from "@tumbati/umba-ui/qr-code";\nimport { QrScanner } from "@tumbati/umba-ui/qr-scanner";`],
		map: ["tsx", `import "leaflet/dist/leaflet.css";\nimport { MapView } from "@tumbati/umba-ui/map-view";`],
		phone: ["tsx", `import { PhoneInput } from "@tumbati/umba-ui/phone-input";\nimport { CountrySelect } from "@tumbati/umba-ui/country-select";`],
		fonts: [
			"css",
			`@import "tailwindcss";
@import "./components/ui/styles.css";
@import "./components/ui/themes.css";
@import "@fontsource-variable/geist";
@import "@fontsource-variable/geist-mono";`,
		],
	});

const setupIcons: Record<string, string> = {
	"/docs/installation/vite": viteIcon,
	"/docs/installation/next": nextIcon,
	"/docs/installation/react-router": reactRouterIcon,
	"/docs/installation/manual": manualIcon,
};

const setupLinks = setupGuides.map((guide) => ({ ...guide, icon: setupIcons[guide.href] }));

const starts = [
	{ title: "Existing project", description: "Add one or more components to an application you already have.", href: "#existing-project" },
	{ title: "New project", description: "Create an application, then add components to it.", href: "#frameworks" },
	{ title: "Whole package", description: "Install every component and receive updates.", href: "#package" },
];

const comparison = [
	{ topic: "What is added", copied: "The named components and the files they use", whole: "Every component, in node_modules" },
	{ topic: "Changing a component", copied: "Edit its file in the project", whole: "Use props, classes and the theme" },
	{ topic: "Updates", copied: "Copy the component again", whole: "Update the package" },
	{ topic: "Suitable for", copied: "A few components, or heavy customisation", whole: "Applications that use most components" },
];

const safeguards = [
	{ term: "Existing files", text: <>A file that already exists with different content is kept, unless <code>--overwrite</code> is used.</> },
	{ term: "Existing styles", text: "The stylesheet receives two import lines. Nothing else in it is changed." },
	{
		term: "Existing colours",
		text: (
			<>
				Variables such as <code>--background</code> and <code>--primary</code> that the project already defines after the imports continue
				to apply, also inside Umba components.
			</>
		),
	},
	{
		term: "Page defaults",
		text: "The theme sets the font, background, text colour and border colour of the page in the Tailwind CSS base layer. Styles outside a layer take priority.",
	},
	{
		term: "Projects that use shadcn/ui",
		text: (
			<>
				Components are added to <code>components/umba</code> when a <code>components.json</code> file exists, so that files with the same
				name are not mixed.
			</>
		),
	},
];

export default function Installation({ loaderData }: Route.ComponentProps) {
	return (
		<DocsPage
			page={page}
			lead={
				<ul className={`grid gap-4 border-b py-10 sm:grid-cols-3 ${gutter}`}>
					{starts.map(({ title, description, href }) => (
						<li key={href} className="relative rounded-xl bg-card p-5 shadow-raised transition-colors hover:bg-surface">
							<a
								href={href}
								className="text-sm font-semibold tracking-tight after:absolute after:inset-0 after:rounded-xl outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ring"
							>
								{title}
							</a>
							<p className="mt-1 text-ui text-pretty text-muted-foreground">{description}</p>
						</li>
					))}
				</ul>
			}
			sections={[
				{
					id: "existing-project",
					title: "Existing project",
					description: "Run one command from the folder that contains package.json. Replace button with the component you need.",
					body: (
						<Typeset size="sm" className="max-w-3xl">
							<PackageCommand kind="run">@tumbati/umba add button</PackageCommand>
							<p>The command completes these steps.</p>
							<ol>
								<li>Copies the button and the few files it uses into the components folder.</li>
								<li>Finds the stylesheet that imports Tailwind CSS, and imports the theme in it.</li>
								<li>Installs the packages that the button needs, with the package manager of the project.</li>
								<li>
									Saves the chosen locations in <code>umba.json</code> for the next component.
								</li>
							</ol>
							<p>No other component is added. Add another one at any time in the same way.</p>
							<PackageCommand kind="run">@tumbati/umba add dialog</PackageCommand>
						</Typeset>
					),
				},
				{
					id: "frameworks",
					title: "Framework guides",
					description: "Each guide covers existing and new projects, and includes the complete files.",
					body: <LinkGrid links={setupLinks} />,
				},
				{
					id: "effects",
					title: "Effects on an existing project",
					body: (
						<dl className="divide-y border-y text-sm">
							{safeguards.map(({ term, text }) => (
								<div key={term} className="grid gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[14rem_minmax(0,1fr)]">
									<dt className="font-medium">{term}</dt>
									<dd className="text-pretty text-muted-foreground [&_code]:font-mono [&_code]:text-foreground">{text}</dd>
								</div>
							))}
						</dl>
					),
				},
				{
					id: "requirements",
					title: "Requirements",
					body: (
						<Typeset className="max-w-2xl">
							<ul>
								<li>
									<strong>React 19</strong>, with <code>react-dom</code>.
								</li>
								<li>
									<strong>Tailwind CSS 4.2</strong> or later. Each framework guide includes the setup.
								</li>
								<li>
									<strong>Node.js 20</strong> or later, to run the command line tool.
								</li>
							</ul>
						</Typeset>
					),
				},
				{
					id: "compare",
					title: "Copied components and the package",
					description: "Both use the same source code and theme. A project can also use the package and copy only the components it needs to change.",
					body: (
						<TableFrame label="Copied components and the package">
							<table aria-label="Copied components and the package" className="w-full text-left text-ui">
								<thead className="border-b text-muted-foreground *:*:px-4 *:*:py-2.5 *:*:font-medium">
									<tr>
										<td />
										<th scope="col">Copied components</th>
										<th scope="col">Whole package</th>
									</tr>
								</thead>
								<tbody className="divide-y *:*:min-w-40 *:*:px-4 *:*:py-3">
									{comparison.map(({ topic, copied, whole }) => (
										<tr key={topic}>
											<th scope="row" className="font-medium">
												{topic}
											</th>
											<td>{copied}</td>
											<td>{whole}</td>
										</tr>
									))}
								</tbody>
							</table>
						</TableFrame>
					),
				},
				{
					id: "package",
					title: "Whole package",
					description: "Install the package, then run init to import the theme in the main stylesheet.",
					body: (
						<div className="grid min-w-0 grid-cols-1 gap-4">
							<PackageCommand kind="add">@tumbati/umba-ui</PackageCommand>
							<PackageCommand kind="run">@tumbati/umba init</PackageCommand>
						</div>
					),
				},
				{
					id: "fonts",
					title: "Fonts",
					description: "The theme uses the Geist fonts when they are available. Install them and import them in the main stylesheet, or keep the fonts of the project.",
					body: (
						<div className="grid min-w-0 grid-cols-1 gap-4">
							<PackageCommand kind="add">@fontsource-variable/geist @fontsource-variable/geist-mono</PackageCommand>
							<SnippetBlock snippet={loaderData.fonts} title="app.css" />
						</div>
					),
				},
				{
					id: "optional",
					title: "Components with additional packages",
					description: "These components have separate entry points in the package. The command line tool installs their packages automatically when they are copied.",
					body: (
						<div className="grid min-w-0 grid-cols-1 gap-4">
							<PackageCommand kind="add">@tumbati/countries-metadata libphonenumber-js</PackageCommand>
							<SnippetBlock snippet={loaderData.phone} title="Phone and country fields" />
							<PackageCommand kind="add">uqr jsqr</PackageCommand>
							<SnippetBlock snippet={loaderData.qr} title="QR codes" />
							<PackageCommand kind="add">leaflet</PackageCommand>
							<SnippetBlock snippet={loaderData.map} title="Maps" />
						</div>
					),
				},
				{
					id: "trouble",
					title: "Troubleshooting",
					body: (
						<Typeset className="max-w-2xl">
							<dl>
								<dt>Components have no styles</dt>
								<dd>
									Check that the main stylesheet imports <code>styles.css</code> after <code>tailwindcss</code>, and that the
									application imports that stylesheet.
								</dd>
								<dt>No stylesheet was found</dt>
								<dd>
									Set up Tailwind CSS first, or give the location with <code>--css src/app.css</code>.
								</dd>
								<dt>Files were added to the wrong folder</dt>
								<dd>
									Delete them, change <code>components</code> in <code>umba.json</code> and run the command again. Remove the old import
									lines from the stylesheet.
								</dd>
								<dt>The wrong font is displayed</dt>
								<dd>
									Import the font files, or set <code>--font-sans</code> to another font as shown in the{" "}
									<Link to="/docs/theming">theming guide</Link>.
								</dd>
								<dt>The light theme appears briefly before the dark theme</dt>
								<dd>Place the theme script in the document head.</dd>
								<dt>Toast messages do not appear</dt>
								<dd>
									Place one <code>Toaster</code> near the root of the application.
								</dd>
							</dl>
						</Typeset>
					),
				},
			]}
		/>
	);
}

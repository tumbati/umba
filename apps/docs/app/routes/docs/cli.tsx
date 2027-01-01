import { Typeset } from "@tumbati/umba-ui";
import { DocsPage } from "~/docs-page";
import { guideAt } from "~/lib/pages";
import { metaFor } from "~/lib/site";
import { snippets } from "~/lib/source.server";
import { PackageCommand, SnippetBlock } from "~/snippet";
import type { Route } from "./+types/cli";

const page = guideAt("/docs/cli");

export const meta = () => metaFor(page);

export const loader = () =>
	snippets({
		linked: ["bash", "Created  src/components/ui/dialog.tsx\nUpdated  src/app.css\nCreated  umba.json"],
		linkedFile: [
			"tsx",
			`import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { Button, type ButtonProps } from "@tumbati/umba-ui";
import { type ModalContent, ModalLayout } from "@tumbati/umba-ui";`,
		],
		standalone: [
			"bash",
			`Created  src/components/ui/button.tsx
Created  src/components/ui/cn.ts
Created  src/components/ui/spinner.tsx
Created  src/components/ui/styles.ts
Created  src/components/ui/styles.css
Created  src/components/ui/themes.css
Updated  src/app.css
Created  umba.json

Installing @base-ui/react, clsx, lucide-react, tailwind-merge`,
		],
		settings: ["tsx", `{\n  "components": "src/components/ui",\n  "stylesheet": "src/app.css"\n}`],
		swap: ["tsx", `import { Button } from "@tumbati/umba-ui";\nimport { Dialog } from "./components/ui/dialog";`],
	});

const options = [
	{ name: "--dir <path>", text: "The folder for components. The default is components/ui, inside src or app when one exists." },
	{ name: "--css <path>", text: "The stylesheet that imports Tailwind CSS. It is found automatically by default." },
	{ name: "--cwd <path>", text: "The project folder, for use in a workspace with several applications." },
	{ name: "--dry-run", text: "Displays the changes without making them." },
	{ name: "--overwrite", text: "Replaces existing files. Existing files are kept by default." },
	{ name: "--all", text: "Copies every component." },
	{ name: "--skip-install", text: "Displays the missing packages without installing them." },
	{ name: "--standalone", text: "Copies all required files, even if the project uses the package." },
	{ name: "--help, -h", text: "Displays the available commands and options." },
];

export default function Cli({ loaderData }: Route.ComponentProps) {
	return (
		<DocsPage
			page={page}
			sections={[
				{
					id: "when",
					title: "When to use it",
					body: (
						<Typeset className="max-w-2xl">
							<p>
								Use the command line tool when a project needs only a few components, or needs to change how they work. It copies
								the source code of the named components and the files they import. Nothing else is added.
							</p>
							<p>
								Install the package when a project uses many components and should receive updates. Copied components do not
								receive package updates.
							</p>
						</Typeset>
					),
				},
				{
					id: "add",
					title: "Add components",
					description: "Run the add command from the root of a new or existing project. It copies the named components and nothing else.",
					body: (
						<Typeset size="sm" className="max-w-3xl">
							<PackageCommand kind="run">@tumbati/umba add button</PackageCommand>
							<SnippetBlock snippet={loaderData.standalone} title="Output" />
							<p>
								The first component also brings the theme, which the command imports in the main stylesheet. Later components only add
								the files that are missing.
							</p>
							<p>Name several components to add them together.</p>
							<PackageCommand kind="run">@tumbati/umba add dialog field input</PackageCommand>
						</Typeset>
					),
				},
				{
					id: "preview",
					title: "Preview the changes",
					description: "The dry-run option lists the files that would be created or updated, without changing the project.",
					body: <PackageCommand kind="run">@tumbati/umba add data-table --dry-run</PackageCommand>,
				},
				{
					id: "list",
					title: "List components",
					description: "The list command displays the name of every available component.",
					body: <PackageCommand kind="run">@tumbati/umba list</PackageCommand>,
				},
				{
					id: "init",
					title: "Set up the theme only",
					description: "The init command imports the theme without adding a component. It is useful with the whole package, and optional otherwise.",
					body: <PackageCommand kind="run">@tumbati/umba init</PackageCommand>,
				},
				{
					id: "settings",
					title: "Settings file",
					body: (
						<Typeset size="sm" className="max-w-3xl">
							<p>
								The tool saves its choices in <code>umba.json</code>, so that every component is added to the same place. Commit this
								file. Edit it to choose another folder or stylesheet.
							</p>
							<SnippetBlock snippet={loaderData.settings} title="umba.json" />
						</Typeset>
					),
				},
				{
					id: "workspaces",
					title: "Workspaces",
					description: "In a repository with several applications, give the folder of the application.",
					body: <PackageCommand kind="run">@tumbati/umba add button --cwd apps/web</PackageCommand>,
				},
				{
					id: "with-package",
					title: "Use together with the package",
					body: (
						<Typeset size="sm" className="max-w-3xl">
							<p>
								If the project already lists the package, only the named component is copied. Its dependencies are imported from the
								package. This is useful for changing one component and keeping updates for the others.
							</p>
							<PackageCommand kind="run">@tumbati/umba add dialog</PackageCommand>
							<SnippetBlock snippet={loaderData.linked} title="Output" />
							<SnippetBlock snippet={loaderData.linkedFile} title="src/components/ui/dialog.tsx" />
							<p>Import the copied component in place of the original.</p>
							<SnippetBlock snippet={loaderData.swap} />
						</Typeset>
					),
				},
				{
					id: "options",
					title: "Options",
					body: (
						<dl className="divide-y border-y text-sm">
							{options.map(({ name, text }) => (
								<div key={name} className="grid gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[12rem_minmax(0,1fr)]">
									<dt className="font-mono text-ui font-medium">{name}</dt>
									<dd className="text-muted-foreground">{text}</dd>
								</div>
							))}
						</dl>
					),
				},
				{
					id: "update",
					title: "Update a copied component",
					body: (
						<Typeset className="max-w-2xl">
							<p>Replacing a copied component overwrites any local changes. Follow these steps to update it.</p>
							<ol>
								<li>Commit your changes.</li>
								<li>
									Run the command again with <code>--overwrite</code>.
								</li>
								<li>Compare the two versions and reapply your changes.</li>
							</ol>
						</Typeset>
					),
				},
			]}
		/>
	);
}

import { Typeset } from "@tumbati/umba-ui";
import { DocsPage } from "~/docs-page";
import { guideAt, metaFor } from "~/lib/pages";
import { snippets } from "~/lib/source.server";
import { PackageCommand, SnippetBlock } from "~/snippet";
import type { Route } from "./+types/cli";

const page = guideAt("/docs/cli");

export const meta = () => metaFor(page);

export const loader = () =>
	snippets({
		linked: ["bash", "Wrote    src/components/ui/dialog.tsx"],
		linkedFile: [
			"tsx",
			`import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { Button, type ButtonProps } from "@tumbati/umba-ui";
import { type ModalContent, ModalLayout } from "@tumbati/umba-ui";`,
		],
		standalone: [
			"bash",
			`Wrote    src/components/ui/button.tsx
Wrote    src/components/ui/cn.ts
Wrote    src/components/ui/dialog.tsx
Wrote    src/components/ui/modal-layout.tsx
Wrote    src/components/ui/spinner.tsx
Wrote    src/components/ui/styles.ts
Wrote    src/components/ui/styles.css`,
		],
		standaloneStyles: ["css", `@import "tailwindcss";\n@import "./components/ui/styles.css";`],
		swap: ["tsx", `import { Button } from "@tumbati/umba-ui";\nimport { Dialog } from "./components/ui/dialog";`],
	});

const options = [
	{ name: "--dir <path>", text: "The folder to write to. The default is components/ui, inside src or app when one exists." },
	{ name: "--standalone", text: "Copies all required files, so that the package is not needed." },
	{ name: "--overwrite", text: "Replaces existing files. Existing files are kept by default." },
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
								Use the package by default, and change its appearance through the theme. Copy a component only when a project
								needs to change its behaviour or structure.
							</p>
							<p>Copied components do not receive package updates.</p>
						</Typeset>
					),
				},
				{
					id: "list",
					title: "List components",
					description: "The list command displays the name of every available component.",
					body: <PackageCommand kind="run">@tumbati/umba list</PackageCommand>,
				},
				{
					id: "add",
					title: "Add components",
					description: "The add command copies one or more components. Run it from the root of the project.",
					body: (
						<Typeset size="sm">
							<PackageCommand kind="run">@tumbati/umba add dialog</PackageCommand>
							<p>
								If the project already lists the package, only the named component is copied. Its dependencies are imported from
								the package.
							</p>
							<SnippetBlock snippet={loaderData.linked} title="Output" />
							<SnippetBlock snippet={loaderData.linkedFile} title="src/components/ui/dialog.tsx" />
							<p>Import the copied component in place of the original.</p>
							<SnippetBlock snippet={loaderData.swap} />
							<p>Components copied in the same command import each other's copies.</p>
							<PackageCommand kind="run">@tumbati/umba add dialog button</PackageCommand>
						</Typeset>
					),
				},
				{
					id: "standalone",
					title: "Use without the package",
					description: "If the project does not list the package, the tool also copies the required files and the theme.",
					body: (
						<Typeset size="sm">
							<PackageCommand kind="run">@tumbati/umba add dialog --standalone</PackageCommand>
							<SnippetBlock snippet={loaderData.standalone} title="Output" />
							<p>
								The tool displays the command that installs any missing packages. Import the theme in the main stylesheet.
							</p>
							<SnippetBlock snippet={loaderData.standaloneStyles} title="src/app.css" />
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

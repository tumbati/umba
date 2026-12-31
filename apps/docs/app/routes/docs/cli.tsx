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
	{ name: "--dir <path>", text: "The folder to write to. Without it, files go to components/ui, inside src or app when one exists." },
	{ name: "--standalone", text: "Copies everything the components need, so the package is not required." },
	{ name: "--overwrite", text: "Replaces files that already exist. Without it, your version is always kept." },
	{ name: "--help, -h", text: "Shows every command and option." },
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
								Most projects never need this tool. Start with the package, and change the look through the theme. Reach for the
								tool when a component has to <strong>behave</strong> differently in one project.
							</p>
							<p>A copied component is yours. It no longer changes when the package does, so copy as few as you can.</p>
						</Typeset>
					),
				},
				{
					id: "list",
					title: "list",
					description: "Shows the name of every component that can be copied.",
					body: <PackageCommand kind="run">@tumbati/umba list</PackageCommand>,
				},
				{
					id: "add",
					title: "add",
					description: "Copies one or more components. Run it from the root of the project.",
					body: (
						<Typeset size="sm">
							<PackageCommand kind="run">@tumbati/umba add dialog</PackageCommand>
							<p>
								When the project has the package, only the component you named is written. Everything it relies on still comes
								from the package.
							</p>
							<SnippetBlock snippet={loaderData.linked} title="Output" />
							<SnippetBlock snippet={loaderData.linkedFile} title="src/components/ui/dialog.tsx" />
							<p>Then import your copy in place of the original. The two work side by side.</p>
							<SnippetBlock snippet={loaderData.swap} />
							<p>Components copied in one command use each other's copies.</p>
							<PackageCommand kind="run">@tumbati/umba add dialog button</PackageCommand>
						</Typeset>
					),
				},
				{
					id: "standalone",
					title: "Without the package",
					description: "A project that does not list the package receives everything the component needs, with the theme.",
					body: (
						<Typeset size="sm">
							<PackageCommand kind="run">@tumbati/umba add dialog --standalone</PackageCommand>
							<SnippetBlock snippet={loaderData.standalone} title="Output" />
							<p>
								The tool then prints the command that installs any missing packages, using the package manager your project
								already has. Import the theme once in the main stylesheet.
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
					title: "Update a copy",
					body: (
						<Typeset className="max-w-2xl">
							<p>The tool never replaces your work by accident. To take a newer version of a component you copied:</p>
							<ol>
								<li>Commit your changes, so nothing can be lost.</li>
								<li>
									Run the command again with <code>--overwrite</code>.
								</li>
								<li>Compare the two versions in your editor and put your changes back.</li>
							</ol>
						</Typeset>
					),
				},
			]}
		/>
	);
}

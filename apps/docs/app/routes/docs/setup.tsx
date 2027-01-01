import { Link, data } from "react-router";
import { DocsPage } from "~/docs-page";
import type { Code } from "~/lib/example-source";
import { exampleFor, type Framework, frameworks } from "~/lib/frameworks";
import { guideAt } from "~/lib/pages";
import { metaFor } from "~/lib/site";
import { snippets } from "~/lib/source.server";
import { StepList } from "~/page";
import { PackageCommand, SnippetBlock } from "~/snippet";
import type { Route } from "./+types/setup";

const relativeTo = (file: string, folder: string) => {
	const from = file.split("/").slice(0, -1);
	const to = folder.split("/");
	const shared = from.filter((part, index) => part === to[index]).length;
	return [...(from.length > shared ? from.slice(shared).map(() => "..") : ["."]), ...to.slice(shared)].join("/");
};

function outputOf({ components, stylesheet }: Framework): string {
	const files = ["button.tsx", "cn.ts", "spinner.tsx", "styles.ts", "styles.css", "themes.css"];

	return [
		...files.map((file) => `Created  ${components}/${file}`),
		`Updated  ${stylesheet}`,
		"Created  umba.json",
		"",
		"Installing @base-ui/react, clsx, lucide-react, tailwind-merge",
	].join("\n");
}

export async function loader({ params }: Route.LoaderArgs) {
	const framework = frameworks.find(({ slug }) => slug === params.framework);

	if (!framework) {
		throw data(null, { status: 404 });
	}

	const { stylesheet, components, tailwind, theme } = framework;
	const folder = relativeTo(stylesheet, components);
	const named = (steps: { title: string; code: Code }[]) => snippets(Object.fromEntries(steps.map(({ title, code }) => [title, code])));

	return {
		framework,
		tailwind: await named(tailwind.steps),
		theme: await named(theme.steps),
		code: await snippets({
			output: ["bash", outputOf(framework)],
			styles: ["css", `@import "tailwindcss";\n@import "${folder}/styles.css";\n@import "${folder}/themes.css";`],
			example: ["tsx", exampleFor(framework)],
			packageStyles: ["css", `@import "tailwindcss";\n@import "@tumbati/umba-ui/styles.css";\n@import "@tumbati/umba-ui/themes.css";`],
			packageExample: ["tsx", exampleFor(framework).replace(`${framework.address}/button`, "@tumbati/umba-ui")],
		}),
	};
}

export const meta = ({ loaderData }: Route.MetaArgs) => (loaderData ? metaFor(guideAt(loaderData.framework.href)) : []);

const blocks = (shown: Record<string, { code: string; html: string }>) =>
	Object.entries(shown).map(([title, snippet]) => <SnippetBlock key={title} snippet={snippet} title={title} />);

export default function Setup({ loaderData: { framework, tailwind, theme, code } }: Route.ComponentProps) {
	const { title, create, created, page, stylesheet, components, alias } = framework;

	return (
		<DocsPage
			key={framework.slug}
			page={framework}
			sections={[
				{
					id: "existing-project",
					title: "Add to an existing project",
					description: `Follow these steps from the root of the ${title} project, which is the folder that contains package.json.`,
					body: (
						<StepList
							steps={[
								{
									title: "Check that Tailwind CSS is set up",
									body: (
										<>
											<p>
												Umba requires React 19 and Tailwind CSS 4.2 or later. Skip this step if the main stylesheet already imports
												Tailwind CSS.
											</p>
											<PackageCommand kind="add">{framework.tailwind.packages}</PackageCommand>
											{blocks(tailwind)}
										</>
									),
								},
								{
									title: "Add a component",
									body: (
										<>
											<p>This command adds the button and nothing else. Replace its name to add another component.</p>
											<PackageCommand kind="run">@tumbati/umba add button</PackageCommand>
											<p>The command displays each change that it makes.</p>
											<SnippetBlock snippet={code.output} title="Output" />
											<ul>
												<li>
													<code>button.tsx</code> is the component. The other files in <code>{components}</code> are used by it and are
													shared with the components added later.
												</li>
												<li>
													<code>{stylesheet}</code> receives two lines that import the theme. Its existing styles are not changed.
												</li>
												<li>
													<code>umba.json</code> records both locations, so that later components are added to the same place.
												</li>
											</ul>
											<SnippetBlock snippet={code.styles} title={stylesheet} />
											<p>
												Add <code>--dry-run</code> to the command to see the changes without making them.
											</p>
										</>
									),
								},
								{
									title: "Use the component",
									body: (
										<>
											<SnippetBlock snippet={code.example} title={page} />
											<p>{alias}</p>
										</>
									),
								},
								{
									title: "Add more components",
									body: (
										<>
											<p>Name several components to add them together. Files that already exist are kept.</p>
											<PackageCommand kind="run">@tumbati/umba add dialog field input</PackageCommand>
											<p>
												Each <Link to="/components">component page</Link> displays its own command.
											</p>
										</>
									),
								},
							]}
						/>
					),
				},
				{
					id: "new-project",
					title: "Start a new project",
					description: "Create the project first, then add components to it.",
					body: (
						<StepList
							steps={[
								{
									title: `Create a ${title} project`,
									body: (
										<>
											<PackageCommand kind="run">{create}</PackageCommand>
											<p>{created}</p>
										</>
									),
								},
								{
									title: "Add Umba",
									body: (
										<p>
											Open the new folder and follow the steps in <a href="#existing-project">Add to an existing project</a>.
										</p>
									),
								},
							]}
						/>
					),
				},
				{
					id: "theme",
					title: "Themes and messages",
					description: "These additions are optional. ThemeScript restores the theme saved by the user before the page is displayed, and Toaster displays toast messages.",
					body: (
						<StepList
							steps={[
								{
									title: "Add the components",
									body: <PackageCommand kind="run">@tumbati/umba add theme theme-picker toast</PackageCommand>,
								},
								{
									title: "Place them in the application",
									body: (
										<>
											<p>{framework.theme.text}</p>
											{blocks(theme)}
											<p>
												The <Link to="/docs/theming">theming guide</Link> explains how to choose colours, greys and corner sizes.
											</p>
										</>
									),
								},
							]}
						/>
					),
				},
				{
					id: "package",
					title: "Install the whole package",
					description: "Use the package instead of copied files when the project needs most components and should receive updates.",
					body: (
						<StepList
							steps={[
								{
									title: "Install the package",
									body: <PackageCommand kind="add">@tumbati/umba-ui</PackageCommand>,
								},
								{
									title: "Import the theme",
									body: (
										<>
											<SnippetBlock snippet={code.packageStyles} title={stylesheet} />
											<p>This command adds the same lines automatically.</p>
											<PackageCommand kind="run">@tumbati/umba init</PackageCommand>
										</>
									),
								},
								{
									title: "Use a component",
									body: (
										<>
											<SnippetBlock snippet={code.packageExample} title={page} />
											<p>Every component is imported from the same address.</p>
										</>
									),
								},
							]}
						/>
					),
				},
			]}
		/>
	);
}

import { readFileSync } from "node:fs";
import path from "node:path";
import { CodeBlock } from "@tumbati/umba-ui";
import { Link } from "react-router";
import { DocsPage } from "~/docs-page";
import { componentsRoot } from "~/lib/api.server";
import { guideAt } from "~/lib/pages";
import { metaFor } from "~/lib/site";
import { snippets } from "~/lib/source.server";
import { StepList } from "~/page";
import { PackageCommand, SnippetBlock } from "~/snippet";
import type { Route } from "./+types/manual";

const page = guideAt("/docs/installation/manual");

export const meta = () => metaFor(page);

export async function loader() {
	const read = (file: string) => readFileSync(path.join(componentsRoot, file), "utf8").trim();

	return {
		colours: read("../themes.css"),
		code: await snippets({
			cn: ["tsx", read("cn.ts")],
			shared: ["tsx", read("styles.ts")],
			theme: ["css", read("../styles.css").replace('@source "./components"', '@source "."')],
			styles: ["css", `@import "tailwindcss";\n@import "./components/ui/styles.css";\n@import "./components/ui/themes.css";`],
		}),
	};
}

const tall = "max-h-96 overflow-auto";

export default function Manual({ loaderData: { code, colours } }: Route.ComponentProps) {
	return (
		<DocsPage
			page={page}
			sections={[
				{
					id: "prepare",
					title: "Prepare the project",
					description: "Complete these steps once. The command line tool performs all of them automatically.",
					body: (
						<StepList
							steps={[
								{
									title: "Set up Tailwind CSS",
									body: (
										<p>
											Umba requires React 19 and Tailwind CSS 4.2 or later. Follow the{" "}
											<a href="https://tailwindcss.com/docs/installation">Tailwind CSS installation guide</a> if the project does not
											use it yet.
										</p>
									),
								},
								{
									title: "Install the shared packages",
									body: (
										<>
											<PackageCommand kind="add">@base-ui/react clsx lucide-react tailwind-merge</PackageCommand>
											<p>Some components need other packages, which are listed on their pages.</p>
										</>
									),
								},
								{
									title: "Add the shared files",
									body: (
										<>
											<p>
												Create a folder for the components, such as <code>src/components/ui</code>. Keep all Umba files in this one
												folder, because they import each other.
											</p>
											<SnippetBlock snippet={code.cn} title="src/components/ui/cn.ts" />
											<SnippetBlock snippet={code.shared} title="src/components/ui/styles.ts" className={tall} />
										</>
									),
								},
								{
									title: "Add the theme",
									body: (
										<>
											<SnippetBlock snippet={code.theme} title="src/components/ui/styles.css" className={tall} />
											<p>This file is optional. It contains the Tailwind CSS colours, greys and corner sizes.</p>
											<CodeBlock code={colours} title="src/components/ui/themes.css" className={`not-typeset ${tall}`} />
										</>
									),
								},
								{
									title: "Import the theme",
									body: (
										<>
											<p>Import both files after Tailwind CSS in the main stylesheet.</p>
											<SnippetBlock snippet={code.styles} title="src/app.css" />
										</>
									),
								},
							]}
						/>
					),
				},
				{
					id: "components",
					title: "Add a component",
					body: (
						<StepList
							steps={[
								{
									title: "Open its page",
									body: (
										<p>
											Choose a component from the <Link to="/components">component list</Link>, then select Manual under Installation.
										</p>
									),
								},
								{
									title: "Copy its files",
									body: (
										<p>
											The page lists the packages to install and displays each source file. Save the files in the same folder as{" "}
											<code>cn.ts</code>.
										</p>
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

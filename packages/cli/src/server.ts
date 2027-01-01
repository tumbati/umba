import path from "node:path";
import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { z } from "zod";
import { addComponents } from "./add";
import { type ComponentReference, filesFor, findComponent, frameworks, searchComponents, theme } from "./reference";
import { readStandalone, version } from "./source";

const instructions = `Umba is a set of accessible React components for Tailwind CSS.
Search for a component before building one, then read its props and examples with get_component before using it.
Add components with add_components, and run the install command it returns. Style with the colour roles from get_theme_options, not with literal colours.`;

const reads = { readOnlyHint: true, openWorldHint: false };

const answer = (text: string) => ({ content: [{ type: "text" as const, text }] });

const summaryOf = ({ slug, category, description }: ComponentReference) => `- ${slug} (${category}): ${description}`;

const componentName = z.string().describe("The name of the component, such as data-table");

function createServer(root: string) {
	const server = new McpServer({ name: "umba", version }, { instructions });

	server.registerTool(
		"search_components",
		{
			title: "Search components",
			description: "Finds Umba components by name or purpose. Lists every component when the query is omitted.",
			inputSchema: z.object({ query: z.string().optional().describe("Words that describe the component, such as date range or upload") }),
			annotations: reads,
		},
		({ query = "" }) => {
			const found = searchComponents(query);
			return answer(found.length > 0 ? found.map(summaryOf).join("\n") : `No component matches ${query}. Omit the query to list every component.`);
		},
	);

	server.registerTool(
		"get_component",
		{
			title: "Read a component",
			description: "Returns the import, examples and props of a component.",
			inputSchema: z.object({ name: componentName }),
			annotations: reads,
		},
		({ name }) => answer(findComponent(name).text),
	);

	server.registerTool(
		"get_component_source",
		{
			title: "Read the source code",
			description: "Returns the source code of a component, and the names of the other files it uses.",
			inputSchema: z.object({ name: componentName }),
			annotations: reads,
		},
		({ name }) => {
			const modules = filesFor([name]);
			const isOwn = (file: string) => modules.includes(file.replace(/\.tsx?$/, ""));
			const files = readStandalone(modules);
			const others = files.filter((file) => !isOwn(file.name)).map((file) => file.name);

			return answer(
				[
					...files.filter((file) => isOwn(file.name)).map((file) => `${file.name}\n\n\`\`\`tsx\n${file.content.trim()}\n\`\`\``),
					...(others.length > 0 ? [`It also uses ${others.join(", ")}.`] : []),
				].join("\n\n"),
			);
		},
	);

	server.registerTool(
		"get_setup_guide",
		{
			title: "Read the setup guide",
			description: "Returns the steps to set up Umba in a new or existing project.",
			inputSchema: z.object({ framework: z.enum(frameworks.map(({ slug }) => slug)).describe("The framework of the project") }),
			annotations: reads,
		},
		({ framework }) => answer(frameworks.find(({ slug }) => slug === framework)?.text ?? ""),
	);

	server.registerTool(
		"get_theme_options",
		{
			title: "Read the theme options",
			description: "Returns the colours, greys and corner sizes that a project can choose, and how to set them.",
			annotations: reads,
		},
		() => answer(theme),
	);

	server.registerTool(
		"add_components",
		{
			title: "Add components",
			description:
				"Copies the source code of components into the project and imports the theme. Existing files are kept. Returns the command that installs the missing packages, and does not run it.",
			inputSchema: z.object({
				names: z.array(z.string()).min(1).describe("The components to add, such as button and data-table"),
				folder: z.string().default(".").describe("The folder that contains package.json, relative to the project. Needed only in a workspace"),
				preview: z.boolean().default(false).describe("List the changes without making them"),
				overwrite: z.boolean().default(false).describe("Replace files that exist with different content. This discards local changes"),
			}),
			annotations: { readOnlyHint: false, destructiveHint: true, idempotentHint: true, openWorldHint: false },
		},
		({ names, folder, preview, overwrite }) => {
			const lines: string[] = [];
			const options = {
				cwd: path.resolve(root, folder),
				within: root,
				standalone: false,
				overwrite,
				skipInstall: true,
				log: (line: string) => lines.push(line),
			};
			const files = filesFor(names);

			addComponents(files, { ...options, dryRun: true });

			if (!preview) {
				lines.length = 0;
				addComponents(files, { ...options, dryRun: false });
			}

			return answer(lines.join("\n").trim() || "The project already has these components. Nothing was changed.");
		},
	);

	return server;
}

export const serve = (root: string) => serveStdio(() => createServer(root));

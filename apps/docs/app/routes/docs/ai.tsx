import { Typeset } from "@tumbati/umba-ui";
import { DocsPage } from "~/docs-page";
import { guideAt } from "~/lib/pages";
import { metaFor } from "~/lib/site";
import { snippets } from "~/lib/source.server";
import { SnippetBlock } from "~/snippet";
import type { Route } from "./+types/ai";

const page = guideAt("/docs/ai");

export const meta = () => metaFor(page);

const command = ["-y", "@tumbati/umba", "mcp"];
const inEditor = { command: "npx", args: [...command, "--cwd", "${workspaceFolder}"] };
const json = (value: unknown) => JSON.stringify(value, null, 2).replace(/\[\s+([^\]]*?)\s+\]/g, (_, list: string) => `[${list.replace(/\s*\n\s*/g, " ")}]`);

export const loader = () =>
	snippets({
		claude: ["bash", `claude mcp add --scope project umba -- npx ${command.join(" ")}`],
		cursor: ["json", json({ mcpServers: { umba: inEditor } })],
		vscode: ["json", json({ servers: { umba: { type: "stdio", ...inEditor } } })],
		other: ["bash", `npx ${command.join(" ")} --cwd /path/to/project`],
	});

const prompts = [
	"Add a table of customers with search and pagination, using Umba.",
	"Which Umba component should I use to choose a date range?",
	"Set up Umba in this project, with violet as the accent colour.",
];

const tools = [
	{ name: "search_components", text: "Finds components by name or purpose." },
	{ name: "get_component", text: "Reads the import, examples and props of a component." },
	{ name: "get_component_source", text: "Reads the source code of a component." },
	{ name: "get_setup_guide", text: "Reads the steps to set up Umba with Vite, Next.js or React Router." },
	{ name: "get_theme_options", text: "Reads the available colours, greys and corner sizes." },
	{ name: "add_components", text: "Copies components into the project, or lists the changes first." },
];

export default function AiAssistants({ loaderData: code }: Route.ComponentProps) {
	return (
		<DocsPage
			page={page}
			sections={[
				{
					id: "what-it-does",
					title: "What it does",
					body: (
						<Typeset className="max-w-2xl">
							<p>
								Umba includes an MCP server, which gives an AI assistant the real components, props and examples. The assistant can
								search for a component, read how to use it and add it to the project, instead of guessing.
							</p>
							<p>
								The server is part of the command line tool. It runs on your computer, needs no account or key, and reads the
								components from the installed package.
							</p>
						</Typeset>
					),
				},
				{
					id: "claude-code",
					title: "Claude Code",
					description: "Run this command in the project folder. It saves the server in .mcp.json, which can be shared with the team.",
					body: <SnippetBlock snippet={code.claude} />,
				},
				{
					id: "cursor",
					title: "Cursor",
					description: "Create this file in the project folder, then turn the server on in the Cursor settings.",
					body: <SnippetBlock snippet={code.cursor} title=".cursor/mcp.json" />,
				},
				{
					id: "vs-code",
					title: "VS Code",
					description: "Create this file in the project folder, then start the server from the file.",
					body: <SnippetBlock snippet={code.vscode} title=".vscode/mcp.json" />,
				},
				{
					id: "other-tools",
					title: "Other tools",
					description: "Any tool that supports local MCP servers can run this command. Replace the path with the folder of the project.",
					body: <SnippetBlock snippet={code.other} />,
				},
				{
					id: "try-it",
					title: "Try it",
					description: "Ask the assistant for a result, and mention Umba.",
					body: (
						<Typeset className="max-w-2xl">
							<ul>
								{prompts.map((prompt) => (
									<li key={prompt}>{prompt}</li>
								))}
							</ul>
						</Typeset>
					),
				},
				{
					id: "tools",
					title: "Available tools",
					body: (
						<dl className="divide-y border-y text-sm">
							{tools.map(({ name, text }) => (
								<div key={name} className="grid gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[14rem_minmax(0,1fr)]">
									<dt className="font-mono text-ui font-medium">{name}</dt>
									<dd className="text-muted-foreground">{text}</dd>
								</div>
							))}
						</dl>
					),
				},
				{
					id: "safety",
					title: "What it can change",
					body: (
						<Typeset className="max-w-2xl">
							<p>
								Only <code>add_components</code> changes files, and only inside the project folder. Files that you have changed are kept
								unless the assistant asks to overwrite them.
							</p>
							<p>
								The server does not install packages. It returns the install command, so that your tool can ask you before running it.
							</p>
						</Typeset>
					),
				},
				{
					id: "plain-text",
					title: "Plain text pages",
					body: (
						<Typeset className="max-w-2xl">
							<p>
								Every page is also available as Markdown. Add <code>.md</code> to the address of a page, such as{" "}
								<a href="/components/button.md">/components/button.md</a>. The list of pages is in <a href="/llms.txt">llms.txt</a>.
							</p>
						</Typeset>
					),
				},
			]}
		/>
	);
}

import { CodeBlock } from "@tumbati/umba-ui";
import { ChevronRight } from "lucide-react";
import { useMemo } from "react";
import { data } from "react-router";
import { ApiTable } from "~/api-table";
import { DocsPage, type DocsSection } from "~/docs-page";
import { Example } from "~/example";
import { readApi, readImports } from "~/lib/api.server";
import { entries } from "~/lib/catalog";
import { metaFor } from "~/lib/pages";
import { readExamples, snippets } from "~/lib/source.server";
import { PackageCommand, SnippetBlock } from "~/snippet";
import type { Route } from "./+types/component";

function findEntry(slug: string) {
	const entry = entries.find((candidate) => candidate.slug === slug);

	if (!entry) {
		throw data(null, { status: 404 });
	}

	return entry;
}

export async function loader({ params }: Route.LoaderArgs) {
	const entry = findEntry(params.slug);
	const [examples, { usage }] = await Promise.all([
		readExamples(entry),
		snippets({ usage: ["tsx", readImports(entry.sources)] }),
	]);

	return { entry, examples, usage, api: readApi(entry.sources) };
}

export async function clientLoader({ params, serverLoader }: Route.ClientLoaderArgs) {
	findEntry(params.slug);
	return serverLoader();
}

export const meta = ({ loaderData }: Route.MetaArgs) => (loaderData ? metaFor(loaderData.entry) : []);

const headingOf = (name: string) => name.replace(/(?<=[a-z])[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`);

export default function ComponentPage({ loaderData: { entry, examples, usage, api } }: Route.ComponentProps) {
	const sections = useMemo<DocsSection[]>(
		() => [
			{ id: "usage", title: "Usage", body: <SnippetBlock snippet={usage} /> },
			...examples.map(({ name, code, html }) => ({
				id: name,
				title: headingOf(name),
				body: (
					<div className="min-w-0 rounded-xl shadow-raised">
						<div className="flex min-h-40 min-w-0 flex-wrap content-center items-center justify-center gap-3 p-4 sm:p-8">
							<Example file={entry.file} group={entry.name} name={name} />
						</div>
						<SourcePanel code={code} html={html} />
					</div>
				),
			})),
			{
				id: "props",
				title: "Props",
				description: "Read from the source of the component, so this list always matches the code.",
				body: (
					<div className="grid min-w-0 grid-cols-1 gap-8">
						{api.map((component) => (
							<ApiTable key={component.name} {...component} />
						))}
					</div>
				),
			},
			{
				id: "source",
				title: "Source",
				description: "Use the package first. Copy the source only when a project needs to change the component itself.",
				body: <PackageCommand kind="run">{`@tumbati/umba add ${entry.sources.join(" ")}`}</PackageCommand>,
			},
		],
		[entry, examples, usage, api],
	);

	return <DocsPage key={entry.slug} page={{ ...entry, href: `/components/${entry.slug}` }} sections={sections} />;
}

function SourcePanel({ code, html }: { code: string; html: string }) {
	return (
		<details className="group rounded-b-xl border-t bg-card">
			<summary className="flex h-11 cursor-pointer list-none items-center gap-2 rounded-b-xl px-4 text-ui text-muted-foreground outline-none transition-colors select-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/30 [&::-webkit-details-marker]:hidden">
				<ChevronRight aria-hidden="true" className="size-3.5 transition-transform duration-150 group-open:rotate-90" />
				<span className="group-open:hidden">Show code</span>
				<span className="hidden group-open:inline">Hide code</span>
			</summary>
			<CodeBlock code={code} className="max-h-120 overflow-auto rounded-t-none border-t shadow-none">
				<code dangerouslySetInnerHTML={{ __html: html }} />
			</CodeBlock>
		</details>
	);
}

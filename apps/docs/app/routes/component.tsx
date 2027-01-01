import { useMemo } from "react";
import { data } from "react-router";
import { ApiTable } from "~/api-table";
import { DocsPage, type DocsSection } from "~/docs-page";
import { Example } from "~/example";
import { packageAddress, readApi, readImports } from "~/lib/api.server";
import { entries } from "~/lib/catalog";
import { readInstallGuide } from "~/lib/install.server";
import { pageOfEntry } from "~/lib/pages";
import { metaFor } from "~/lib/site";
import { readExamples, snippets } from "~/lib/source.server";
import { InstallPanel } from "~/install-panel";
import { SnippetBlock } from "~/snippet";
import { SourcePanel } from "~/source-panel";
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
	const [examples, usage, install] = await Promise.all([
		readExamples(entry),
		snippets({
			copied: ["tsx", readImports(entry.sources, (source) => `@/components/ui/${source}`)],
			whole: ["tsx", readImports(entry.sources, packageAddress)],
		}),
		readInstallGuide(entry),
	]);

	return { entry, examples, usage, install, api: readApi(entry.sources) };
}

export async function clientLoader({ params, serverLoader }: Route.ClientLoaderArgs) {
	findEntry(params.slug);
	return serverLoader();
}

export const meta = ({ loaderData }: Route.MetaArgs) => (loaderData ? metaFor(pageOfEntry(loaderData.entry)) : []);

const headingOf = (name: string) => name.replace(/(?<=[a-z])[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`);

export default function ComponentPage({ loaderData: { entry, examples, usage, install, api } }: Route.ComponentProps) {
	const sections = useMemo<DocsSection[]>(() => {
		const [first, ...others] = examples.map(({ name, code, html }) => ({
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
		}));

		return [
			...(first ? [{ ...first, title: "Preview" }] : []),
			{
				id: "installation",
				title: "Installation",
				body: <InstallPanel sources={entry.sources} guide={install} />,
			},
			{
				id: "usage",
				title: "Usage",
				description: "The address depends on how the component was installed. Change @/components/ui to match the folder of the project.",
				body: (
					<div className="grid min-w-0 grid-cols-1 gap-4">
						<SnippetBlock snippet={usage.copied} title="Copied component" />
						<SnippetBlock snippet={usage.whole} title="Whole package" />
					</div>
				),
			},
			...others,
			{
				id: "props",
				title: "Props",
				description: "Generated from the component source code.",
				body: (
					<div className="grid min-w-0 grid-cols-1 gap-8">
						{api.map((component) => (
							<ApiTable key={component.name} {...component} />
						))}
					</div>
				),
			},
		];
	}, [entry, examples, usage, install, api]);

	return <DocsPage key={entry.slug} page={pageOfEntry(entry)} sections={sections} />;
}

import { CodeBlock, PageHeader } from "@tumbati/tola-ui";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { entries } from "~/lib/catalog";
import { readExamples } from "~/lib/source";
import { Example } from "./example";

interface Props {
	params: Promise<{ slug: string }>;
}

const find = async ({ params }: Props) => {
	const { slug } = await params;
	return entries.find((entry) => entry.slug === slug);
};

export const dynamicParams = false;

export const generateStaticParams = () => entries.map(({ slug }) => ({ slug }));

export async function generateMetadata(props: Props): Promise<Metadata> {
	const entry = await find(props);
	return { title: entry?.title, description: entry?.description };
}

const headingOf = (name: string) => name.replace(/(?<=[a-z])[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`);

export default async function ComponentPage(props: Props) {
	const entry = await find(props);

	if (!entry) {
		notFound();
	}

	const examples = await readExamples(entry);

	return (
		<div className="grid min-w-0 grid-cols-1 gap-10">
			<PageHeader title={entry.title} description={entry.description} />
			{examples.map(({ name, code, html }) => (
				<section key={name} className="grid min-w-0 grid-cols-1 gap-3">
					<h2 className="text-sm font-semibold tracking-tight">{headingOf(name)}</h2>
					<div className="min-w-0 rounded-2xl bg-surface p-1 shadow-raised">
						<div className="flex min-h-36 min-w-0 flex-wrap items-center justify-center gap-3 rounded-xl bg-card p-6 shadow-raised">
							<Example file={entry.file} group={entry.name} name={name} />
						</div>
						<CodeBlock code={code} className="max-h-96 overflow-auto bg-transparent shadow-none">
							<code dangerouslySetInnerHTML={{ __html: html }} />
						</CodeBlock>
					</div>
				</section>
			))}
			<section className="grid gap-3">
				<h2 className="text-sm font-semibold tracking-tight">Source</h2>
				<p className="text-sm text-muted-foreground">
					Use the package first. Copy the source only when a project needs to change the component itself.
				</p>
				<CodeBlock code={`npx @tumbati/tola add ${entry.source}`} />
			</section>
		</div>
	);
}

import { codeToHtml } from "shiki";
import type { Entry } from "./catalog";
import { type Code, examplesIn } from "./example-source";

const files = import.meta.glob<string>("../examples/*.tsx", { query: "?raw", import: "default", eager: true });

const screenFiles = import.meta.glob<string>("../screens/*.tsx", { query: "?raw", import: "default", eager: true });

export interface Snippet {
	code: string;
	html: string;
}

export interface ExampleSource extends Snippet {
	name: string;
}

export function highlight(code: string, lang = "tsx"): Promise<string> {
	return codeToHtml(code, {
		lang,
		structure: "inline",
		themes: { light: "github-light-default", dark: "github-dark-default" },
		defaultColor: "light-dark()",
	});
}

export async function snippets<Name extends string>(codes: Record<Name, Code>): Promise<Record<Name, Snippet>> {
	const pairs = Object.entries<Code>(codes).map(async ([name, [lang, code]]) => [name, { code, html: await highlight(code, lang) }]);
	return Object.fromEntries(await Promise.all(pairs));
}

export function readExamples(entry: Entry): Promise<ExampleSource[]> {
	const examples = examplesIn(files[`../examples/${entry.file}.tsx`] ?? "", entry);
	return Promise.all(examples.map(async (example) => ({ ...example, html: await highlight(example.code) })));
}

export async function readScreen(slug: string): Promise<Snippet> {
	const code = (screenFiles[`../screens/${slug}.tsx`] ?? "").replaceAll("\t", "  ").trim();
	return { code, html: await highlight(code) };
}

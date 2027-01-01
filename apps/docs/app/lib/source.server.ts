import { codeToHtml } from "shiki";
import type { Entry } from "./catalog";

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

export type Code = [lang: "bash" | "css" | "html" | "tsx", code: string];

export async function snippets<Name extends string>(codes: Record<Name, Code>): Promise<Record<Name, Snippet>> {
	const pairs = Object.entries<Code>(codes).map(async ([name, [lang, code]]) => [name, { code, html: await highlight(code, lang) }]);
	return Object.fromEntries(await Promise.all(pairs));
}

function dedent(block: string): string {
	return block.replace(/^\t\t/gm, "").trim();
}

function tidy(body: string): string {
	const wrapped = body.match(/^return \(\n([\s\S]*)\n\);$/)?.[1];
	const code = wrapped?.replace(/^\t/gm, "") ?? body.match(/^return ([\s\S]*);$/)?.[1] ?? body;
	return code.replaceAll("\t", "  ");
}

export function readExamples({ file, name }: Entry): Promise<ExampleSource[]> {
	const block = files[`../examples/${file}.tsx`]?.split(`export const ${name} = {\n`)[1]?.split("\n};")[0] ?? "";

	return Promise.all(
		[...block.matchAll(/^\t(\w+)\(\) \{\n([\s\S]*?)\n\t\},?$/gm)].map(async ([, title = "", body = ""]) => {
			const code = tidy(dedent(body));
			return { name: title, code, html: await highlight(code) };
		}),
	);
}

export async function readScreen(slug: string): Promise<Snippet> {
	const code = (screenFiles[`../screens/${slug}.tsx`] ?? "").replaceAll("\t", "  ").trim();
	return { code, html: await highlight(code) };
}

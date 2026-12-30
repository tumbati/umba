import { readFile } from "node:fs/promises";
import path from "node:path";
import { codeToHtml } from "shiki";
import type { Entry } from "./catalog";

export interface ExampleSource {
	name: string;
	code: string;
	html: string;
}

export function highlight(code: string, lang = "tsx"): Promise<string> {
	return codeToHtml(code, {
		lang,
		structure: "inline",
		themes: { light: "github-light-default", dark: "github-dark-default" },
		defaultColor: "light-dark()",
	});
}

function dedent(block: string): string {
	return block.replace(/^\t\t/gm, "").trim();
}

function tidy(body: string): string {
	const wrapped = body.match(/^return \(\n([\s\S]*)\n\);$/)?.[1];
	const code = wrapped?.replace(/^\t/gm, "") ?? body.match(/^return ([\s\S]*);$/)?.[1] ?? body;
	return code.replaceAll("\t", "  ");
}

export async function readExamples({ file, name }: Entry): Promise<ExampleSource[]> {
	const source = await readFile(path.join(process.cwd(), "examples", `${file}.tsx`), "utf8");
	const block = source.split(`export const ${name} = {\n`)[1]?.split("\n};")[0] ?? "";

	return Promise.all(
		[...block.matchAll(/^\t(\w+)\(\) \{\n([\s\S]*?)\n\t\},?$/gm)].map(async ([, title = "", body = ""]) => {
			const code = tidy(dedent(body));
			return { name: title, code, html: await highlight(code) };
		}),
	);
}

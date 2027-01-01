import type { Entry } from "./catalog";

export type Code = [lang: "bash" | "css" | "html" | "json" | "tsx", code: string];

export interface ExampleCode {
	name: string;
	code: string;
}

const dedent = (block: string) => block.replace(/^\t\t/gm, "").trim();

function tidy(body: string): string {
	const wrapped = body.match(/^return \(\n([\s\S]*)\n\);$/)?.[1];
	const code = wrapped?.replace(/^\t/gm, "") ?? body.match(/^return ([\s\S]*);$/)?.[1] ?? body;
	return code.replaceAll("\t", "  ");
}

export function examplesIn(source: string, { name }: Pick<Entry, "name">): ExampleCode[] {
	const block = source.split(`export const ${name} = {\n`)[1]?.split("\n};")[0] ?? "";

	return [...block.matchAll(/^\t(\w+)\(\) \{\n([\s\S]*?)\n\t\},?$/gm)].map(([, title = "", body = ""]) => ({
		name: title,
		code: tidy(dedent(body)),
	}));
}

export const headingOf = (name: string) => name.replace(/(?<=[a-z])[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`);

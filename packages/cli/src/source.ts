import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const folder = path.join(path.dirname(fileURLToPath(import.meta.url)), "source");
const importPattern = /(from\s+|import\s+)"([^"]+)"/g;
const stylesFile = "styles.css";

export const packageName = "@tumbati/tola-ui";

export interface SourceFile {
	name: string;
	content: string;
}

export function componentNames(): string[] {
	return readdirSync(folder)
		.filter((file) => file.endsWith(".tsx"))
		.map((file) => file.slice(0, -".tsx".length))
		.sort();
}

function readModule(name: string): SourceFile {
	const file = [`${name}.tsx`, `${name}.ts`].find((candidate) => existsSync(path.join(folder, candidate)));

	if (!file) {
		throw new Error(`There is no component called ${name}.`);
	}

	return { name: file, content: readFileSync(path.join(folder, file), "utf8") };
}

function importsOf({ content }: SourceFile): string[] {
	return [...content.matchAll(importPattern)].map((match) => match[2] ?? "");
}

export function readStyles(): SourceFile {
	const content = readFileSync(path.join(folder, stylesFile), "utf8");
	return { name: stylesFile, content: content.replace('@source "./components"', '@source "."') };
}

export function readLinked(names: readonly string[]): SourceFile[] {
	const copied = new Set(names);

	return names.map((name) => {
		const file = readModule(name);
		const content = file.content.replace(importPattern, (statement, keyword: string, target: string) =>
			target.startsWith("./") && !copied.has(target.slice(2)) ? `${keyword}"${packageName}"` : statement,
		);

		return { ...file, content };
	});
}

export function readStandalone(names: readonly string[]): SourceFile[] {
	const files = new Map<string, SourceFile>();
	const waiting = [...names];

	for (let name = waiting.pop(); name !== undefined; name = waiting.pop()) {
		if (files.has(name)) {
			continue;
		}

		const file = readModule(name);
		files.set(name, file);
		waiting.push(
			...importsOf(file)
				.filter((target) => target.startsWith("./"))
				.map((target) => target.slice(2)),
		);
	}

	return [...files.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export function packagesOf(files: readonly SourceFile[]): string[] {
	const packages = files
		.flatMap(importsOf)
		.filter((target) => !target.startsWith("."))
		.map((target) =>
			target
				.split("/")
				.slice(0, target.startsWith("@") ? 2 : 1)
				.join("/"),
		);

	return [...new Set(packages)].sort();
}

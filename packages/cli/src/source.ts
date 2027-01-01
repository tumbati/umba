import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { importPattern, type SourceFile, withImports } from "./modules";

export const distributed = (file: string) => path.join(path.dirname(fileURLToPath(import.meta.url)), file);

const folder = distributed("source");

export const styleFiles = ["styles.css", "themes.css"];

const { name, version, exports, dependencies, peerDependencies } = JSON.parse(readFileSync(path.join(folder, "package.json"), "utf8"));
const versions: Record<string, string> = { ...peerDependencies, ...dependencies };

export const packageName: string = name;

export { version };

export const withVersion = (dependency: string) => (versions[dependency] ? `${dependency}@${versions[dependency]}` : dependency);

export function componentNames(): string[] {
	return readdirSync(folder)
		.filter((file) => file.endsWith(".tsx"))
		.map((file) => file.slice(0, -".tsx".length))
		.sort();
}

function readModule(module: string): SourceFile {
	const file = [`${module}.tsx`, `${module}.ts`].find((candidate) => readdirSync(folder).includes(candidate));

	if (!file) {
		throw new Error(`There is no component called ${module}. Run umba list to display the available components.`);
	}

	return { name: file, content: readFileSync(path.join(folder, file), "utf8") };
}

export function readStyles(): SourceFile[] {
	return styleFiles.map((file) => ({
		name: file,
		content: readFileSync(path.join(folder, file), "utf8").replace('@source "./components"', '@source "."'),
	}));
}

function entryOf(target: string): string {
	return target in exports ? `${packageName}/${target.slice(2)}` : packageName;
}

export function readLinked(names: readonly string[]): SourceFile[] {
	const copied = new Set(names);

	return names.map((module) => {
		const file = readModule(module);
		const content = file.content.replace(importPattern, (statement, keyword: string, target: string) =>
			target.startsWith("./") && !copied.has(target.slice(2)) ? `${keyword}"${entryOf(target)}"` : statement,
		);

		return { ...file, content };
	});
}

export const readStandalone = (names: readonly string[]) => withImports(names, readModule);

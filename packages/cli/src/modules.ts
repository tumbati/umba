export interface SourceFile {
	name: string;
	content: string;
}

export const importPattern = /(from\s+|import\s+)"([^"]+)"/g;

function importsOf({ content }: SourceFile): string[] {
	return [...content.matchAll(importPattern)].map((match) => match[2] ?? "");
}

/** Returns the named modules and every module they import from the same folder. */
export function withImports(names: readonly string[], read: (name: string) => SourceFile): SourceFile[] {
	const files = new Map<string, SourceFile>();
	const waiting = [...names];

	for (let name = waiting.pop(); name !== undefined; name = waiting.pop()) {
		if (files.has(name)) {
			continue;
		}

		const file = read(name);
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
		)
		.filter((name) => name !== "react");

	return [...new Set(packages)].sort();
}

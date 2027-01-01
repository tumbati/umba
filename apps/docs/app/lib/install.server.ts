import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { packagesOf, type SourceFile, withImports } from "../../../../packages/cli/src/modules";
import { componentsRoot } from "./api.server";
import { type Entry, entries } from "./catalog";
import { highlight, type Snippet } from "./source.server";

export interface InstallGuide {
	files: string[];
	packages: string[];
	sources: (Snippet & { file: string })[];
	related: Pick<Entry, "slug" | "title">[];
}

const sharedFiles = new Set(["cn.ts", "styles.ts"]);
const highlighted = new Map<string, Promise<Snippet & { file: string }>>();

function readModule(name: string): SourceFile {
	const file = existsSync(path.join(componentsRoot, `${name}.tsx`)) ? `${name}.tsx` : `${name}.ts`;
	return { name: file, content: readFileSync(path.join(componentsRoot, file), "utf8") };
}

function highlightFile({ name, content }: SourceFile): Promise<Snippet & { file: string }> {
	const code = content.replaceAll("\t", "  ").trim();
	const shown = highlighted.get(name) ?? highlight(code).then((html) => ({ file: name, code, html }));
	highlighted.set(name, shown);
	return shown;
}

export async function readInstallGuide({ slug, sources }: Entry): Promise<InstallGuide> {
	const files = withImports(sources, readModule);
	const moduleOf = ({ name }: SourceFile) => name.replace(/\.tsx?$/, "");
	const pageOf = (file: SourceFile) => entries.find((entry) => entry.sources.includes(moduleOf(file)));
	const shown = files.filter((file) => !sharedFiles.has(file.name) && (pageOf(file)?.slug ?? slug) === slug);
	const isOwn = (file: SourceFile) => Number(sources.includes(moduleOf(file)));
	const related = new Map(files.filter((file) => pageOf(file) && !shown.includes(file)).map((file) => [pageOf(file)?.slug, pageOf(file)]));

	return {
		files: files.map(({ name }) => name),
		packages: packagesOf(files),
		sources: await Promise.all(shown.sort((a, b) => isOwn(b) - isOwn(a)).map(highlightFile)),
		related: [...related.values()].filter((entry) => entry !== undefined).map(({ slug: address, title }) => ({ slug: address, title })),
	};
}

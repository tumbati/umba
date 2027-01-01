import { spawnSync } from "node:child_process";
import { existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { SourceFile } from "./modules";
import { packageName, readStyles, styleFiles, withVersion } from "./source";

const settingsFile = "umba.json";
const skippedFolders = new Set(["node_modules", "dist", "build", "out", "public", "coverage"]);
const tailwindImport = /@import\s+(["'])tailwindcss\1[^;]*;/;

export interface Options {
	cwd: string;
	dir?: string;
	css?: string;
	standalone: boolean;
	overwrite: boolean;
	dryRun: boolean;
	skipInstall: boolean;
	/** The folder that every change must stay inside. */
	within?: string;
	log: (line: string) => void;
}

interface Settings {
	components: string;
	stylesheet?: string;
}

export interface Project {
	options: Options;
	settings: Settings;
	installed: Set<string>;
	linked: boolean;
}

function readJson(file: string) {
	try {
		return JSON.parse(readFileSync(file, "utf8"));
	} catch {
		throw new Error(`Unable to read ${path.basename(file)}. Check that it contains valid JSON.`);
	}
}

const slashes = (file: string) => file.split(path.sep).join("/");

function stylesheetsIn(folder: string): string[] {
	const entries = readdirSync(folder, { withFileTypes: true }).filter(({ name }) => !name.startsWith(".") && !skippedFolders.has(name));
	const files = entries.filter((entry) => entry.isFile() && entry.name.endsWith(".css")).map(({ name }) => path.join(folder, name));
	return [...files, ...entries.filter((entry) => entry.isDirectory()).flatMap(({ name }) => stylesheetsIn(path.join(folder, name)))];
}

const findStylesheet = (cwd: string) => stylesheetsIn(cwd).find((file) => tailwindImport.test(readFileSync(file, "utf8")));

function defaultFolder(cwd: string, installed: Set<string>): string {
	const roots = installed.has("next") ? ["src"] : ["src", "app"];
	const base = roots.find((folder) => existsSync(path.join(cwd, folder))) ?? "";
	return path.join(base, "components", existsSync(path.join(cwd, "components.json")) ? "umba" : "ui");
}

export function openProject(options: Options): Project {
	const { cwd } = options;
	const manifest = path.join(cwd, "package.json");

	if (!existsSync(manifest)) {
		throw new Error("No package.json found. Run this command from the root of the project, or use --cwd.");
	}

	const { dependencies, devDependencies, peerDependencies } = readJson(manifest);
	const installed = new Set(Object.keys({ ...dependencies, ...devDependencies, ...peerDependencies }));
	const file = path.join(cwd, settingsFile);
	const saved: Partial<Settings> = existsSync(file) ? readJson(file) : {};

	if (options.css && !existsSync(path.resolve(cwd, options.css))) {
		throw new Error(`There is no stylesheet at ${options.css}.`);
	}

	const stylesheet = options.css ?? saved.stylesheet ?? findStylesheet(cwd);

	return {
		options,
		installed,
		linked: installed.has(packageName) && !options.standalone,
		settings: {
			components: slashes(path.relative(cwd, path.resolve(cwd, options.dir ?? saved.components ?? defaultFolder(cwd, installed)))),
			stylesheet: stylesheet && slashes(path.relative(cwd, path.resolve(cwd, stylesheet))),
		},
	};
}

function realPath(target: string): string {
	return lstatSync(target, { throwIfNoEntry: false })
		? realpathSync(target)
		: path.join(realPath(path.dirname(target)), path.basename(target));
}

function ensureInside(folder: string, target: string) {
	const relative = path.relative(realPath(folder), realPath(target));

	if (relative === ".." || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
		throw new Error(`${target} is outside the project folder. Nothing was changed.`);
	}
}

function save({ options }: Project, file: string, content: string, verb: "Create" | "Update") {
	const target = path.resolve(options.cwd, file);

	if (options.within) {
		ensureInside(options.within, target);
	}

	if (!options.dryRun) {
		mkdirSync(path.dirname(target), { recursive: true });
		writeFileSync(target, content);
	}

	options.log(`${options.dryRun ? `Would ${verb.toLowerCase()}` : `${verb}d`.padEnd(8)} ${file}`);
}

export function copy(project: Project, files: readonly SourceFile[]) {
	const { options, settings } = project;
	const changed: string[] = [];

	for (const { name, content } of files) {
		const file = slashes(path.join(settings.components, name));
		const target = path.resolve(options.cwd, file);
		const exists = existsSync(target);

		if (exists && readFileSync(target, "utf8") === content) {
			continue;
		}

		if (exists && !options.overwrite) {
			changed.push(file);
			options.log(`Kept     ${file}`);
		} else {
			save(project, file, content, exists ? "Update" : "Create");
		}
	}

	if (changed.length > 0) {
		options.log(
			"\nThe files marked as kept already exist with different content. Use --overwrite to replace them, or --dir to choose another folder.",
		);
	}
}

function themeImports({ linked, settings }: Project): string[] {
	const from = path.posix.dirname(settings.stylesheet ?? "");

	return styleFiles.map((file) => {
		const relative = path.posix.relative(from, path.posix.join(settings.components, file));
		const address = linked ? `${packageName}/${file}` : relative.startsWith(".") ? relative : `./${relative}`;
		return `@import "${address}";`;
	});
}

function connectTheme(project: Project) {
	const { options, settings } = project;
	const lines = themeImports(project);
	const css = settings.stylesheet && readFileSync(path.resolve(options.cwd, settings.stylesheet), "utf8");
	const tailwind = css && css.match(tailwindImport)?.[0];

	if (!settings.stylesheet || !css || !tailwind) {
		options.log(
			`\nNo stylesheet that imports Tailwind CSS was found. Set up Tailwind CSS 4.2 or later, then add these lines after its import.\n  ${lines.join("\n  ")}`,
		);
		return;
	}

	const missing = lines.filter((line) => !css.includes(line));

	if (missing.length > 0) {
		save(project, settings.stylesheet, css.replace(tailwind, () => [tailwind, ...missing].join("\n")), "Update");
	}
}

export function setUp(project: Project) {
	const file = path.join(project.options.cwd, settingsFile);
	const content = `${JSON.stringify(project.settings, null, 2)}\n`;

	if (!project.linked) {
		copy(project, readStyles());
	}

	connectTheme(project);

	if (!existsSync(file) || readFileSync(file, "utf8") !== content) {
		save(project, settingsFile, content, existsSync(file) ? "Update" : "Create");
	}
}

function installCommand(cwd: string, packages: readonly string[]): [manager: string, ...rest: string[]] {
	const managers = [
		["pnpm-lock.yaml", "pnpm", "add"],
		["yarn.lock", "yarn", "add"],
		["bun.lock", "bun", "add"],
		["bun.lockb", "bun", "add"],
	] as const;
	const folders = [cwd, path.dirname(cwd), path.dirname(path.dirname(cwd))];
	const found = managers.find(([lockfile]) => folders.some((folder) => existsSync(path.join(folder, lockfile))));
	const [, manager, verb] = existsSync(path.join(cwd, "package-lock.json")) || !found ? ["", "npm", "install"] : found;
	return [manager, verb, ...packages.map(withVersion)];
}

export function install({ options, installed }: Project, packages: readonly string[]) {
	const missing = packages.filter((name) => !installed.has(name));

	if (missing.length === 0) {
		return;
	}

	const [manager, ...rest] = installCommand(options.cwd, missing);
	const shown = [manager, ...rest].join(" ");

	if (options.skipInstall || options.dryRun) {
		options.log(`\nThe copied files require packages that are not listed in package.json. Run this command to install them.\n  ${shown}`);
		return;
	}

	options.log(`\nInstalling ${missing.join(", ")}`);
	const windows = process.platform === "win32";
	const { status } = spawnSync(manager, windows ? rest.map((part) => `"${part}"`) : rest, {
		cwd: options.cwd,
		stdio: "inherit",
		shell: windows,
	});

	if (status !== 0) {
		throw new Error(`Unable to install the packages. Run this command to try again.\n  ${shown}`);
	}
}

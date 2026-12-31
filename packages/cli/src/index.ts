#!/usr/bin/env node
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import { componentNames, packageName, packagesOf, readLinked, readStandalone, readStyles, type SourceFile } from "./source";

const help = `Usage
  umba list                    List the available components.
  umba add <component...>      Copy components into this project.

Options
  --dir <path>    The destination folder. The default is components/ui, inside src or app when one exists.
  --standalone    Copy all required files, so that the ${packageName} package is not needed.
  --overwrite     Replace files that already exist.`;

function installedPackages(cwd: string): Set<string> {
	const manifest = path.join(cwd, "package.json");

	if (!existsSync(manifest)) {
		throw new Error("No package.json found. Run this command from the root of the project.");
	}

	const { dependencies, devDependencies, peerDependencies } = JSON.parse(readFileSync(manifest, "utf8"));
	return new Set(Object.keys({ ...dependencies, ...devDependencies, ...peerDependencies }));
}

function defaultFolder(cwd: string): string {
	const base = ["src", "app"].find((folder) => existsSync(path.join(cwd, folder))) ?? "";
	return path.join(base, "components", "ui");
}

function installCommand(cwd: string, packages: string[]): string {
	const managers = [
		["pnpm-lock.yaml", "pnpm add"],
		["yarn.lock", "yarn add"],
		["bun.lock", "bun add"],
	] as const;
	const command = managers.find(([lockfile]) => existsSync(path.join(cwd, lockfile)))?.[1] ?? "npm install";
	return `${command} ${packages.join(" ")}`;
}

function write(files: SourceFile[], folder: string, overwrite: boolean) {
	mkdirSync(folder, { recursive: true });

	for (const { name, content } of files) {
		const target = path.join(folder, name);
		const shown = path.relative(process.cwd(), target);

		if (existsSync(target) && !overwrite) {
			console.log(`Kept     ${shown}`);
		} else {
			writeFileSync(target, content);
			console.log(`Wrote    ${shown}`);
		}
	}
}

function add(names: string[], options: { dir?: string; standalone: boolean; overwrite: boolean }) {
	const cwd = process.cwd();
	const installed = installedPackages(cwd);
	const linked = installed.has(packageName) && !options.standalone;
	const files = linked ? readLinked(names) : readStandalone(names);
	const missing = packagesOf(files).filter((name) => name !== "react" && !installed.has(name));

	write(linked ? files : [...files, readStyles()], path.resolve(cwd, options.dir ?? defaultFolder(cwd)), options.overwrite);

	if (missing.length > 0) {
		console.log(`\nThe copied files require packages that are not listed in package.json. Run this command to install them.\n  ${installCommand(cwd, missing)}`);
	}

	if (!linked) {
		console.log("\nImport styles.css after tailwindcss in the project's main stylesheet.");
	}
}

function main() {
	const { values, positionals } = parseArgs({
		allowPositionals: true,
		options: {
			dir: { type: "string" },
			standalone: { type: "boolean", default: false },
			overwrite: { type: "boolean", default: false },
			help: { type: "boolean", short: "h", default: false },
		},
	});
	const [command, ...names] = positionals;

	if (command === "list") {
		console.log(componentNames().join("\n"));
	} else if (command === "add" && names.length > 0) {
		add([...new Set(names)], values);
	} else {
		console.log(help);
		process.exitCode = values.help ? 0 : 1;
	}
}

try {
	main();
} catch (error) {
	console.error(error instanceof Error ? error.message : error);
	process.exitCode = 1;
}

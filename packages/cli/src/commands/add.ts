import path from "node:path";
import * as clack from "@clack/prompts";
import pc from "picocolors";
import { defaultConfig, mapTarget, readConfig } from "../lib/config.js";
import { fileExists, writeFileEnsured } from "../lib/fs.js";
import { detectPackageManager, installCommand, readTargetPackageJson } from "../lib/package-manager.js";
import { resolveTree } from "../lib/registry.js";

export interface AddOptions {
	cwd: string;
	overwrite: boolean;
	yes: boolean;
}

export async function add(names: string[], options: AddOptions): Promise<void> {
	const { cwd, overwrite, yes } = options;

	if (names.length === 0) {
		console.log(pc.red("✖"), "Specify at least one component: tola add button");
		process.exitCode = 1;
		return;
	}

	let config = readConfig(cwd);
	if (!config) {
		console.log(pc.yellow("!"), "No components.json found — using default paths. Run `tola init` first for full setup.");
		config = defaultConfig(cwd);
	}

	const items = resolveTree(names);

	const written: string[] = [];
	const skipped: string[] = [];

	for (const item of items) {
		for (const file of item.files) {
			const relativeTarget = mapTarget(file.target, config);
			const fullPath = path.join(cwd, relativeTarget);

			if (fileExists(fullPath) && !overwrite) {
				if (yes) {
					skipped.push(relativeTarget);
					continue;
				}
				const shouldOverwrite = await clack.confirm({
					message: `${relativeTarget} already exists. Overwrite?`,
					initialValue: false,
				});
				if (clack.isCancel(shouldOverwrite) || !shouldOverwrite) {
					skipped.push(relativeTarget);
					continue;
				}
			}

			writeFileEnsured(fullPath, file.content);
			written.push(relativeTarget);
		}
	}

	console.log();
	for (const file of written) console.log(pc.green("✔"), file);
	for (const file of skipped) console.log(pc.dim("−"), `${file} (skipped)`);

	const { dependencies: installedDeps, devDependencies: installedDevDeps } = readTargetPackageJson(cwd);
	const installedSet = new Set([...Object.keys(installedDeps), ...Object.keys(installedDevDeps)]);
	const neededDeps = [...new Set(items.flatMap((item) => item.dependencies))].filter((dep) => !installedSet.has(dep));

	if (neededDeps.length > 0) {
		const pm = detectPackageManager(cwd);
		console.log();
		console.log(pc.yellow("!"), "Install the dependencies these components need:");
		console.log(`  ${pc.cyan(installCommand(pm, neededDeps))}`);
	}

	console.log();
	console.log(pc.bold(`Added ${new Set(items.map((i) => i.name)).size} component(s).`));
}

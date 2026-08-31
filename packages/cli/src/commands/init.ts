import { existsSync } from "node:fs";
import path from "node:path";
import * as clack from "@clack/prompts";
import pc from "picocolors";
import { defaultConfig, writeConfig, type TolaConfig } from "../lib/config.js";
import { writeFileEnsured } from "../lib/fs.js";
import { detectPackageManager, installCommand, readTargetPackageJson } from "../lib/package-manager.js";
import { loadGlobalsCss, loadItem } from "../lib/registry.js";

export interface InitOptions {
	cwd: string;
	yes: boolean;
	css?: string;
	components?: string;
	lib?: string;
	hooks?: string;
}

const FOUNDATIONAL_DEV_DEPENDENCIES = ["tailwindcss", "tw-animate-css", "class-variance-authority", "clsx", "tailwind-merge"];

export async function init(options: InitOptions): Promise<void> {
	const { cwd, yes } = options;
	const fallback = defaultConfig(cwd);

	let config: TolaConfig;

	if (yes) {
		config = {
			...fallback,
			cssPath: options.css ?? fallback.cssPath,
			componentsDir: options.components ?? fallback.componentsDir,
			libDir: options.lib ?? fallback.libDir,
			hooksDir: options.hooks ?? fallback.hooksDir,
		};
	} else {
		clack.intro(pc.bold("tola init"));
		const componentsDir = await clack.text({
			message: "Where should components be installed?",
			initialValue: options.components ?? fallback.componentsDir,
		});
		if (clack.isCancel(componentsDir)) return cancel();

		const libDir = await clack.text({
			message: "Where should shared lib helpers be installed?",
			initialValue: options.lib ?? fallback.libDir,
		});
		if (clack.isCancel(libDir)) return cancel();

		const hooksDir = await clack.text({
			message: "Where should shared hooks be installed?",
			initialValue: options.hooks ?? fallback.hooksDir,
		});
		if (clack.isCancel(hooksDir)) return cancel();

		const cssPath = await clack.text({
			message: "Where is your global stylesheet?",
			initialValue: options.css ?? fallback.cssPath,
		});
		if (clack.isCancel(cssPath)) return cancel();

		config = {
			$schema: fallback.$schema,
			componentsDir: String(componentsDir),
			libDir: String(libDir),
			hooksDir: String(hooksDir),
			cssPath: String(cssPath),
		};
	}

	const cssFullPath = path.join(cwd, config.cssPath);
	const cssExisted = existsSync(cssFullPath);
	writeFileEnsured(cssFullPath, loadGlobalsCss());

	const utilsItem = loadItem("utils");
	const utilsFile = utilsItem.files[0];
	writeFileEnsured(path.join(cwd, config.libDir, path.basename(utilsFile.path)), utilsFile.content);

	writeConfig(cwd, config);

	const { dependencies, devDependencies } = readTargetPackageJson(cwd);
	const installed = new Set([...Object.keys(dependencies), ...Object.keys(devDependencies)]);
	const missing = FOUNDATIONAL_DEV_DEPENDENCIES.filter((dep) => !installed.has(dep));

	const pm = detectPackageManager(cwd);

	console.log();
	console.log(pc.green("✔"), `${cssExisted ? "Overwrote" : "Wrote"} ${config.cssPath}`);
	console.log(pc.green("✔"), `Wrote ${path.join(config.libDir, path.basename(utilsFile.path))}`);
	console.log(pc.green("✔"), "Wrote components.json");

	if (missing.length > 0) {
		console.log();
		console.log(pc.yellow("!"), "Install the foundational dependencies every component needs:");
		console.log(`  ${pc.cyan(installCommand(pm, missing, true))}`);
	}

	console.log();
	console.log(pc.bold("Next:"), `tola add button`);
}

function cancel(): void {
	clack.cancel("Cancelled.");
	process.exit(1);
}
